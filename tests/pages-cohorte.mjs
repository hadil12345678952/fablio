// ---------------------------------------------------------------------------
// BALAYAGE DES PAGES — chaque page rendue avec les VRAIES données de la cohorte
//
// Les tests E2E frappent l'API ; celui-ci vérifie le RENDU : une page peut être
// à 200 avec un « Application error » dedans, ou planter seulement quand un
// élève a 0 tentative, ou quand une fable a 8 exercices (le seed de base n'en a
// que 3). On parcours donc les pages EN TANT QUE cohort réel.
//
// Usage : node tests/pages-cohorte.mjs [--base=...]
// ---------------------------------------------------------------------------

import "dotenv/config";
import pg from "pg";

const BASE = (
  process.argv.find((a) => a.startsWith("--base="))?.slice(7) ||
  process.env.BASE_URL ||
  "http://127.0.0.1:3000"
).replace(/\/$/, "");

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL,
  ssl: /sslmode=require/.test(process.env.DATABASE_URL || "") ? { rejectUnauthorized: false } : undefined,
});
await client.connect();

let ok = 0;
const echecs = [];

// Une page Next en erreur rend une page d'erreur : on cherche les signatures.
const MARQUEURS_ERREUR = [
  "Application error",
  "Unhandled Runtime Error",
  "digest\":" ,
  "Internal Server Error",
  "Cannot read properties",
  "is not a function",
  "Unexpected token",
];

function kontroler(nom, r, attendu) {
  const corps = r.texte || "";
  const erreur = MARQUEURS_ERREUR.find((m) => corps.includes(m));
  const bon = r.statut === attendu.statut && !erreur && (attendu.dans ? attendu.dans.test(corps) : true);
  if (bon) ok++;
  else {
    echecs.push(`${nom} → HTTP ${r.statut}${erreur ? `, signature « ${erreur} »` : ""}${attendu.dans && !attendu.dans.test(corps) ? ", contenu attendu absent" : ""}`);
  }
  return bon;
}

async function page(chemin, entetes = {}) {
  const r = await fetch(`${BASE}${chemin}`, { headers: entetes, redirect: "manual" });
  return { statut: r.status, texte: await r.text(), location: r.headers.get("location") };
}

