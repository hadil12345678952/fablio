// ---------------------------------------------------------------------------
// VÉRIFICATION DE LA COHORTE — exécutée contre l'API RÉELLE de l'application
//
// Pour chaque fable de démonstration :
//   1. connexion enseignant réelle (POST /api/auth/enseignant/connexion) ;
//   2. dépublication puis REPUBLICATION via PUT /api/enseignant/fables/[id] —
//      c'est ce chemin-là qui déclenche `validerFablePourPublication` côté
//      serveur (titre, difficulté, blocs visibles, contenu strict, exercices
//      publiés). Une fable qui repasse est donc conforme en base ET aux règles
//      métier ; cela prouve au passage que le correctif R13 (création forcée en
//      brouillon) n'a pas cassé la bascule de publication ;
//   3. statistiques enseignant : synthèse, fiche fable, liste d'élèves — ces
//      routes lisent les tentatives simulées (moyennes, taux de réussite) ;
//   4. export CSV des résultats (Format Export) ;
//   5. côté élève : la fable doit être visible dans /api/eleve/fables et la page
//      de lecture /eleve/fables/[id] doit se rendre.
//
// Usage :
//   node scripts/verifier-cohorte.mjs
//   BASE_URL=https://fablio.vercel.app node scripts/verifier-cohorte.mjs
//   (--supprimer-cohorte réservé ; voir scripts/seed-complet.mjs)
//
// Sortie : code 0 si tout passe, 1 sinon (utilisable en CI).
// ---------------------------------------------------------------------------

import "dotenv/config";
import pg from "pg";

const BASE = (
  process.argv.find((a) => a.startsWith("--base="))?.slice(7) ||
  process.env.BASE_URL ||
  "http://127.0.0.1:3000"
).replace(/\/$/, "");
const DOMAINE = "@fablio-demo.edu";
const MOT_DE_PASSE = "demo1234";
const PIN = "1234";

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

let ok = 0;
const echecs = [];
const valider = (condition, message, detail = "") => {
  if (condition) ok++;
  else {
    echecs.push(`${message}${detail ? ` → ${detail}` : ""}`);
    console.log(`   ✗ ${message}${detail ? ` → ${detail}` : ""}`);
  }
};

