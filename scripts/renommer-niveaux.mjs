// ---------------------------------------------------------------------------
// RENOMMAGE DES NIVEAUX — CE2 / CM1 / CM2 → 3ᵉ / 4ᵉ / 5ᵉ année
//
// Contexte. Il n'existe pas de colonne `eleves.niveau` : le niveau vit dans
// `codes_parrainage.etiquette` (« 3eA · Groupe A ») et dans le préfixe lisible du
// code (« 3EA-X7K2QM »). Renommer les niveaux ne demande donc **aucune migration de
// schéma**, mais une mise à jour des libellés et des codes de classe existants — et
// un élève inscrit avec l'ancien code doit pouvoir continuer à l'employer.
//
// Conduite retenue, et elle est délibérément timide :
//   • par défaut, seules les lignes des comptes de démonstration sont touchées
//     (domaines @fablio.tn et @fablio-demo.edu) ;
//   • les codes existants ne sont **jamais réécrits** : un élève qui connaît
//     « CE2A-D1 » continue d'entrer « CE2A-D1 ». Seule l'étiquette affichée change.
//     Option --codes pour renommer aussi les codes (à n'employer qu'avant toute
//     séance réelle, puis à prohiber) ;
//   • transaction unique, rapport écrit avant/après, aucune écriture sans --executer.
//
// Usage :
//   node scripts/renommer-niveaux.mjs              # rapport, 0 écriture
//   node scripts/renommer-niveaux.mjs --executer    # applique (démo seulement)
//   node scripts/renommer-niveaux.mjs --executer --tous    # tous les comptes
//   node scripts/renommer-niveaux.mjs --executer --codes   # renomme aussi les codes
// ---------------------------------------------------------------------------

import "dotenv/config";
import pg from "pg";
import { codeNiveau, libelleNiveau, NIVEAUX } from "./niveaux.mjs";

const EXECUTER = process.argv.includes("--executer");
const TOUS = process.argv.includes("--tous");
const AUSSI_CODES = process.argv.includes("--codes");
const DOMAINES_MARQUEURS = ["@fablio.tn", "@fablio-demo.edu"];

const HÉRITÉS = [
  { motif: /CE2/gi, jeton: "3e" },
  { motif: /CM1/gi, jeton: "4e" },
  { motif: /CM2/gi, jeton: "5e" },
];

/** Réécrit une étiquette : « CE2 · Groupe A » → « 3ᵉ année · Groupe A ». */
export function nouvelleEtiquette(actuelle) {
  if (!actuelle) return actuelle;
  for (const { motif, jeton } of HÉRITÉS) {
    if (motif.test(actuelle)) {
      const niveau = NIVEAUX.find((n) => n.code === jeton);
      // on remplace le jeton ancien par le libellé neuf, une seule fois
      return actuelle.replace(motif, niveau.libelle);
    }
  }
  return actuelle;
}

/** Préfixe de code : « CE2A » → « 3EA » (uniquement si --codes est demandé). */
export function nouveauCode(code) {
  for (const { motif, jeton } of HÉRITÉS) {
    if (motif.test(code)) {
      const numero = jeton[0];
      return code.replace(motif, `${numero}E`);
    }
  }
  return code;
}

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("✗ DATABASE_URL manquante.");
  process.exit(1);
}

const client = new pg.Client({
  connectionString: url,
  ssl: /sslmode=require/.test(url) ? { rejectUnauthorized: false } : undefined,
});
await client.connect();

const marquage = TOUS
  ? ""
  : `AND en.email LIKE ANY(ARRAY[${DOMAINES_MARQUEURS.map((d) => `'%${d}'`).join(", ")}])`;

const rows = (
  await client.query(
    `SELECT c.id, c.code, c.etiquette, en.email, en.nom,
            (SELECT count(*)::int FROM eleves e WHERE e.code_id = c.id) AS eleves
       FROM codes_parrainage c
       JOIN enseignants en ON en.id = c.enseignant_id
      WHERE (c.etiquette ~* 'CE2|CM1|CM2' OR c.code ~* 'CE2|CM1|CM2') ${marquage}
      ORDER BY en.nom, c.code`
  )
).rows;

console.log(`Comptes analysés : ${TOUS ? "tous" : DOMAINES_MARQUEURS.join(" et ")}`);
console.log(`Classes portant un nom hérité : ${rows.length}\n`);

const rapport = rows.map((r) => ({
  id: r.id,
  enseignant: r.nom,
  code_actuel: r.code,
  code_nouveau: AUSSI_CODES ? nouveauCode(r.code) : r.code,
  etiquette_actuelle: r.etiquette,
  etiquette_nouvelle: nouvelleEtiquette(r.etiquette),
  niveau: codeNiveau(r.etiquette || r.code),
  libelle: libelleNiveau(r.etiquette || r.code),
  eleves: r.eleves,
}));
console.table(rapport);

if (rapport.length === 0) {
  console.log("✓ Rien à faire : aucun nom hérité en base.");
  await client.end();
  process.exit(0);
}

if (!EXECUTER) {
  console.log(
    "\n→ Simulation (aucune écriture). Relancez avec --executer pour appliquer."
  );
  if (!TOUS)
    console.log(
      "   (les comptes hors domaines de démonstration sont épargnés ; --tous pour les inclure)"
    );
  await client.end();
  process.exit(0);
}

try {
  await client.query("BEGIN");
  let touches = 0;
  for (const r of rapport) {
    if (AUSSI_CODES && r.code_nouveau !== r.code_actuel) {
      const maj = await client.query(
        "UPDATE codes_parrainage SET code = $2 WHERE id = $1",
        [r.id, r.code_nouveau]
      );
      touches += maj.rowCount;
    }
    if (r.etiquette_nouvelle !== r.etiquette_actuelle) {
      const maj = await client.query(
        "UPDATE codes_parrainage SET etiquette = $2 WHERE id = $1",
        [r.id, r.etiquette_nouvelle]
      );
      touches += maj.rowCount;
    }
  }
  await client.query("COMMIT");
  console.log(`\n✓ Renommage appliqué : ${touches} mise(s) à jour.`);
  const reste = await client.query(
    `SELECT count(*)::int AS n FROM codes_parrainage
      WHERE etiquette ~* 'CE2|CM1|CM2' OR code ~* 'CE2|CM1|CM2'`
  );
  console.log(`  Noms hérités restants en base : ${reste.rows[0].n}`);
  if (reste.rows[0].n > 0 && !TOUS)
    console.log(
      "  (hors comptes de démonstration — relancez avec --tous après vérification)"
    );
} catch (e) {
  await client.query("ROLLBACK");
  console.error(`✗ Échec, transaction annulée : ${e.message}`);
  process.exitCode = 1;
}
await client.end();
