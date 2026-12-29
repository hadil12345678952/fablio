#!/usr/bin/env node
// ---------------------------------------------------------------------------
// normaliser-visuels.mjs — ramène chaque illustration de fable au format du corpus
//
// Le corpus visuel de Fablio a une géométrie unique : 1000×545 (ratio 1,83),
// JPEG progressif, ~130 ko. C'est ce que suppose l'interface : le bandeau de
// lecture côté élève est en `aspect-[16/8]` avec `object-cover`, et l'aperçu de
// l'éditeur en `aspect-[5/3]`. Un visuel 1376×768 à 415 ko casse à la fois la
// homogénéité visuelle et le poids de page.
//
// Usage :
//   node scripts/normaliser-visuels.mjs            # signale ce qui n'est pas au format
//   node scripts/normaliser-visuels.mjs --verser    # recode sur place
//
// Le script ne touche PAS les fichiers déjà conformes : pas de réencodage
// inutile, donc pas de génération perte de qualité à chaque exécution.
// ---------------------------------------------------------------------------

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const DOSSIER = path.resolve("public/images/fables");
const CIBLE = { largeur: 1000, hauteur: 545, qualite: 82, poidsMaxKo: 200 };
const VERSER = process.argv.includes("--verser");

if (!fs.existsSync(DOSSIER)) {
  console.error(`✗ Dossier introuvable : ${DOSSIER}`);
  process.exit(1);
}

const fichiers = fs
  .readdirSync(DOSSIER)
  .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
  .sort();

const tableaux = [];
let touches = 0;

for (const nom of fichiers) {
  const chemin = path.join(DOSSIER, nom);
  const avant = fs.statSync(chemin).size;
  const meta = await sharp(chemin).metadata();

  const bonFormat =
    meta.format === "jpeg" &&
    meta.width === CIBLE.largeur &&
    meta.height === CIBLE.hauteur &&
    avant <= CIBLE.poidsMaxKo * 1024;

  let note = "conforme";
  if (!bonFormat) {
    const ecarts = [];
    if (meta.format !== "jpeg") ecarts.push(`format ${meta.format}`);
    if (meta.width !== CIBLE.largeur || meta.height !== CIBLE.hauteur) {
      ecarts.push(`${meta.width}×${meta.height}`);
    }
    if (avant > CIBLE.poidsMaxKo * 1024) ecarts.push(`${Math.round(avant / 1024)} ko`);
    note = `à recoder (${ecarts.join(", ")})`;

    if (VERSER) {
      // On descend la qualité jusqu'à tenir sous le plafond de poids : une
      // illustration très détaillée (le Lion et le Rat, plein de ficelle) dépasse
      // les 200 ko dès le premier essai à q82.
      let buf = null;
      for (const q of [CIBLE.qualite, 76, 70, 64, 58]) {
        buf = await sharp(chemin)
          .resize(CIBLE.largeur, CIBLE.hauteur, { fit: "cover", position: "centre" })
          .jpeg({ quality: q, progressive: true, chromaSubsampling: "4:2:0" })
          .toBuffer();
        if (buf.length <= CIBLE.poidsMaxKo * 1024) break;
      }
      fs.writeFileSync(chemin, buf);
      touches++;
      note = `recodé → ${Math.round(buf.length / 1024)} ko`;
    }
  }

  tableaux.push({ fichier: nom, etat: note });
}

console.table(tableaux);

// --- En plus : deux fables différentes ne doivent PAS partager le même fichier.
// Un visuel recopié d'une fable sur l'autre est précisément l'anomalie signalée :
// le nom du fichier change mais les octets restent identiques, donc l'empreinte
// md5 est le seul contrôle fiable.
const empreintes = new Map();
const partages = [];
for (const nom of fichiers) {
  const somme = (await import("node:crypto")).createHash("md5")
    .update(fs.readFileSync(path.join(DOSSIER, nom))).digest("hex");
  if (empreintes.has(somme)) partages.push(`${nom} = ${empreintes.get(somme)}`);
  else empreintes.set(somme, nom);
}

if (partages.length) {
  console.log(`\n✗ Illustrations identiques (une fable vole le visuel d'une autre) :\n  ${partages.join("\n  ")}`);
} else {
  console.log(`\n✓ ${empreintes.size} illustrations, ${empreintes.size} empreintes distinctes.`);
}

const ko = fichiers.reduce((a, f) => a + fs.statSync(path.join(DOSSIER, f)).size, 0);
console.log(`  Poids total du corpus visuel : ${Math.round(ko / 1024)} ko`);

if (!VERSER && tableaux.some((t) => t.etat !== "conforme")) {
  console.log("\n→ relancer avec --verser pour normaliser.");
}

process.exit(partages.length ? 1 : 0);
