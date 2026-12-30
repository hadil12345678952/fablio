# Plan de capture — 24 figures (F8 à F31)

> Document de travail pour les captures d'écran du mémoire (chapitres 5, 6 et 7, et
> annexe F). Chaque fiche est autosuffisante : adresse, compte, ce qu'il faut faire, ce
> qui doit être visible, légende prête à coller. Les comptes viennent de
> `docs/COMPTES-DEMO.md`, régénéré depuis la base réellement pointée par `DATABASE_URL`.
>
> **Instance conseillée : l'instance locale du dépôt** (base simulée identique à la
> production : 10 enseignants · 13 codes · 100 élèves · 5 754 tentatives). Elle tourne sur
> le port 3000 de ce poste de travail ; son adresse publique est donnée dans le volet
> « Previews » de la session. L'instance déployée est derrière l'SSO de l'équipe Vercel :
> si les captures doivent être faites **en production**, il faut d'abord désactiver ce
> contrôle (décision D4 du plan, `memoire/01` § 0).
>
> Trois règles, rappelées parce qu'elles conditionnent la soutenance :
> 1. **Aucun nom d'élève réel** — la base est simulée, les pseudos (`adam7`, `lina6`) sont
>    fictifs, mais les légendes doivent le dire une fois, en § 6.1 du mémoire.
> 2. **Fenêtre à 1 280 × 800**, sans extension ni barre de signets, curseur hors zone de
>    texte : c'est la largeur où la grille de l'application est conçue (`sm:` → `lg:`).
> 3. **Pas de retouche** : si un écran est vide ou faux, on le capture quand même et on le
>    dit. Le mémoire cite les écrans tels qu'ils sont.

---

## Bloc 1 — Public (3 figures)

### F8 — Page d'accueil, visiteur non connecté
- **Adresse** : `/`
- **Compte** : aucun (navigation privée, pour être sûr).
- **Ce qu'il faut faire** : arriver en haut de page, ne rien cliquer.
- **Doit être visible** : le titre, les **trois cartes de niveau** (« 3ᵉ année · 9 mots par
  fable » etc.), les huit types d'exercices nommés, les trois indicateurs de la cohorte
  simulée (100 élèves · 5 754 tentatives · 10 fables), les deux boutons d'entrée
  (« Je suis enseignant », « Je suis élève »).
- **Légende** : *Figure X — Page d'accueil. Elle annonce les niveaux tunisiens (3ᵉ, 4ᵉ et
  5ᵉ année de l'enseignement de base), les huit types d'exercices et les volumes réels de la
  base de démonstration, tous régénérables par `npm run comptes`.*
- **Usage mémoire** : ch. 6 § 6.1 ; annexe F.

### F9 — Connexion enseignant, avec le verrouillage à l'œuvre
- **Adresse** : `/connexion`, onglet **Enseignant**.
- **Compte** : saisir `demo.enseignant@fablio.tn` et un mot de passe **faux**, cinq fois.
- **Doit être visible** : à la 5ᵉ tentative, le message d'attente — la règle
  `REGLES_CONNEXION` (5 tentatives → blocage 15 min). Capture utile **avant** le
  déverrouillage, puis une seconde après.
- **Légende** : *Figure X — Verrouillage de la connexion enseignant après cinq échecs
  (15 minutes). Le compteur est en base, pas en session : changer de navigateur ne le
  réinitialise pas — comportement vérifié en production le 12/10/2026.*
- **Usage mémoire** : ch. 5 § 5.9 (sécurité) ; preuve : `memoire/00` § 6.

### F10 — Inscription enseignant
- **Adresse** : `/inscription`, onglet **Enseignant**.
- **Compte** : aucun ; ne pas valider.
- **Doit être visible** : les champs nom / courriel / mot de passe, et la mention de
  l'établissement. Le formulaire doit être **vide** : c'est la figure du chemin
  d'entrée, pas d'un compte créé.
- **Légende** : *Figure X — Inscription d'un enseignant. Le compte porte ensuite le schéma
  `enseignants` (une ligne, mot de passe hashé), et chaque fable ou classe créée lui est
  rattachée par clé étrangère.*
- **Usage mémoire** : ch. 4 § 4.3 (besoins) ; ch. 5 § 5.2.

---

## Bloc 2 — Espace enseignant : suivi de classe (5 figures)

Compte enseignant conseillé pour ce bloc : **`amina.belhadj.1@fablio-demo.edu`** /
`demo1234` — 2 classes (`3eA`, `3eB`), 10 élèves, 10 fables publiées.

