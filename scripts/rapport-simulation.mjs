// ---------------------------------------------------------------------------
// RAPPORT DE SIMULATION — régénère docs/SIMULATION-RESULTATS.md
//
// Les chiffres viennent de DEUX sources, volontairement croisées :
//   • l'API réelle (GET /api/enseignant/stats/synthese) → ce que voit l'enseignant ;
//   • SQL direct (agrégats par niveau et par type d'exercice) → ce que l'UI
//     n'affiche pas encore, et qui sert à repérer les exercices les plus durs.
// Si les deux se contredisent, c'est un bug de l'API : le rapport le montre.
//
// Reminder schéma (src/db/schema.ts) : la table `eleves` n'a PAS de colonne
// niveau — le niveau scolaire se déduit de codes_parrainage.etiquette ('3eA').
//
// Usage : node scripts/rapport-simulation.mjs [--base=http://127.0.0.1:3000]
// ---------------------------------------------------------------------------

import "dotenv/config";
import { SQL_NIVEAU, libelleNiveau, canoniseDepuisSQL } from "./niveaux.mjs";
import fs from "node:fs";
import path from "node:path";
import pg from "pg";
import { SCENES, slugDe } from "./donnees-fablio.mjs";

const BASE = (
  process.argv.find((a) => a.startsWith("--base="))?.slice(7) ||
  process.env.BASE_URL ||
  "http://127.0.0.1:3000"
).replace(/\/$/, "");
const SORTIE = path.resolve("docs/SIMULATION-RESULTATS.md");
const DOMAINE = "@fablio-demo.edu";
const MARQUE = `%${DOMAINE}`;

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL,
  ssl: /sslmode=require/.test(process.env.DATABASE_URL || "")
    ? { rejectUnauthorized: false }
    : undefined,
});
await client.connect();

const lire = async (chemin, entetes = {}) => {
  const r = await fetch(`${BASE}${chemin}`, { headers: entetes });
  return { statut: r.status, json: await r.json().catch(() => null) };
};

// ---------------------------------------------------------------------------
// 1. volumétrie
// ---------------------------------------------------------------------------
const globaux = (
  await client.query(
    `SELECT
       (SELECT count(*) FROM enseignants e WHERE e.email LIKE $1)::int AS enseignants,
       (SELECT count(*) FROM eleves el JOIN enseignants e ON e.id=el.enseignant_id
         WHERE e.email LIKE $1)::int AS eleves,
       (SELECT count(*) FROM codes_parrainage c JOIN enseignants e ON e.id=c.enseignant_id
         WHERE e.email LIKE $1)::int AS codes,
       (SELECT count(*) FROM fables f JOIN enseignants e ON e.id=f.enseignant_id
         WHERE e.email LIKE $1 AND f.publie)::int AS fables,
       (SELECT count(*) FROM exercices x JOIN fables f ON f.id=x.fable_id
         JOIN enseignants e ON e.id=f.enseignant_id
         WHERE e.email LIKE $1 AND x.publie)::int AS exercices,
       (SELECT count(*) FROM blocs_fable b JOIN fables f ON f.id=b.fable_id
         JOIN enseignants e ON e.id=f.enseignant_id WHERE e.email LIKE $1)::int AS blocs,
       (SELECT count(*) FROM tentatives t JOIN eleves el ON el.id=t.eleve_id
         JOIN enseignants e ON e.id=el.enseignant_id WHERE e.email LIKE $1)::int AS tentatives,
       (SELECT count(*) FROM tentatives t JOIN eleves el ON el.id=t.eleve_id
         JOIN enseignants e ON e.id=el.enseignant_id
         WHERE e.email LIKE $1 AND t.score IS NULL)::int AS en_attente`,
    [MARQUE]
  )
).rows[0];

const parNiveau = (
  await client.query(
    `SELECT ${SQL_NIVEAU} AS niveau,
            count(DISTINCT e.id)::int AS eleves,
            count(t.id)::int AS tentatives,
            round((100.0 * sum(t.score) FILTER (WHERE t.score IS NOT NULL)
                        / nullif(sum(t.max_score) FILTER (WHERE t.score IS NOT NULL),0))::numeric, 1) AS points_pct,
            round((100.0 * count(*) FILTER (WHERE t.est_correct)
                        / nullif(count(*) FILTER (WHERE t.est_correct IS NOT NULL),0))::numeric, 1) AS reussite_pct
       FROM eleves e
       JOIN enseignants en ON en.id = e.enseignant_id
       LEFT JOIN codes_parrainage c ON c.id = e.code_id
       LEFT JOIN tentatives t ON t.eleve_id = e.id
      WHERE en.email LIKE $1
      GROUP BY 1 ORDER BY 1`,
    [MARQUE]
  )
).rows;

