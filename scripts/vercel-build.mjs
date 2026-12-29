// ---------------------------------------------------------------------------
// Commande de build Vercel — Fablio
// ---------------------------------------------------------------------------
//
// POURQUOI CE SCRIPT (audit du 15/10/2026)
//
// La documentation de déploiement enchaînait, dans la commande de build Vercel :
//
//     npx drizzle-kit push && npm run build
//
// Or une commande de build s'exécute aussi pour **chaque déploiement de
// prévisualisation**, et Vercel partage les variables d'environnement de
// production avec les aperçus par défaut. Résultat : la moindre branche testée
// envoyait un `drizzle-kit push` — donc un DDL (créations, et dans le pire des
// cas suppressions/questions de troncature) — sur la base **de production**
// partagée. Un aperçu doit être sans effet de bord.
//
// Désormais :
//   • VERCEL_ENV=production … le schéma est poussé (comportement attendu), puis build ;
//   • preview / development … AUCUNE écriture de schéma, puis build ;
//   • forcer un push sur un aperçu : FABLIO_SCHEMA_PUSH=1 (à réserver à une base
//     d'aperçu isolée — idéalement une branche Neon, voir DEPLOIEMENT.md §« aperçus ») ;
//   • désactiver le push même en production : FABLIO_SCHEMA_PUSH=0 (migrations
//     gérées à la main) ;
//   • peupler la base de démonstration en fin de build production :
//     FABLIO_SEED_COHORTE=1 (ou `forcer`) — voir l'étape 3 ci-dessous.
//
// Le script ne fait JAMAIS échouer le build pour un problème de schéma en
// prévisualisation : un aperçu doit rester consultable, même sans base.
// ---------------------------------------------------------------------------

import { spawnSync } from "node:child_process";
// Lit .env en local (sans effet sur Vercel, où les variables viennent de la
// configuration du projet) : le script prend ainsi les mêmes décisions de push
// ici et là-bas.
import "dotenv/config";

const env = process.env;
const environnement = env.VERCEL_ENV ?? "development";
const surVercel = env.VERCEL === "1";

function lancer(commande, arguments_, label) {
  console.log(`\n\x1b[1m▸ ${label}\x1b[0m`);
  const res = spawnSync(commande, arguments_, {
    stdio: "inherit",
    env,
    shell: false,
  });
  if (res.error) throw res.error;
  return res.status ?? 1;
}

// --- 1. Schéma --------------------------------------------------------------
const pousseExplicitement = env.FABLIO_SCHEMA_PUSH;
const doitPousser =
  pousseExplicitement === "1"
    ? true
    : pousseExplicitement === "0"
      ? false
      : environnement === "production";

if (!env.DATABASE_URL) {
  console.log(
    "⚠ DATABASE_URL absente : aucun push de schéma, et l'application tournera en mode dégradé " +
      "(/api/health répondra ok:false). Définissez la variable pour cet environnement dans Vercel."
  );
} else if (!doitPousser) {
  console.log(
    `ℹ Environnement « ${environnement} » : push de schéma IGNORÉ volontairement ` +
      `(aucun effet de bord sur une base partagée depuis un aperçu). ` +
      `Pour isoler vos aperçus, créez une branche Neon par aperçu et pointez-y DATABASE_URL ; ` +
      `pour forcer ici : FABLIO_SCHEMA_PUSH=1.`
  );
} else {
  const code = lancer("npx", ["--no-install", "drizzle-kit", "push"], `Schéma (${environnement})`);
  if (code !== 0) {
    if (surVercel && environnement === "production") {
      console.error(
        "✗ Le push de schéma a échoué. Cause la plus fréquente : `drizzle-kit push` pose une " +
          "question interactive (contrainte/index divergents) et n'a pas de terminal. " +
          "Rattrapage : lancer une fois « DATABASE_URL=… node scripts/setup-db.mjs » depuis un poste " +
          "avec terminal, puis relancer le déploiement."
      );
      process.exit(code);
    }
    console.warn("⚠ Push de schéma sans succès : le build continue (aperçu consultable malgré tout).");
  }
}

// --- 2. Build ---------------------------------------------------------------
const codeBuild = lancer("npx", ["--no-install", "next", "build"], "Build Next.js");
if (codeBuild !== 0) process.exit(codeBuild);

