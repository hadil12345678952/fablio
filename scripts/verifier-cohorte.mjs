// ---------------------------------------------------------------------------
// VÉRIFICATION DE LA COHORTE — exécutée contre l'API RÉELLE de l'application
//
// Par enseignant de la cohorte :
//   1. connexion enseignant réelle (POST /api/auth/enseignant/connexion) ;
//   2. aller-retour de publication sur **toutes** ses fables via
//      PUT /api/enseignant/fables/[id] — c'est ce chemin qui déclenche
//      `validerFablePourPublication` côté serveur (titre, difficulté, blocs
//      visibles, contenu strict, exercices publiés). Une fable qui repasse est
//      conforme en base ET aux règles métier ; cela prouve aussi que le correctif
//      R13 (création forcée en brouillon) n'a pas cassé la bascule ;
//   3. statistiques : synthèse, fiche de fable, liste d'élèves — ces routes
//      lisent les tentatives simulées ;
//   4. export CSV des résultats ;
//   5. côté élève : la fable est visible dans /api/eleve/fables, la page de
//      lecture se rend, et le **catalogue compte plusieurs fables** (c'est
//      précisément l'objet de l'enrichissement).
//
// Usage :
//   node scripts/verifier-cohorte.mjs
//   BASE_URL=https://fablio-xxx.vercel.app node scripts/verifier-cohorte.mjs
//   node scripts/verifier-cohorte.mjs --max-fables=3   # échantillon plus rapide
//
// Sortie : 0 si tout passe, 1 sinon (utilisable en CI).
// ---------------------------------------------------------------------------

import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";
import { FABLES } from "./donnees-fablio.mjs";
import { codeNiveau, CODES_NIVEAUX, SQL_NIVEAU } from "./niveaux.mjs";

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const BASE = (
  process.argv.find((a) => a.startsWith("--base="))?.slice(7) ||
  process.env.BASE_URL ||
  "http://127.0.0.1:3000"
).replace(/\/$/, "");
const MAX_FABLES = Number(process.argv.find((a) => a.startsWith("--max-fables="))?.slice(13) || 0);
const DOMAINE = "@fablio-demo.edu";
const MOT_DE_PASSE = "demo1234";
const PIN = "1234";
const FABLES_ATTENDUES = 10; // chaque enseignant doit en trouver 10, pas 1
const TYPES_ATTENDUS = 8;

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

// Le corps d'une Response ne se lit qu'une fois : on lit le texte, puis on parse
// dessus (jamais un second r.text()).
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
  `SELECT f.id, f.titre, f.image_url, e.id AS enseignant_id, e.email, e.nom AS enseignant,
          (SELECT count(*) FROM blocs_fable b WHERE b.fable_id = f.id AND b.visible) AS blocs_visibles,
          (SELECT count(*) FROM exercices x WHERE x.fable_id = f.id AND x.publie) AS exercices_publies
     FROM fables f JOIN enseignants e ON e.id = f.enseignant_id
    WHERE e.email LIKE $1 ORDER BY e.email, f.cree_le`,
  [`%${DOMAINE}`]
);

const elevesParEnseignant = await client.query(
  `SELECT el.enseignant_id, el.pseudo, c.code
     FROM eleves el JOIN codes_parrainage c ON c.id = el.code_id
     JOIN enseignants e ON e.id = el.enseignant_id
    WHERE e.email LIKE $1 ORDER BY el.cree_le`,
  [`%${DOMAINE}`]
);

const parMaitre = new Map();
for (const f of fables.rows) {
  if (!parMaitre.has(f.enseignant_id)) parMaitre.set(f.enseignant_id, []);
  parMaitre.get(f.enseignant_id).push(f);
}

