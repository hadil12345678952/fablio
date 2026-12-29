// ---------------------------------------------------------------------------
// LISTE DES COMPTES DE DÉMONSTRATION — régénère docs/COMPTES-DEMO.md
//
// La question revient toujours au même moment : « on se connecte avec quoi ? ».
// Ce script répond avec ce qui est RÉELLEMENT en base (pas ce que la
// documentation prétend) : il lit les comptes marqués comme de démonstration et
// écrit la liste complète — enseignants, codes de classe, élèves, identifiants.
//
// Usage :
//   node scripts/liste-comptes.mjs                        # base locale (.env)
//   DATABASE_URL="postgresql://…neon…?sslmode=require" \
//     node scripts/liste-comptes.mjs                      # base de production
//   node scripts/liste-comptes.mjs --stdin                # sortie texte, sans fichier
//
// ⚠ Le fichier produit contient des identifiants. Ils sont volontairement
//   faibles et uniformes parce qu'ils ne ouvrent QUE des comptes de
//   démonstration. Ne le conservez pas dans un dépôt public si la base accueille
//   de vrais comptes — et n'utilisez jamais ce script pour autre chose.
// ---------------------------------------------------------------------------

import "dotenv/config";
import { SQL_NIVEAU, libelleNiveau } from "./niveaux.mjs";
import fs from "node:fs";
import path from "node:path";
import pg from "pg";

const SORTIE = path.resolve("docs/COMPTES-DEMO.md");
const SANS_FICHIER = process.argv.includes("--stdin");
const DOMAINE_COHORTE = "@fablio-demo.edu";
const MDP_ENSEIGNANT = "demo1234";
const PIN_ELEVE = "1234";

if (!process.env.DATABASE_URL) {
  console.error("✗ DATABASE_URL manquante (.env ou environnement).");
  process.exit(1);
}

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL,
  ssl: /sslmode=require/.test(process.env.DATABASE_URL) ? { rejectUnauthorized: false } : undefined,
});
await client.connect();

const marquee = `%${DOMAINE_COHORTE}`;

// ---- 1. enseignants de la cohorte ----------------------------------------
const enseignants = (
  await client.query(
    `SELECT en.id, en.nom, en.email,
            (SELECT f.titre FROM fables f WHERE f.enseignant_id = en.id ORDER BY f.cree_le LIMIT 1) AS fable,
            (SELECT count(*) FROM eleves e WHERE e.enseignant_id = en.id)::int AS nb_eleves
       FROM enseignants en
      WHERE en.email LIKE $1
      ORDER BY en.email`,
    [marquee]
  )
).rows;

// ---- 2. codes de classe ---------------------------------------------------
const codes = (
  await client.query(
    `SELECT c.enseignant_id, c.etiquette, c.code, c.actif
       FROM codes_parrainage c
       JOIN enseignants en ON en.id = c.enseignant_id
      WHERE en.email LIKE $1
      ORDER BY en.email, c.etiquette`,
    [marquee]
  )
).rows;

// ---- 3. élèves ------------------------------------------------------------
const eleves = (
  await client.query(
    `SELECT e.enseignant_id, e.pseudo, c.etiquette, c.code,
            ${SQL_NIVEAU} AS niveau,
            (SELECT count(*) FROM tentatives t WHERE t.eleve_id = e.id)::int AS tentatives
       FROM eleves e
       JOIN codes_parrainage c ON c.id = e.code_id
       JOIN enseignants en ON en.id = e.enseignant_id
      WHERE en.email LIKE $1
      ORDER BY en.email, c.etiquette, e.pseudo`,
    [marquee]
  )
).rows;

// ---- 4. compte de démonstration historique --------------------------------
const historique = (
  await client.query(
    `SELECT en.email, en.nom,
            -- L'ordre se met DANS string_agg : un ORDER BY externe sur une colonne
            -- non agrégée est illégal dans une requête d'agrégat.
            (SELECT string_agg(c.code, ', ' ORDER BY c.etiquette) FROM codes_parrainage c
              WHERE c.enseignant_id = en.id) AS codes,
            (SELECT string_agg(e.pseudo, ', ' ORDER BY e.pseudo) FROM eleves e
              WHERE e.enseignant_id = en.id) AS eleves
       FROM enseignants en
      WHERE en.email NOT LIKE $1
      ORDER BY en.email`
    ,
    [marquee]
  )
).rows;

await client.end();

// ---------------------------------------------------------------------------
// Rendu
// ---------------------------------------------------------------------------
const t = (v) => (v === null || v === undefined || v === "" ? "—" : String(v));
const table = (entetes, lignes) =>
  `| ${entetes.join(" | ")} |\n| ${entetes.map(() => "---").join(" | ")} |\n` +
  lignes.map((r) => `| ${r.map((c) => t(c).replace(/\|/g, "\\|")).join(" | ")} |`).join("\n");

const parEnseignant = new Map();
for (const e of eleves) {
  if (!parEnseignant.has(e.enseignant_id)) parEnseignant.set(e.enseignant_id, []);
  parEnseignant.get(e.enseignant_id).push(e);
}
const codesParEnseignant = new Map();
for (const c of codes) {
  if (!codesParEnseignant.has(c.enseignant_id)) codesParEnseignant.set(c.enseignant_id, []);
  codesParEnseignant.get(c.enseignant_id).push(c);
}