### F11 — Tableau de bord de l'enseignant
- **Adresse** : `/enseignant`
- **Doit être visible** : les deux classes avec leurs compteurs, la ligne
  « x élèves · y tentatives · z % de réussite », les accès aux statistiques, et la liste des
  fables publiées.
- **Légende** : *Figure X — Tableau de bord : les agrégats sont calculés à la demande
  depuis `tentatives`, aucun compteur n'est stocké — c'est ce qui rend le chiffre
  inviolable, et ce qui explique aussi qu'il soit coûteux (chapitre 5, § 5.8).*
- **Usage mémoire** : ch. 6 § 6.2.

### F12 — Liste des élèves d'une classe
- **Adresse** : `/enseignant/eleves`, classe **3eA** sélectionnée.
- **Doit être visible** : les 5 élèves (`adam7`, `ali3`, `khalil9`, `nour1`, `sami5`),
  leur nombre de tentatives, leurs fables abordées/achevées, le code secret **masqué**.
- **Légende** : *Figure X — Liste des élèves. La colonne « tentatives » n'est pas un score :
  un élève peut avoir 49 tentatives et 3 fables achevées ; l'interprétation est traitée au
  chapitre 7, § 7.2.*
- **Usage mémoire** : ch. 6 § 6.3 ; ch. 7 § 7.2.

### F13 — Codes de parrainage
- **Adresse** : `/enseignant/codes`
- **Doit être visible** : `3EA-D1` et `3EB-D1` avec leur étiquette (`3eA`, `3eB`), l'état
  « actif », le nombre d'élèves rattachés, et le bouton de génération.
- **Légende** : *Figure X — Codes de parrainage. Le préfixe est dérivé de l'étiquette de
  classe, ce qui explique qu'il ait fallu retabuler les codes existants lors du passage aux
  niveaux tunisiens (`npm run niveaux`, `docs/AUDIT-2026-10.md` § 5.9).*
- **Usage mémoire** : ch. 5 § 5.3 ; ch. 6 § 6.4.

### F14 — Fiche d'un élève, avec la file de correction
- **Adresse** : `/enseignant/eleves/[id]` — ouvrir l'élève `adam7` (38 tentatives).
- **Doit être visible** : la chronologie des tentatives, les réponses **non notées**
  (« en attente ») issues des questions ouvertes sans réponse acceptée et des activités H5P,
  le champ de correction manuelle.
- **Légende** : *Figure X — Fiche élève. Une question ouverte sans réponse acceptée produit
  `{score: null}` : la tentative arrive ici, et le total de la fable est recalculé après
  correction. Sur la cohorte simulée, 33 tentatives sont dans cet état.*
- **Usage mémoire** : ch. 3 § 3.5 ; ch. 6 § 6.5.

### F15 — Statistiques de classe
- **Adresse** : `/enseignant/statistiques`
- **Doit être visible** : les graphiques (répartition des choix du QCM, taux par exercice,
  temps moyen), et — c'est le point à montrer — l'**absence** d'indice discriminant quand un
  item est réussi par tous.
- **Légende** : *Figure X — Statistiques. La distribution des choix et la fréquence des
  leurres sont calculées depuis les traces ; elles décrivent la cohorte simulée, et
  servent ici à montrer la forme du tableau de bord, non un résultat d'apprentissage.*
- **Usage mémoire** : ch. 3 § 3.6 ; ch. 6 § 6.6.

---

## Bloc 3 — Éditeur de fable (6 figures)

Toujours avec `amina.belhadj.1@fablio-demo.edu`. Fable conseillée :
**La Cigale et la Fourmi** (publiée, complètes, 12 blocs, 8 exercices).

### F16 — Liste des fables
- **Adresse** : `/enseignant/fables`
- **Doit être visible** : les 10 fables, l'état « publiée », le niveau, le nombre
  d'exercices, l'accès à l'éditeur et à la suppression.
- **Légende** : *Figure X — Liste des fables de l'enseignant. Chaque enseignant de la
  cohorte reçoit le même corpus de démonstration (`npm run seed:complet`), ce qui rend les
  captures comparables d'un compte à l'autre.*
- **Usage mémoire** : ch. 6 § 6.7.

### F17 — Édition des informations (métadonnées)
- **Adresse** : `/enseignant/fables/[id]`, formulaire **Informations**.
- **Doit être visible** : titre, texte (avec les `**mots en gras**`), morale, niveau,
  difficulté, visuel, scène légendée.