const parType = (
  await client.query(
    `SELECT x.type,
            count(t.id)::int AS tentatives,
            round((100.0 * count(*) FILTER (WHERE t.est_correct)
                        / nullif(count(*) FILTER (WHERE t.est_correct IS NOT NULL),0))::numeric, 1) AS reussite_pct,
            round((100.0 * sum(t.score) FILTER (WHERE t.score IS NOT NULL)
                        / nullif(sum(t.max_score) FILTER (WHERE t.score IS NOT NULL),0))::numeric, 1) AS points_pct,
            round(avg(t.duree_secondes))::int AS secondes_moy
       FROM tentatives t
       JOIN exercices x ON x.id = t.exercice_id
       JOIN eleves e ON e.id = t.eleve_id
       JOIN enseignants en ON en.id = e.enseignant_id
      WHERE en.email LIKE $1
      GROUP BY x.type
      ORDER BY reussite_pct ASC NULLS LAST`,
    [MARQUE]
  )
).rows;

const classement = (
  await client.query(
    `SELECT e.pseudo, coalesce(${SQL_NIVEAU},'—') AS niveau, en.nom AS enseignant,
            count(t.id)::int AS tentatives,
            round((100.0 * sum(t.score) FILTER (WHERE t.score IS NOT NULL)
                        / nullif(sum(t.max_score) FILTER (WHERE t.score IS NOT NULL),0))::numeric, 1) AS points_pct
       FROM eleves e
       JOIN enseignants en ON en.id = e.enseignant_id
       LEFT JOIN codes_parrainage c ON c.id = e.code_id
       LEFT JOIN tentatives t ON t.eleve_id = e.id
      WHERE en.email LIKE $1
      GROUP BY e.id, e.pseudo, c.etiquette, en.nom
      HAVING count(t.id) > 0
      ORDER BY points_pct DESC NULLS LAST, e.pseudo`,
    [MARQUE]
  )
).rows;

const enseignants = (
  await client.query(
    `SELECT en.nom, en.email,
            (SELECT f.titre FROM fables f WHERE f.enseignant_id = en.id ORDER BY f.cree_le LIMIT 1) AS fable,
            (SELECT string_agg(c.code, ', ') FROM codes_parrainage c WHERE c.enseignant_id = en.id) AS codes,
            (SELECT string_agg(DISTINCT coalesce(${SQL_NIVEAU},'—'), '/')
               FROM eleves e JOIN codes_parrainage c ON c.id = e.code_id
              WHERE e.enseignant_id = en.id) AS niveaux
       FROM enseignants en WHERE en.email LIKE $1 ORDER BY en.nom`,
    [MARQUE]
  )
).rows;

// Le nombre de fables par enseignant se MESURE (il a changé une fois, il peut
// changer encore : le rapport ne doit pas le supposer).
const catalogue = (
  await client.query(
    `SELECT min(n)::int AS fables_min, max(n)::int AS fables_max,
            round(avg(n), 1) AS fables_moyenne, count(*)::int AS enseignants
       FROM (SELECT f.enseignant_id, count(*)::int AS n
               FROM fables f JOIN enseignants e ON e.id = f.enseignant_id
              WHERE e.email LIKE $1 GROUP BY f.enseignant_id) y`,
    [MARQUE]
  )
).rows[0];

const fablesParMaitre = (
  await client.query(
    `SELECT en.id, en.nom, count(f.id)::int AS nb,
            (SELECT string_agg(x.titre, ' · ')
               FROM (SELECT f2.titre FROM fables f2 WHERE f2.enseignant_id = en.id ORDER BY f2.cree_le LIMIT 3) x)
              AS trois_premieres
       FROM enseignants en LEFT JOIN fables f ON f.enseignant_id = en.id
      WHERE en.email LIKE $1 GROUP BY en.id, en.nom ORDER BY en.nom`,
    [MARQUE]
  )
).rows;