const date = new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC";

const md = `# Comptes de démonstration — identifiants

> Généré par \`node scripts/liste-comptes.mjs\` le ${date}, **à partir de la base
> réellement pointée par \`DATABASE_URL\`**. Ce ne sont pas des comptes de
> démonstration théoriques : ce sont ceux qui existent en base à cet instant.

## Règle de lecture

| Qui | Identifiant | Secret | Où se connecter |
|---|---|---|---|
| **Enseignant** | son e-mail (tableau ci-dessous) | mot de passe \`${MDP_ENSEIGNANT}\` | page \`/connexion\`, onglet enseignant |
| **Élève** | son **pseudo** + le **code de sa classe** | code secret \`${PIN_ELEVE}\` | page \`/connexion\`, onglet élève |

L'élève se connecte donc avec **trois** champs : pseudo, code de classe, code
secret. Le code de classe est celui de sa classe dans le tableau de son
enseignant.

## ${t(enseignants.length)} enseignants de la cohorte de démonstration

Mot de passe commun : \`${MDP_ENSEIGNANT}\`

${table(
  ["#", "Nom", "E-mail (= identifiant)", "Mot de passe", "Classes", "Élèves", "Fable publiée"],
  enseignants.map((e, i) => [
    i + 1,
    e.nom,
    "`" + e.email + "`",
    "`" + MDP_ENSEIGNANT + "`",
    (codesParEnseignant.get(e.id) || []).map((c) => c.etiquette).join(", "),
    e.nb_eleves,
    e.fable,
  ])
)}

## Codes de classe

${table(
  ["Enseignant", "Étiquette", "Niveau", "Code à saisir par l'élève", "Actif"],
  enseignants.flatMap((e) =>
    (codesParEnseignant.get(e.id) || []).map((c) => [
      e.nom,
      c.etiquette,
      libelleNiveau(c.etiquette),
      "`" + c.code + "`",
      c.actif ? "oui" : "non",
    ])
  )
)}

## Tous les élèves (${t(eleves.length)})

Code secret commun : \`${PIN_ELEVE}\`

${enseignants
  .map((e) => {
    const liste = parEnseignant.get(e.id) || [];
    const codeDe = new Map((codesParEnseignant.get(e.id) || []).map((c) => [c.etiquette, c.code]));
    return `### ${e.nom} — ${e.email} · ${t(e.fable)}

${table(
  ["Pseudo", "Classe", "Code de classe", "Niveau", "Tentatives", "Code secret"],
  liste.map((x) => [
    "`" + x.pseudo + "`",
    x.etiquette,
    "`" + (codeDe.get(x.etiquette) || x.code) + "`",
    libelleNiveau(x.niveau),
    x.tentatives,
    "`" + PIN_ELEVE + "`",
  ])
)}`;
  })
  .join("\n\n")}

## Comptes hors cohorte (présents dans la même base)

${
  historique.length
    ? table(
        ["Rôle", "Identifiant", "Secret", "Classes", "Élèves"],
        historique.map((h) => [
          "enseignant",
          "`" + h.email + "`",
          "mot de passe \`demo1234\` (réinitialisable par \`npm run demo:reset\`)",
          h.codes,
          h.eleves,
        ])
      )
    : "_Aucun._"
}

## Trois remarques utiles

1. **Un élève ne voit que la fable de SON enseignant.** Le cloisonnement est fait
   par \`enseignant_id\` côté requête : se tromper d'élève donne un catalogue vide,
   pas les données d'un voisin.
2. **La fable est affectée aux classes ciblées** (\`fables.cible_code_ids\`). Dans
   cette cohorte, toutes les classes de l'enseignant sont ciblées — un élève ne se
   retrouve jamais devant un parcours vide.
3. **Ces comptes sont supprimables en une commande** :
   \`node scripts/seed-complet.mjs --supprimer\`. Le compte de démonstration
   historique (\`demo.enseignant@fablio.tn\`) n'est pas touché.

## Si vous visez la base de production

La liste est identique (le générateur est **déterministe**), mais pour la vérifier
contre la base en ligne :

\`\`\`bash
DATABASE_URL="postgresql://…@ep-…neon.tech/neondb?sslmode=require" \\
  node scripts/liste-comptes.mjs
\`\`\`

Le même dump est consultable dans la console Neon, ou dans l'application :
page enseignant → \`/enseignant/codes\` (codes de classes) et
\`/enseignant/eleves\` (listes d'élèves).
`;

if (SANS_FICHIER) {
  process.stdout.write(md);
} else {
  fs.mkdirSync(path.dirname(SORTIE), { recursive: true });
  fs.writeFileSync(SORTIE, md, "utf8");
  console.log(`✓ ${path.relative(process.cwd(), SORTIE)} écrit (${md.length} octets)`);
}
console.log(
  `  ${enseignants.length} enseignants · ${codes.length} codes de classe · ${eleves.length} élèves` +
    ` · ${historique.length} compte(s) hors cohorte`
);
