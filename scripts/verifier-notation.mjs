// ---------------------------------------------------------------------------
// verifier-notation.mjs — rejoue le moteur de notation sur les traces stockées
// ---------------------------------------------------------------------------
// Pourquoi ce script existe. La cohorte de démonstration a été produite par un
// MODÈLE de simulation (scripts/seed-complet.mjs) : les scores y sont tirés d'une
// loi de probabilité adossée au niveau de l'élève, pas calculés par `noterExercice`
// à partir de la réponse enregistrée. C'est assumé — l'application n'a jamais été
// testée sur de vrais élèves. Mais cela impose d'écrire, chiffres à l'appui,
// quelles traces sont des sorties de moteur et lesquelles sont des sorties de
// modèle : sans ce fichier, le lecteur du mémoire ne pourrait pas faire la
// distinction.
//
// Le script importe le VRAI moteur (`src/lib/exercices.ts`, importé en direct par
// Node 22) et lui redonne, pour chaque tentative de la base, le payload et la
// réponse telle qu'elle est stockée. Trois issues :
//   identique    le moteur reproduit le score (et le verdict) stockés ;
//   divergent    le moteur aurait donné autre chose ;
//   impossible   le couple (score, verdict) stocké ne peut sortir du moteur dans
//                AUCUN cas — par exemple une question ouverte notée 8/10 alors que
//                la notation de ce type est tout-ou-rien, ou `estCorrect: false`
//                avec un score égal au maximum.
//
// Sortie : docs/VERIFICATION-NOTATION.md (plus un résumé console). Options :
//   --json   écrit aussi docs/VERIFICATION-NOTATION.json
//   --limiter=N  n'affiche que N exemples de divergence par type (défaut 3)
// ---------------------------------------------------------------------------
import { readFileSync, writeFileSync } from "node:fs";
import pg from "pg";
import { noterExercice, TYPES_EXERCICES } from "../src/lib/exercices.ts";
// La cohorte documentée est identifiée exactement comme le fait
// `scripts/verifier-cohorte.mjs` : par le domaine de courriel des enseignants simulés.
// Ce n'est PAS le titre de la fable qui distingue les deux jeux — le seed de
// développement (`scripts/seed.mjs`) réutilise « La Cigale et la Fourmi » —, donc filtrer
// sur le titre compterait les deux comme une seule cohorte. La différence est mesurée ici
// : la base porte 5 884 tentatives, la cohorte documentée 5 754.
const DOMAINE = "@fablio-demo.edu";

const url = (() => {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  const fichier = readFileSync(new URL("../.env", import.meta.url), "utf8");
  const m = fichier.match(/DATABASE_URL\s*=\s*"?([^"\n]+)/);
  if (!m) throw new Error("DATABASE_URL introuvable (ni dans l'environnement, ni dans .env)");
  return m[1];
})();

const limiterArg = process.argv.find((a) => a.startsWith("--limiter="));
const NB_EXEMPLES = limiterArg ? Number(limiterArg.split("=")[1]) : 3;

const client = new pg.Client({ connectionString: url });
await client.connect();

const { rows } = await client.query(`
  select t.id, t.numero, t.reponse, t.score, t.max_score, t.est_correct,
         e.type, e.points, e.payload, f.titre as fable,
         (en.email like '%' || $1) as dans_cohorte
  from tentatives t
  join exercices e on e.id = t.exercice_id
  join fables f on f.id = t.fable_id
  left join eleves el on el.id = t.eleve_id
  left join enseignants en on en.id = el.enseignant_id
  order by e.type, f.titre, t.eleve_id, t.numero
`, [DOMAINE]);

/** Le couple (score, verdict) peut-il sortir du moteur pour ce type ? */
function coupleAdmissible(type, payload, score, estCorrect, points) {
  if (score === null) return estCorrect === null; // file de correction manuelle
  const q = (n) => Math.round(n * 4) / 4; // l'arrondi au quart du moteur
  switch (type) {
    case "vrai_faux":
    case "h5p":
    case "question_ouverte": {
      // Ces trois types ne produisent que 0 ou le maximum.
      const atteint = Math.abs(score - points) < 1e-9;
      const nul = score === 0;
      return atteint || nul;
    }
    case "qcm": {
      const cor = new Set(payload.corrects || []);
      // Toute valeur atteignable = arrondiQuart(points * (h - f) / |cor|), h ≤ |cor|, f ≥ 0
      const admissibles = new Set();
      for (let h = 0; h <= cor.size; h++)
        for (let f = 0; f <= (payload.options?.length || 4) - cor.size; f++)
          admissibles.add(q(points * Math.max(0, (h - f) / Math.max(1, cor.size))));
      return admissibles.has(score);
    }
    case "texte_trous":
    case "ordre":
    case "association":
    case "video_interactive": {
      const total =
        type === "texte_trous"
          ? (payload.reponses || []).length
          : type === "ordre"
            ? (payload.elements || []).length
            : type === "association"
              ? (payload.paires || []).length
              : (payload.arrets || []).length;
      const admissibles = new Set();
      for (let b = 0; b <= total; b++) admissibles.add(q((points * b) / total));
      return admissibles.has(score);
    }
    default:
      return true;
  }
}