- **Légende** : *Figure X — Métadonnées de la fable. Le texte est une prose scolaire
  adaptée, non le vers de l'édition de référence : le mémoire le dit (chapitre 2, § 2.6) et
  la fiche du jeu de données le reproduit (`memoire/annexes/corpus-fablio.txt`).*
- **Usage mémoire** : ch. 2 § 2.6 ; ch. 6 § 6.8.

### F18 — Blocs du parcours
- **Adresse** : `/enseignant/fables/[id]`, section **Parcours** (blocs).
- **Doit être visible** : les 12 blocs ordonnés (texte, image, 3 exercices, vidéo,
  exercice, ordre, association, morale, question ouverte, H5P), avec les boutons
  monter/descendre, dupliquer, supprimer.
- **Légende** : *Figure X — Le parcours est une liste ordonnée de blocs ; l'ordre est un
  invariant vérifié (contiguïté 0..n−1, `scripts/verifier-cohorte.mjs`). La position de la
  morale y est une variable didactique — elle précède la question ouverte dans le corpus de
  démonstration, ce que le chapitre 2 discute (§ 2.3).*
- **Usage mémoire** : ch. 5 § 5.5 ; ch. 2 § 2.3.

### F19 — Exercice « texte à trous »
- **Adresse** : `/enseignant/fables/[id]`, éditeur de l'exercice **texte_trous**.
- **Doit être visible** : les segments, les réponses attendues (une case par trou), la
  **banque de mots** et son interrupteur `afficherBanque`, les distracteurs.
- **Légende** : *Figure X — Texte à trous. L'option « afficher la banque » est un réglage
  distinct du simple remplissage : le corpus de démonstration la déclare éteinte, donc les
  leurres existent dans les données sans être montrés à l'élève.*
- **Usage mémoire** : ch. 3 § 3.2 ; ch. 5 § 5.4.

### F20 — Exercice « question ouverte », après recalibrage
- **Adresse** : `/enseignant/fables/[id]`, éditeur de l'exercice **question_ouverte**.
- **Doit être visible** : la question, le **corrigé type**, les réponses acceptées — qui
  sont maintenant des phrases courtes (« elle subit les conséquences », « elle a été
  insouciante ») et non des mots isolés.
- **Légende** : *Figure X — Question ouverte. Le paramétrage a été recalibré le 15/10/2026
  (`docs/AUDIT-2026-10.md` § 5.12) : le moteur note par égalité exacte après normalisation,
  donc des réponses d'un seul mot rendaient la consigne « en une phrase » intenable. La
  règle d'égalité subsiste, et le mémoire en fait une limite assumée (chapitre 3, § 3.3).*
- **Usage mémoire** : ch. 2 § 2.3 ; ch. 3 § 3.3 ; ch. 8 (limites).

### F21 — Point, consigne et feedback d'un exercice
- **Adresse** : `/enseignant/fables/[id]`, n'importe quel exercice, zone **Barème /
  consignes**.
- **Doit être visible** : le nombre de points (10 QCM · 5 vrai-faux · 15 trous · 12 ordre ·
  12 associations · 10 ouvert · 8 vidéo · 10 H5P), la consigne affichée à l'élève, le message
  de feedback **après réponse juste** et **après réponse fausse**.
- **Légende** : *Figure X — Le barème et le feedback sont paramétrés par l'enseignant. La
  somme fait 82 points par fable ; le seuil de « fable réussie » est une règle séparée, et
  le feedback d'erreur contient le corrigé détaillé — deux choix discutés au chapitre 3,
  § 3.3 et § 3.4.*
- **Usage mémoire** : ch. 3 § 3.3, § 3.4 ; ch. 5 § 5.4.

---

## Bloc 4 — Espace élève : la séance (7 figures)