// --- 3. Cohorte de démonstration (interrupteur explicite) -------------------
//
// POURQUOI ICI : DATABASE_URL est déclarée « sensitive » dans Vercel — sa valeur
// n'est lisible par personne, pas même par le propriétaire via l'API. Impossible
// donc de peupler la base de production depuis un poste de travail sans recoller
// le secret. Or le build, lui, reçoit DATABASE_URL : c'est le seul endroit où le
// script d'insertion peut tourner sans que personne ne manipule la chaîne.
//
// Le peuplement reste optionnel et explicite :
//   FABLIO_SEED_COHORTE=1        insère la cohorte si elle est absente (idempotent)
//   FABLIO_SEED_COHORTE=forcer   la supprime puis la reconstruit à l'identique
//   absent / 0                   AUCUNE écriture de contenu (comportement par défaut)
//
// Réservé à la PRODUCTION : un aperçu ne doit jamais écrire dans une base partagée
// (c'est exactement le reproche fait à l'ancienne commande de build en haut du
// fichier). La suppression se fait par le marqueur de domaine des comptes de
// démonstration, jamais par un DELETE global.
const graine = (env.FABLIO_SEED_COHORTE || "").trim().toLowerCase();
if (graine && graine !== "0") {
  if (environnement !== "production") {
    console.log(
      `ℹ FABLIO_SEED_COHORTE=${graine} ignoré dans cet environnement « ${environnement} » : ` +
        `le peuplement de démonstration ne s'exécute qu'en production.`
    );
  } else if (!env.DATABASE_URL) {
    console.warn("⚠ FABLIO_SEED_COHORTE demande une base : DATABASE_URL est absente, rien n'est fait.");
  } else {
    const options = graine === "forcer" ? ["--forcer", "--executer"] : ["--executer"];
    const code = lancer("node", ["scripts/seed-complet.mjs", ...options], `Cohorte de démonstration (${graine})`);
    if (code !== 0) {
      // Volontaire : on ne casse pas un déploiement pour un problème de contenu.
      // L'application est saine, il suffira de relancer un build avec l'interrupteur.
      console.warn(
        `⚠ Le peuplement de la cohorte a échoué (code ${code}) — le déploiement continue.\n` +
          `  L'application tourne, sans le contenu de démonstration. ` +
          `Relancez un déploiement avec FABLIO_SEED_COHORTE=${graine} pour réessayer.`
      );
    } else {
      // Ne pas affirmait « insérée » alors que le script a pu ne rien faire
      // (cohorte déjà présente) : le message reste factuel.
      console.log(
        "✓ Étape de peuplement terminée sans erreur (insertion, ou cohorte déjà présente).\n" +
          "  Retirez FABLIO_SEED_COHORTE du projet pour que les builds suivants restent\n" +
          "  sans effet de bord sur les données."
      );
    }
  }
}

// ---------------------------------------------------------------------------
// 4. Renommage des niveaux hérités (CE2 / CM1 / CM2 → 3ᵉ / 4ᵉ / 5ᵉ année)
// ---------------------------------------------------------------------------
// Décision de cadrage du mémoire (chapitre 1, § 1.5) : le terrain visé est tunisien.
// Le niveau n'est pas une colonne : il vit dans `codes_parrainage.etiquette` et dans
// le préfixe du code. Ce pas ne migre donc aucun schéma, il retabule des libellés.
// Réservé à la PRODUCTION, explicite, et cantonné aux comptes de démonstration :
//   FABLIO_RENAME_NIVEAUX=1        étiquettes seules (les codes restent valables)
//   FABLIO_RENAME_NIVEAUX=codes    étiquettes ET codes (avant toute séance réelle)
// Sans la variable : aucune écriture.
const renommage = (env.FABLIO_RENAME_NIVEAUX || "").trim().toLowerCase();
if (renommage && renommage !== "0") {
  if (environnement !== "production") {
    console.log(
      `ℹ FABLIO_RENAME_NIVEAUX=${renommage} ignoré dans cet environnement « ${environnement} ».`
    );
  } else if (!env.DATABASE_URL) {
    console.warn("⚠ FABLIO_RENAME_NIVEAUX demande une base : DATABASE_URL est absente, rien n'est fait.");
  } else {
    const options = ["--executer"].concat(renommage === "codes" ? ["--codes"] : []);
    const code = lancer(
      "node",
      ["scripts/renommer-niveaux.mjs", ...options],
      `Niveaux : renommage (${renommage})`
    );
    if (code !== 0)
      console.warn(
        `⚠ Le renommage des niveaux a échoué (code ${code}) — le déploiement continue.`
      );
    else
      console.log(
        "✓ Renommage des niveaux terminé.\n" +
          "  Retirez FABLIO_RENAME_NIVEAUX du projet après usage : un code de classe\n" +
          "  changé invalide les identifiants déjà distribués aux élèves."
      );
  }
}

process.exit(0);
