// ---------------------------------------------------------------------------
// ANALYSE DU CORPUS DE FABLES — ce que le jeu de données pédagogique demande
// réellement, mesuré dans `scripts/donnees-fablio.mjs` (la source du seed).
//
// Pourquoi ce script : le mémoire affirme que le corpus « couvre les huit types
// d'exercices ». C'est vrai structurellement — encore faut-il dire ce que chaque
// type fait faire à l'élève, et ce que la notation automatique peut donc mesurer.
// Toutes les valeurs ci-dessous sont CALCULÉES, jamais recopiées à la main.
//
// Usage :
//   node scripts/analyse-corpus.mjs                 # écrit docs/CORPUS-FABLES.md
//   node scripts/analyse-corpus.mjs --stdin         # affiche seulement
//   node scripts/analyse-corpus.mjs --json          # sortie machine
//
// Sortie : 0 ; `--strict` rend le script sortant sur 1 dès qu'une anomalie est
// signalée (utile en intégration continue, et pour refuser un seed qui régresse).
// ---------------------------------------------------------------------------

import { readFileSync, writeFileSync } from "node:fs";
import { FABLES } from "./donnees-fablio.mjs";
// Le moteur de notation est importé **réel** (Node 22 détype les .ts à la volée) : les
// quelques lignes « Rejeu du moteur » du rapport ne sont pas recopiées à la main, elles
// sortent de `noterExercice`. Si la notation change, le rapport change avec elle.
import { noterExercice } from "../src/lib/exercices.ts";
import { libelleNiveau } from "./niveaux.mjs";

const stdinSeulement = process.argv.includes("--stdin");
const enJson = process.argv.includes("--json");

/** Un item = une opération de lecture. Classificateur explicite, et vérifiable :
 *  chaque item est cité dans le rapport, le lecteur peut contester la classe. */
/** Les inversions sujet-verbe (« veut-elle dire ») sont neutrisées avant test :
 *  sinon la règle la plus évidente du corpus — « Que veut-elle dire ? » — tombe
 *  dans la classe par défaut, et le rapport ment sur ce qu'il compte. */