// Répartition des états du menu élève, calculée COMME LE FAIT L'APP : une fable ne
// compte « terminée » que si chaque exercice a au moins une tentative correcte
// (queries.ts:176). Compter les tentatives ne suffirait pas à le montrer.
const etats = (
  await client.query(
    `WITH coh AS (
       SELECT el.id
         FROM eleves el
         JOIN codes_parrainage c ON c.id = el.code_id
         JOIN enseignants en ON en.id = c.enseignant_id
        WHERE en.email LIKE $1
        GROUP BY el.id
     ), f AS (
       SELECT eleve_id, fable_id,
              COUNT(DISTINCT exercice_id) FILTER (WHERE est_correct) AS reussis,
              COUNT(DISTINCT exercice_id) AS tentes
         FROM tentatives
        WHERE eleve_id IN (SELECT id FROM coh)
        GROUP BY 1, 2
     )
     SELECT (SELECT COUNT(*) FROM coh)::int                                 AS eleves,
            (SELECT COUNT(*) FROM f WHERE reussis >= 8)::int                AS fables_terminees,
            (SELECT COUNT(*) FROM coh
              WHERE id NOT IN (SELECT eleve_id FROM f WHERE reussis >= 8))::int
                                                                            AS eleves_sans_terminee,
            ROUND(AVG(n_term), 1)                                           AS moyenne_terminees,
            ROUND(AVG(n_abord), 1)                                          AS moyenne_abordees
       FROM (SELECT id,
                    (SELECT COUNT(*) FROM f
                      WHERE f.eleve_id = coh.id AND f.reussis >= 8)::numeric AS n_term,
                    (SELECT COUNT(*) FROM f
                      WHERE f.eleve_id = coh.id AND f.tentes > 0)::numeric   AS n_abord
               FROM coh) y`,
    [MARQUE]
  )
).rows[0];

// ---------------------------------------------------------------------------
// 2. ce que l'API affiche réellement (recoupement)
// ---------------------------------------------------------------------------
const api = [];
for (const ens of enseignants) {
  const c = await fetch(`${BASE}/api/auth/enseignant/connexion`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: ens.email, motDePasse: "demo1234" }),
  });
  if (c.status !== 200) {
    api.push({ ...ens, erreur: `connexion HTTP ${c.status}` });
    continue;
  }
  const cookie = c.headers.get("set-cookie")?.split(";")[0];
  const h = { cookie, origin: BASE, "x-requested-with": "fablio" };
  const synth = await lire("/api/enseignant/stats/synthese", h);
  api.push({ ...ens, statut: synth.statut, ...(synth.json?.synthese || {}) });
  await fetch(`${BASE}/api/auth/deconnexion`, { method: "POST", headers: h });
}

// ---------------------------------------------------------------------------
// 3. écriture du rapport
// ---------------------------------------------------------------------------
// Un visuel par fable : `image_url` est une donnée, pas un calcul — elle peut donc
// redevenir fausse sans que le code change. On la relève en base et on la confronte au
// corpus (nom dérivé du titre, scène décrite dans SCENES).
const visuels = (
  await client.query(
    `SELECT f.titre, min(f.image_url) AS image_url, count(*)::int AS lignes,
            count(DISTINCT f.image_url)::int AS variantes
       FROM fables f JOIN enseignants e ON e.id = f.enseignant_id
      WHERE e.email LIKE $1
      GROUP BY f.titre ORDER BY min(f.cree_le)`,
    [MARQUE]
  )
).rows;

const t = (v) => (v === null || v === undefined || v === "" ? "—" : String(v));
const table = (entetes, lignes) =>
  `| ${entetes.join(" | ")} |\n| ${entetes.map(() => "---").join(" | ")} |\n` +
  lignes
    // Le `|` casserait le tableau Markdown : on l'échappe cellule par cellule.
    .map((r) => `| ${r.map((c) => t(c).replace(/\|/g, "\\|")).join(" | ")} |`)
    .join("\n");

const tableVisuels = table(
  ["Fable", "Illustration", "Scène réellement peinte", "Variantes en base"],
  visuels.map((v) => [
    v.titre,
    "`" + String(v.image_url ?? "").split("/").pop() + "`",
    SCENES[slugDe(v.titre)] ?? "—",
    v.variantes === 1 ? "1 ✓" : `${v.variantes} ⚠️`,
  ])
);

const date = new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC";