// ---------------------------------------------------------------------------
// NIVEAUX — cohérence des deux déclarations et de la base
// ---------------------------------------------------------------------------
{
  const ts = fs.readFileSync(path.join(RACINE, "src/lib/niveaux.ts"), "utf8");
  const js = fs.readFileSync(path.join(RACINE, "scripts/niveaux.mjs"), "utf8");
  const jetons = (texte) =>
    [...texte.matchAll(/^\s*code:\s*"([^"]+)"/gm)].map((m) => m[1]);
  const alias = (texte) =>
    [...texte.matchAll(/^\s*alias:\s*\[([^\]]+)\]/gm)]
      .map((m) => [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]).join("|"))
      .join(";");
  valider(
    JSON.stringify(jetons(ts)) === JSON.stringify(jetons(js)),
    "jetons de niveau identiques entre src/lib/niveaux.ts et scripts/niveaux.mjs",
    `${jetons(ts).join(",")} vs ${jetons(js).join(",")}`
  );
  valider(
    alias(ts) === alias(js),
    "alias de niveau identiques entre les deux déclarations"
  );
  valider(
    JSON.stringify(jetons(js)) === JSON.stringify(["3e", "4e", "5e"]),
    "les niveaux déclarés sont 3ᵉ, 4ᵉ, 5ᵉ année (pas CE2/CM1/CM2)",
    jetons(js).join(",")
  );
  for (const [etiquette, attendu] of [
    ["3eA", "3e"], ["3EA", "3e"], ["4eB", "4e"], ["5eC", "5e"],
    ["CE2A", "3e"], ["CM1", "4e"], ["CM2 · Groupe A", "5e"], ["3", "3e"],
  ]) {
    valider(
      codeNiveau(etiquette) === attendu,
      `étiquette « ${etiquette} » reconnue comme ${attendu}`,
      `obtenu : ${codeNiveau(etiquette)}`
    );
  }
  valider(
    FABLES.every((f) => CODES_NIVEAUX.includes(f.niveau)),
    "chaque fable du corpus porte un niveau canonique",
    [...new Set(FABLES.map((f) => f.niveau))].join(",")
  );
  const herites = await client.query(
    `SELECT count(*)::int AS n FROM codes_parrainage
      WHERE etiquette ~* 'CE2|CM1|CM2' OR code ~* 'CE2|CM1|CM2'`
  );
  valider(herites.rows[0].n === 0, "aucun code de classe ne porte un nom hérité (CE2/CM1/CM2)", `${herites.rows[0].n} restant(s)`);
  const sansNiveau = await client.query(`
    SELECT count(*)::int AS n
      FROM eleves e
      LEFT JOIN codes_parrainage c ON c.id = e.code_id
     WHERE coalesce(${SQL_NIVEAU}, '—') = '—'
  `);
  valider(
    sansNiveau.rows[0].n === 0,
    "tout élève rattaché à une classe a un niveau identifiable",
    `${sansNiveau.rows[0].n} élève(s) sans niveau`
  );
}

console.log(
  `Vérification via ${BASE} : ${parMaitre.size} enseignant(s), ${fables.rowCount} fables, ` +
    `${elevesParEnseignant.rowCount} élève(s)` +
    (MAX_FABLES ? ` (aller-retour de publication limité à ${MAX_FABLES} fables/enseignant)` : "")
);
console.log("");

if (fables.rowCount === 0) {
  console.error(
    "✗ Aucune fable de démonstration en base — lancez : node scripts/seed-complet.mjs --forcer --executer"
  );
  process.exit(1);
}

const elevesDe = new Map();
for (const e of elevesParEnseignant.rows) {
  if (!elevesDe.has(e.enseignant_id)) elevesDe.set(e.enseignant_id, []);
  elevesDe.get(e.enseignant_id).push(e);
}

let totalCsv = 0;
const synthese = [];
// fables « terminées » constatées côté élève, relevées au sens de l'app
const cartesTerminees = [];

