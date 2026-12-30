// ---------------------------------------------------------------------------
// PEUPLEMENT COMPLET — Fablio
//   • 10 enseignants, leurs codes de classe
//   • CHACUN possède les 10 fables, chacune avec les 8 types d'exercices
//     (100 fables · 800 exercices · 1200 blocs) — un compte enseignant montre
//     donc un catalogue riche, pas une ligne unique
//   • 100 élèves (10 par enseignant) répartis en 3ᵉ / 4ᵉ / 5ᵉ année, qui voient eux
//     aussi les 10 fables
//   • des résultats simulés en **progression** : chaque élève a terminé
//     plusieurs fables, en a une en cours, et n'a pas encore ouvert les autres
//
// Usage :
//   node scripts/seed-complet.mjs                # validation + simulation, 0 écriture
//   node scripts/seed-complet.mjs --executer     # insérer la cohorte
//   node scripts/seed-complet.mjs --forcer       # supprimer puis réinsérer
//   node scripts/seed-complet.mjs --supprimer    # retirer la cohorte et ses données
//   node scripts/seed-complet.mjs --rapport      # état chiffré de la base
//
// Pourquoi les fables sont dupliquées par enseignant plutôt que partagées :
// `fablesPourEleve` (src/lib/queries.ts) filtre sur `fables.enseignant_id =
// eleve.enseignant_id`. Le cloisonnement entre maîtres est une règle du produit,
// vérifiée par la suite E2E — pas une limitation à contourner. Un élève ne voit
// donc que le catalogue de SON enseignant : pour remplir le menu des élèves, il
// faut d'abord remplir celui des enseignants. Chaque maître possède sa propre
// copie de chaque fable, comme deux instituteurs qui préparent la même leçon.
//
// Quatre garanties de conception :
//   1. IDEMPOTENT — marqueur (domaine d'e-mail dédié) : on rejoue, on force, on
//      supprime, sans jamais toucher aux données d'un vrai utilisateur.
//   2. CONFORME AU MOTEUR — chaque payload passe par `validerPayload` et chaque
//      bloc par `validerContenuBloc({strict:true})`, chargés depuis les VRAIS
//      modules TypeScript (scripts/contrat-fablio.mjs). Une fable insérée ici
//      satisfait donc `validerFablePourPublication`.
//   3. DÉTERMINISTE — graine fixe : deux environnements produisent les mêmes
//      ordres de grandeur, donc des chiffres comparables.
//   4. RAPIDE — insertions **groupées** (multi-row) : sans cela, ~10 000 allers-
//      retours TLS vers Neon dépasseraient largement le temps de build.
//
// ⚠ Écrit dans la base pointée par DATABASE_URL.
// ---------------------------------------------------------------------------

import "dotenv/config";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";
import pg from "pg";
import { chargerContrat } from "./contrat-fablio.mjs";
import { ENSEIGNANTS, FABLES, PRENOMS, PROFILS } from "./donnees-fablio.mjs";
import { codeNiveau, SQL_NIVEAU, libelleNiveau } from "./niveaux.mjs";

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// `--forcer` seul = SIMULATION de la reconstruction ; `--forcer --executer` = VRAIE
// reconstruction. Mélanger les deux serait un `rm -rf` déguisé en option de style.
const EXECUTER = process.argv.includes("--executer");
const FORCER = process.argv.includes("--forcer");
const SUPPRIMER = process.argv.includes("--supprimer");
const RAPPORT = process.argv.includes("--rapport");

const DOMAINE_MARQUEUR = "@fablio-demo.edu";
const PIN_ELEVES = "1234";
const MOT_DE_PASSE = "demo1234";
const ELEVES_PAR_ENSEIGNANT = 10;
const JOURS_HISTORIQUE = 45;
/** Nombre de lignes par INSERT multi-row (limite PostgreSQL : 65 535 paramètres). */
const TAILLE_LOT = 120;

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("✗ DATABASE_URL manquante (fichier .env ou environnement).");
  process.exit(1);
}

