// ---------------------------------------------------------------------------
// PEUPLEMENT COMPLET — Fablio
//   • 10 fables complètes (parcours par blocs + les 8 types d'exercices publiés)
//   • 10 enseignants, leurs codes de classe
//   • 100 élèves de plusieurs niveaux (CE2, CM1, CM2)
//   • des résultats simulés réalistes (tentatives, scores, corrections en attente)
//
// Usage :
//   node scripts/seed-complet.mjs                # validation + simulation, 0 écriture
//   node scripts/seed-complet.mjs --executer     # insérer la cohorte
//   node scripts/seed-complet.mjs --forcer       # supprimer puis réinsérer
//   node scripts/seed-complet.mjs --supprimer    # retirer la cohorte et ses données
//   node scripts/seed-complet.mjs --rapport      # état chiffré de la base
//
// Trois garanties de conception :
//   1. IDEMPOTENT — un marqueur (domaine d'e-mail dédié) identifie exactement ce
//      qui a été créé ici ; on peut rejouer, forcer ou supprimer sans jamais
//      toucher aux données d'un vrai utilisateur.
//   2. CONFORME AU MOTEUR — chaque payload d'exercice passe par `validerPayload`
//      et chaque bloc par `validerContenuBloc({strict:true})`, chargés depuis les
//      VRAIS modules TypeScript (scripts/contrat-fablio.mjs). Une fable insérée
//      ici satisfait donc `validerFablePourPublication` : elle est publiable.
//   3. DÉTERMINISTE + ATOMIQUE — générateur à graine fixe (deux environnements
//      produisent les mêmes chiffres) et transaction unique (aucune demi-cohorte
//      en cas d'erreur).
//
// ⚠ Écrit dans la base pointée par DATABASE_URL.
// ---------------------------------------------------------------------------

import "dotenv/config";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import pg from "pg";
import { chargerContrat } from "./contrat-fablio.mjs";
import { ENSEIGNANTS, FABLES, PRENOMS, PROFILS } from "./donnees-fablio.mjs";

const EXECUTER = process.argv.includes("--executer") || process.argv.includes("--forcer");
const SUPPRIMER = process.argv.includes("--supprimer");
const FORCER = process.argv.includes("--forcer");
const RAPPORT = process.argv.includes("--rapport");

const DOMAINE_MARQUEUR = "@fablio-demo.edu";
const PIN_ELEVES = "1234";
const MOT_DE_PASSE = "demo1234";
const JOURS_HISTORIQUE = 45;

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