for (const [enseignantId, sesFables] of parMaitre) {
  const premier = sesFables[0];
  console.log(`• ${premier.enseignant} — ${sesFables.length} fables au catalogue`);

  // --- 1. connexion ---
  const sess = await connexion(
    { email: premier.email, motDePasse: MOT_DE_PASSE },
    "/api/auth/enseignant/connexion"
  );
  valider(sess.statut === 200, "connexion enseignant", `HTTP ${sess.statut} ${sess.json?.erreur || ""}`);
  if (sess.statut !== 200) continue;
  const h = sess.entetes;

  valider(
    sesFables.length === FABLES_ATTENDUES,
    `le compte contient ${FABLES_ATTENDUES} fables`,
    `${sesFables.length}`
  );

  // Une fable qui affiche l'illustration d'une autre perd l'élève : le catalogue
  // doit porter autant d'URLs d'images que de titres.
  const visuelsDuMaitre = new Set(sesFables.map((f) => f.image_url));
  valider(
    visuelsDuMaitre.size === sesFables.length,
    "une illustration différente par fable",
    `${visuelsDuMaitre.size} visuel(s) pour ${sesFables.length} fables`
  );
  for (const f of sesFables) {
    const attendue = FABLES.find((x) => x.titre === f.titre);
    valider(
      attendue && f.image_url === attendue.visuel,
      `« ${f.titre} » porte bien son propre visuel`,
      `en base ${f.image_url}, attendu ${attendue?.visuel}`
    );
  }

  // --- 2. aller-retour de publication, sur chaque fable ---
  const aTester = MAX_FABLES ? sesFables.slice(0, MAX_FABLES) : sesFables;
  for (const fable of aTester) {
    const depub = await fetch(`${BASE}/api/enseignant/fables/${fable.id}`, {
      method: "PUT",
      headers: { "content-type": "application/json", ...h },
      body: JSON.stringify({ publie: false }),
    });
    const repub = await fetch(`${BASE}/api/enseignant/fables/${fable.id}`, {
      method: "PUT",
      headers: { "content-type": "application/json", ...h },
      body: JSON.stringify({ publie: true }),
    });
    const rp = await repub.json().catch(() => ({}));
    valider(
      depub.status === 200 && repub.status === 200 && rp?.ok === true && rp?.fable?.publie === true,
      `publication validée : ${fable.titre}`,
      `HTTP ${depub.status}/${repub.status} ${rp.erreur || ""}`
    );
    valider(
      Number(fable.blocs_visibles) === 12 && Number(fable.exercices_publies) === TYPES_ATTENDUS,
      `parcours complet : ${fable.titre}`,
      `${fable.blocs_visibles} blocs, ${fable.exercices_publies} exercices`
    );
  }

  // --- 3. statistiques ---
  const sy = (await lire("/api/enseignant/stats/synthese", h)).json?.synthese || {};
  valider(
    sy.nbEleves === 10 && sy.nbFablesPubliees === FABLES_ATTENDUES && sy.nbExercices === FABLES_ATTENDUES * TYPES_ATTENDUS && sy.nbTentatives > 0,
    "la synthèse agrège tout le catalogue",
    `fables ${sy.nbFablesPubliees}, exos ${sy.nbExercices}, tentatives ${sy.nbTentatives}`
  );
  valider(
    sy.scoreMoyenPct > 0 && sy.scoreMoyenPct <= 100 && Array.isArray(sy?.serie14) && sy.serie14.length > 0,
    "série temporelle non vide (calendrier cohérent)",
    `${sy?.serie14?.length || 0} jour(s), score ${sy?.scoreMoyenPct} %`
  );

  const uneFable = sesFables[0];
  const st = (await lire(`/api/enseignant/stats/fables/${uneFable.id}`, h)).json?.stats || {};
  valider(
    st.nbElevesActifs > 0 && Array.isArray(st.exercices) && st.exercices.length === TYPES_ATTENDUS,
    "la fiche de fable détaille les 8 types",
    `${st.exercices?.length} types, ${st.nbElevesActifs} élèves actifs`
  );

  const le = (await lire("/api/enseignant/stats/eleves", h)).json || {};
  const lignes = Array.isArray(le?.eleves) ? le.eleves : [];
  valider(
    lignes.length === 10 && lignes.every((x) => x.tentatives > 0 && typeof x.scoreMoyenPct === "number"),
    "les 10 élèves sont classés avec un score",
    `${lignes.length} ligne(s)`
  );
  valider(
    lignes.some((x) => x.fablesTouchees > 1),
    "au moins un élève a touché plusieurs fables",
    `max ${Math.max(0, ...lignes.map((x) => x.fablesTouchees || 0))} fables touchées`
  );

  // --- 4. export ---
  const csv = await lire("/api/enseignant/export/resultats.csv", h);
  const nbLignes = Math.max(0, csv.texte.split("\n").length - 1);
  valider(csv.statut === 200 && csv.texte.includes(";") && nbLignes > 100, "export CSV des résultats", `HTTP ${csv.statut}, ${nbLignes} lignes`);
  totalCsv += nbLignes;

  synthese.push({
    enseignant: premier.enseignant,
    fables: sy.nbFablesPubliees,
    exercices: sy.nbExercices,
    eleves: sy.nbEleves,
    tentatives: sy.nbTentatives,
    "score %": sy.scoreMoyenPct,
    "réussite %": sy.tauxReussite,
    csv: nbLignes,
  });

  // --- 5. côté élève : le menu doit être rempli, avec de vraies fables finies ---
  const eleve = (elevesDe.get(enseignantId) || [])[0];
  if (eleve) {
    const s2 = await connexion(
      { pseudo: eleve.pseudo, code: eleve.code, pin: PIN },
      "/api/auth/eleve/connexion"
    );
    valider(s2.statut === 200, `connexion élève ${eleve.pseudo}`, `HTTP ${s2.statut} ${s2.json?.erreur || ""}`);
    if (s2.statut === 200) {
      const lj = (await lire("/api/eleve/fables", s2.entetes)).json || {};
      const cartes = lj.fables || [];
      valider(
        cartes.length === FABLES_ATTENDUES,
        `menu élève : ${FABLES_ATTENDUES} fables proposées à ${eleve.pseudo}`,
        `${cartes.length}`
      );
      valider(
        cartes.every((c) => c.nbExercices === TYPES_ATTENDUS),
        "chaque fable de l'élève a ses 8 exercices",
        cartes.map((c) => c.nbExercices).join(",")
      );
      // Le mélange des états est l'objet de la simulation : terminé / en cours / non commencé.
      const terminees = cartes.filter((c) => c.terminee).length;
      const enCours = cartes.filter((c) => !c.terminee && c.nbReussis > 0).length;
      const vierges = cartes.filter((c) => c.nbReussis === 0 && !c.terminee).length;
      valider(
        cartes.some((c) => c.nbReussis > 0) && cartes.some((c) => c.nbReussis < c.nbExercices),
        "progression visible et partielle (pas un catalogue uniforme)",
        `${terminees} terminée(s), ${enCours} en cours, ${vierges} non commencée(s)`
      );
      // Une fable ne compte « terminée » (badge, écran de reprise, paliers) que si
      // chaque exercice a au moins une tentative CORRECTE — règle de l'app
      // (queries.ts:176, tableau-de-bord.ts:191), pas une hypothèse du seed. Sans
      // nouvelles tentatives simulées, aucun élève n'en a jamais.
      cartesTerminees.push(`${eleve.pseudo}:${terminees}`);

      const vue = cartes.find((c) => c.id === uneFable.id) || cartes[0];
      const lecture = await lire(`/eleve/fables/${vue.id}`, s2.entetes);
      valider(
        lecture.statut === 200 && /Comprendre l'histoire|La morale/.test(lecture.texte),
        "page de lecture rendue",
        `HTTP ${lecture.statut}, ${lecture.texte.length} octets`
      );
      valider((await lire("/api/eleve/progression", s2.entetes)).statut === 200, "GET eleve/progression");
      await fetch(`${BASE}/api/auth/deconnexion`, { method: "POST", headers: s2.entetes });
    }
  }

  await fetch(`${BASE}/api/auth/deconnexion`, { method: "POST", headers: h });
}