async function connexion(corps, chemin) {
  const r = await fetch(`${BASE}${chemin}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(corps),
  });
  const j = await r.json().catch(() => ({}));
  const cookie = r.headers.get("set-cookie");
  return {
    statut: r.status,
    json: j,
    entetes: cookie
      ? { cookie: cookie.split(";")[0], origin: BASE, "x-requested-with": "fablio" }
      : {},
  };
}

// Le corps d'une Response ne se lit qu'une fois : on lit le texte, puis on
// parse dessus (jamais un second r.text()).
const lire = async (chemin, entetes = {}) => {
  const r = await fetch(`${BASE}${chemin}`, { headers: { accept: "*/*", ...entetes } });
  const texte = await r.text();
  let json = null;
  try {
    json = JSON.parse(texte);
  } catch {
    /* réponse non JSON (page HTML, CSV) */
  }
  return { statut: r.status, texte, json };
};

const fables = await client.query(
  `SELECT f.id, f.titre, f.publie, e.email, e.nom AS enseignant, e.id AS enseignant_id,
          (SELECT count(*) FROM blocs_fable b WHERE b.fable_id = f.id AND b.visible) AS blocs_visibles,
          (SELECT count(*) FROM exercices x WHERE x.fable_id = f.id AND x.publie) AS exercices_publies
     FROM fables f JOIN enseignants e ON e.id = f.enseignant_id
    WHERE e.email LIKE $1 ORDER BY e.email`,
  [`%${DOMAINE}`]
);

console.log(`Vérification de ${fables.rowCount} fables via ${BASE}\n`);
if (fables.rowCount === 0) {
  console.error(
    "✗ Aucune fable de démonstration en base — lance d'abord : node scripts/seed-complet.mjs --executer"
  );
  process.exit(1);
}

let totalCsv = 0;
let totalAttente = 0;
const totalSynthese = [];

for (const fable of fables.rows) {
  console.log(`• ${fable.titre} — ${fable.enseignant}`);

  const sess = await connexion(
    { email: fable.email, motDePasse: MOT_DE_PASSE },
    "/api/auth/enseignant/connexion"
  );
  valider(sess.statut === 200, "connexion enseignant", `HTTP ${sess.statut} ${sess.json?.erreur || ""}`);
  if (sess.statut !== 200) continue;
  const h = sess.entetes;

  // --- 2. aller-retour de publication : c'est le chemin validé par le moteur ---
  const depub = await fetch(`${BASE}/api/enseignant/fables/${fable.id}`, {
    method: "PUT",
    headers: { "content-type": "application/json", ...h },
    body: JSON.stringify({ publie: false }),
  });
  valider(depub.status === 200, "dépublication", `HTTP ${depub.status}`);

  const repub = await fetch(`${BASE}/api/enseignant/fables/${fable.id}`, {
    method: "PUT",
    headers: { "content-type": "application/json", ...h },
    body: JSON.stringify({ publie: true }),
  });
  const rp = await repub.json().catch(() => ({}));
  valider(
    repub.status === 200 && rp?.ok === true && rp?.fable?.publie === true,
    "publication validée par le moteur",
    `HTTP ${repub.status} ${rp.erreur || JSON.stringify(rp).slice(0, 90)}`
  );
  console.log(
    `   ${fable.blocs_visibles} blocs visibles · ${fable.exercices_publies} exercices publiés`
  );

  // --- 3. statistiques (lisent les tentatives simulées) ---
  const synthese = await lire("/api/enseignant/stats/synthese", h);
  valider(synthese.statut === 200, "GET stats/synthese", `HTTP ${synthese.statut}`);
  const sy = synthese.json?.synthese || {};
  valider(
    sy?.nbEleves === 10 && sy.nbExercices === 8 && sy.nbTentatives > 0,
    "la synthèse agrège les résultats simulés",
    `élèves ${sy?.nbEleves}, exos ${sy?.nbExercices}, tentatives ${sy?.nbTentatives}`
  );
  valider(
    sy?.scoreMoyenPct > 0 && sy.scoreMoyenPct <= 100 && Array.isArray(sy?.serie14),
    "la série temporelle et le score moyen sont calculés",
    `${sy?.scoreMoyenPct} % · ${sy?.serie14?.length || 0} jours`
  );
  totalSynthese.push({
    enseignant: fable.enseignant,
    eleves: sy.nbEleves,
    tentatives: sy.nbTentatives,
    scoreMoyenPct: sy.scoreMoyenPct,
    tauxReussite: sy.tauxReussite,
  });

  const parFable = await lire(`/api/enseignant/stats/fables/${fable.id}`, h);
  valider(parFable.statut === 200, "GET stats/fables/[id]", `HTTP ${parFable.statut}`);
  const pf = parFable.json || {};
  const st = pf?.stats || {};
  valider(
    st.nbTentatives > 0 && st.nbElevesActifs === 10 && Array.isArray(st.exercices),
    "la fiche de fable exploite les résultats simulés",
    `tentatives ${st.nbTentatives}, élèves actifs ${st.nbElevesActifs}, ${st.exercices?.length} exercices`
  );
  valider(
    (st.exercices || []).length === 8 &&
      st.exercices.every((x) => x.tentatives >= 0 && typeof x.typeEtiquette === "string"),
    "les 8 types sont statistiques et étiquetés",
    `${(st.exercices || []).length} types`
  );

  const listeEleves = await lire("/api/enseignant/stats/eleves", h);
  valider(listeEleves.statut === 200, "GET stats/eleves", `HTTP ${listeEleves.statut}`);
  const le = listeEleves.json || {};
  const lignes = Array.isArray(le?.eleves) ? le.eleves : [];
  valider(
    lignes.length === 10 && lignes.every((e) => e.tentatives > 0 && typeof e.scoreMoyenPct === "number"),
    "les 10 élèves sont classés avec un score",
    `${lignes.length} ligne(s)`
  );
  totalAttente += Number(le?.enAttente ?? le?.nbReponsesEnAttente ?? 0);

  // --- 4. export ---
  const csv = await lire("/api/enseignant/export/resultats.csv", h);
  valider(csv.statut === 200 && csv.texte.includes(";"), "export CSV des résultats", `HTTP ${csv.statut}`);
  totalCsv += Math.max(0, csv.texte.split("\n").length - 1);

  // --- 5. côté élève ---
  const eleve = await client.query(
    `SELECT el.pseudo, c.code, el.id
       FROM eleves el JOIN codes_parrainage c ON c.id = el.code_id
      WHERE el.enseignant_id = $1
      ORDER BY el.cree_le LIMIT 1`,
    [fable.enseignant_id]
  );
  if (eleve.rowCount) {
    const s2 = await connexion(
      { pseudo: eleve.rows[0].pseudo, code: eleve.rows[0].code, pin: PIN },
      "/api/auth/eleve/connexion"
    );
    valider(
      s2.statut === 200,
      `connexion élève ${eleve.rows[0].pseudo}`,
      `HTTP ${s2.statut} ${s2.json?.erreur || ""}`
    );
    if (s2.statut === 200) {
      const liste = await lire("/api/eleve/fables", s2.entetes);
      const lj = liste.json || {};
      const carte = (lj.fables || []).find((x) => x.id === fable.id);
      valider(!!carte, "fable visible côté élève", `${(lj.fables || []).length} fable(s)`);
      valider(carte?.nbExercices === 8, "8 exercices publiés vus par l'élève", `${carte?.nbExercices}`);

      const lecture = await lire(`/eleve/fables/${fable.id}`, s2.entetes);
      valider(
        lecture.statut === 200 && /Comprendre l\'histoire|La Cigale/.test(lecture.texte),
        "page de lecture rendue",
        `HTTP ${lecture.statut}, ${lecture.texte.length} octets`
      );

      const prog = await lire("/api/eleve/progression", s2.entetes);
      valider(prog.statut === 200, "GET eleve/progression", `HTTP ${prog.statut}`);

      await fetch(`${BASE}/api/auth/deconnexion`, { method: "POST", headers: s2.entetes });
    }
  }

  await fetch(`${BASE}/api/auth/deconnexion`, { method: "POST", headers: h });
}

console.log("\nSynthèse par enseignant (données simulées lues par l'API) :");
console.table(totalSynthese);
console.log(
  `\nExport CSV cumulé : ${totalCsv} ligne(s) de résultats.` +
    (totalAttente ? ` · ${totalAttente} réponse(s) en attente signalée(s).` : "")
);
console.log(`Résultat : ${ok} contrôle(s) réussi(s), ${echecs.length} échec(s).`);
if (echecs.length) {
  console.log("\nÉchecs détaillés :");
  for (const e of echecs.slice(0, 30)) console.log(`  • ${e}`);
}
await client.end();
process.exit(echecs.length ? 1 : 0);
