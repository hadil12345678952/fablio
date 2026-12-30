import { CODES_NIVEAUX } from "./niveaux.mjs";

// ---------------------------------------------------------------------------
// JEU DE DONNÉES PÉDAGOGIQUES — 10 fables complètes, tous types d'exercices.
// Consommé par scripts/seed-complet.mjs. Contenus rédigés pour des élèves de
// 3ᵉ → 5ᵉ année de l'enseignement de base (8-11 ans) ; textes et morales de
// Jean de La Fontaine (domaine public), adaptés aux niveaux.
// Correspondance assumée avec l'ancienne désignation : CE2 ≈ 3ᵉ année, CM1 ≈ 4ᵉ, CM2 ≈ 5ᵉ
// (voir scripts/niveaux.mjs ; décision annoncée au chapitre 1 § 1.5 du mémoire).
//
// Chaque fable fournit les 8 types d'exercices du moteur (TYPES_EXERCICES) :
//   qcm · vrai_faux · texte_trous · ordre · association · question_ouverte
//   video_interactive · h5p
// Les payloads respectent STRICTEMENT les contrats de validerPayload() et
// validerContenuBloc(strict) — sinon la publication serait refusée.
// ---------------------------------------------------------------------------

/**
 * Un visuel PAR fable, et un seul.
 *
 * Avant : trois fichiers et une affectation cyclique `VISUELS[i]`, donc 7 fables
 * sur 10 portaient l'illustration d'une autre (le Lion et le Rat montraient la
 * Cigale et la Fourmi). Le nom du fichier est maintenant DÉRIVÉ du titre :
 * coller la photo d'une autre fable n'est plus possible par étourderie, et
 * `scripts/normaliser-visuels.mjs` vérifie que les dix fichiers existent et
 * qu'ils n'ont pas la même empreinte.
 *
 * Correspondance attendue avec public/images/fables/ :
 *   La Cigale et la Fourmi      → cigale-fourmi.jpg
 *   Le Corbeau et le Renard     → corbeau-renard.jpg
 *   Le Lièvre et la Tortue      → lievre-tortue.jpg
 *   Le Lion et le Rat           → lion-rat.jpg
 *   La Grenouille et le Bœuf    → grenouille-boeuf.jpg
 *   Le Loup et l'Agneau         → loup-agneau.jpg
 *   Le Petit Poisson et le Pêcheur → petit-poisson-pecheur.jpg
 *   La Fourmi et la Colombe     → fourmi-colombe.jpg
 *   La Laitière et le Pot au lait → laitiere-pot-au-lait.jpg
 *   Le Chêne et le Roseau       → chene-roseau.jpg
 */
const sansAccents = (chaine) =>
  chaine
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/œ/g, "oe")
    .replace(/Œ/g, "Oe");

/** Mots que le nom de fichier ignore : articles et conjonctions. */
const MOTS_VIDES = ["le", "la", "les", "l", "un", "une", "et", "ou"];