Compte élève conseillé : **`adam7`** + code **`3EA-D1`** + secret **`1234`**
(38 tentatives, des fables à demi lues — c'est le profil le plus parlant).
Pour une figure « vierge », utiliser **`yasmine2`** (28 tentatives) ou créer un élève.

### F22 — Bibliothèque de l'élève
- **Adresse** : `/eleve`
- **Doit être visible** : les cartes des 10 fables avec les trois états (non commencée,
  en cours, terminée), le compteur de badges, le score cumulé.
- **Légende** : *Figure X — Bibliothèque élève. Le statut « terminée » exige une tentative
  juste pour **chacun** des exercices de la fable (`src/lib/queries.ts:182`) — règle qui
  explique à la fois les badges et le blocage possible documenté au chapitre 3.*
- **Usage mémoire** : ch. 6 § 6.9.

### F23 — Parcours de lecture : le texte
- **Adresse** : `/eleve/fables/[id]` → La Cigale et la Fourmi.
- **Doit être visible** : la consigne « Lis bien l'histoire : les réponses des exercices
  s'y cachent ! », le texte avec les personnages en gras, l'illustration **légendée par la
  scène**, le lecteur vocal.
- **Légende** : *Figure X — Bloc de lecture. La consigne fait du texte un réservoir de
  réponses : c'est la formulation exacte du contrat de lecture proposé, et le chapitre 2
  (§ 2.7) en discute l'effet.*
- **Usage mémoire** : ch. 2 § 2.7 ; ch. 6 § 6.10.

### F24 — QCM après soumission (feedback + corrigé)
- **Adresse** : même page, premier exercice, répondre puis valider.
- **Doit être visible** : le score partiel, le message de feedback, les lignes
  « Bonne réponse : … », l'état de la question.
- **Légende** : *Figure X — QCM noté. Un QCM mono-réponse ne peut rendre que 0, 5 ou 10
  points sur 10 : l'arrondi au quart est invisible ici, et il devient trompeur dès trois
  cases. Le calcul est rejoué par `npm run verifier:notation`.*
- **Usage mémoire** : ch. 3 § 3.2, § 3.3.

### F25 — Réponse fausse, avec la pénalisation du leurre
- **Adresse** : même page, QCM à réponses multiples si disponible, sinon vrai-faux.
- **Doit être visible** : une sélection contenant une bonne et une mauvaise réponse, et le
  score qui en résulte.
- **Légende** : *Figure X — Pénalisation : (bonnes − mauvaises) / nombre de bonnes, borné à
  0, puis arrondi au quart. Deux mauvaises cases annulent la réponse juste ; l'item le plus
  court du corpus produit pourtant la note la plus fine.*
- **Usage mémoire** : ch. 3 § 3.3.

### F26 — Vidéo interactive arrêtée sur question
- **Adresse** : même page, bloc vidéo.
- **Doit être visible** : le clip arrêté, la question posée à 2 s, les trois options.
- **Légende** : *Figure X — Vidéo interactive. Sur le corpus de démonstration, la séquence
  est un échantillon libre de droits sans rapport avec la fable : le type prouve le
  mécanisme d'arrêt, pas une compréhension de support (`docs/CORPUS-FABLES.md` § 5-6).*
- **Usage mémoire** : ch. 2 § 2.7 ; ch. 3 § 3.2 ; ch. 8 (limites).

### F27 — Question ouverte, réponse libre
- **Adresse** : même page, bloc « À toi de répondre ».
- **Doit être visible** : la consigne (après recalibrage), la zone de réponse d'une ligne,
  et — si l'on saisit une phrase correcte mais non listée — le **0/10** affiché.
- **Légende** : *Figure X — Question ouverte notée par égalité exacte : une réponse juste
  mais différente des chaînes acceptées obtient 0. Capture volontairement « négative » :
  elle documente la limite traitée au chapitre 3, § 3.3 et au chapitre 8.*
- **Usage mémoire** : ch. 2 § 2.3 ; ch. 3 § 3.3, § 3.5.

### F28 — Fin de parcours, morale et synthèse
- **Adresse** : même page, bas de parcours.
- **Doit être visible** : la carte « La morale », le score de la fable, les badges
  déclenchés, le retour à la bibliothèque.
- **Légende** : *Figure X — Clôture du parcours. La morale s'affiche deux fois (bloc du
  parcours, puis carte de fin) et deux fois dans le lu de la synthèse vocale — anomalie
  mesurée, non corrigée à ce stade (`docs/CORPUS-FABLES.md` § 6).*
- **Usage mémoire** : ch. 2 § 2.6 ; ch. 6 § 6.11.

---

## Bloc 5 — Traces et sortie de données (3 figures)

### F29 — Formulaire de création d'une fable
- **Adresse** : `/enseignant/fables/nouvelle`
- **Doit être visible** : titre, niveau (les trois libellés tunisiens), texte, morale —
  formulaire **vide**, pour montrer ce que l'enseignant saisit réellement.
- **Légende** : *Figure X — Création d'une fable. Le corpus de démonstration est un point de
  départ, pas un programme : l'enseignant peut substituer ses propres textes, et c'est la
  réponse à la limite posée au chapitre 2, § 2.2.*