const parType = new Map(
  TYPES_EXERCICES.map((t) => [
    t,
    {
      tentatives: 0,
      identique: 0,
      divergent: 0,
      impossible: 0,
      attenteMoteur: 0,
      attenteStockee: 0,
      exemples: [],
      cohorte: 0,
      reponsesDistinctes: new Set(),
    },
  ])
);

for (const r of rows) {
  const agregat = parType.get(r.type);
  if (!agregat) continue;
  agregat.tentatives++;
  if (r.dans_cohorte) agregat.cohorte++;
  // `payload` est jsonb (objet rendu par le driver) ; `reponse` est jsonb AUSSI, sauf
  // pour les tentatives d'auto-évaluation H5P, où le moteur a stocké une phrase
  // d'état en texte brut. Le parseur doit donc tolérer les deux — et cette tolérance
  // est elle-même une donnée : elle dit qu'une réponse stockée peut n'être pas une
  // réponse de l'élève.
  const charger = (v) => {
    if (v === null || typeof v !== "string") return v;
    try {
      return JSON.parse(v);
    } catch {
      return v;
    }
  };
  const payload = charger(r.payload);
  const reponse = charger(r.reponse);
  agregat.reponsesDistinctes.add(JSON.stringify(reponse));

  let calcule;
  try {
    calcule = noterExercice(r.type, payload, reponse, r.points);
  } catch (e) {
    agregat.divergent++;
    if (agregat.exemples.length < NB_EXEMPLES)
      agregat.exemples.push({ fable: r.fable, erreur: `moteur en échec: ${e.message}` });
    continue;
  }

  const memeScore =
    calcule.score === r.score ||
    (calcule.score !== null && r.score !== null && Math.abs(calcule.score - r.score) < 1e-9);
  const memeVerdict = calcule.estCorrect === r.est_correct;

  if (calcule.score === null) agregat.attenteMoteur++;
  if (r.score === null) agregat.attenteStockee++;

  if (!coupleAdmissible(r.type, payload, r.score, r.est_correct, r.points)) {
    agregat.impossible++;
    if (agregat.exemples.length < NB_EXEMPLES)
      agregat.exemples.push({
        fable: r.fable,
        note: `stocké ${r.score}/${r.points} · verdict ${JSON.stringify(r.est_correct)}`,
        moteur: `${calcule.score}/${r.points} · verdict ${JSON.stringify(calcule.estCorrect)}`,
      });
  } else if (memeScore && memeVerdict) {
    agregat.identique++;
  } else {
    agregat.divergent++;
    if (agregat.exemples.length < NB_EXEMPLES)
      agregat.exemples.push({
        fable: r.fable,
        note: `stocké ${r.score}/${r.points} · verdict ${JSON.stringify(r.est_correct)}`,
        moteur: `${calcule.score}/${r.points} · verdict ${JSON.stringify(calcule.estCorrect)}`,
      });
  }
}

// ---------------------------------------------------------------------------
// Rapport
// ---------------------------------------------------------------------------
const total = rows.length;
const somme = (cle) => [...parType.values()].reduce((s, a) => s + a[cle], 0);
const totalCohorte = somme("cohorte");
const L = [];
const push = (ligne = "") => L.push(ligne);

push("# Traces stockées et moteur de notation : vérification par rejeu");
push();
push("> Généré par `node scripts/verifier-notation.mjs` à partir de la base locale");
push("> (`DATABASE_URL` de `.env`) et du moteur **réel** `src/lib/exercices.ts`, importé");
push("> en direct par Node. Aucune valeur n'est saisie à la main.");
push();
push("## 1. Ce que le test fait");
push();
push(
  `La base locale contient **${total} tentatives**, dont **${totalCohorte}** appartiennent à la`
);
push(
  `cohorte documentée — les enseignants du domaine \`${DOMAINE}\`, ceux qu'insère`
);
push(
  `\`npm run seed:complet\` — et ${total - totalCohorte} au jeu de développement de`
);
push(
  "\`scripts/seed.mjs\`. Le rejeu porte sur les deux ; les compteurs les séparent, et le"
);
push(
  "mémoire ne cite que la cohorte."
);
push();
push(
  "Pour chaque tentative, le script reprend le payload de l'exercice et la réponse **telle"
);
push(
  "qu'elle est enregistrée**, appelle \`noterExercice(type, payload, reponse, points)\`, et"
);
push(
  "compare le résultat au couple \`(score, est_correct)\` stocké. Il classe aussi les couples"
);
push(
  "que le moteur ne peut **pas** produire du tout pour le type considéré — par exemple une"
);
push(
  "question ouverte notée 8/10, alors que la notation de ce type est tout-ou-rien."
);
push();
push("## 2. Résultat par type d'exercice");
push();
push("| Type | Tentatives (dont corpus documenté) | Rejetées à l'identique | Divergentes | Couples impossibles | En attente (moteur) | En attente (base) | Réponses distinctes |");
push("| --- | --- | --- | --- | --- | --- | --- | --- |");
for (const [type, a] of parType)
  push(
    `| ${type} | ${a.tentatives} (dont ${a.cohorte}) | ${a.identique} | ${a.divergent} | ${a.impossible} | ${a.attenteMoteur} | ${a.attenteStockee} | ${a.reponsesDistinctes.size} |`
  );