/** « La Cigale et la Fourmi » → « cigale-fourmi ». */
export const slugDe = (titre) =>
  sansAccents(titre)
    .toLowerCase()
    .replace(/['’]/g, " ")
    .split(/[^a-z0-9]+/)
    .filter((mot) => mot && !MOTS_VIDES.includes(mot))
    .join("-");

const visuelDe = (titre) => `/images/fables/${slugDe(titre)}.jpg`;

/** Exemple CC0 stable (MDN) pour les blocs vidéo : lit réellement un fichier. */
const VIDEO = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
/** Intégrations H5P publiques (à remplacer par les activités de l'école). */
const H5P = [
  "https://h5p.org/h5p/embed/1013",
  "https://h5p.org/h5p/embed/1063",
  "https://h5p.org/h5p/embed/1130",
];

const F = (f) => f;

const FABLES_BRUTES = [
  F({
    titre: "La Cigale et la Fourmi",
    niveau: "3e",
    difficulte: "facile",
    texte:
      "La **Cigale**, étourdie, avait chanté tout l'été. Voici les froids venus : elle se trouva sans provision.\n\n" +
      "Elle alla demander à la **Fourmi**, sa voisine, de lui prêter de quoi vivre jusqu'à la saison nouvelle.\n\n" +
      "« Que faisiez-vous au temps chaud ? demanda la Fourmi.\n— Nuit et jour, je chantais, je ne m'en défends.\n— Vous chantiez ? J'en suis fort aie. Eh bien ! dansez maintenant. »",
    morale:
      "Il faut penser à l'avenir : travailler pendant qu'il est temps, pour ne pas mendier plus tard.",
    video: VIDEO,
    h5p: H5P[0],
    exos: {
      qcm: {
        question: "Que faisait la Cigale pendant tout l'été ?",
        options: ["Elle chantait", "Elle stockait du blé", "Elle dormait", "Elle creusait son terrier"],
        corrects: [0],
        multiple: false,
      },
      vrai_faux: { enonce: "La Fourmi prête quand même de la nourriture à la Cigale.", reponse: false },
      texte_trous: {
        segments: ["La ", ", étourdie, avait ", " tout l'été. Voici les ", " venus."],
        reponses: [["Cigale"], ["chanté"], ["froids"]],
        banque: ["Fourmi", "été", "danser"],
      },
      ordre: {
        elements: [
          "La Cigale a chanté tout l'été.",
          "L'hiver arrive, elle n'a rien à manger.",
          "Elle demande de l'aide à la Fourmi.",
          "La Fourmi lui refuse le prêt.",
          "La Cigale devra danser l'hiver.",
        ],
      },
      association: {
        paires: [
          { gauche: "La Cigale", droite: "insouciante" },
          { gauche: "La Fourmi", droite: "prévoyante" },
          { gauche: "L'été", droite: "le temps de travailler" },
          { gauche: "L'hiver", droite: "le temps du besoin" },
        ],
      },
      question_ouverte: {
        question: "À la fin, la Fourmi dit : « dansez maintenant ». Que veut-elle dire ?",
        corrigeType:
          "Elle lui reproche d'avoir chanté au lieu de mettre de la nourriture de côté : maintenant elle subit les conséquences de son insouciance.",
        reponsesAcceptees: [
          "elle lui reproche de ne pas avoir travaillé",
          "elle subit les conséquences",
          "elle n'a rien prévu pour l'hiver",
          "elle a été insouciante",
        ],
      },
      video_interactive: {
        videoUrl: VIDEO,
        arrets: [
          {
            temps: 2,
            question: "Comment s'appelle le lieu où travaille la Fourmi ?",
            options: ["Sa fourmilière", "Son terrier", "Sa ruche"],
            correct: 0,
            explication: "La Fourmi vit dans une fourmilière et y stocke sa nourriture.",
          },
          {
            temps: 5,
            question: "Que met la Fourmi de côté pour l'hiver ?",
            options: ["Des grains de blé", "Des feuilles mortes", "Rien du tout"],
            correct: 0,
            explication: "Elle récolte des graines pendant les beaux jours.",
          },
        ],
      },
      h5p: { embedUrl: H5P[0], titre: "Associe les saisons aux bons travaux", hauteur: 380, validationAutomatique: false, demanderScore: true },
    },
  }),

  F({
    titre: "Le Corbeau et le Renard",
    niveau: "3e",
    difficulte: "facile",
    texte:
      "Maître **Corbeau**, sur un arbre perché, tenait en son bec un fromage.\n\n" +
      "Maître **Renard**, par l'odeur attiré, lui tint à peu près ce langage : « Hé ! bonjour, Monsieur du Corbeau. Que vous êtes joli ! que vous me semblez beau ! Sans mentir, si votre ramage se rapporte à votre plumage, vous êtes le phénix des hôtes de ces bois. »\n\n" +
      "À ces mots le Corbeau, transporté de joie, poussa un cri : il laissa tomber le fromage. le Renard le prit et dit : « Apprenez que tout flatteur vit aux dépens de celui qui l'écoute. »",
    morale:
      "Il ne faut pas se fier aux flatteurs : ils vivent aux dépens de ceux qui les écoutent.",
    video: VIDEO,
    h5p: H5P[1],
    exos: {
      qcm: {
        question: "Que tenait le Corbeau dans son bec ?",
        options: ["Un fromage", "Une tartine", "Un ver", "Une plume"],
        corrects: [0],
        multiple: false,
      },
      vrai_faux: { enonce: "Le Renard a attrapé le fromage en secouant l'arbre.", reponse: false },
      texte_trous: {
        segments: ["Maître ", ", sur un arbre ", ", tenait en son bec un ", "."],
        reponses: [["Corbeau"], ["perché"], ["fromage"]],
        banque: ["Renard", " perché"],
      },
      ordre: {
        elements: [
          "Le Corbeau tient un fromage sur sa branche.",
          "Le Renard sent l'odeur du fromage.",
          "Le Renard flatte le Corbeau.",
          "Le Corbeau, fier, ouvre le bec pour chanter.",
          "Le fromage tombe et le Renard le prend.",
        ],
      },
      association: {
        paires: [
          { gauche: "Le Corbeau", droite: "se laisse tromper par la vanité" },
          { gauche: "Le Renard", droite: "utilise la flatterie" },
          { gauche: "Le fromage", droite: "la récompense du flatteur" },
          { gauche: "Le chant", droite: "ce qui fait tomber la proie" },
        ],
      },
      question_ouverte: {
        question: "Quelle leçon le Renard donne-t-il à la fin ? Explique avec tes mots.",
        corrigeType:
          "Tout flatteur vit aux dépens de celui qui l'écoute : celui qui loue sans sincérité cherche un intérêt.",
        reponsesAcceptees: [
          "il ne faut pas croire les flatteurs",
          "tout flatteur vit aux dépens de celui qui l'écoute",
          "sa vanité lui a fait perdre le fromage",
          "il mentait pour obtenir le fromage",
        ],
      },
      video_interactive: {
        videoUrl: VIDEO,
        arrets: [
          {
            temps: 2,
            question: "Sur quoi le Corbeau est-il posé ?",
            options: ["Une branche", "Un toit", "Un rocher"],
            correct: 0,
            explication: "Il est perché au sommet d'un grand arbre.",
          },
          {
            temps: 5,
            question: "Qui est trompé dans cette fable ?",
            options: ["Le Corbeau", "Le Renard", "Personne"],
            correct: 0,
            explication: "Le Corbeau croit les louanges et perd son fromage.",
          },
        ],
      },
      h5p: { embedUrl: H5P[1], titre: "Qui dit quoi ? Le Corbeau ou le Renard", hauteur: 380, validationAutomatique: true, demanderScore: false },
    },
  }),

  F({
    titre: "Le Lièvre et la Tortue",
    niveau: "3e",
    difficulte: "facile",
    texte:
      "Le **Lièvre** se moquait de la **Tortue**, qui portait toujours sa maison sur son dos. « Viens donc courir contre moi ! » dit la Tortue. Le Lièvre, moqueur, accepte.\n\n" +
      "Partie la première, la Tortue avance sans s'arrêter. Le Lièvre, croyant avoir le temps, broute l'herbe, se couche et s'endort.\n\n" +
      "Quand il se réveille, la Tortue touche au but.",
    morale:
      "Rien ne sert de courir, il faut partir à point : la constance vaut mieux que la vitesse sans effort.",
    video: VIDEO,
    h5p: H5P[2],
    exos: {
      qcm: {
        question: "Pourquoi le Lièvre perd-il la course ?",
        options: ["Il s'endort et méprise son adversaire", "Il se blesse à la patte", "Il prend le mauvais chemin", "La Tortue est plus rapide"],
        corrects: [0],
        multiple: false,
      },
      vrai_faux: { enonce: "La Tortue gagne la course sans s'arrêter.", reponse: true },
      texte_trous: {
        segments: ["Rien ne sert de ", ", il faut ", " à point."],
        reponses: [["courir"], ["partir"]],
        banque: ["gagner", "trotter"],
      },
      ordre: {
        elements: [
          "Le Lièvre se moque de la lenteur de la Tortue.",
          "La course est acceptée.",
          "Le Lièvre s'arrête pour dormir.",
          "La Tortue avance sans s'arrêter.",
          "La Tortue arrive la première.",
        ],
      },
      association: {
        paires: [
          { gauche: "Le Lièvre", droite: "trop confiant" },
          { gauche: "La Tortue", droite: "persévérante" },
          { gauche: "Dormir", droite: "la faute du Lièvre" },
          { gauche: "Arriver à point", droite: "la règle de la Tortue" },
        ],
      },
      question_ouverte: {
        question: "Donne un exemple de ta vie d'élève où la persévérance vaut mieux que la rapidité.",
        corrigeType:
          "Toute réponse cohérente : apprendre ses leçons un peu chaque jour plutôt que la veille du contrôle, s'entraîner à lire, etc.",
        reponsesAcceptees: [],
      },
      video_interactive: {
        videoUrl: VIDEO,
        arrets: [
          {
            temps: 2,
            question: "Qui se repose pendant la course ?",
            options: ["Le Lièvre", "La Tortue", "Les deux"],
            correct: 0,
            explication: "Le Lièvre est sûr de gagner et fait une sieste.",
          },
          {
            temps: 5,
            question: "Quelle qualité gagne à la fin ?",
            options: ["La patience", "La vitesse", "La force"],
            correct: 0,
            explication: "La Tortue gagne par sa constance.",
          },
        ],
      },
      h5p: { embedUrl: H5P[2], titre: "Vrai ou faux sur la course", hauteur: 380, validationAutomatique: false, demanderScore: true },
    },
  }),

  F({
    titre: "Le Lion et le Rat",
    niveau: "4e",
    difficulte: "moyen",
    texte:
      "Il faut, aussi bien qu'aux grands, qu'on fasse service aux **petits**. Un **Lion** tenait un **Rat** sous sa patte ; le Rat obtint grâce, et promit qu'un jour il s'en acquitterait.\n\n" +
      "Le Lion, tombé dans un filet, ne put se sauver de ses pattes ni de sa force. Le Rat vint limer les liens et le délivra.",
    morale:
      "Nul n'est si petit qu'il ne puisse être utile un jour : patience et longueur de temps font plus que force.",
    video: VIDEO,
    h5p: H5P[0],
    exos: {
      qcm: {
        question: "Comment le Rat délivre-t-il le Lion ?",
        options: ["Il lime les cordes du filet", "Il appelle d'autres lions", "Il mord le chasseur", "Il creuse sous le filet"],
        corrects: [0],
        multiple: false,
      },
      vrai_faux: { enonce: "Le Lion avait d'abord méprisé le petit Rat.", reponse: true },
      texte_trous: {
        segments: ["Un ", " tenait un ", " sous sa patte."],
        reponses: [["Lion"], ["Rat"]],
        banque: ["Renard", "Cerf"],
      },
      ordre: {
        elements: [
          "Le Rat est attrapé par le Lion.",
          "Le Lion lui laisse la vie.",
          "Le Lion tombe dans un filet.",
          "Le Rat ronge les liens.",
          "Le Lion est délivré.",
        ],
      },
      association: {
        paires: [
          { gauche: "Le Lion", droite: "la force impuissante" },
          { gauche: "Le Rat", droite: "le petit qui rend service" },
          { gauche: "Le filet", droite: "le piège" },
          { gauche: "Les dents du Rat", droite: "l'outil de la délivrance" },
        ],
      },
      question_ouverte: {
        question: "Que veut dire « il faut qu'on fasse service aux petits » ?",
        corrigeType:
          "Il ne faut mépriser personne : les plus faibles peuvent nous être utiles un jour.",
        reponsesAcceptees: [
          "il ne faut pas mépriser les plus petits",
          "un petit peut nous être utile un jour",
          "il faut aider les plus faibles",
        ],
      },
      video_interactive: {
        videoUrl: VIDEO,
        arrets: [
          {
            temps: 2,
            question: "Qui aide le Lion au final ?",
            options: ["Le Rat", "Un autre Lion", "Le chasseur"],
            correct: 0,
            explication: "C'est le petit Rat, grâce à ses dents.",
          },
          {
            temps: 5,
            question: "Quelle qualité sauve le Lion ?",
            options: ["La bonté qu'il a eue", "Sa vitesse", "Sa ruse"],
            correct: 0,
            explication: "En épargnant le Rat, il s'était fait un ami.",
          },
        ],
      },
      h5p: { embedUrl: H5P[0], titre: "Comprendre le piège du Lion", hauteur: 380, validationAutomatique: true, demanderScore: false },
    },
  }),

  F({
    titre: "La Grenouille et le Bœuf",
    niveau: "4e",
    difficulte: "moyen",
    texte:
      "Une **Grenouille**, voyant un **Bœuf** d'énorme taille, l'admira et l'envia ; elle enfle, se gonfle et tâche de devenir grosse comme lui.\n\n" +
      "« Regarde, ma sœur, s'il est assez gros ? — Non. — Ni maintenant ? — Toujours moins. » À force de s'enfler, la Grenouille creva.",
    morale:
      "Tout homme qui s'élève au-dessus de son état se perd : il faut se connaître et ne pas se gonfler d'orgueil.",
    video: VIDEO,
    h5p: H5P[1],
    exos: {
      qcm: {
        question: "Que fait la Grenouille pour ressembler au Bœuf ?",
        options: ["Elle se gonfle d'air", "Elle mange beaucoup", "Elle dort", "Elle court autour de lui"],
        corrects: [0],
        multiple: false,
      },
      vrai_faux: { enonce: "La Grenouille réussit à devenir aussi grosse que le Bœuf.", reponse: false },
      texte_trous: {
        segments: ["À force de ", ", la Grenouille ", "."],
        reponses: [["s'enfler"], ["creva"]],
        banque: ["grogner", "bondir"],
      },
      ordre: {
        elements: [
          "La Grenouille voit le Bœuf.",
          "Elle l'admire et l'envie.",
          "Elle se met à enfler.",
          "Sa sœur l'avertit.",
          "La Grenouille crève.",
        ],
      },
      association: {
        paires: [
          { gauche: "La Grenouille", droite: "vaniteuse" },
          { gauche: "Le Bœuf", droite: "modèle démesuré" },
          { gauche: "S'enfler", droite: "vouloir paraître" },
          { gauche: "Crèver", droite: "la fin de l'excès" },
        ],
      },
      question_ouverte: {
        question: "Pourquoi la sœur de la Grenouille lui dit-elle « toujours moins » ?",
        corrigeType:
          "Elle lui fait comprendre la vérité : elle ne sera jamais aussi grosse qu'un Bœuf, et l'orgueil la pousse à sa perte.",
        reponsesAcceptees: [
          "elle ne sera jamais aussi grosse qu'un bœuf",
          "sa sœur lui dit la vérité",
          "c'était impossible de devenir un bœuf",
          "elle est trop orgueilleuse",
        ],
      },
      video_interactive: {
        videoUrl: VIDEO,
        arrets: [
          {
            temps: 2,
            question: "Quel défaut mène la Grenouille ?",
            options: ["L'envie", "La paresse", "La peur"],
            correct: 0,
            explication: "Elle envie la taille du Bœuf.",
          },
          {
            temps: 5,
            question: "Qui la met en garde ?",
            options: ["Sa sœur", "Le Bœuf", "Un rat"],
            correct: 0,
            explication: "Sa sœur lui dit la vérité, sans succès.",
          },
        ],
      },
      h5p: { embedUrl: H5P[1], titre: "Choisis la bonne échelle", hauteur: 380, validationAutomatique: false, demanderScore: true },
    },
  }),

  F({
    titre: "Le Loup et l'Agneau",
    niveau: "4e",
    difficulte: "moyen",
    texte:
      "Un **Agneau** buvait dans un ruisseau ; un **Loup** le vit, et cherche un prétexte pour le manger.\n\n" +
      "« Comment oses-tu troubler mon breuvage ? — Vous buvez plus tôt que moi, dit l'Agneau. — Tu as tort, alors c'est ton père. — Je ne suis pas ton fils. — C'est donc quelqu'un des vôtres, car vous ne me pardonnerez jamais. » Et, le portant dans la forêt, il le dévora sans autre information.",
    morale:
      "La raison du plus fort est toujours la meilleure : les injustes cherchent des prétextes, pas des preuves.",
    video: VIDEO,
    h5p: H5P[2],
    exos: {
      qcm: {
        question: "Pourquoi le Loup accuse-t-il l'Agneau ?",
        options: ["Il cherche un prétexte pour le manger", "L'Agneau l'a mordu", "L'Agneau a bu tout l'eau", "Ils sont voisins"],
        corrects: [0],
        multiple: false,
      },
      vrai_faux: { enonce: "L'Agneau gagne le débat par ses arguments.", reponse: false },
      texte_trous: {
        segments: ["La raison du plus ", " est toujours la ", "."],
        reponses: [["fort"], ["meilleure"]],
        banque: ["faible", "première"],
      },
      ordre: {
        elements: [
          "L'Agneau boit dans le ruisseau.",
          "Le Loup cherche un prétexte.",
          "L'Agneau répond avec politesse.",
          "Le Loup invente une nouvelle accusation.",
          "Le Loup emporte et dévore l'Agneau.",
        ],
      },
      association: {
        paires: [
          { gauche: "Le Loup", droite: "l'injuste" },
          { gauche: "L'Agneau", droite: "la victime" },
          { gauche: "Le prétexte", droite: "une fausse raison" },
          { gauche: "La forêt", droite: "le lieu du crime" },
        ],
      },
      question_ouverte: {
        question: "Donne un exemple d'injustice où l'on cherche un prétexte plutôt qu'une preuve.",
        corrigeType:
          "Réponse attendue : accuser un camarade pour un motif ridicule alors qu'on veut lui nuire ; le plus fort impose sa volonté.",
        reponsesAcceptees: [
          "le loup cherche un prétexte pour le manger",
          "il accuse sans apporter de preuve",
          "c'est le plus fort qui décide",
        ],
      },
      video_interactive: {
        videoUrl: VIDEO,
        arrets: [
          {
            temps: 2,
            question: "Où l'Agneau se tenait-il ?",
            options: ["Dans le ruisseau", "Dans la forêt", "Sur la colline"],
            correct: 0,
            explication: "Il buvait l'eau du ruisseau.",
          },
          {
            temps: 5,
            question: "Que cherche le Loup ?",
            options: ["Un prétexte", "Un ami", "De l'eau"],
            correct: 0,
            explication: "Il a déjà décidé de manger l'Agneau.",
          },
        ],
      },
      h5p: { embedUrl: H5P[2], titre: "Prétexte ou vraie raison ?", hauteur: 380, validationAutomatique: true, demanderScore: false },
    },
  }),

  F({
    titre: "Le Petit Poisson et le Pêcheur",
    niveau: "5e",
    difficulte: "difficile",
    texte:
      "Un **Pêcheur** prenait un **Poisson** qui n'était pas gros. « Rendez-moi, dit le Poisson, le temps de grandir : vous gagnerez davantage. »\n\n" +
      "Le Pêcheur répondit : « Je perdrais mon bien si je te relâchais ; petit poisson que tu es, je te mange. »",
    morale:
      "Un tiens vaut mieux que deux tu l'auras : il faut savoir saisir ce qu'on a plutôt qu'attendre un profit incertain.",
    video: VIDEO,
    h5p: H5P[0],
    exos: {
      qcm: {
        question: "Que promet le Petit Poisson au Pêcheur ?",
        options: ["De grossir pour donner plus de profit", "De lui amener d'autres poissons", "De chanter pour lui", "De retourner à la mer"],
        corrects: [0],
        multiple: false,
      },
      vrai_faux: { enonce: "Le Pêcheur accepte d'attendre que le poisson grandisse.", reponse: false },
      texte_trous: {
        segments: ["Un ", " vaut mieux que deux ", "."],
        reponses: [["tiens", "un peu"], ["tu l'auras"]],
        banque: ["demain"],
      },
      ordre: {
        elements: [
          "Le Pêcheur attrape un petit poisson.",
          "Le poisson demande à être relâché.",
          "Il promet de grossir.",
          "Le Pêcheur refuse.",
          "Il mange le poisson sur-le-champ.",
        ],
      },
      association: {
        paires: [
          { gauche: "Le Pêcheur", droite: "raisonne sur le certain" },
          { gauche: "Le Poisson", droite: "raisonne sur l'espérance" },
          { gauche: "Attendre", droite: "le risque" },
          { gauche: "Manger", droite: "le profit immédiat" },
        ],
      },
      question_ouverte: {
        question: "Dans quels cas vaut-il mieux attendre un gain plus grand plutôt que de tout prendre tout de suite ?",
        corrigeType:
          "Réponse nuancée attendue : quand le gain attendu est sûr et que l'attente ne coûte rien (épargner, apprendre, semer) ; sinon mieux vaut ce qu'on tient.",
        reponsesAcceptees: [
          "quand le gain attendu est sûr",
          "quand attendre ne coûte rien",
          "mieux vaut ce qu'on tient",
        ],
      },
      video_interactive: {
        videoUrl: VIDEO,
        arrets: [
          {
            temps: 2,
            question: "Que veut le Poisson ?",
            options: ["Du temps pour grandir", "De l'eau claire", "Un autre pêcheur"],
            correct: 0,
            explication: "Il promet un meilleur profit plus tard.",
          },
          {
            temps: 5,
            question: "Que choisit le Pêcheur ?",
            options: ["Le profit immédiat", "L'attente", "Il le relâche"],
            correct: 0,
            explication: "Il préfère un bien certain tout de suite.",
          },
        ],
      },
      h5p: { embedUrl: H5P[0], titre: "Certain ou incertain : classe les gains", hauteur: 380, validationAutomatique: false, demanderScore: true },
    },
  }),

  F({
    titre: "La Fourmi et la Colombe",
    niveau: "5e",
    difficulte: "difficile",
    texte:
      "Une **Fourmi**, voulant boire, glissa dans le ruisseau. Une **Colombe**, la voyant prête à se noyer, lui jeta un brin d'herbe sur lequel la Fourmi monta.\n\n" +
      "Peu après, un chasseur visa la Colombe ; la Fourmi, par une piqûre, détourna son coup et sauva l'oiseau.",
    morale:
      "On a souvent besoin d'un plus petit que soi : le bien fait retrouve toujours son chemin.",
    video: VIDEO,
    h5p: H5P[1],
    exos: {
      qcm: {
        question: "Comment la Fourmi sauve-t-elle la Colombe ?",
        options: ["Elle pique le chasseur", "Elle crie très fort", "Elle emporte le fusil", "Elle cache la Colombe"],
        corrects: [0],
        multiple: false,
      },
      vrai_faux: { enonce: "La Colombe sauve d'abord la Fourmi en lui jetant un brin d'herbe.", reponse: true },
      texte_trous: {
        segments: ["On a souvent besoin d'un plus ", " que ", "."],
        reponses: [["petit"], ["soi"]],
        banque: ["grand", "fort"],
      },
      ordre: {
        elements: [
          "La Fourmi glisse dans le ruisseau.",
          "La Colombe lui jette un brin d'herbe.",
          "La Fourmi est sauvée.",
          "Un chasseur vise la Colombe.",
          "La Fourmi pique le chasseur et sauve l'oiseau.",
        ],
      },
      association: {
        paires: [
          { gauche: "Le brin d'herbe", droite: "le secours de la Colombe" },
          { gauche: "La piqûre", droite: "le secours de la Fourmi" },
          { gauche: "Le chasseur", droite: "le danger" },
          { gauche: "La reconnaissance", droite: "la morale" },
        ],
      },
      question_ouverte: {
        question: "Que signifie « On a souvent besoin d'un plus petit que soi » ?",
        corrigeType:
          "Même les faibles peuvent nous aider : il ne faut mépriser personne, et la gratitude compte.",
        reponsesAcceptees: [
          "les plus petits peuvent nous aider",
          "il ne faut mépriser personne",
          "il faut être reconnaissant",
        ],
      },
      video_interactive: {
        videoUrl: VIDEO,
        arrets: [
          {
            temps: 2,
            question: "Que lance la Colombe à la Fourmi ?",
            options: ["Un brin d'herbe", "Une plume", "Une pierre"],
            correct: 0,
            explication: "Un fétu de paille qui sert de radeau.",
          },
          {
            temps: 5,
            question: "Qui sauve finalement la Colombe ?",
            options: ["La Fourmi", "Un autre oiseau", "Personne"],
            correct: 0,
            explication: "La Fourmi, par sa piqûre, dérange le chasseur.",
          },
        ],
      },
      h5p: { embedUrl: H5P[1], titre: "Entraide : qui aide qui ?", hauteur: 380, validationAutomatique: true, demanderScore: false },
    },
  }),

  F({
    titre: "La Laitière et le Pot au lait",
    niveau: "3e",
    difficulte: "facile",
    texte:
      "**Perrette**, coiffée d'un bonnet blanc et portant un pot au lait sur sa tête, part au marché. En chemin, elle calcule : le lait vendu, elle achète des œufs, puis un cochon, puis une vache…\n\n" +
      "Dansant de joie, elle heurte du pied une barrière : le pot tombe, le lait se répand. Adieu, vache, cochon, couvée.",
    morale:
      "Il ne faut pas bâtir de châteaux en Espagne : vendre la peau de l'ours avant de l'avoir tué.",
    video: VIDEO,
    h5p: H5P[2],
    exos: {
      qcm: {
        question: "Que fait Perrette en chemin vers le marché ?",
        options: ["Elle rêve à ce qu'elle achètera", "Elle vend son lait", "Elle nourrit sa vache", "Elle se repose"],
        corrects: [0],
        multiple: false,
      },
      vrai_faux: { enonce: "Perrette arrive au marché et achète une vache.", reponse: false },
      texte_trous: {
        segments: ["Le pot ", ", le lait ", ", adieu la ", "."],
        reponses: [["tombe"], ["se répand"], ["couvée"]],
        banque: ["casse", "revient"],
      },
      ordre: {
        elements: [
          "Perrette part au marché avec son pot.",
          "Elle calcule ses futures dépenses.",
          "Elle se voit déjà riche.",
          "Elle heurte une barrière.",
          "Le lait est répandu.",
        ],
      },
      association: {
        paires: [
          { gauche: "Le lait", droite: "le bien réel" },
          { gauche: "La couvée", droite: "le rêve" },
          { gauche: "La barrière", droite: "l'accident" },
          { gauche: "Le compte", droite: "la projection" },
        ],
      },
      question_ouverte: {
        question: "Que veut dire « vendre la peau de l'ours avant de l'avoir tué » ?",
        corrigeType:
          "Compter sur un gain pas encore obtenu ; il faut attendre le résultat avant de faire des projets.",
        reponsesAcceptees: [
          "compter sur un gain qui n'existe pas encore",
          "faire des projets avant le résultat",
          "rien n'était encore vendu",
        ],
      },
      video_interactive: {
        videoUrl: VIDEO,
        arrets: [
          {
            temps: 2,
            question: "Que porte Perrette sur sa tête ?",
            options: ["Un pot au lait", "Un panier d'œufs", "Une bouteille"],
            correct: 0,
            explication: "Le pot contient le lait qu'elle doit vendre.",
          },
          {
            temps: 5,
            question: "Que perd-elle à la fin ?",
            options: ["Son lait", "Sa bourse", "Son bonnet"],
            correct: 0,
            explication: "Tout son bien : le lait se répand par terre.",
          },
        ],
      },
      h5p: { embedUrl: H5P[2], titre: "Rêve ou réalité ?", hauteur: 380, validationAutomatique: false, demanderScore: true },
    },
  }),

  F({
    titre: "Le Chêne et le Roseau",
    niveau: "5e",
    difficulte: "difficile",
    texte:
      "Le **Chêne** dit au **Roseau** : « Vous avez raison de vous plaindre ; moi, je protège les oiseaux et brise les vents. Vous êtes le plus faible des êtres.\n\n" +
      "— Je plie, répond le Roseau, et ne romps pas. » Vient l'ouragan : l'arbre est déraciné, le roseau continue de vivre.",
    morale:
      "La souplesse vaut mieux que la rigidité : plier permet de survivre au plus fort orage.",
    video: VIDEO,
    h5p: H5P[0],
    exos: {
      qcm: {
        question: "Que fait le roseau pendant l'ouragan ?",
        options: ["Il plie sans rompre", "Il résiste et casse", "Il se déracine", "Il s'envole"],
        corrects: [0],
        multiple: false,
      },
      vrai_faux: { enonce: "Le Chêne survit à l'ouragan mieux que le Roseau.", reponse: false },
      texte_trous: {
        segments: ["Je ", ", répond le Roseau, et ne ", " pas."],
        reponses: [["plie"], ["romps"]],
        banque: ["tombe", "jure"],
      },
      ordre: {
        elements: [
          "Le Chêne se vante de sa force.",
          "Il plaint le Roseau.",
          "Le Roseau répond qu'il plie.",
          "L'ouragan arrive.",
          "Le Chêne est déraciné, le Roseau vit encore.",
        ],
      },
      association: {
        paires: [
          { gauche: "Le Chêne", droite: "rigide" },
          { gauche: "Le Roseau", droite: "souple" },
          { gauche: "L'ouragan", droite: "l'épreuve" },
          { gauche: "Plier", droite: "survivre" },
        ],
      },
      question_ouverte: {
        question: "Donne un exemple où la souplesse est plus forte que la rigidité.",
        corrigeType:
          "Exemple attendu : un bambou qui plie sous la neige ; rester courtois face à la colère plutôt que répondre sèchement ; adapter sa méthode de travail.",
        reponsesAcceptees: [
          "le roseau plie mais ne rompt pas",
          "il faut savoir s'adapter",
          "plier permet de survivre",
        ],
      },
      video_interactive: {
        videoUrl: VIDEO,
        arrets: [
          {
            temps: 2,
            question: "Qui se plaint dans la fable ?",
            options: ["Le Chêne au sujet du Roseau", "Le Roseau au sujet du Chêne", "Le vent"],
            correct: 0,
            explication: "C'est le Chêne qui compatit, avec orgueil.",
          },
          {
            temps: 5,
            question: "Qui est encore debout après la tempête ?",
            options: ["Le Roseau", "Le Chêne", "Les deux"],
            correct: 0,
            explication: "Le roseau a plié, le chêne a été déraciné.",
          },
        ],
      },
      h5p: { embedUrl: H5P[0], titre: "Solide ou flexible : trie", hauteur: 380, validationAutomatique: true, demanderScore: false },
    },
  }),
];

/** Cohérence interne : les fautes d'orthographe volontaires sont proscrites ici. */
/**
 * La scène réellement peinte par chaque illustration. Le texte alternatif et la
 * légende du bloc image reprennent cette phrase : une fable ne peut plus porter
 * une photo dont la légende raconte une autre histoire.
 */
export const SCENES = {
  "cigale-fourmi":
    "La Cigale, bec ouvert, demande du secours à la Fourmi, qui reste à sa porte.",
  "corbeau-renard":
    "Le Corbeau perché, un fromage dans le bec, écoute le Renard, posté au pied de l'arbre.",
  "lievre-tortue":
    "Le Lièvre détale en courant ; la Tortue avance, sans s'arrêter, vers le buisson qui marque le but.",
  "lion-rat":
    "Le Lion, pris dans un filet de cordes, gronde ; le Rat est en train de ronger un nœud.",
  "grenouille-boeuf":
    "La Grenouille, gonflée comme une boule, fait face au Bœuf qui paît tranquillement.",
  "loup-agneau":
    "Le Loup, debout dans le courant, désigne l'Agneau qui boit plus bas au bord de l'eau.",
  "petit-poisson-pecheur":
    "Le petit poisson saute hors de l'eau vers le Pêcheur, agenouillé sur la berge, les mains tendues.",
  "fourmi-colombe":
    "Une Fourmi agrippée à un brin d'herbe au milieu du ruisseau ; la Colombe, sur sa branche, lui porte secours.",
  "laitiere-pot-au-lait":
    "Perrette, le pot au lait sur la tête, chemine vers la ville : le lait déjà renversé coule dans le chemin.",
  "chene-roseau":
    "Le Chêne déraciné et déchiré par le vent, à côté du Roseau qui ploie sans rompre.",
};

/** FABLES = corpus + son illustration, déduite du titre (une fable, un visuel). */
export const FABLES = FABLES_BRUTES.map((fable) => ({
  ...fable,
  visuel: visuelDe(fable.titre),
  scene: SCENES[slugDe(fable.titre)],
}));

export const NIVEAUX = CODES_NIVEAUX; // jetons canoniques : "3e", "4e", "5e"

/** 10 enseignants (nom, email, classes) — plusieurs niveaux représentés. */
export const ENSEIGNANTS = [
  { nom: "Amina Belhadj", classes: ["3eA", "3eB"] },
  { nom: "Karim Trabelsi", classes: ["4eA"] },
  { nom: "Salma Gharbi", classes: ["5eA"] },
  { nom: "Youssef Mansour", classes: ["3eA"] },
  { nom: "Nadia Khelifi", classes: ["4eB"] },
  { nom: "Hedi Ben Salah", classes: ["5eB"] },
  { nom: "Rania Jaziri", classes: ["3eC"] },
  { nom: "Mehdi Ayari", classes: ["4eA", "4eB"] },
  { nom: "Fatma Zouari", classes: ["5eA"] },
  { nom: "Sami Bouazizi", classes: ["3eB", "5eC"] },
];

/** Prénoms d'élèves (mixte, contexte tunisien + francophone) pour 100 comptes. */
export const PRENOMS = [
  "Nour", "Yasmine", "Ali", "Rania", "Sami", "Lina", "Adam", "Mariem",
  "Khalil", "Sirine", "Ilyes", "Amal", "Zied", "Hela", "Anis", "Salma",
  "Bilel", "Rania", "Mohamed", "Yara", "Rayan", "Chaima", "Aymen", "Nesrine",
  "Kais", "Dorra", "Wassim", "Ines", "Tarek", "Amira",
];

/**
 * Profils de réussite par niveau (moyenne et écart-type) — la simulation doit
 * ressembler à une vraie classe, pas à du hasard uniforme.
 */
export const PROFILS = {
  "3e": { moyenne: 0.62, ecart: 0.16 },
  "4e": { moyenne: 0.7, ecart: 0.14 },
  "5e": { moyenne: 0.78, ecart: 0.12 },
};