async function connexion(chemin, corps) {
  const r = await fetch(`${BASE}${chemin}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(corps),
  });
  const cookie = r.headers.get("set-cookie")?.split(";")[0];
  return {
    statut: r.status,
    entetes: cookie ? { cookie, origin: BASE, "x-requested-with": "fablio" } : {},
  };
}

// ---- pages publiques -------------------------------------------------------
console.log("\n■ Pages publiques (déconnecté)");
const publiques = [
  ["/", /Fablio/i],
  ["/connexion", /Connexion/i],
  ["/inscription", /Inscri/i],
  ["/mot-de-passe/oublie", /mot de passe/i],
  ["/eleve", null],
  ["/enseignant", null],
];
for (const [chemin, motif] of publiques) {
  // Non connecté : soit 200 (page publique), soit redirection vers /connexion.
  const r = await page(chemin);
  const admissible = r.statut === 200 || [302, 307, 308].includes(r.statut);
  if (admissible && r.statut === 200) kontroler(`GET ${chemin}`, r, { statut: 200, dans: motif });
  else if (admissible) {
    ok++;
    console.log(`   ↪ ${chemin} → redirection ${r.statut} vers ${r.location} (protégé)`);
  } else kontroler(`GET ${chemin}`, r, { statut: 200, dans: motif });
}

// ---- espace enseignant de la cohorte --------------------------------------
const ens = (
  await client.query(
    `SELECT e.id, e.email, e.nom, f.id AS fable_id, f.titre
       FROM enseignants e JOIN fables f ON f.enseignant_id = e.id
      WHERE e.email LIKE '%@fablio-demo.edu' ORDER BY e.email LIMIT 3`
  )
).rows;

console.log(`\n■ Espace enseignant (${ens.length} comptes tirés de la cohorte)`);
for (const ligne of ens) {
  const s = await connexion("/api/auth/enseignant/connexion", {
    email: ligne.email,
    motDePasse: "demo1234",
  });
  if (s.statut !== 200) {
    echecs.push(`connexion ${ligne.email} → HTTP ${s.statut}`);
    continue;
  }
  const pages = [
    ["/enseignant", /Tableau de bord|Résultats|synthèse/i],
    ["/enseignant/statistiques", /Statistiques|Score|Réussite/i],
    ["/enseignant/eleves", /Élèves|Classe/i],
    ["/enseignant/fables", /Fable/i],
    ["/enseignant/fables/nouvelle", /Nouvelle fable|Titre/i],
    [`/enseignant/fables/${ligne.fable_id}`, new RegExp(escape(ligne.titre), "i")],
    ["/enseignant/codes", /Code/i],
  ];
  for (const [chemin, motif] of pages) {
    const r = await page(chemin, s.entetes);
    const rendu = kontroler(`${ligne.nom} · GET ${chemin.replace(ligne.fable_id, ":id")}`, r, { statut: 200, dans: motif });
    if (!rendu && r.statut === 200) console.log(`     détail : ${r.texte.slice(0, 160).replace(/\s+/g, " ")}`);
  }

  // Fiche d'un élève de sa classe (page détail, avec tentatives réelles)
  const eleve = (
    await client.query(
      `SELECT el.id, el.pseudo FROM eleves el WHERE el.enseignant_id = $1
        AND EXISTS (SELECT 1 FROM tentatives t WHERE t.eleve_id = el.id) LIMIT 1`,
      [ligne.id]
    )
  ).rows[0];
  if (eleve) {
    const r = await page(`/enseignant/eleves/${eleve.id}`, s.entetes);
    kontroler(`${ligne.nom} · GET /enseignant/eleves/:id (${eleve.pseudo})`, r, { statut: 200, dans: new RegExp(escape(eleve.pseudo)) });
  }
  await fetch(`${BASE}/api/auth/deconnexion`, { method: "POST", headers: s.entetes });
}

// ---- espace élève ---------------------------------------------------------
console.log("\n■ Espace élève (parcours complet, plusieurs niveaux)");
const eleves = (
  await client.query(
    `SELECT DISTINCT ON (left(c.etiquette,3))
            el.id, el.pseudo, c.code, left(c.etiquette,3) AS niveau, f.id AS fable_id, f.titre,
            (SELECT count(*) FROM tentatives t WHERE t.eleve_id = el.id)::int AS essais
       FROM eleves el
       JOIN codes_parrainage c ON c.id = el.code_id
       JOIN enseignants en ON en.id = el.enseignant_id
       JOIN fables f ON f.enseignant_id = en.id
      WHERE en.email LIKE '%@fablio-demo.edu'
      -- Un élève PAR niveau (sinon les six premiers appartiennent tous à la même
      -- classe) : c'est la couverture qui a un sens, pas le volume.
      ORDER BY left(c.etiquette,3), el.cree_le
      LIMIT 6`
  )
).rows;

for (const e of eleves) {
  const s = await connexion("/api/auth/eleve/connexion", {
    pseudo: e.pseudo,
    code: e.code,
    pin: "1234",
  });
  if (s.statut !== 200) {
    echecs.push(`connexion élève ${e.pseudo} (${e.code}) → HTTP ${s.statut}`);
    continue;
  }
  const cheminF = `/eleve/fables/${e.fable_id}`;
  // Le catalogue de l'élève doit être REMPLI : c'est l'objet de l'enrichissement.
  {
    const r = await page("/eleve", s.entetes);
    const cartes = (await (await fetch(`${BASE}/api/eleve/fables`, { headers: s.entetes })).json().catch(() => ({})))?.fables || [];
    kontroler(`${e.niveau}/${e.pseudo} · menu de ${cartes.length} fables`, r, {
      statut: 200,
      dans: cartes.length >= 2 ? new RegExp(escape(cartes[0].titre), "i") : /Fable/i,
    });
    if (cartes.length < 2) echecs.push(`${e.pseudo} : seulement ${cartes.length} fable(s) au menu`);
  }
  for (const [chemin, motif, nom] of [
    ["/eleve", new RegExp(escape(e.pseudo)), "accueil"],
    [cheminF, new RegExp(escape(e.titre), "i"), "lecture de fable"],
    ["/eleve/profil", /Profil|Code secret|Progression/i, "profil"],
  ]) {
    const r = await page(chemin, s.entetes);
    const nom2 = `${e.niveau}/${e.pseudo} · ${nom}`;
    if (!kontroler(nom2, r, { statut: 200, dans: motif })) {
      console.log(`     détail : HTTP ${r.statut} · ${r.texte.slice(0, 140).replace(/\s+/g, " ")}`);
    }
  }
  await fetch(`${BASE}/api/auth/deconnexion`, { method: "POST", headers: s.entetes });
  console.log(`   ✓ ${e.niveau} · ${e.pseudo} (${e.essais} tentatives)`);
}

// ---- un élève SANS résultats (cas limite) --------------------------------
const vierge = (
  await client.query(
    `SELECT el.id, el.pseudo, c.code FROM eleves el
      JOIN codes_parrainage c ON c.id = el.code_id
      JOIN enseignants en ON en.id = el.enseignant_id
     WHERE en.email LIKE '%@fablio-demo.edu'
       AND NOT EXISTS (SELECT 1 FROM tentatives t WHERE t.eleve_id = el.id) LIMIT 1`
  )
).rows[0];
if (vierge) {
  console.log(`\n■ Cas limite : élève sans aucune tentative (${vierge.pseudo})`);
  const s = await connexion("/api/auth/eleve/connexion", { pseudo: vierge.pseudo, code: vierge.code, pin: "1234" });
  for (const chemin of ["/eleve", `/eleve/fables/${(await client.query(`SELECT f.id FROM fables f WHERE f.enseignant_id = (SELECT enseignant_id FROM eleves WHERE id=$1) LIMIT 1`, [vierge.id])).rows[0].id}`]) {
    const r = await page(chemin, s.entetes);
    kontroler(`GET ${chemin} (aucun résultat)`, r, { statut: 200 });
  }
  await fetch(`${BASE}/api/auth/deconnexion`, { method: "POST", headers: s.entetes });
} else {
  console.log("\nℹ Tous les élèves ont au moins une tentative (cas limite non testable ici).");
}

console.log(`\n────────────────────────────────────────`);
console.log(`Pages balayées : ${ok} réussite(s), ${echecs.length} échec(s).`);
for (const e of echecs) console.log(`  ✗ ${e}`);
await client.end();
process.exit(echecs.length ? 1 : 0);

function escape(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