push();
push(
  `**Total : ${somme("identique")} rejeus conformes, ${somme("divergent")} divergents, ` +
    `${somme("impossible")} couples que le moteur ne peut pas produire, sur ${total} tentatives.**`
);
push();
push("## 3. Exemples de divergence (jusqu'à " + NB_EXEMPLES + " par type)");
push();
for (const [type, a] of parType) {
  if (!a.exemples.length) continue;
  push(`### ${type}`);
  for (const ex of a.exemples)
    push(
      `- ${ex.fable}${ex.erreur ? ` — ${ex.erreur}` : ` : ${ex.note} ; moteur donnerait ${ex.moteur}`}`
    );
  push();
}
push("## 4. Ce que ces chiffres autorisent — et n'autorisent pas");
push();
push(
  "Les tentatives de la base sont des sorties du **modèle de simulation** de");
push(
  "`scripts/seed-complet.mjs` : le score y est tiré d'une loi adossée au niveau de l'élève");
push(
  "et au numéro de la tentative, et la réponse enregistrée est, pour l'immense majorité");
push(
  "d'entre elles, un **exemple fixe** (le dictionnaire `REPONSE_EXEMPLE`). Le tableau de");
push(
  "la section 2 mesure précisément cela : le rejeu du moteur ne reproduit pas les scores");
push(
  "stockés. Trois conséquences, à rappeler dans le mémoire :");
push();
push(
  "1. **Les taux de réussite du corpus simulé ne sont pas des mesures du moteur.** Ils");
push(
  "   décrivent le modèle, pas le comportement de `noterExercice`. Ils ne peuvent donc");
push(
  "   servir qu'à démontrer les tableaux de bord, l'export CSV et la file de correction.");
push(
  "2. **Les couples `impossible`** montrent que certaines lignes ne pourraient pas exister");
push(
  "   après une séance réelle : la cohorte simulée contient des états que l'application");
push(
  "   ne produira jamais. C'est le coût de la simulation — et la raison pour laquelle le");
push(
  "   chapitre 7 du mémoire annonce une épreuve d'usage, pas un effet d'apprentissage.");
push(
  "3. **Le nombre de réponses distinctes** par type indique, lui, ce qui est réellement");
push(
  "   varié dans la base : une réponse distincte pour un type signifie que la trace ne");
push(
  "   porte aucune information sur l'élève, seulement sur le type d'exercice.");
push();
push("## 5. Ce que le script ne vérifie pas");
push();
push(
  "- Il ne juge pas la **pertinence pédagogique** des barèmes : la question du poids");
push(
  "  relatif des items (5 points pour un vrai-faux, 15 pour un texte à trous, 10 pour une");
push(
  "  question ouverte) est traitée au chapitre 3 du mémoire, pas ici.");
push(
  "- Il ne rejoue pas les **tentatives en attente** comme un groupe de contrôle : leur");
push(
  "  score `null` est un état attendu de la file de correction, pas une divergence.");
push(
  "- Il tourne sur la base locale de démonstration. Contre la base de production, les");
push(
  "  compteurs changent (le même seed y a été rejoué), pas la conclusion.");

const sortie = L.join("\n") + "\n";
writeFileSync(new URL("../docs/VERIFICATION-NOTATION.md", import.meta.url), sortie, "utf8");
if (process.argv.includes("--json")) {
  const brut = Object.fromEntries(
    [...parType].map(([type, a]) => [
      type,
      { ...a, reponsesDistinctes: a.reponsesDistinctes.size },
    ])
  );
  writeFileSync(
    new URL("../docs/VERIFICATION-NOTATION.json", import.meta.url),
    JSON.stringify(brut, null, 1),
    "utf8"
  );
}
await client.end();

console.log(`✓ docs/VERIFICATION-NOTATION.md écrit (${total} tentatives rejouées).`);
console.log(
  `  identiques ${somme("identique")} · divergents ${somme("divergent")} · impossibles ${somme("impossible")}`
);