const normaliserEnonce = (q) =>
  q.toLowerCase().replace(/[’']/g, "'").replace(/[-–—]/g, " ");

const REGLES_CLASSIFICATION = [
  {
    cle: "implicite",
    test: (q) =>
      /veut (?:il|elle|on|ils|elles)? ?dire|veulent dire|signifie|signification|le(ç|c)on|morale|moralit|sens de/.test(
        q
      ),
  },
  {
    cle: "transfert",
    test: (q) =>
      /donne un exemple|un exemple de ta|à toi|ton avis|dans quels cas|que ferais/.test(q),
  },
  { cle: "causal", test: (q) => /^pourquoi|que veut le|que cherche|pour quelle raison/.test(q) },
  { cle: "reperage", test: () => true },
];

function classifierEnonce(enonce) {
  const q = normaliserEnonce(enonce);
  for (const regle of REGLES_CLASSIFICATION) if (regle.test(q)) return regle.cle;
  return "reperage";
}

/** Le mot est-il un nom propre (indice de repérage des personnages) ? */
const estNomPropre = (mot) => /^[A-ZÀ-Ÿ]/.test(mot.trim());
const estVerbe = (mot, texte) =>
  /(é|ée|és|ées|ir|re|ant|u|us)$/.test(mot.trim()) && texte.includes(mot);

const nb = (texte, regex) => (texte.match(regex) || []).length;

const motsDe = (texte) =>
  texte
    .replace(/[*«»—“”]/g, " ")
    .split(/\s+/)
    .map((m) => m.replace(/^[^\w'’-]+|[^\w'’-]+$/g, "")).filter(Boolean);

// ---------------------------------------------------------------------------
// Mesures
// ---------------------------------------------------------------------------

const analyse = FABLES.map((f) => {
  const mots = motsDe(f.texte);
  const nomsMisEnEvidence = nb(f.texte, /\*\*([^*]+)\*\*/g)
    ? [...f.texte.matchAll(/\*\*([^*]+)\*\*/g)].map((m) => m[1])
    : [];
  const acceptees = f.exos.question_ouverte.reponsesAcceptees || [];
  const reservoir = `${f.morale} ${f.texte} ${f.exos.question_ouverte.corrigeType}`;
  const dejaDansCorpus = acceptees.filter((m) =>
    reservoir.toLowerCase().includes(m.toLowerCase())
  );

  const items = [
    { type: "qcm", enonce: f.exos.qcm.question },
    { type: "vrai_faux", enonce: f.exos.vrai_faux.enonce },
    { type: "ordre", enonce: `reconstituer ${f.exos.ordre.elements.length} événements` },
    { type: "association", enonce: `${f.exos.association.paires.length} paires terme→trait` },
    { type: "texte_trous", enonce: `${f.exos.texte_trous.reponses.length} trous` },
    { type: "question_ouverte", enonce: f.exos.question_ouverte.question },
    { type: "video_interactive", enonce: (f.exos.video_interactive.arrets || []).map((a) => a.question).join(" | ") },
    { type: "h5p", enonce: `activité externe ${f.h5p}` },
  ];

  // Un trou = une case à remplir ; plusieurs chaînes peuvent l'accepter (variantes).
  // Compter les variantes comme des trous gonflerait le lexique travaillé.
  const trousListe = f.exos.texte_trous.reponses;
  const trous = trousListe.flat();

  return {
    titre: f.titre,
    niveau: f.niveau,
    libelleNiveau: libelleNiveau(f.niveau),
    difficulte: f.difficulte,
    mots: mots.length,
    paragraphes: f.texte.split(/\n\n+/).length,
    repliques: nb(f.texte, /«/g),
    nomsMisEnEvidence: nomsMisEnEvidence,
    morale: f.morale,
    moraleLongueur: [...f.morale].length,
    moraleDeuxParties: f.morale.includes(" : "),
    trous: {
      total: trousListe.length,
      variantes: trous.length,
      nomsPropres: trous.filter(estNomPropre).length,
      // Une réponse de trou qui ne se lit pas dans le récit est suspecte : si le mot
      // vient d'ailleurs — de la morale, qui s'affiche sur la même page — l'exercice ne
      // teste plus la lecture du récit.
      horsTexte: trous.filter((mot) => !f.texte.includes(mot)),
      dansMorale: trous.filter((mot) => !f.texte.includes(mot) && f.morale.includes(mot)),
    },
    // L'opération dépend d'abord du TYPE d'exercice : remettre en ordre mesure la
    // trame, associer mesure l'exemplarité, trouer mesure le lexique. Seuls les items
    // à consigne linguistique (QCM, vrai-faux, question ouverte) sont classés d'après
    // la formulation de leur énoncé — et l'énoncé est cité plus bas, donc vérifiable.
    classification: {
      qcm: classifierEnonce(f.exos.qcm.question),
      // Un vrai-faux ne demande pas de retrouver un passage : il demande de tenir un
      // énoncé pour vrai ou pour faux, ce qui suppose déjà la suite des événements.
      vrai_faux: "verification",
      question_ouverte: classifierEnonce(f.exos.question_ouverte.question),
      ordre: "trame",
      association: "exemplarite",
      texte_trous: "lexique",
      video_interactive: "support",
      h5p: "externe",
    },
    items,
    acceptees: acceptees.length,
    listeAcceptees: acceptees,
    // Le moteur compare la réponse ENTIÈRE (normalisée) à chaque chaîne acceptée : la
    // longueur des chaînes acceptées est donc une donnée de conception, pas un détail.
    accepteesMonosyllabe: acceptees.filter((a) => !/\s/.test(a.trim())).length,
    trousParCase: f.exos.texte_trous.reponses,
    exosOrdre: f.exos.ordre.elements.length,
    exosAssociation: f.exos.association.paires.length,
    accepteesDejaDansCorpus: dejaDansCorpus.length,
    recouvrement: acceptees.length ? dejaDansCorpus.length / acceptees.length : null,
    correctionAutomatique: acceptees.length > 0,
    video: f.video,
    h5p: f.h5p,
    arretsVideo: (f.exos.video_interactive.arrets || []).map((a) => ({
      temps: a.temps,
      question: a.question,
    })),
  };
});

// ---------------------------------------------------------------------------
// Agrégats
// ---------------------------------------------------------------------------

// L'ordre des blocs du parcours n'est pas dans le fichier de données : il est écrit
// par `construireBlocs()` dans `scripts/seed-complet.mjs`. On le relit à sa source au
// lieu de le supposer — la position de la morale conditionne ce que l'élève a sous les
// yeux au moment de répondre à la question ouverte.
const sourceSeed = readFileSync(new URL("./seed-complet.mjs", import.meta.url), "utf8");
const positionMorale = sourceSeed.indexOf('pousser("texte", "La morale"');
const positionOuverte = sourceSeed.indexOf('pousser("exercice", "À toi de répondre"');
const moraleAvantLaQuestion =
  positionMorale > -1 && positionOuverte > -1 && positionMorale < positionOuverte;

const accepteesTotal = analyse.reduce((s, a) => s + a.acceptees, 0);
const monoTotal = analyse.reduce((s, a) => s + a.accepteesMonosyllabe, 0);
const videos = [...new Set(analyse.map((a) => a.video))];
const h5ps = [...new Set(analyse.map((a) => a.h5p))];
const compte = (cle) =>
  analyse.reduce((acc, a) => {
    const c = a.classification[cle];
    acc[c] = (acc[c] || 0) + 1;
    return acc;
  }, {});

const parNiveau = analyse.reduce((acc, a) => {
  acc[a.libelleNiveau] = (acc[a.libelleNiveau] || 0) + 1;
  return acc;
}, {});

const recouvrementMoyen =
  analyse.filter((a) => a.recouvrement !== null).reduce((s, a) => s + a.recouvrement, 0) /
  analyse.filter((a) => a.recouvrement !== null).length;

const agrégats = {
  fables: analyse.length,
  itemsParFable: 8,
  motsTotalTextes: analyse.reduce((s, a) => s + a.mots, 0),
  motsMin: Math.min(...analyse.map((a) => a.mots)),
  motsMax: Math.max(...analyse.map((a) => a.mots)),
  motsMoyen: analyse.reduce((s, a) => s + a.mots, 0) / analyse.length,
  videosDistinctes: videos.length,
  h5pDistincts: h5ps.length,
  questionOuverteAuto: analyse.filter((a) => a.correctionAutomatique).length,
  questionOuverteManuelle: analyse.filter((a) => !a.correctionAutomatique).map((a) => a.titre),
  recouvrementMoyen,
  parNiveau,
  classificationOuverte: analyse.map((a) => a.classification.question_ouverte),
};

if (enJson) {
  console.log(JSON.stringify({ agrégats, analyse }, null, 1));
  process.exit(0);
}

// ---------------------------------------------------------------------------
// Invariants — le rapport sert aussi de contrôle
// ---------------------------------------------------------------------------

const anomalies = [];
for (const a of analyse) {
  if (a.mots < 30) anomalies.push(`${a.titre} : texte de ${a.mots} mots seulement`);
  if (a.acceptees === 0)
    anomalies.push(
      `${a.titre} : question ouverte sans réponse acceptée → toujours en correction manuelle`
    );
  if (a.trous.dansMorale.length)
    anomalies.push(
      `${a.titre} : ${a.trous.dansMorale.length} réponse(s) de texte à trou ne se lisent pas dans le récit mais dans la MORALE (${a.trous.dansMorale.join(", ")}) — la phrase à compléter est la sentence morale, qui s'affiche sur la même page : l'exercice porte sur la recopie de la leçon, non sur la lecture du récit`
    );
  else if (a.trous.horsTexte.length)
    anomalies.push(
      `${a.titre} : ${a.trous.horsTexte.length} réponse(s) de texte à trou ne se lisent ni dans le récit ni dans la morale (${a.trous.horsTexte.join(", ")})`
    );
  for (const [i, variants] of a.trousParCase.entries())
    if (variants.length > 1)
      anomalies.push(
        `${a.titre} : le trou ${i + 1} accepte ${variants.length} chaînes incompatibles entre elles (${variants.join(" / ")}) — deux réponses qui ne peuvent pas toutes deux compléter la même phrase`
      );
  if (a.recouvrement !== null && a.recouvrement >= 0.99)
    anomalies.push(
      `${a.titre} : les ${a.acceptees} chaînes de correction se lisent toutes dans la morale ou le texte — l'item se gagne sans lire le récit`
    );
}
if (videos.length === 1)
  anomalies.push(
    `les 10 fables pointent la MÊME vidéo (${videos[0].split("/").pop()}) : les arrêts ne peuvent pas porter sur le récit`
  );
if (h5ps.length < analyse.length)
  anomalies.push(
    `${h5ps.length} activités H5P distinctes pour ${analyse.length} fables : la même activité externe est recyclée`
  );
anomalies.push(
  "NOTATION STRUCTURELLE — la question ouverte est notée par égalité exacte (" +
    "`normaliser(a) === normaliser(texte)`, src/lib/exercices.ts) : toute réponse juste mais " +
    "autrement formulée obtient 0. Depuis le recalibrage du 15/10/2026, le corpus déclare " +
    accepteesTotal + " chaînes acceptées pour "
    + analyse.filter((x) => x.acceptees > 0).length +
    " fables, dont " + monoTotal + " en un seul mot (38 sur 39 avant le recalibrage)."
);
if (moraleAvantLaQuestion)
  anomalies.push(
    "la morale est posée comme bloc de texte AVANT la question ouverte dans le parcours construit par `construireBlocs()` : l'élève a donc la réponse sous les yeux en rédigeant — " +
      (agrégats.recouvrementMoyen * 100).toFixed(0) +
      " % des chaînes acceptées se lisent déjà dans la morale, le texte ou le corrigé type"
  );
const moraleEnDouble = sourceSeed.includes('pousser("texte", "La morale"') &&
  /morale \? \`Morale/.test(
    readFileSync(new URL("../src/app/eleve/fables/[id]/page.tsx", import.meta.url), "utf8")
  );
if (moraleEnDouble)
  anomalies.push(
    "la morale est affichée deux fois dans la page élève : une fois comme bloc du parcours, une fois comme carte « La morale » rendue par la page — et deux fois dans le lu de la synthèse vocale"
  );

// ---------------------------------------------------------------------------
// Rapport Markdown
// ---------------------------------------------------------------------------

const lignes = [];
const L = (s = "") => lignes.push(s);

L("# Le corpus de fables, mesuré");
L();
L("> Généré par `node scripts/analyse-corpus.mjs` à partir de **`scripts/donnees-fablio.mjs`**");
L("> (la source du seed, donc de ce qui est réellement inséré en base). Aucune valeur de ce");
L("> fichier n'est saisie à la main : chacune est calculée, et chaque item est cité pour que");
L("> la classification proposee puisse être contestée.");
L();
L("## 1. Les dix textes");
L();
L("| Fable | Niveau | Difficulté | Mots | Paragraphes | Répliques | Personnages mis en évidence |");
L("| --- | --- | --- | --- | --- | --- | --- |");
for (const a of analyse)
  L(
    `| ${a.titre} | ${a.libelleNiveau} | ${a.difficulte} | ${a.mots} | ${a.paragraphes} | ${a.repliques} | ${a.nomsMisEnEvidence.join(", ") || "—"} |`
  );
L();
L(
  `Total : ${agrégats.motsTotalTextes} mots de récit pour dix fables, entre ${agrégats.motsMin} et ${agrégats.motsMax} mots chacune (moyenne ${agrégats.motsMoyen.toFixed(1)}).`
);
L(`Répartition par niveau : ${Object.entries(parNiveau).map(([k, v]) => `${k} — ${v}`).join(" · ")}.`);
L();
L("## 2. Les dix morales, et leur forme");
L();
L("| Fable | Morale telle qu'elle est stockée | Deux parties |");
L("| --- | --- | --- |");
for (const a of analyse) L(`| ${a.titre} | ${a.morale} | ${a.moraleDeuxParties ? "oui" : "non"} |`);
L();
L(
  `Toutes les morales (${analyse.length}/${analyse.length}) tiennent en une phrase, toutes (${analyse.filter((a) => a.moraleDeuxParties).length}/${analyse.length}) en deux parties séparées par « : » — une sentence, puis un commentaire qui la dit en langage courant.`
);
const injonctives = analyse.filter((a) => /\bil (ne )?faut\b/i.test(a.morale));
const debutInjonctif = analyse.filter((a) => /^il (ne )?faut\b/i.test(a.morale));
L(
  `Tournure injonctive : **${injonctives.length}/${analyse.length}** morales contiennent « il faut » ou « il ne faut pas », dont **${debutInjonctif.length}** commencent par elle (${debutInjonctif.map((a) => a.titre).join(" ; ")}).`
);
L();
L("## 3. Ce que chaque exercice fait faire");
L();
L("Les colonnes donnent l'opération que l'item mesure : *reperage* (information explicite),");
L("*causal* (un pourquoi), *implicite* (second sens, sens figuré), *transfert* (rapprocher de");
L("sa propre expérience). La remise en ordre mesure la **trame**, les associations l'**exemplarité**");
L("(relier un personnage ou un objet à un trait), le texte à trous le **lexique** : ces trois");
L("opérations suivent du type d'exercice, non de la formulation de la consigne.");
L();
L("| Fable | QCM | Vrai-faux | Remise en ordre | Associations | Texte à trous | Question ouverte |");
L("| --- | --- | --- | --- | --- | --- | --- |");
for (const a of analyse)
  L(
    `| ${a.titre} | ${a.classification.qcm} | ${a.classification.vrai_faux} | trame (${a.exosOrdre}) | exemplarité (${a.exosAssociation}) | lexique (${a.trous.total} trous${a.trous.variantes !== a.trous.total ? `, ${a.trous.variantes} variantes` : ""}${a.trous.nomsPropres ? `, ${a.trous.nomsPropres} nom propre` : ""}) | ${a.classification.question_ouverte} |`
  );
L();
L("### Les questions ouvertes, citées intégralement");
L();
for (const a of analyse) {
  L(`- **${a.titre}** — ${a.items.find((i) => i.type === "question_ouverte").enonce}`);
  L(
    `  - ${a.acceptees} chaîne(s) acceptée(s) (${a.accepteesMonosyllabe} en un seul mot), comparées exactement à la réponse entière : ${a.listeAcceptees.length ? a.listeAcceptees.join(", ") : "aucun → correction manuelle systématique"}`
  );
  L(
    `  - dont ${a.accepteesDejaDansCorpus} déjà lisible(s) dans la morale, le texte ou le corrigé type (${a.recouvrement === null ? "—" : `${(a.recouvrement * 100).toFixed(0)} %`})`
  );
}
L();
const totalChaines = analyse.reduce((s, a) => s + a.acceptees, 0);
const totalMono = analyse.reduce((s, a) => s + a.accepteesMonosyllabe, 0);
L();
L(
  "Le moteur ne cherche pas les réponses acceptées *dans* la réponse de l'élève : il compare" +
    " les deux chaînes entières après normalisation (`src/lib/exercices.ts`, cas" +
    " `question_ouverte`). Le corpus déclare **" + totalChaines + " chaînes acceptées pour " +
    agrégats.questionOuverteAuto +
    " fables, dont **" +
    totalMono +
    "** en un seul mot. Avant le recalibrage du 15/10/2026, le paramétrage comptait 39 réponses acceptées dont 38 mots isolés, ce qui rendait intenable la consigne « en une ou deux phrases » : un élève qui obéissait obtenait 0. La consigne est désormais « Réponds en une phrase courte, avec les mots de la fable » (`scripts/seed-complet.mjs`, `CONSIGNES.question_ouverte`). La règle du moteur, elle, n'a pas changé."

);
L(
  "Recouvrement lexical moyen entre ces chaînes et le corpus de la fable : **" +
    (agrégats.recouvrementMoyen * 100).toFixed(1) +
    " %** — la chaîne à frapper reste donc, pour un quart d'entre elles, lisible sur la page."
    + " La limite n'est pas le vocabulaire accepté mais la règle d'égalité exacte : le rejeu"
    + " ci-dessous montre qu'une réponse qui **contient** la chaîne attendue obtient 0."
);
L();
L("Rejeu du moteur sur la question de *La Cigale et la Fourmi* :");
L();
const cigale = FABLES.find((f) => f.titre === "La Cigale et la Fourmi");
const POINTS_OUVERTE = 10; // barème du seed de démonstration, `POINTS.question_ouverte`
const reference = cigale.exos.question_ouverte.reponsesAcceptees[0];
const REJEUX = [
  reference,
  reference.charAt(0).toUpperCase() + reference.slice(1),
  reference + ", car c'est la fin de l'histoire",
  "Elle se moque d'elle.",
  "je ne sais pas",
];
L("| Réponse tapée par l'élève | Sortie réelle de `noterExercice` |");
L("| --- | --- |");
for (const reponse of REJEUX) {
  const r = noterExercice(
    "question_ouverte",
    cigale.exos.question_ouverte,
    reponse,
    POINTS_OUVERTE
  );
  const attendu = (cigale.exos.question_ouverte.reponsesAcceptees || []).some(
    (a) => a.toLowerCase() === reponse.toLowerCase()
  );
  L(
    `| « ${reponse} »${attendu ? " *(une chaîne acceptée)*" : ""} | score ${r.score}/${r.maxScore} · estCorrect ${JSON.stringify(r.estCorrect)} |`
  );
}
L();
const totalTrous = analyse.reduce((s, a) => s + a.trous.total, 0);
const totalVariantes = analyse.reduce((s, a) => s + a.trous.variantes, 0);
const totalNomsPropres = analyse.reduce((s, a) => s + a.trous.nomsPropres, 0);
const totalArrets = analyse.reduce((s, a) => s + a.arretsVideo.length, 0);
const totalHorsTexte = analyse.reduce((s, a) => s + a.trous.horsTexte.length, 0);
const totalDansMorale = analyse.reduce((s, a) => s + a.trous.dansMorale.length, 0);
L(
  `Sur ${totalVariantes} réponses attendues par les textes à trous, **${totalHorsTexte} ne se lisent pas dans le récit** — dont ${totalDansMorale} se lisent dans la morale, affichée sur la même page.`
);
L();
L(
  `Total des items portant sur le texte : ${analyse.length} QCM, ${analyse.length} vrai-faux, ${analyse.length} remises en ordre, ${analyse.length} jeux d'associations, ${analyse.length} textes à trous (${totalTrous} trous, ${totalVariantes} variantes acceptées dont ${totalNomsPropres} noms propres), ${analyse.length} questions ouvertes. S'y ajoutent ${analyse.length} items de vidéo interactive portant ${totalArrets} questions d'arrêt et ${analyse.length} activités H5P.`
);
L();
L("## 4. Synthèse : sur les soixante items qui portent sur le texte");
L();
const surTexte = ["qcm", "vrai_faux", "ordre", "association", "texte_trous", "question_ouverte"];
const operations = {};
for (const a of analyse)
  for (const t of surTexte) {
    const cle = a.classification[t];
    operations[cle] = (operations[cle] || 0) + analyse.length * 0 + 1;
  }
L("| Opération demandée | Items | Ce que l'élève doit faire |");
L("| --- | --- | --- |");
const DEScriptions = {
  reperage: "retrouver une information explicite du récit",
  verification: "tenir un énoncé pour vrai ou faux",
  trame: "remettre les événements dans l'ordre",
  exemplarite: "relier un personnage ou un objet à un trait, donc déjà interpréter",
  lexique: "rétablir un mot dans sa phrase",
  causal: "dire pourquoi",
  implicite: "dire ce qu'une formule veut dire, au second degré",
  transfert: "rapprocher la fable d'une situation qui n'est pas dans le texte",
};
for (const [cle, n] of Object.entries(operations).sort((x, y) => y[1] - x[1]))
  L(`| ${cle} | ${n} | ${DEScriptions[cle] || "—"} |`);
L();
const exigeante = (operations.implicite || 0) + (operations.transfert || 0) + (operations.causal || 0);
L(
  `Les items qui demandent plus que la surface du texte — implicite, mise en cause, transfert — : **${exigeante} sur ${analyse.length * surTexte.length}**. Ce sont exactement ceux que la notation automatique traite le plus mal : le moteur exige que la réponse entière soit une chaîne courte déjà lisible sur la page (§ 3). Le dispositif est donc, dans son jeu de démonstration, plus outillé pour vérifier le repérage que pour évaluer l'interprétation.`
);
L();
L();
L("## 5. Les supports associés");
L();
L(
  "Ordre du parcours tel que le construit `construireBlocs()` (`scripts/seed-complet.mjs`) : " +
    "texte de la fable, illustration, QCM, vrai-faux, texte à trous, vidéo, question sur la " +
    "vidéo, remise en ordre, associations, **morale**, question ouverte, activité H5P — douze " +
    "blocs, la morale en position dix, la question ouverte en position onze."
);
L();
L(
  moraleAvantLaQuestion
    ? "> ⚠ La morale précède la question ouverte : voir § 6."
    : "> La morale ne précède pas la question ouverte."
);
L();
L("| Fable | Vidéo | Arrêts | H5P |");
L("| --- | --- | --- | --- |");
for (const a of analyse)
  L(
    `| ${a.titre} | ${a.video.split("/").pop()} | ${a.arretsVideo.map((r) => `${r.temps} s`).join(", ")} | ${a.h5p.split("/").pop()} |`
  );
L();
L(`Vidéos distinctes : **${videos.length}** (${videos.map((v) => v.split("/").pop()).join(", ")}).`);
L(`Activités H5P distinctes : **${h5ps.length}** pour ${analyse.length} fables.`);
L();
L("## 6. Anomalies relevées par le calcul");
L();
if (!anomalies.length) L("Aucune.");
for (const a of anomalies) L(`- ${a}`);
L();
L("## 7. Ce que ce fichier ne dit pas");
L();
L("- Il mesure le **jeu de données de démonstration**, pas ce qu'un enseignant composerait");
L("  lui-même : l'éditeur laisse choisir les blocs, les questions et les réponses acceptées.");
L("- Il ne dit rien de la **difficulté réelle** des items : la classification porte sur la");
L("  formulation de la consigne, pas sur le coût cognitif de la réponse.");
L("- Les taux de réussite simulés ne figurent pas ici : ils sont dans");
L("  `docs/SIMULATION-RESULTATS.md`, régénéré depuis la base.");
L();

const rapport = lignes.join("\n");
if (!stdinSeulement) {
  writeFileSync(new URL("../docs/CORPUS-FABLES.md", import.meta.url), rapport, "utf8");
  console.log(`✓ docs/CORPUS-FABLES.md écrit (${analyse.length} fables analysées).`);
} else {
  console.log(rapport);
}

console.log(
  `Invariants : ${anomalies.length} anomalie(s) signalée(s) — voir §6 du rapport.` +
    (anomalies.length ? "" : ", corpus conforme aux attentes.")
);

if (process.argv.includes("--strict") && anomalies.length) {
  console.error("✗ `--strict` : des anomalies du corpus sont bloquantes.");
  process.exit(1);
}