- **Usage mémoire** : ch. 2 § 2.2 ; ch. 4 § 4.6.

### F30 — Tentative d'élève dans la base (requête commentée)
- **Adresse** : aucun écran — capture du terminal sur
  `node scripts/contrat-fablio.mjs` ou de la sortie de `npm run verifier:notation`.
- **Doit être visible** : le tableau par type — tentatives, rejeu identique, divergences,
  couples impossibles.
- **Légende** : *Figure X — Rejeu du moteur sur les traces stockées
  (`docs/VERIFICATION-NOTATION.md`). Les scores de la cohorte viennent du modèle de
  simulation, pas de `noterExercice` : 1 717 couples (score, verdict) sont impossibles, dont
  744 sur 822 pour la question ouverte. C'est la borne la plus stricte du chapitre 7.*
- **Usage mémoire** : ch. 3 § 3.6 ; ch. 7 § 7.1 ; ch. 8.

### F31 — Export CSV des résultats
- **Adresse** : `/enseignant/statistiques`, bouton d'export
  (`/api/enseignant/export/resultats.csv`), puis le fichier ouvert dans un tableur.
- **Doit être visible** : l'en-tête à **11 colonnes** (élève, classe, fable, exercice, type,
  score, maximum, correct, tentative n°, durée, date), quelques lignes, et le total.
- **Légende** : *Figure X — Export CSV. Les tentatives non notées (`score` vide) y
  apparaissent : un élève n'est jamais pénalisé pour une réponse en attente de l'enseignant,
  mais elle n'entre dans aucun pourcentage — règle de comptage énoncée au chapitre 7,
  § 7.1.*
- **Usage mémoire** : ch. 3 § 3.6 ; ch. 6 § 6.12 ; ch. 7 § 7.1.

---

## Tableau récapitulatif

| Figure | Écran | Compte | Chapitre |
|---|---|---|---|
| F8 | accueil | — | 6.1 |
| F9 | connexion + verrouillage | 5 échecs | 5.9 |
| F10 | inscription | — | 4.3 |
| F11 | tableau de bord | amina.belhadj.1 | 6.2 |
| F12 | élèves | amina.belhadj.1 | 6.3 |
| F13 | codes | amina.belhadj.1 | 5.3 · 6.4 |
| F14 | fiche élève, file de correction | amina.belhadj.1 | 3.5 · 6.5 |
| F15 | statistiques | amina.belhadj.1 | 3.6 · 6.6 |
| F16 | liste des fables | amina.belhadj.1 | 6.7 |
| F17 | métadonnées | amina.belhadj.1 | 2.6 · 6.8 |
| F18 | parcours / blocs | amina.belhadj.1 | 5.5 |
| F19 | texte à trous | amina.belhadj.1 | 3.2 · 5.4 |
| F20 | question ouverte | amina.belhadj.1 | 2.3 · 3.3 |
| F21 | barème + feedback | amina.belhadj.1 | 3.3 · 5.4 |
| F22 | bibliothèque | adam7 | 6.9 |
| F23 | lecture | adam7 | 2.7 · 6.10 |
| F24 | QCM noté | adam7 | 3.2 · 3.3 |
| F25 | réponse partielle | adam7 | 3.3 |
| F26 | vidéo interactive | adam7 | 2.7 · 3.2 |
| F27 | réponse libre à 0 | adam7 | 3.3 · 8 |
| F28 | fin de parcours | adam7 | 2.6 · 6.11 |
| F29 | nouvelle fable | amina.belhadj.1 | 2.2 · 4.6 |
| F30 | rejeu du moteur | terminal | 3.6 · 7.1 |
| F31 | export CSV | amina.belhadj.1 | 3.6 · 6.12 · 7.1 |

## Comment re-étatifier la base avant une passe de capture

Les captures modifient l'état (une tentative de plus, une réponse notée). Pour repartir de
la cohorte documentée :

```bash
npm run seed:complet -- --forcer --executer   # 100 élèves, 10 fables, 5 754 tentatives
npm run niveaux -- --executer --codes         # étiquettes et codes aux noms tunisiens
node scripts/verifier-cohorte.mjs             # 496 contrôles
npm run comptes                               # régénère docs/COMPTES-DEMO.md
```

Après la **première séance réelle**, ne plus relancer ces deux premières commandes : elles
effacent les traces des élèves, et `--codes` invaliderait des identifiants déjà distribués.