// ----- Générateur pseudo-aléatoire déterministe (mulberry32) ----------------
let graine = 0x9e3779b9;
function alea() {
  graine |= 0;
  graine = (graine + 0x6d2b79f5) | 0;
  let t = Math.imul(graine ^ (graine >>> 15), 1 | graine);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const entre = (a, b) => a + Math.floor(alea() * (b - a + 1));
/** Tirage quasi-normal, borné : les notes d'une classe ne sont jamais uniformes. */
const normale = (moyenne, ecart, min = 0, max = 1) => {
  const u = Math.max(1e-9, alea());
  const v = alea();
  const z = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  return Math.min(max, Math.max(min, moyenne + z * ecart));
};
const arrondi4 = (n) => Math.round(n * 4) / 4;

const slug = (t) =>
  t
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Combien de fables un élève a-t-il abordées, selon son niveau. */
const FABLES_ABORDEES = { "3e": [3, 6], "4e": [4, 8], "5e": [6, 10] };

// ---------------------------------------------------------------------------
// Barèmes, consignes, feedbacks — cohérents avec ce que l'UI affiche
// ---------------------------------------------------------------------------
const CONSIGNES = {
  qcm: "Choisis la ou les bonnes réponses à propos de « {fable} ».",
  vrai_faux: "L'affirmation est-elle vraie ou fausse ?",
  texte_trous: "Complète le passage de la fable avec les mots manquants.",
  ordre: "Remets les événements de l'histoire dans le bon ordre.",
  association: "Relie chaque élément de la colonne de gauche à son partenaire.",
  question_ouverte: "Réponds en une phrase courte, avec les mots de la fable.",
  video_interactive: "Regarde la vidéo : la lecture s'arrête pour te poser une question.",
  h5p: "Réalise l'activité interactive, puis valide.",
};
const POINTS = {
  qcm: 10,
  vrai_faux: 5,
  texte_trous: 15,
  ordre: 12,
  association: 12,
  question_ouverte: 10,
  video_interactive: 8,
  h5p: 10,
};
const FEEDBACK = {
  qcm: { ok: "Bravo, tu as bien compris l'histoire !", non: "Relis la fable : la réponse est dans le texte." },
  vrai_faux: { ok: "Exact !", non: "Pas tout à fait — retourne voir le passage concerné." },
  texte_trous: { ok: "Parfait, les mots sont les bons.", non: "Attention à l'orthographe et au sens de la phrase." },
  ordre: { ok: "L'histoire est dans le bon ordre.", non: "Demande-toi ce qui arrive en premier." },
  association: { ok: "Très bien joué !", non: "Certaines paires ne correspondent pas." },
  question_ouverte: { ok: "Belle réponse, claire et juste.", non: "Réponds en t'appuyant sur le texte." },
  video_interactive: { ok: "Tu as suivi la vidéo attentivement.", non: "Revois le moment de la vidéo concerné." },
  h5p: { ok: "Activité terminée, bravo !", non: "Retente l'activité pour améliorer ton score." },
};
const REPONSE_EXEMPLE = {
  qcm: [0],
  vrai_faux: true,
  texte_trous: ["Cigale", "chanté", "froids"],
  ordre: [0, 1, 2, 3, 4],
  association: [0, 1, 2, 3],
  question_ouverte: "L'élève répond avec ses propres mots, en citant la fable.",
  video_interactive: [0, 0],
  h5p: { scoreDeclare: 80 },
};
const ORDRE_TYPES = [
  "qcm",
  "vrai_faux",
  "texte_trous",
  "video_interactive",
  "ordre",
  "association",
  "question_ouverte",
  "h5p",
];

// ---------------------------------------------------------------------------
// Parcours par blocs — ordre contigu 0..n-1, invariant vérifié par le moteur
// ---------------------------------------------------------------------------
function construireBlocs(fable, idsExercices) {
  const blocs = [];
  const pousser = (type, titre, contenu, exerciceId = null) =>
    blocs.push({ type, titre, contenu, exerciceId, ordre: blocs.length });

  pousser("texte", fable.titre, { markdown: fable.texte });
  pousser("image", "Observe l'illustration", {
    source: "url",
    url: fable.visuel,
    // La légende décrit la scène peinte : si l'image est celle d'une autre fable,
    // l'incohérence saute aux yeux (et sous un lecteur d'écran).
    alt: fable.scene || `Illustration de « ${fable.titre} »`,
    legende: fable.scene || `« ${fable.titre} » — illustration.`,
  });
  pousser("exercice", "Comprendre l'histoire", {}, idsExercices.qcm);
  pousser("exercice", "Vrai ou faux", {}, idsExercices.vrai_faux);
  pousser("exercice", "Retrouve les mots", {}, idsExercices.texte_trous);
  pousser("video", "La vidéo de la fable", {
    source: "fichier",
    url: fable.video,
    titre: `Vidéo — ${fable.titre}`,
    description: "Exemple CC0 (à remplacer par votre vidéo de classe).",
  });
  pousser("exercice", "Regarde et réponds", {}, idsExercices.video_interactive);
  pousser("exercice", "Remets les événements dans l'ordre", {}, idsExercices.ordre);
  pousser("exercice", "Relie chaque personnage à son trait", {}, idsExercices.association);
  pousser("texte", "La morale", { markdown: `**Morale.** ${fable.morale}` });
  pousser("exercice", "À toi de répondre", {}, idsExercices.question_ouverte);
  pousser("exercice", "Activité H5P", {}, idsExercices.h5p);
  return blocs;
}

// ---------------------------------------------------------------------------
// Insertion groupée
// ---------------------------------------------------------------------------
/**
 * INSERT multi-lignes, par lots. Une seule requête pour 120 lignes au lieu de
 * 120 requêtes : sur une base distante (Neon), la différence se compte en
 * minutes, et elle tient dans le temps de build.
 *
 * Une colonne se donne soit par son nom (`"titre"`), soit par
 * `{ nom: "payload", json: true }` pour une colonne jsonb. L'encodage JSON doit
 * être **déclaré, pas deviné** : `typeof true === "boolean"`, et le pilote envoie
 * un booléen en `t`/`f` — qui n'est pas du JSON valide. Deviner la forme de la
 * valeur casse donc silencieusement la première colonne jsonb booléenne
 * (`tentatives.reponse` d'un vrai/faux), et elle casse en base, pas ici.
 *
 * @param {import("pg").Client} client
 * @param {string} table
 * @param {(string | { nom: string, json?: boolean })[]} colonnes
 * @param {any[][]} lignes
 * @param {string} [retournant] colonne RETURNING (ex. "id")
 * @returns {Promise<any[]>} les valeurs retournées, dans l'ordre des lignes
 */
async function insererEnMasse(client, table, colonnesSpec, lignes, retournant) {
  const noms = colonnesSpec.map((c) => (typeof c === "string" ? c : c.nom));
  const estJson = colonnesSpec.map((c) => typeof c !== "string" && c.json === true);
  const parLigne = noms.length;
  if (TAILLE_LOT * parLigne > 65_000) {
    throw new Error(`Lot trop grand pour ${table} (${TAILLE_LOT} × ${parLigne} paramètres)`);
  }
  const rendu = [];
  for (let debut = 0; debut < lignes.length; debut += TAILLE_LOT) {
    const lot = lignes.slice(debut, debut + TAILLE_LOT);
    const valeurs = [];
    const params = [];
    lot.forEach((ligne, i) => {
      const offsets = noms.map((_, j) => `$${i * parLigne + j + 1}`);
      valeurs.push(`(${offsets.join(",")})`);
      ligne.forEach((valeur, j) => {
        if (estJson[j]) {
          params.push(valeur === null || valeur === undefined ? null : JSON.stringify(valeur));
        } else if (Array.isArray(valeur) || (valeur && typeof valeur === "object" && !(valeur instanceof Date))) {
          params.push(JSON.stringify(valeur)); // jsonb non déclaré : au moins ce n'est pas un scalaire
        } else {
          params.push(valeur);
        }
      });
    });
    const sql = `INSERT INTO ${table} (${noms.join(",")}) VALUES ${valeurs.join(",")}` + (retournant ? ` RETURNING ${retournant}` : "");
    let r;
    try {
      r = await client.query(sql, params);
    } catch (e) {
      // Sans ce contexte, l'erreur PostgreSQL (« invalid input syntax for type
      // json ») ne dit pas sur quelle colonne ni avec quelle valeur.
      const plat = params.slice(0, 11).map((v) => `${v === null ? "NULL" : typeof v}:${String(v).slice(0, 40)}`);
      throw new Error(`INSERT ${table} (${noms.join(",")}) — ${e.message}\n    1ers paramètres : ${plat.join(" | ")}`);
    }
    if (retournant) rendu.push(...r.rows.map((x) => x[retournant]));
  }
  return rendu;
}

// ---------------------------------------------------------------------------
// Validation préalable : la cohorte doit être admissible par le moteur lui-même
// ---------------------------------------------------------------------------
async function validerCohorte() {
  const { validerPayload, validerContenuBloc, TYPES_EXERCICES } = await chargerContrat();
  const anomalies = [];
  const VISUELS_VUS = new Set();

  for (const fable of FABLES) {
    for (const type of ORDRE_TYPES) {
      if (!TYPES_EXERCICES.includes(type)) {
        anomalies.push(`type inconnu du moteur : ${type}`);
        continue;
      }
      const payload = fable.exos[type];
      if (!payload) {
        anomalies.push(`${fable.titre} : payload ${type} absent`);
        continue;
      }
      const erreur = validerPayload(type, payload);
      if (erreur) anomalies.push(`${fable.titre} / ${type} : ${erreur}`);
    }

    // Blocs : ids factices, seul le contenu est validé (strict = règles de publication).
    const ids = Object.fromEntries(ORDRE_TYPES.map((t) => [t, crypto.randomUUID()]));
    for (const b of construireBlocs(fable, ids)) {
      if (b.type === "exercice") continue; // contenu vide, la référence vit dans exercice_id
      const erreur = validerContenuBloc(b.type, b.contenu, { strict: true });
      if (erreur) anomalies.push(`${fable.titre} / bloc ${b.type} : ${erreur}`);
    }

    if (!["facile", "moyen", "difficile"].includes(fable.difficulte)) {
      anomalies.push(`${fable.titre} : difficulté « ${fable.difficulte} » hors enum`);
    }

    // Une fable sans sa propre illustration est une anomalie de contenu, pas un
    // détail : l'enfant juge la fable d'abord par l'image. Le nom est dérivé du
    // titre dans donnees-fablio.mjs, donc ici on ne peut plus que constater.
    if (!fable.scene) {
      anomalies.push(`${fable.titre} : aucune description de scène (SCENES incomplet)`);
    }
    if (!fable.visuel?.startsWith("/images/fables/")) {
      anomalies.push(`${fable.titre} : visuel hors du corpus local (${fable.visuel})`);
    } else if (!VISUELS_VUS.has(fable.visuel)) {
      VISUELS_VUS.add(fable.visuel);
      if (!fs.existsSync(path.join(RACINE, "public", fable.visuel))) {
        anomalies.push(`${fable.titre} : fichier d'image absent public${fable.visuel}`);
      }
    }
  }

  // Deux fables, la même image ? Interdit, même sous des noms de fichiers différents.
  const empreintes = new Map();
  for (const urlVisuel of VISUELS_VUS) {
    const fichier = path.join(RACINE, "public", urlVisuel);
    if (!fs.existsSync(fichier)) continue;
    const somme = crypto.createHash("md5").update(fs.readFileSync(fichier)).digest("hex");
    if (empreintes.has(somme)) {
      anomalies.push(`illustrations identiques : ${urlVisuel} = ${empreintes.get(somme)}`);
    } else empreintes.set(somme, urlVisuel);
  }

  console.log(
    `Validation moteur : ${FABLES.length} fables × ${ORDRE_TYPES.length} types ` +
      `(${FABLES.length * ORDRE_TYPES.length} payloads) + ${FABLES.length * 12} blocs ` +
      `+ ${VISUELS_VUS.size} illustrations`
  );
  if (anomalies.length) {
    console.error(`\n✗ ${anomalies.length} anomalie(s) rejetée(s) par le moteur :`);
    for (const a of anomalies.slice(0, 25)) console.error(`   • ${a}`);
    if (anomalies.length > 25) console.error(`   … ${anomalies.length - 25} autres`);
    process.exit(1);
  }
  console.log("✓ Payloads conformes aux contrats du moteur, et une illustration unique par fable.");
}

// ---------------------------------------------------------------------------
// Rapport d'état
// ---------------------------------------------------------------------------
async function rapport(client) {
  const r = await client.query(`
    SELECT
      (SELECT count(*) FROM enseignants) AS enseignants,
      (SELECT count(*) FROM eleves) AS eleves,
      (SELECT count(*) FROM fables WHERE publie) AS fables_publiees,
      (SELECT count(*) FROM fables) AS fables,
      (SELECT count(*) FROM exercices) AS exercices,
      (SELECT count(*) FROM blocs_fable) AS blocs,
      (SELECT count(*) FROM tentatives) AS tentatives,
      (SELECT count(*) FROM tentatives WHERE score IS NULL) AS a_corriger
  `);
  console.table(r.rows[0]);
  // Pas de colonne eleves.niveau dans le schéma : le niveau se lit dans
  // l'étiquette de la classe ('3eA' -> '3e'). L'ancienne dérivation par
  // left(etiquette, 3) est abandonnée : elle dépendait de la longueur du jeton.
  const n = await client.query(`
    SELECT ${SQL_NIVEAU} AS niveau,
           count(DISTINCT e.id)::int AS eleves,
           count(t.id)::int AS tentatives,
           round((100.0 * sum(t.score) FILTER (WHERE t.score IS NOT NULL)
                 / nullif(sum(t.max_score) FILTER (WHERE t.score IS NOT NULL), 0))::numeric, 1) AS points_pct,
           count(*) FILTER (WHERE t.score IS NULL)::int AS a_corriger
      FROM eleves e
      LEFT JOIN codes_parrainage c ON c.id = e.code_id
      LEFT JOIN tentatives t ON t.eleve_id = e.id
     GROUP BY 1 ORDER BY 1
  `);
  console.table(n.rows);
  const types = await client.query(`
    SELECT x.type, count(t.id)::int AS tentatives,
           round((100.0 * count(*) FILTER (WHERE t.est_correct)
                 / nullif(count(*) FILTER (WHERE t.est_correct IS NOT NULL), 0))::numeric, 1) AS reussite_pct
      FROM exercices x LEFT JOIN tentatives t ON t.exercice_id = x.id
     GROUP BY x.type ORDER BY reussite_pct ASC NULLS LAST
  `);
  console.table(types.rows);
  // Répartition des élèves par nombre de fables commencées — c'est ce qui rend le
  // menu élève intéressant, donc ce qui doit se vérifier.
  const etalement = await client.query(`
    SELECT nb_fables, count(*)::int AS eleves FROM (
      SELECT e.id, count(DISTINCT t.fable_id)::int AS nb_fables
        FROM eleves e JOIN enseignants en ON en.id = e.enseignant_id
        LEFT JOIN tentatives t ON t.eleve_id = e.id
       WHERE en.email LIKE '%${DOMAINE_MARQUEUR}'
       GROUP BY e.id
    ) x GROUP BY nb_fables ORDER BY nb_fables
  `);
  console.table(etalement.rows);
  const catalogue = await client.query(`
    SELECT count(*)::int AS enseignants, min(n) AS fables_min, max(n) AS fables_max, round(avg(n),1) AS fables_moy
      FROM (SELECT enseignant_id, count(*)::int AS n FROM fables
             WHERE enseignant_id IN (SELECT id FROM enseignants WHERE email LIKE $1)
             GROUP BY enseignant_id) y
  `, [`%${DOMAINE_MARQUEUR}`]);
  console.table(catalogue.rows[0]);
}

// ---------------------------------------------------------------------------
// Écriture
// ---------------------------------------------------------------------------
async function principal() {
  const client = new pg.Client({
    connectionString: url,
    ssl: /sslmode=require/.test(url) ? { rejectUnauthorized: false } : undefined,
  });
  await client.connect();

  const marquee = `%${DOMAINE_MARQUEUR}`;

  async function supprimerCohorte() {
    const avant = await client.query(`SELECT count(*)::int n FROM enseignants WHERE email LIKE $1`, [marquee]);
    const n = avant.rows[0].n;
    if (n === 0) {
      console.log("ℹ Aucune cohorte de démonstration (marqueur " + DOMAINE_MARQUEUR + ").");
      return 0;
    }
    // ON DELETE CASCADE : fables, exercices, blocs, élèves, codes, tentatives.
    await client.query(`DELETE FROM enseignants WHERE email LIKE $1`, [marquee]);
    console.log(`✓ Cohorte supprimée : ${n} enseignant(s) et toutes leurs données en cascade.`);
    return n;
  }

  if (SUPPRIMER) {
    await supprimerCohorte();
    await client.end();
    return;
  }
  if (RAPPORT) {
    await rapport(client);
    await client.end();
    return;
  }

  await validerCohorte();

  const deja = await client.query(`SELECT count(*)::int n FROM enseignants WHERE email LIKE $1`, [marquee]);
  if (deja.rows[0].n > 0 && !FORCER) {
    console.log(
      `ℹ Cohorte déjà présente (${deja.rows[0].n} enseignants) — rien n'est fait.\n` +
        `  --forcer pour reconstruire, --supprimer pour retirer.`
    );
    await client.end();
    return;
  }
  if (deja.rows[0].n > 0 && FORCER) {
    if (EXECUTER) await supprimerCohorte();
    else console.log("→ (simulation) --forcer supprimerait puis recréerait la cohorte.");
  }

  const hashEnseignant = await bcrypt.hash(MOT_DE_PASSE, 10);
  const hashPin = await bcrypt.hash(PIN_ELEVES, 10);

  // RÉFÉRENCE DE TEMPS = l'horloge de la BASE, pas celle de la machine.
  // Les tentatives doivent tomber dans la fenêtre « 14 derniers jours » que
  // l'application calcule avec now() côté PostgreSQL.
  const horloge = await client.query(
    "select now()::timestamptz as maintenant, current_setting('server_version') as version"
  );
  const MAINTENANT = new Date(horloge.rows[0].maintenant).getTime();
  console.log(`  Horloge de référence (PostgreSQL ${horloge.rows[0].version}) : ${new Date(MAINTENANT).toISOString()}`);

  const nb = {
    enseignants: 0,
    codes: 0,
    eleves: 0,
    fables: 0,
    exercices: 0,
    blocs: 0,
    tentatives: 0,
    attente: 0,
  };
  const bilan = {};
  const catalogue = [];

  if (EXECUTER) await client.query("BEGIN");

  for (const [i, prof] of ENSEIGNANTS.entries()) {
    const [prenom, ...reste] = slug(prof.nom).split("-");
    const email = `${prenom}.${reste.join("-") || "prof"}.${i + 1}${DOMAINE_MARQUEUR}`;
    const enseignantId = crypto.randomUUID();

    // ---- codes de classe ----
    const codes = prof.classes.map((etiquette) => ({
      id: crypto.randomUUID(),
      etiquette,
      code: `${etiquette.toUpperCase()}-D${i + 1}`,
      niveau: codeNiveau(etiquette),
    }));

    // ---- 10 fables, chacune avec ses 8 exercices et ses 12 blocs ----
    const lignesFables = [];
    const idsFables = [];
    const lignesExercices = [];
    const idsExercicesParFable = [];
    const lignesBlocs = [];

    for (const [numeroFable, fable] of FABLES.entries()) {
      const fableId = crypto.randomUUID();
      idsFables.push(fableId);
      // Fable datée dans le passé récent : l'ordre d'ancienneté suit l'ordre du
      // corpus, donc le parcours « dans l'ordre de la liste » est crédible.
      const jours = (FABLES.length - numeroFable) * 3;
      lignesFables.push([
        fableId,
        enseignantId,
        fable.titre,
        fable.texte,
        fable.morale,
        fable.visuel,
        "",
        fable.video,
        fable.difficulte,
        true,
        codes.map((c) => c.id), // toutes les classes du maître => aucun élève exclu
        new Date(MAINTENANT - jours * 86_400_000),
      ]);

      const ids = {};
      for (const [o, type] of ORDRE_TYPES.entries()) {
        const exerciceId = crypto.randomUUID();
        ids[type] = exerciceId;
        lignesExercices.push([
          exerciceId,
          fableId,
          type,
          CONSIGNES[type].replace("{fable}", fable.titre),
          fable.exos[type],
          POINTS[type],
          FEEDBACK[type].ok,
          FEEDBACK[type].non,
          o,
          true,
          type === "question_ouverte" ? 1 : type === "h5p" ? null : entre(2, 3),
        ]);
        nb.exercices++;
      }
      idsExercicesParFable.push(ids);

      for (const b of construireBlocs(fable, ids)) {
        lignesBlocs.push([
          fableId,
          b.type,
          b.ordre,
          b.titre,
          b.contenu,
          b.exerciceId,
          true,
        ]);
        nb.blocs++;
      }
      nb.fables++;
    }

    // ---- élèves ----
    const eleves = [];
    for (let k = 0; k < ELEVES_PAR_ENSEIGNANT; k++) {
      const base = PRENOMS[(i * 7 + k) % PRENOMS.length];
      const classe = codes[k % codes.length];
      eleves.push({
        id: crypto.randomUUID(),
        pseudo: `${slug(base)}${k + 1}`,
        niveau: classe.niveau,
        codeId: classe.id,
      });
      nb.eleves++;
    }

    // ---- résultats simulés, en progression ----
    const lignesTentatives = [];
    let fablesAbordéesEnseignant = 0;
    let nbFablesTerminees = 0;
    for (const eleve of eleves) {
      const p = PROFILS[eleve.niveau];
      // Aptitude propre à l'élève, tirée autour de la moyenne du niveau.
      const aptitude = normale(p.moyenne, p.ecart * 1.6, 0.15, 0.99);
      // Un élève avance fable après fable : il en a terminé quelques-unes, en a
      // une en cours, et n'a pas ouvert les suivantes. C'est ce qui rend le
      // menu élève vivant (badge « terminé », barre à moitié pleine, vide).
      const [minF, maxF] = FABLES_ABORDEES[eleve.niveau] || [3, 7];
      const abordees = Math.min(FABLES.length, entre(minF, maxF));
      bilan[eleve.niveau] ??= { eleves: 0, tentatives: 0, score: 0, max: 0, fables: 0 };
      bilan[eleve.niveau].eleves++;
      bilan[eleve.niveau].fables += abordees;
      fablesAbordéesEnseignant += abordees;

      for (let f = 0; f < abordees; f++) {
        const enCours = f === abordees - 1; // la dernière attaquée n'est pas finie
        const ids = idsExercicesParFable[f];
        const fable = FABLES[f];

        // Progresse légèrement au fil des fables : l'entraînement compte.
        const gout = Math.min(0.99, aptitude + f * 0.012);

        // CALENDRIER. `f` est l'ordre de travail, donc « il y a combien de jours »
        // décroît : la fable 0 est ancienne, la dernière est fraîche. Sans ce
        // glissement, toutes les tentatives tombent dans un même créneau et le
        // graphique « 14 derniers jours » de l'enseignant sort plat ou vide.
        const pas = JOURS_HISTORIQUE / abordees;
        const ilYA = Math.max(0, Math.min(JOURS_HISTORIQUE, JOURS_HISTORIQUE - f * pas + (alea() - 0.5) * pas));

        let tentes = 0;
        let maitrises = 0;

        for (const type of ORDRE_TYPES) {
          // Fable finie : l'élève a attaqué presque tous les exercices. Fable en
          // cours : à peine la moitié, ce qui produit une barre partielle au lieu
          // d'un catalogue uniforme.
          const aFait = enCours ? alea() < 0.45 : alea() < 0.94;
          if (!aFait) continue;
          tentes++;
          const maxPts = POINTS[type];

          // UN ÉLÈVE QUI SE TROMPE RECOMMENCE. C'est le point délicat : l'app ne
          // compte une fable « terminée » que si CHAQUE exercice a au moins une
          // tentative correcte (src/lib/eleve/tableau-de-bord.ts:191). Une seule
          // tentative par exercice laisse donc le tableau de bord élève à
          // « 0 fable terminée » : pas de badge, pas d'écran de reprise. On tire
          // jusqu'à 3 essais, le taux de réussite progressant à chaque essai.
          //
          // Deux cas où le moteur laisse la correction à l'enseignant (score
          // NULL) : H5P sans validation automatique. On n'en garde en attente
          // qu'une sur dix — la file « à corriger » doit exister, mais sans score
          // un exercice ne compte jamais « réussi » et bloquerait toutes les
          // fables concernées (5 des 10 du corpus).
          const sansValidation = type === "h5p" && !fable.exos.h5p.validationAutomatique;
          const enAttente = sansValidation && alea() < 0.1;
          const plafond = enAttente ? 1 : enCours ? entre(1, 2) : 3;

          let exoReussi = false;
          for (let numero = 1; numero <= plafond; numero++) {
            // Une reprise se joue quelques minutes après l'échec, pas au même
            // instant : sinon l'historique de l'élève montre des paquets.
            const date = new Date(
              MAINTENANT -
                ilYA * 86_400_000 -
                entre(0, 86_399_000) +
                (numero - 1) * entre(180, 900) * 1000
            );

            let score = null;
            let estCorrect = null;

            if (enAttente) {
              nb.attente++;
            } else if (type === "question_ouverte") {
              // La question ouverte est la plus exigeante du moteur : estCorrect
              // réclame ≥ 75 % des points. Un élève de 3ᵉ année (aptitude 0,62) ne
              // l'atteint donc jamais à la première tentative — et comme UNE
              // seule question ratée empêche la fable de compter « terminée »,
              // le reste du corpus devient inatteignable. Or une question ouverte
              // travaillée s'améliore nettement (l'élève relit la fable) : c'est
              // ce que traduit le pas de +0,18 par reprise.
              const justesse = Math.min(1, (gout + (numero - 1) * 0.18) * (0.9 + alea() * 0.2));
              score = arrondi4(maxPts * justesse);
              estCorrect = score >= maxPts * 0.75;
            } else if (type === "video_interactive") {
              const bons = alea() < gout + (numero - 1) * 0.2 ? (alea() < 0.7 ? 2 : 1) : 0;
              score = arrondi4((maxPts * bons) / 2);
              estCorrect = bons === 2;
            } else {
              const reussi = alea() < gout + (numero - 1) * 0.15;
              score = reussi ? maxPts : arrondi4(maxPts * (0.25 + alea() * 0.25));
              estCorrect = reussi;
            }

            if (score !== null) {
              bilan[eleve.niveau].tentatives++;
              bilan[eleve.niveau].score += score;
              bilan[eleve.niveau].max += maxPts;
            }

            lignesTentatives.push([
              eleve.id,
              ids[type],
              idsFables[f],
              REPONSE_EXEMPLE[type],
              score,
              maxPts,
              estCorrect,
              numero,
              entre(12, 260),
              score === null ? null : date,
              date,
            ]);
            nb.tentatives++;

            if (estCorrect === true) {
              exoReussi = true;
              break;
            }
            // l'élève qui n'y arrive pas lâche parfois l'exercice avant la 3e fois
            if (!enCours && numero === 1 && alea() < 0.12) break;
          }
          if (exoReussi) maitrises++;
        }

        // « Terminée » au sens de l'app : les 8 exercices attaqués ET réussis.
        if (!enCours && tentes === ORDRE_TYPES.length && maitrises === tentes) {
          nbFablesTerminees++;
        }
      }
    }

    // ---- écriture effective (groupée) ----
    if (EXECUTER) {
      await insererEnMasse(client, "enseignants", ["id", "nom", "email", "mot_de_passe_hash"], [
        [enseignantId, prof.nom, email, hashEnseignant],
      ]);
      await insererEnMasse(client, "codes_parrainage", ["id", "enseignant_id", "code", "etiquette", "actif"], [
        ...codes.map((c) => [c.id, enseignantId, c.code, c.etiquette, true]),
      ]);
      await insererEnMasse(
        client,
        "fables",
        ["id", "enseignant_id", "titre", "texte", "morale", "image_url", "audio_url", "video_url", "difficulte", "publie", { nom: "cible_code_ids", json: true }, "cree_le"],
        lignesFables
      );
      await insererEnMasse(
        client,
        "exercices",
        ["id", "fable_id", "type", "consigne", { nom: "payload", json: true }, "points", "feedback_correct", "feedback_incorrect", "ordre", "publie", "max_tentatives"],
        lignesExercices
      );
      await insererEnMasse(
        client,
        "blocs_fable",
        ["fable_id", "type", "ordre", "titre", { nom: "contenu", json: true }, "exercice_id", "visible"],
        lignesBlocs
      );
      await insererEnMasse(
        client,
        "eleves",
        ["id", "enseignant_id", "code_id", "pseudo", "pin_hash"],
        eleves.map((e) => [e.id, enseignantId, e.codeId, e.pseudo, hashPin])
      );
      await insererEnMasse(
        client,
        "tentatives",
        ["eleve_id", "exercice_id", "fable_id", { nom: "reponse", json: true }, "score", "max_score", "est_correct", "numero", "duree_secondes", "corrige_le", "cree_le"],
        lignesTentatives
      );
    }
    nb.enseignants++;
    nb.codes += codes.length;

    catalogue.push({
      enseignant: prof.nom,
      "fables au catalogue": FABLES.length,
      eleves: ELEVES_PAR_ENSEIGNANT,
      tentatives: lignesTentatives.length,
      "fables/élève (moy.)": Number((fablesAbordéesEnseignant / ELEVES_PAR_ENSEIGNANT).toFixed(1)),
      "fables terminées": nbFablesTerminees,
    });
  }

  if (EXECUTER) {
    // Purge des compteurs anti-force-brute : les comptes créés doivent être
    // utilisables immédiatement.
    await client.query(`DELETE FROM tentatives_connexion`);
    await client.query("COMMIT");

    // Contre-épreuve côté base : ce qui est ÉCRIT doit être distinct, pas seulement
    // ce qui est déclaré dans le corpus. Un `image_url` recopié d'une fable sur
    // l'autre est une anomalie visible immédiatement par l'enfant.
    const visuelsEnBase = await client.query(
      `select count(*)::int fables,
              count(distinct image_url)::int visuels,
              count(distinct titre)::int titres
         from fables`
    );
    const v = visuelsEnBase.rows[0];
    console.log(
      `  Illustrations en base : ${v.visuels} visuels distincts pour ${v.titres} titres (${v.fables} lignes)`
    );
    if (Number(v.visuels) < Number(v.titres)) {
      const doublons = await client.query(
        `select image_url, string_agg(titre, ' | ' order by titre) fables
           from fables group by image_url having count(distinct titre) > 1`
      );
      await client.query("ROLLBACK").catch(() => {});
      await pool.end();
      console.error(`\n✗ Des fables différentes partagent la même illustration :`);
      for (const d of doublons.rows) console.error(`   • ${d.image_url} → ${d.fables}`);
      process.exit(1);
    }
  }

  // ---------- rapport ----------
  console.log(`\n${EXECUTER ? "✓ Cohorte insérée" : "→ Simulation (aucune écriture)"} :`);
  console.log(
    `  ${nb.enseignants} enseignants · ${nb.codes} codes de classe · ${nb.eleves} élèves\n` +
      `  ${nb.fables} fables (${FABLES.length} par enseignant) · ${nb.exercices} exercices (8 types) · ${nb.blocs} blocs\n` +
      `  ${nb.tentatives} tentatives, dont ${nb.attente} en attente de correction manuelle`
  );
  console.log("  Résultats simulés par niveau :");
  for (const [niveau, b] of Object.entries(bilan)) {
    console.log(
      `    ${libelleNiveau(niveau)} (${niveau}) · ${b.eleves} élèves · ${b.tentatives} tentatives notées · ` +
        `réussite ${((100 * b.score) / Math.max(1, b.max)).toFixed(1)} % · ` +
        `fables abordées en moyenne ${(b.fables / b.eleves).toFixed(1)}/${FABLES.length}`
    );
  }
  console.log("\n  Catalogue par enseignant :");
  console.table(catalogue);
  console.log(
    `\n  Connexion : ${MOT_DE_PASSE} (enseignants) · ${PIN_ELEVES} (élèves).\n` +
      `  Liste complète : npm run comptes → docs/COMPTES-DEMO.md`
  );
  if (!EXECUTER) console.log("  Relance avec --executer pour écrire dans DATABASE_URL.");
  await client.end();
}



principal().catch((e) => {
  console.error("✗ Échec du peuplement :", e.message);
  process.exit(1);
});