// Exigence globale plutôt que par élève : un élève de 3ᵉ année qui n'a abordé que 3
// fables peut
// légitimement n'en avoir aucune de complètement réussie. Ce qui serait anormal,
// c'est que PERSONNE n'en ait jamais — l'app ne montrerait alors aucun badge.
const nbTerminees = cartesTerminees.reduce((a, x) => a + Number(x.split(":")[1] || 0), 0);
valider(
  nbTerminees >= 5,
  "des fables apparaissent « terminées » chez les élèves (badges débloqués)",
  `fables terminées sur les élèves sondés : ${cartesTerminees.join(" ")} — total ${nbTerminees}`
);

console.table(synthese);
console.log(`\nExport CSV cumulé : ${totalCsv} ligne(s) de résultats.`);

// ---------- corpus visuel : fichiers présents, distincts, et alignés en base ----------
const urlsAttendus = new Set(FABLES.map((f) => f.visuel));
valider(
  urlsAttendus.size === FABLES.length,
  "le corpus déclare une illustration par fable",
  `${urlsAttendus.size} URL(s) pour ${FABLES.length} fables`
);
const empreintes = new Map();
for (const urlImage of urlsAttendus) {
  const fichier = path.join(RACINE, "public", urlImage);
  const existe = fs.existsSync(fichier);
  valider(existe, `le fichier ${urlImage} est dans le dépôt`, "introuvable sous public/");
  if (!existe) continue;
  const somme = (await import("node:crypto"))
    .createHash("md5")
    .update(fs.readFileSync(fichier))
    .digest("hex");
  valider(
    !empreintes.has(somme),
    `${urlImage} n'est pas une copie d'une autre illustration`,
    `identique à ${empreintes.get(somme)}`
  );
  empreintes.set(somme, urlImage);
}

// Les images des parcours (blocs `type='image'`) doivent suivre fables.image_url :
// c'est le bloc que l'élève voit en tête de lecture, pas la colonne de la table.
const blocsImage = await client.query(
  `SELECT DISTINCT f.titre, b.contenu ->> 'url' AS url, f.image_url
     FROM blocs_fable b
     JOIN fables f ON f.id = b.fable_id
     JOIN enseignants e ON e.id = f.enseignant_id
    WHERE b.type = 'image' AND e.email LIKE $1`,
  [`%${DOMAINE}`]
);
for (const b of blocsImage.rows) {
  valider(
    b.url === b.image_url,
    `le bloc image de « ${b.titre} » porte la même illustration que la fable`,
    `bloc ${b.url}, fable ${b.image_url}`
  );
}

console.log(`Résultat : ${ok} contrôle(s) réussi(s), ${echecs.length} échec(s).`);
if (echecs.length) {
  console.log("\nÉchecs détaillés :");
  for (const e of echecs.slice(0, 30)) console.log(`  • ${e}`);
}
await client.end();
process.exit(echecs.length ? 1 : 0);
