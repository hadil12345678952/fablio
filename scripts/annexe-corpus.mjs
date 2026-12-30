// Génère memoire/annexes/corpus-fablio.txt : la copie lisible, pour le jury, du jeu de
// données que le mémoire analyse. Distinction d'avec `analyse-corpus.mjs` : ici rien n'est
// calculé, tout est reporté — titres, textes, morales, et chaque item tel qu'il est stocké.
// Utilisation : node scripts/annexe-corpus.mjs
import { writeFileSync } from "node:fs";
import { FABLES } from "./donnees-fablio.mjs";

const L = [];
const today = new Date().toISOString().slice(0, 10);

L.push("ANNEXE — CORPUS FABLIO : LE JEU DE DONNÉES DE DÉMONSTRATION, REPORTÉ INTÉGRALEMENT");
L.push("====================================================================================");
L.push("");
L.push(`Source : scripts/donnees-fablio.mjs, tableau exporté \`FABLES\` (${FABLES.length} entrées).`);
L.push(`Régénéré le ${today} par \`node scripts/annexe-corpus.mjs\` — aucune ligne écrite à la main.`);
L.push("Ce fichier reporte le contenu ; `docs/CORPUS-FABLES.md` le mesure (`npm run corpus`).");
L.push("Les deux sont régénérables, donc vérifiables : si un chiffre du chapitre 2 est contesté,");
L.push("il suffit de relancer la commande.");
L.push("");
L.push("Rappel du cadrage (mémoire, ch. 2 et ch. 4) : ce corpus est un JEU DE DÉMONSTRATION");
L.push("produit pour ce travail. Les textes sont des adaptations en prose scolaire, non le");
L.push("texte de l'édition de référence ; les supports vidéo et H5P sont des exemples.");
L.push("Un enseignant qui reprend le dispositif est censé remplacer les deux.");
L.push("");

FABLES.forEach((f, n) => {
  const e = f.exos;
  L.push("=".repeat(80));
  L.push(`${String(n + 1).padStart(2, "0")}. ${f.titre}`);
  L.push(`    niveau ${f.niveau} — difficulté ${f.difficulte}`);
  L.push("=".repeat(80));
  L.push("");
  L.push("TEXTE DONNÉ À LIRE (tel que stocké ; ** = mis en évidence)");
  L.push(f.texte);
  L.push("");
  L.push("MORALE (colonne `morale`)");
  L.push(f.morale);
  L.push("");
  L.push(`SUPPORTS  vidéo : ${f.video}`);
  L.push(`          H5P   : ${f.h5p}`);
  L.push(`          image : ${f.visuel}`);
  L.push(`          scène : ${f.scene}`);
  L.push("");
  L.push("ITEMS — les huit types d'exercice. Position réelle dans le parcours (ordre des");
  L.push("blocs tel que le construit `construireBlocs()`) : 1 QCM · 2 vrai-faux · 3 trous ·");
  L.push("4 vidéo interactive · 5 remise en ordre · 6 associations · [morale en bloc de texte] ·");
  L.push("7 question ouverte · 8 activité H5P. La morale est donc donnée AVANT la question ouverte.");
  L.push("");

  L.push(`  [1] QCM — ${e.qcm.question}`);
  (e.qcm.options || []).forEach((o, i) => {
    const bon = (e.qcm.corrects || []).includes(i);
    L.push(`      ${bon ? "(x)" : "( )"} ${o}`);
  });
  L.push(`      cases correctes : ${(e.qcm.corrects || []).length} · réponse multiple autorisée : ${e.qcm.multiple ? "oui" : "non"}`);
  L.push("");

  L.push("  [2] VRAI / FAUX — un seul énoncé à tenir pour vrai ou pour faux");
  L.push(`      ${e.vrai_faux.enonce}`);
  L.push(`      attendu : ${e.vrai_faux.reponse ? "VRAI" : "FAUX"} (item tout-ou-rien)`);
  L.push("");

  L.push(`  [3] REMISE EN ORDRE (${e.ordre.elements.length} unités, ordre attendu)`);
  e.ordre.elements.forEach((x, i) => L.push(`      ${i + 1}. ${typeof x === "string" ? x : JSON.stringify(x)}`));
  L.push("");

  L.push(`  [4] ASSOCIATIONS (${e.association.paires.length} paires attendues)`);
  for (const p of e.association.paires) {
    const g = p.terme ?? p.gauche ?? p.depuis ?? "?";
    const d = p.trait ?? p.droite ?? p.vers ?? "?";
    L.push(`      ${g}  ->  ${d}`);
  }
  L.push("");

  L.push("  [5] TEXTE À TROUS ([ ] = case à remplir, / = variantes acceptées)");
  let phrase = "";
  e.texte_trous.segments.forEach((s, i) => {
    const r = e.texte_trous.reponses[i];
    phrase += s + (r ? `[${[].concat(r).join(" / ")}]` : "");
  });
  L.push(`      ${phrase}`);
  L.push(`      banque proposée à l'élève : ${(e.texte_trous.banque || []).join(", ") || "(aucune — saisie libre)"}${(e.texte_trous.banque || []).length ? "  [dont distracteurs]" : ""}`);
  L.push("");

  L.push(`  [6] QUESTION OUVERTE — ${e.question_ouverte.question}`);
  const ra = e.question_ouverte.reponsesAcceptees || [];
  L.push(`      mots-clés de correction automatique : ${ra.length ? ra.join(", ") : "(AUCUN → score null, correction manuelle systématique)"}`);
  L.push(`      corrigé type : ${e.question_ouverte.corrigeType || "(non stocké)"}`);
  L.push("");

  L.push("  [7] VIDÉO INTERACTIVE");
  L.push(`      source : ${e.video_interactive.videoUrl}`);
  for (const a of e.video_interactive.arrets || []) {
    L.push(`      arrêt à ${a.temps} s — ${a.question}`);
    (a.options || []).forEach((o, i) =>
      L.push(`        ${a.correct === i ? "(x)" : "( )"} ${typeof o === "string" ? o : JSON.stringify(o)}`)
    );
    if (a.explication) L.push(`        explication affichée après réponse : ${a.explication}`);
  }
  L.push("");

  L.push(`  [8] ACTIVITÉ H5P — ${e.h5p.titre}`);
  L.push(`      iframe : ${e.h5p.embedUrl} · hauteur ${e.h5p.hauteur} px`);
  L.push(
    `      validation automatique : ${e.h5p.validationAutomatique ? "oui" : "non"} · score demandé à l'élève : ${e.h5p.demanderScore ? "oui" : "non"}`
  );
  L.push("      (contenu hébergé hors de la base : seule l'adresse est stockée)");
  L.push("");
});

const txt = L.join("\n") + "\n";
writeFileSync(new URL("../memoire/annexes/corpus-fablio.txt", import.meta.url), txt, "utf8");
console.log(`✓ memoire/annexes/corpus-fablio.txt écrit (${FABLES.length} fables, ${txt.split("\n").length} lignes).`);