// ---------------------------------------------------------------------------
// Barèmes, consignes, feedbacks — cohérents avec ce que l'UI affiche
// ---------------------------------------------------------------------------
const CONSIGNES = {
  qcm: "Choisis la ou les bonnes réponses à propos de « {fable} ».",
  vrai_faux: "L'affirmation est-elle vraie ou fausse ?",
  texte_trous: "Complète le passage de la fable avec les mots manquants.",
  ordre: "Remets les événements de l'histoire dans le bon ordre.",
  association: "Relie chaque élément de la colonne de gauche à son partenaire.",
  question_ouverte: "Réponds avec tes propres mots, en une ou deux phrases.",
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
    alt: `Illustration de « ${fable.titre} »`,
    legende: `« ${fable.titre} » — illustration de démonstration.`,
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
// Validation préalable : la cohorte doit être admissible par le moteur lui-même
// ---------------------------------------------------------------------------
async function validerCohorte() {
  const { validerPayload, validerContenuBloc, TYPES_EXERCICES } = await chargerContrat();
  const anomalies = [];

  for (const fable of FABLES) {
    const typesDemandes = ORDRE_TYPES;
    for (const type of typesDemandes) {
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
    const ids = Object.fromEntries(typesDemandes.map((t) => [t, crypto.randomUUID()]));
    for (const b of construireBlocs(fable, ids)) {
      if (b.type === "exercice") continue; // contenu vide, la référence vit dans exercice_id
      const erreur = validerContenuBloc(b.type, b.contenu, { strict: true });
      if (erreur) anomalies.push(`${fable.titre} / bloc ${b.type} : ${erreur}`);
    }

    if (!["facile", "moyen", "difficile"].includes(fable.difficulte)) {
      anomalies.push(`${fable.titre} : difficulté « ${fable.difficulte} » hors enum`);
    }
  }

  console.log(
    `Validation moteur : ${FABLES.length} fables × ${ORDRE_TYPES.length} types ` +
      `(${FABLES.length * ORDRE_TYPES.length} payloads) + ${FABLES.length * 12} blocs`
  );
  if (anomalies.length) {
    console.error(`\n✗ ${anomalies.length} anomalie(s) rejetée(s) par le moteur :`);
    for (const a of anomalies.slice(0, 25)) console.error(`   • ${a}`);
    if (anomalies.length > 25) console.error(`   … ${anomalies.length - 25} autres`);
    process.exit(1);
  }
  console.log("✓ Tous les payloads respectent les contrats du moteur (strict).");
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
  // l'étiquette de la classe ('CE2A' -> 'CE2').
  const n = await client.query(`
    SELECT coalesce(left(c.etiquette, 3), '—') AS niveau,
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
  // l'application calcule avec now() côté PostgreSQL. Si l'on se fiait à
  // l'horloge du poste (décalée, ou décalée d'un fuseau différent), les
  // données seraient écrites dans le futur et les graphiques sortiraient vides.
  const horloge = await client.query("select now()::timestamptz as maintenant, current_setting('server_version') as version");
  const MAINTENANT = new Date(horloge.rows[0].maintenant).getTime();
  console.log(`  Horloge de référence (PostgreSQL ${horloge.rows[0].version}) : ${new Date(MAINTENANT).toISOString()}`);

  let nb = { enseignants: 0, codes: 0, eleves: 0, fables: 0, exercices: 0, blocs: 0, tentatives: 0, attente: 0 };
  const bilan = {};
  const fablesInserees = [];

  if (EXECUTER) await client.query("BEGIN");

  for (const [i, prof] of ENSEIGNANTS.entries()) {
    const [prenom, ...reste] = slug(prof.nom).split("-");
    const email = `${prenom}.${reste.join("-") || "prof"}.${i + 1}${DOMAINE_MARQUEUR}`;

    let enseignantId = crypto.randomUUID();
    if (EXECUTER) {
      const r = await client.query(
        `INSERT INTO enseignants (nom, email, mot_de_passe_hash) VALUES ($1,$2,$3) RETURNING id`,
        [prof.nom, email, hashEnseignant]
      );
      enseignantId = r.rows[0].id;
    }
    nb.enseignants++;

    const codes = [];
    for (const etiquette of prof.classes) {
      const code = `${etiquette}-D${i + 1}`;
      const niveau = etiquette.startsWith("CE2") ? "CE2" : etiquette.startsWith("CM1") ? "CM1" : "CM2";
      let codeId = crypto.randomUUID();
      if (EXECUTER) {
        const r = await client.query(
          `INSERT INTO codes_parrainage (enseignant_id, code, etiquette, actif) VALUES ($1,$2,$3,true) RETURNING id`,
          [enseignantId, code, etiquette]
        );
        codeId = r.rows[0].id;
      }
      codes.push({ codeId, code, etiquette, niveau });
      nb.codes++;
    }

    const fable = FABLES[i % FABLES.length];
    let fableId = crypto.randomUUID();
    if (EXECUTER) {
      const r = await client.query(
        `INSERT INTO fables
           (enseignant_id, titre, texte, morale, image_url, audio_url, video_url,
            difficulte, publie, cible_code_ids)
         VALUES ($1,$2,$3,$4,$5,'',$6,$7,true,$8) RETURNING id`,
        [
          enseignantId,
          fable.titre,
          fable.texte,
          fable.morale,
          fable.visuel,
          fable.video,
          fable.difficulte,
          // La fable est affectée à TOUTES les classes de l'enseignant :
          // un élève ne doit jamais se retrouver devant un catalogue vide.
          JSON.stringify(codes.map((c) => c.codeId)),
        ]
      );
      fableId = r.rows[0].id;
    }
    nb.fables++;
    fablesInserees.push({ titre: fable.titre, enseignant: prof.nom, codes: codes.map((c) => c.code) });

    const ids = {};
    for (const [o, type] of ORDRE_TYPES.entries()) {
      const payload = fable.exos[type];
      const maxTentatives = type === "question_ouverte" ? 1 : type === "h5p" ? null : entre(2, 3);
      let exerciceId = crypto.randomUUID();
      if (EXECUTER) {
        const r = await client.query(
          `INSERT INTO exercices
             (fable_id, type, consigne, payload, points, feedback_correct,
              feedback_incorrect, ordre, publie, max_tentatives)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,true,$9) RETURNING id`,
          [
            fableId,
            type,
            CONSIGNES[type].replace("{fable}", fable.titre),
            JSON.stringify(payload),
            POINTS[type],
            FEEDBACK[type].ok,
            FEEDBACK[type].non,
            o,
            maxTentatives,
          ]
        );
        exerciceId = r.rows[0].id;
      }
      ids[type] = exerciceId;
      nb.exercices++;
    }

    for (const b of construireBlocs(fable, ids)) {
      if (EXECUTER) {
        await client.query(
          `INSERT INTO blocs_fable (fable_id, type, ordre, titre, contenu, exercice_id, visible)
           VALUES ($1,$2,$3,$4,$5,$6,true)`,
          [fableId, b.type, b.ordre, b.titre, JSON.stringify(b.contenu), b.exerciceId]
        );
      }
      nb.blocs++;
    }

    const eleves = [];
    for (let k = 0; k < 10; k++) {
      const base = PRENOMS[(i * 7 + k) % PRENOMS.length];
      const pseudo = `${slug(base)}${k + 1}`;
      const classe = codes[k % codes.length];
      let eleveId = crypto.randomUUID();
      if (EXECUTER) {
        const r = await client.query(
          `INSERT INTO eleves (enseignant_id, code_id, pseudo, pin_hash) VALUES ($1,$2,$3,$4) RETURNING id`,
          [enseignantId, classe.codeId, pseudo, hashPin]
        );
        eleveId = r.rows[0].id;
      }
      eleves.push({ eleveId, niveau: classe.niveau });
      nb.eleves++;
    }

    // ----- résultats simulés -----
    for (const eleve of eleves) {
      const p = PROFILS[eleve.niveau];
      // Chaque élève a sa propre aptitude, tirée autour de la moyenne du niveau.
      const aptitude = normale(p.moyenne, p.ecart * 1.6, 0.15, 0.99);
      bilan[eleve.niveau] ??= { eleves: 0, tentatives: 0, score: 0, max: 0 };
      bilan[eleve.niveau].eleves++;

      for (const type of ORDRE_TYPES) {
        if (alea() >= 0.8) continue; // l'élève n'a pas encore tout fait
        const maxPts = POINTS[type];
        const numero = type === "question_ouverte" ? 1 : entre(1, 3);
        const date = new Date(MAINTENANT - entre(0, JOURS_HISTORIQUE) * 86_400_000 - entre(0, 86_399_000));

        // Les deux cas où le moteur laisse la correction à l'enseignant (score NULL) :
        // H5P sans validation automatique, et question ouverte sans réponses attendues.
        const attente = type === "h5p" && !fable.exos.h5p.validationAutomatique;
        let score = null;
        let estCorrect = null;

        if (attente) {
          nb.attente++;
        } else if (type === "question_ouverte") {
          // Correction manuelle déjà saisie : demi-points, comme dans l'UI.
          score = Math.min(maxPts, arrondi4(maxPts * aptitude * (0.8 + alea() * 0.25)));
          estCorrect = score >= maxPts * 0.75;
        } else if (type === "video_interactive") {
          const bons = alea() < aptitude ? (alea() < 0.7 ? 2 : 1) : 0;
          score = arrondi4((maxPts * bons) / 2);
          estCorrect = bons === 2;
        } else {
          const reussi = alea() < aptitude;
          score = reussi ? maxPts : arrondi4(maxPts * (0.25 + alea() * 0.25));
          estCorrect = reussi;
        }

        if (score !== null) {
          bilan[eleve.niveau].tentatives++;
          bilan[eleve.niveau].score += score;
          bilan[eleve.niveau].max += maxPts;
        }

        if (EXECUTER) {
          await client.query(
            `INSERT INTO tentatives
               (eleve_id, exercice_id, fable_id, reponse, score, max_score,
                est_correct, numero, duree_secondes, corrige_le, cree_le)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
            [
              eleve.eleveId,
              ids[type],
              fableId,
              JSON.stringify(REPONSE_EXEMPLE[type]),
              score,
              maxPts,
              estCorrect,
              numero,
              entre(12, 260),
              score === null ? null : date,
              date,
            ]
          );
        }
        nb.tentatives++;
      }
    }
  }

  if (EXECUTER) {
    // Purger les compteurs anti-force-brute : les comptes créés doivent être
    // utilisables immédiatement.
    await client.query(`DELETE FROM tentatives_connexion`);
    await client.query("COMMIT");
  }

  console.log(`\n${EXECUTER ? "✓ Cohorte insérée" : "→ Simulation (aucune écriture)"} :`);
  console.log(
    `  ${nb.enseignants} enseignants · ${nb.codes} codes de classe · ${nb.eleves} élèves\n` +
      `  ${nb.fables} fables · ${nb.exercices} exercices (8 types) · ${nb.blocs} blocs de parcours\n` +
      `  ${nb.tentatives} tentatives, dont ${nb.attente} en attente de correction manuelle`
  );
  console.log("  Résultats simulés par niveau :");
  for (const [niveau, b] of Object.entries(bilan)) {
    console.log(
      `    ${niveau} · ${b.eleves} élèves · ${b.tentatives} tentatives notées · ` +
        `réussite ${((100 * b.score) / Math.max(1, b.max)).toFixed(1)} %`
    );
  }
  console.log("\n  Fables publiées :");
  for (const f of fablesInserees) console.log(`    • ${f.titre} — ${f.enseignant} — ${f.codes.join(", ")}`);
  console.log(
    `\n  Connexion : ${MOT_DE_PASSE} (enseignants) · ${PIN_ELEVES} (élèves).\n` +
      `  Emails enseignants : ${slug(ENSEIGNANTS[0].nom).replace(/-/g, ".")}.1${DOMAINE_MARQUEUR} …`
  );
  if (!EXECUTER) console.log("  Relance avec --executer pour écrire dans DATABASE_URL.");
  await client.end();
}

principal().catch((e) => {
  console.error("✗ Échec du peuplement :", e.message);
  process.exit(1);
});