const md = `# Simulation de résultats — cohorte de démonstration

> Régénéré par \`node scripts/rapport-simulation.mjs\` le ${date}.
> Ne pas éditer à la main : chaque chiffre vient de la base ou de l'API réelle.

## Ce que c'est — et ce que ce n'est pas

Ces données sont **fabriquées pour la démonstration et la recette** : elles
permettent de voir l'application en charge réelle (tableaux de bord, statistiques
par fable, classement des élèves, export CSV, parcours élève) sans attendre de
vrais élèves. **Ce ne sont pas des résultats d'élèves.** Tout est identifiable et
supprimable en une commande :

\`\`\`bash
node scripts/seed-complet.mjs --executer    # (re)créer la cohorte
node scripts/seed-complet.mjs --forcer      # la reconstruire de zéro
node scripts/seed-complet.mjs --supprimer   # la retirer intégralement
node scripts/seed-complet.mjs --rapport     # état chiffré de la base
node scripts/rapport-simulation.mjs         # ce document
\`\`\`

Marqueurs : e-mails des enseignants en \`${DOMAINE}\` · mot de passe \`demo1234\` ·
code secret d'élève \`1234\`. La suppression est en cascade (fables, exercices,
blocs, élèves, codes, tentatives) et ne touche jamais le compte de démonstration
historique \`demo.enseignant@fablio.tn\`.

## Volumétrie

| Objet | Quantité | Détail |
| --- | --- | --- |
| Enseignants | ${t(globaux.enseignants)} | noms tunisiens, 1 à 2 classes chacun |
| Classes (codes de parrainage) | ${t(globaux.codes)} | 3ᵉ / 4ᵉ / 5ᵉ année mélangées |
| Élèves | ${t(globaux.eleves)} | 10 par enseignant, **chacun voyant ${t(catalogue.fables_min)} fables** |
| Fables publiées | ${t(globaux.fables)} | **${t(catalogue.fables_min)} par enseignant** (les 10 fables du corpus, recopiées pour chacun) |
| Exercices publiés | ${t(globaux.exercices)} | 8 types × ${t(globaux.fables)} fables |
| Blocs de parcours | ${t(globaux.blocs)} | 12 par fable (texte, image, vidéo, exercices) |
| Tentatives | ${t(globaux.tentatives)} | étalées sur 45 jours, ${t((Number(globaux.tentatives) / Math.max(1, globaux.eleves)).toFixed(1))} par élève |
| À corriger à la main | ${t(globaux.en_attente)} | score NULL (H5P sans validation auto) |

## Modèle de génération

Tirage pseudo-aléatoire **à graine fixe** (\`mulberry32\`) + loi normale bornée par
niveau scolaire : deux exécutions donnent les mêmes ordres de grandeur, donc les
chiffres sont comparables entre la préproduction et la production.

| Niveau | Aptitude moyenne visée | Écart-type |
| --- | --- | --- |
| 3ᵉ année (ex-CE2) | 0,62 | 0,16 |
| 4ᵉ année (ex-CM1) | 0,70 | 0,14 |
| 5ᵉ année (ex-CM2) | 0,78 | 0,12 |

Comportements réalistes reproduits, calqués sur le moteur (\`src/lib/exercices.ts\`) :

* chaque élève a **un avancement différent** : il a terminé plusieurs fables, en a
  **une en cours** (seule la moitié de ses exercices faits), et n'a pas encore
  ouvert les suivantes — le nombre de fables abordées dépend du niveau
  (3ᵉ année : 3–6, 4ᵉ : 4–8, 5ᵉ : 6–10) ;
* les tentatives couvrent **45 jours** et **glissent avec l'ordre de travail**
  (la fable n° 1 est ancienne, la dernière fraîche), pour que le graphique
  « 14 derniers jours » ait une courbe au lieu d'être plat ou vide ;
* un élève peut **échouer puis recommencer** : jusqu'à 3 tentatives par exercice,
  chacune quelques minutes après la précédente, avec un taux de réussite qui monte
  à chaque essai (+15 points, +18 pour la question ouverte). Ce n'est pas un détail
  de remplissage : l'app ne compte une fable « terminée » que si **chaque exercice
  a au moins une tentative correcte**. Une seule tentative par exercice laisserait
  donc le tableau de bord élève à « 0 fable terminée » — ni badge, ni reprise ;
* l'aptitude augmente légèrement à chaque fable travaillée (+1,2 point) :
  l'entraînement laisse une trace dans les statistiques ;
* \`video_interactive\` est noté **par paliers** (deux arrêts → 0, ½ ou 1 point) ;
* les scores sont **arrondis au quart de point**, comme dans l'UI de correction ;
* l'activité H5P sans validation automatique part en file d'attente, mais on n'en
  laisse **en attente qu'une sur dix** (\`score IS NULL\`) : la file doit exister,
  mais un exercice non noté ne compte jamais « réussi » et bloquerait la moitié du
  corpus (5 fables du corpus sur 10 n'ont pas de validation automatique) ;
* \`corrige_le\` n'est renseigné que pour les tentatives déjà notées.

## Résultats par niveau (agrégats SQL)

${table(
  ["Niveau", "Élèves", "Tentatives", "Points gagnés", "Taux de réussite"],
  parNiveau.map((r) => [
    libelleNiveau(r.niveau),
    r.eleves,
    r.tentatives,
    r.points_pct + " %",
    r.reussite_pct + " %",
  ])
)}

La progression 3ᵉ → 4ᵉ → 5ᵉ année est celle attendue : c'est le signal que les
moyennes ne mélangent pas les cohorts et que le regroupement par étiquette de
classe fonctionne.

## Résultats par type d'exercice (du plus dur au plus facile)

${table(
  ["Type", "Tentatives", "Réussite", "Points gagnés", "Durée moyenne"],
  parType.map((r) => [
    "`" + r.type + "`",
    r.tentatives,
    r.reussite_pct + " %",
    r.points_pct + " %",
    r.secondes_moy + " s",
  ])
)}

**Lecture.** Les dernières lignes désignent les exercices sur lesquels un
enseignant devrait insister en classe. \`video_interactive\` et les exercices à
notation partielle paraissent plus durs qu'ils ne le sont : leur score est
**fragmenté** (0, ½ ou 1) alors qu'un QCM est binaire — la colonne « points
gagnés » lisse mieux la difficulté réelle que la colonne « réussite ».

## Les ${t(enseignants.length)} enseignants, vus par l'API

\`GET /api/enseignant/stats/synthese\`, en se connectant réellement en tant que
chacun : ce sont donc **exactement** les chiffres affichés dans le tableau de bord.

${table(
  ["Enseignant", "Classes", "Niveaux", "Fables au catalogue", "Exercices", "Élèves", "Tentatives", "Score moyen", "Réussite"],
  api.map((a) => [
    a.nom,
    a.codes,
    String(a.niveaux)
      .split("/")
      .map((j) => libelleNiveau(j))
      .join(" / "),
    a.nbFablesPubliees,
    a.nbExercices,
    a.nbEleves,
    a.nbTentatives,
    a.scoreMoyenPct != null ? a.scoreMoyenPct + " %" : a.erreur,
    a.tauxReussite != null ? a.tauxReussite + " %" : "—",
  ])
)}

Sur ${t(enseignants.length)} connexions API, ${t(api.filter((a) => a.statut === 200).length)}
synthèses renvoyées en HTTP 200.

## Ce que trouve un élève dans son menu

Un élève ne voit que les fables publiées **de son enseignant** dont le code de
classe est ciblé — c'est une règle du produit (\`fablesPourEleve\` filtre sur
\`enseignant_id\`), pas une limite technique. Avec la cohorte actuelle :

| | |
|---|---|
| Fables visibles par élève | **${t(catalogue.fables_min)}** (${t(fablesParMaitre[0]?.trois_premieres)}…) |
| Exercices par fable | ${t(parType.length)} (les 8 types du moteur) |
| Tentatives par élève | ${t((Number(globaux.tentatives) / Math.max(1, globaux.eleves)).toFixed(1))} en moyenne |
| Fables abordées par élève | ${t(etats.moyenne_abordees)} sur ${t(catalogue.fables_min)} |
| **Fables « terminées » par élève** | **${t(etats.moyenne_terminees)}** (${t(etats.fables_terminees)} au total) |
| Élèves sans fable terminée | ${t(etats.eleves_sans_terminee)} sur ${t(etats.eleves)} — les plus faibles, encore en cours |

Trois états coexistent dans le menu, et c'est voulu : fable **terminée** (badge
vert), fable **en cours** (progression partielle), fable **non commencée**. Un
catalogue uniforme ne montrerait rien. La colonne « terminées » ci-dessus est
comptée **avec la règle de l'app**, pas avec la nôtre : ${t(etats.fables_terminees)}
fables réellement achevées sur ${t(globaux.eleves)} élèves.

## Classement des élèves

**Cinq premiers sur ${t(classement.length)} :**

${table(
  ["Élève", "Niveau", "Enseignant", "Tentatives", "Points gagnés"],
  classement.slice(0, 5).map((r) => [r.pseudo, libelleNiveau(r.niveau), r.enseignant, r.tentatives, r.points_pct + " %"])
)}

**Cinq derniers :**

${table(
  ["Élève", "Niveau", "Enseignant", "Tentatives", "Points gagnés"],
  classement.slice(-5).map((r) => [r.pseudo, libelleNiveau(r.niveau), r.enseignant, r.tentatives, r.points_pct + " %"])
)}

L'écart entre le premier et le dernier (${t(classement[0]?.points_pct)} % contre
${t(classement.at(-1)?.points_pct)} %) est volontaire : une classe homogène ne
montre rien. La page \`/enseignant/eleves/[id]\` détaille chaque profil.

## Un visuel par fable

Dix fables, dix illustrations. Le nom du fichier est **dérivé du titre** dans le corpus
(\`slugDe\`, \`scripts/donnees-fablio.mjs\`) et chaque image est décrite par la scène
qu'elle peint (\`SCENES\`), reprise en texte alternatif et en légende du bloc \`image\` du
parcours : une photo qui raconterait une autre fable se voit donc à l'œil. Le contrôle est
**binaire**, pas textuel — deux noms différents peuvent désigner les mêmes octets.

${tableVisuels}

Quatre garde-fous tiennent ensemble : \`validerCohorte()\` (fichier présent, empreinte md5
unique), l'assertion qui suit le \`COMMIT\` du seed (\`count(distinct image_url)\` ≥
\`count(distinct titre)\` en base — la colonne « Variantes » ci-dessus),
\`scripts/verifier-cohorte.mjs\` (alignement \`blocs_fable\` ↔ \`fables.image_url\`) et la
section 23 de \`tests/e2e-fablio.mjs\` (octets réellement servis). \`npm run visuels\`
rappelle la géométrie du corpus (1000×545, JPEG, ≤ 200 ko) et signale une copie.

## Voir l'application avec ces données

* **Enseignant** — page \`/connexion\`, un e-mail de la table ci-dessus, mot de passe
  \`demo1234\`. Tableau de bord, statistiques par fable, éditeur de parcours, export CSV.
* **Élève** — page \`/connexion\`, onglet élève : pseudo (ex. \`${t(classement[0]?.pseudo)}\`),
  code de classe de la table ci-dessus, code secret \`1234\`.

## Vérification automatique

\`node scripts/verifier-cohorte.mjs\` contrôle, **par l'API réelle** et pour
 chacune des ${t(globaux.fables)} fables :

1. connexion enseignant ;
2. dépublication puis **republication** de **ses ${t(catalogue.fables_min)} fables** via
   \`PUT /api/enseignant/fables/[id]\` — c'est ce chemin qui déclenche
   \`validerFablePourPublication\` (blocs visibles, contenu strict, exercices publiés) ;
3. les trois routes de statistiques (\`synthese\`, \`fables/[id]\`, \`eleves\`) ;
4. l'export CSV des résultats ;
5. la visibilité côté élève (\`/api/eleve/fables\` : ${t(catalogue.fables_min)} fables,
   8 exercices chacune) et le rendu de la page de lecture \`/eleve/fables/[id]\`.

> ⚠️ Ces chiffres sont une **maquette de données**, pas une mesure. Ils ne doivent
> jamais être présentés comme des résultats d'élèves réels.

`;

fs.mkdirSync(path.dirname(SORTIE), { recursive: true });
fs.writeFileSync(SORTIE, md, "utf8");
console.log(`✓ ${path.relative(process.cwd(), SORTIE)} écrit (${md.length} octets)`);
console.log(
  `  ${enseignants.length} enseignants · ${globaux.eleves} élèves · ${globaux.tentatives} tentatives · ` +
    `${parType.length} types d'exercices · ${classement.length} élèves classés`
);
console.log(`  API : ${api.filter((a) => a.statut === 200).length}/${api.length} synthèses récupérées`);
await client.end();
