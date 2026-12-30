# Chapitre 2 — La fable comme support didactique

*Deuxième chapitre de la partie I. Il suit la décision D3 : la théorie avant le
dispositif, et chaque section se termine par ce qu'elle engage dans la conception. Les
références employées sont exclusivement de statut A dans
`memoire/02-BIBLIOGRAPHIE-VERIFIEE.md` ; les renvois `(A.30)` y désignent la notice
correspondante. Les mesures du corpus proviennent de `docs/CORPUS-FABLES.md`, régénéré par
`node scripts/analyse-corpus.mjs`.*

---

## 2.1 Définition et invariants du genre : ce que le texte promet, ce qu'il interdit

Une définition d'auteur vaut mieux qu'une définition de manuels pour un genre que ses
praticiens ont eux-mêmes théorisé. La Fontaine, dans la **Préface** du premier recueil
(1668), écrit :

> « L'Apologue est composé de deux parties, dont on peut appeller l'une le Corps, l'autre
> l'Ame. Le Corps est la Fable, l'Ame la Moralité. » (A.30)

La formule est habituellement citée comme une définition du genre. Elle est aussi,
dans le détail, une **théorie de la variabilité**, et c'est ce second aspect qui
intéresse un ingénieur de dispositif. Le même texte précise en effet que la position de
la moralité n'est pas fixée : « Du temps d'Ésope la Fable estoit contée simplement, la
Moralité separée, & toujours ensuite. Phedre est venu, qui ne s'est pas assujetti à cet
ordre » ; et, de Phèdre, qu'il « transporte quelquefois la Moralité de la fin au
commencement » (A.30). Autrement dit : le genre admet au moins trois régimes — moralité
détachée après le récit, moralité placée avant, moralité implicite que « le Lecteur »
supplée, cas que la Préface prévoit expressément (« ce n'a esté que dans les endroits où
elle n'a pû entrer avec grace, & où il est aisé au Lecteur de la suppléer »). L'invariant
du genre n'est donc **pas** la présence d'une morale en un lieu donné : c'est l'existence
d'un rapport entre un récit exemplaire et une leçon, rapport que l'auteur peut montrer,
placer, ou laisser faire au lecteur.

Le second invariant, l'anthropomorphisme, reçoit dans la même Préface une formulation qui
n'est pas ornementale mais logique : « Aristote n'admet dans la Fable que les Animaux », et
« il en exclut les Hommes & les Plantes » — règle que La Fontaine decline aussitôt comme
« moins de nécessité que de bienséance » (A.30). La raison d'être du masque animal tient dans
la formule qui clôt ce passage : la fable est « un Tableau où chacun de nous se trouve
dépeint » (A.30, graphie modernisée). Le personnage-animal est donc un **type**, et le récit
une classification — exactement la définition que retiendra la didactique deux siècles plus
tard, lorsque Caroline Masseron décrira la fable comme « récit exemplaire » obéissant à un
« schéma d'action typique » (A.33).

Troisième propriété, la double destination — et l'intention de masquer l'intention. La
Préface la développe dans l'exemple comparatif qui occupe son ouverture : le récit de Crassus
et celui du Renard et du Bouc portent la même leçon, mais des mêmes données le second « fera
plus d'impression » sur un enfant que le premier (A.30, reformulation) — le genre est pensé
comme ajustement d'une leçon à une attention. La Préface en tire une règle de composition qui
concerne directement la transposition scolaire : la moralité ne peut être omise que « où elle
n'a pû entrer avec grace, & où il est aisé au Lecteur de la suppléer » ; ailleurs, « aucun ne
se dispense » de la Moralité (A.30). On notera le glissement : la leçon devient une
**obligation d'écriture**, alors que sa position, elle, restait libre. Enfin, le critère que
La Fontaine pose comme supérieur n'est pas la leçon mais le plaisir — « On ne considère en
France que ce qui plaît ; c'est la grande règle » (A.30, graphie modernisée) : le genre
assume que sa réussite se juge d'abord sur l'agrément. Le recueil est en outre **dédié à un
enfant** — l'Épître à Monseigneur le Dauphin ouvre le livre de 1668 (notice 29, index) — mais
cette dédicace n'a pas pu être relue dans le sable et n'est pas citée ici (`memoire/02` § 4,
statut B).

Il faut y joindre la brièveté, que la tradition de l'analyse tient pour première. Le
vocabulaire technique — « forme narrative brève et simple », « variété » des contenus jointe
à une « relative conformité formelle, thématique ou modale » — est celui de Masseron, pour
qui cette double caractéristique fait de la fable un objet tout indiqué pour construire un
modèle de genre par observations empiriques (A.33). Le genre est bref, typisé, et
**mettable en réseau** : sa lecture est plus instructive en corpus qu'en morceau isolé.

**Mesure du côté du dispositif.** Le corpus de démonstration de Fablio tient dix fables,
546 mots de récit au total, entre **39 et 87 mots par texte** (moyenne 54,6), en deux ou
trois paragraphes, avec une à deux répliques directes. Les titres suivent tous le patron
« N et N » ; chaque fable met en évidence, en gras dans le texte, ses deux protagonistes —
et, dans *La Laitière et le Pot au lait*, un troisième item : le prénom **Perrette**, qui
n'est pas le titre. Les niveaux sont distribués 3ᵉ année — 4 fables, 4ᵉ — 3, 5ᵉ — 3.
L'invariant générique est donc respecté, presque par excès : on ne trouve dans le corpus
aucune fable sans animal-personnage typisé, aucune sans moralité détachée, aucune de plus
de trois paragraphes (`docs/CORPUS-FABLES.md`, § 1 et § 2).

**Ce que cette section engage dans la conception.** Le schéma de données doit pouvoir
porter la *variabilité* du genre, pas seulement sa régularité. Or la base distingue une
colonne `texte` et une colonne `morale` : la séparation corps/âme est inscrite dans la
structure, ce qui est fidèle à l'invariant le plus fort ; en revanche **rien, dans le
modèle, n'exprime la position de la moralité ni son caractère implicite** — le dispositif
ne sait représenter que le régime d'Ésope (récit puis moralité séparée), alors que la
Préface en décrit trois. Cette réduction sera reprise en § 2.6 comme le premier effet de
la transposition en paramétrage, et en § 4.2 comme exigence à documenter.

---

## 2.2 Prescriptions et pratiques : une tradition de tri, et un silence tunisien

La fable n'est pas entrée à l'école par la porte de la littérature. Elle y est entrée par
celle de la méthode. Mennehand, dans la *Revue pédagogique* de 1880, en donne la logique
exacte : « la fable semble s'adresser de préférence à l'enfant… Tel est l'attrait
particulier qui fait de la fable un excellent exercice pour développer à la fois le
jugement et la mémoire » — et, dans le mouvement suivant, la condition qui limite cet
usage : « il faut apporter grand soin au choix de ces morceaux, et ne pas se contenter de
les prendre au hasard… un grand nombre d'entre elles roulent sur des sujets qui ne
conviennent pas à l'enfance » (A.36). Le texte enseignant du XIXᵉ siècle est donc déjà
construit sur un **tripartition** : attrait, exercice (jugement, mémoire), tri. Gustave
Vapereau, la même décennie, décrit la fable comme matériau de la « lecture expliquée » et
reconnaît à *Le Lièvre et la Tortue* une singularité d'écriture — « la morale que,
contrairement à l'usage général, le poète a mise en tête même de cette charmante leçon »
(A.38) : la question de la position de la morale est une question de pratique de classe,
pas seulement de poétique.

Ce que dit le praticien de 1894 est à cet égard plus net encore : Vapereau assume de travailler
la fable **en dehors** du curriculum — « sans me demander si tel ou tel livre des *Fables*
figure aux programmes de tel ou tel concours, ni s'il a sa place marquée dans l'emploi du temps
de tel ou tel cours de nos classes » — et revendique « un peu de cette école buissonnière dont
le « bonhomme » était coutumier » (A.38). La fable scolaire française s'est donc construite dans
un écart entre la pratique et le programme : elle est un genre d'usage avant d'être un objet de
prescription. C'est exactement la figure que prendra notre propre justification côté tunisien
(plus bas, § 2.2 in fine). Céline Bohnert montre que cette présence n'est pas spontanée mais
prescrite : son
analyse des textes officiels de 1995 à 2020 retrace l'apologue comme « propédeutique et
patrimoine scolaire », puis la fable comme vehicle d'une « culture humaniste » au primaire
et au collège, et enfin comme support de l'argumentation au lycée (A.32). La conclusion
utiles pour un mémoire en technologies éducatives est double : (i) la fable est un
**artefact curriculaire**, dont la disponibilité scolaire dépend des listes et des
programmes ; (ii) les exercices qu'on attache à la fable — mémorisation, récitation, dictée,
lecture analytique, mise en réseau — ne sont pas des propriétés du texte mais des
stratifications d'usage. La **dictée** mérite d'être nommée ici, parce qu'elle est la seule
de cette liste que le dispositif pourrait déjà faire sans développement neuf — le texte à
trous en est le cousin direct, et la normalisation des réponses (`normaliser`) décide
précisément de ce qu'une dictée jugerait (ch. 2 § 2.5) ; mais elle suppose une
consigne orale, un tempo, et une phrase dictée, trois choses que le schéma de données ne
représente pas. Le mémoire la laisse donc à l'inventaire des renoncements (ch. 5). Marlène Lebrun, à partir d'expériences en maternelle et en CM,
nomme le risque de cette stratification : les adaptations « tronquent le plus souvent le
texte original pour le rendre plus accessible mais, en fait, plus conforme aux valeurs que
l'on souhaite transmettre », et « le texte adapté de la fable lafontainienne présente un
niveau injonctif ou pragmatique explicite et gomme de fait l'ambiguïté inhérente à la
fable » (A.34). C'est une observation de 1997 qui décrit exactement l'opération que notre
corpus effectue, et nous y reviendrons (§ 2.6).

**Le silence tunisien, consigné comme tel.** Le terrain des séances est la Tunisie, et
l'attestation y manque. Rien, dans les documents officiels tunisiens que nous avons pu
lire, ne prescrit la fable comme support : les *Programmes de français, cycle
préparatoire* (2006) fixent trois orientations — développer la compétence de lecture,
affiner l'expression orale et écrite, développer l'autonomie par des méthodes de travail —
sans que nous ayons relevé de mention d'un genre (A.21) ; l'épreuve officielle de
3ᵉ année de lecture-compréhension que nous avons analysée item par item (A.25) ne prend pas
pour support une fable mais un court récit en prose enfantine (Laure, son ordinateur
portable, son amie Sarra) ; aucune étude tunisienne sur la fable au primaire n'a été
trouvée (recherches consignées comme vides, `memoire/02` § 5). Le mémoire doit écrire ce
silence, pour deux raisons. D'abord, l'honnêteté : le choix de la fable vient d'une
tradition francophone que l'auteur du dispositif connaît, non d'une prescription du
système où il expérimente. Ensuite, la rigueur de l'argument : la justification qui reste
disponible est **pragmatique** — des textes du domaine public, brefs (55 mots en moyenne),
à forte structure, compatibles avec les deux heures hebdomadaires de français de la
2ᵉ année (A.22) et avec le temps scolaire réel d'une classe — et non institutionnelle.
On notera au passage que l'environnement numérique officiel tunisien documente des
ressources par niveau et par matière (`evt.cnte.tn`, `ecolenumerique.cnte.tn`, A.24) :
l'offre existe, et elle est orientée vers la diffusion vers les adultes de l'école ;
le besoin que Fablio prétend couvrir n'est pas celui d'un catalogue de textes, mais celui
d'un outillage de la séance (ch. 1, § 1.2).

**Ce que cette section engage dans la conception.** Trois conséquences. (1) Le corpus ne
peut pas être figé : si la fable est un artefact curriculaire et non une prescription
locale, la plateforme doit laisser l'enseignant substituer ses propres textes — c'est le
rôle de l'éditeur (`src/components/enseignant/formulaire-fable.tsx`) et c'est la raison
pour laquelle la colonne `morale` est une chaîne libre, non un enum. (2) Le tri devient une
fonction, pas une précaution : l'application doit rendre visible ce qui a été écarté et
pourquoi (annexe du corpus). (3) La question de l'adaptation est désormais une question de
traçabilité : si la plateforme héberge un texte adapté, elle doit pouvoir dire lequel
(édition, date, nature des modifications) — ce que, dans l'état, elle ne fait pas : le jeu
de données déclare « textes et morales de Jean de La Fontaine (domaine public), adaptés aux
niveaux » (`scripts/donnees-fablio.mjs`, en-tête) sans autre provenance. Cette absence est
portée au chapitre 8 parmi les corrections à mener avant la généralisation.

---

## 2.3 La fable en lecture : cinq opérations, dont deux ne se laissent pas corriger

Une fable met en jeu, pour un lecteur de cycle 3, des opérations distinctes que la
didactique de la compréhension sépare commodément. (i) **Identifier les personnages** et
leurs traits — opération de typisation, puisque le personnage est un type (A.30, A.33).
(ii) **Reconstituer la trame** : le « schéma d'action typique » (A.33) est ce que le
lecteur doit reconstruire pour que la leçon ait un support. (iii) **Inférer sur le
comportement** : pourquoi le Renard flatte, pourquoi le Loup accuse ; Cèbe et Goigoux
font de la construction d'une représentation mentale et du traitement des implicites le
cœur de l'enseignement de la compréhension (A.3). (iv) **Comprendre le second sens de la
morale** : la morale n'est pas la leçon, elle est l'énoncé qu'il faut rapporter au récit ;
Masseron distingue le niveau narratif et le niveau « prescriptif-moral », ce dernier étant
lui-même une interprétation du premier. (v) **Entendre le ton** : l'ironie, la distance
que La Fontaine met dans la voix de ses personnages — le « dansez maintenant » de la
Fourmi n'a pas le même sens que la glose qu'en donne un manuel.

La discussion des tailles d'effet n'a pas sa place ici ; celle du **devis** d'exercices,
si. Le corpus officiel tunisien que nous avons pu lire intégralement propose huit items,
dont cinq se corrigent sur une marque (relier, entourer, compléter, substituer, vrai-faux)
et trois exigent une production écrite : écrire la phrase qui le montre, répondre à un
pourquoi, identifier une qualité et la justifier (A.25, analyse item par item dans
`memoire/02` § 2). Les trois items les plus exigeants portent les codes de compétence
C3 et C4 — inférence et preuve textuelle. Le corpus de Fablio, mesuré sur ses soixante
items qui portent sur le texte, se distribue ainsi (`docs/CORPUS-FABLES.md`, § 4) :

| Opération | Items | Typage de la réponse |
|---|---|---|
| Vérification d'un énoncé (vrai-faux) | 10 | automatique |
| Trame (remise en ordre, 5 événements) | 10 | automatique |
| Exemplarité (association terme → trait) | 10 | automatique |
| Lexique (texte à trous, 23 trous) | 10 | automatique (chaîne normalisée) |
| Repérage d'information explicite (QCM) | 8 | automatique |
| Second sens (implicite) | 5 | **égal. exacte à un mot** |
| Transfert hors du texte | 4 | **égal. exacte à un mot** |
| Relation causale | 3 | mot unique ou file humaine |

**Douze items sur soixante** demandent plus que la surface du texte — cinq de second sens,
quatre de transfert, trois de cause — et ce sont précisément les douze que la correction
automatique traite le plus mal. Le mécanisme est à énoncer exactement, parce qu'il est plus
simple et plus sévère qu'un « mot-clé ». Le moteur ne cherche pas les réponses acceptées
*Dans* la réponse de l'élève : il compare les deux chaînes entières, après normalisation
(`src/lib/exercices.ts`, cas `question_ouverte`) :

```ts
const ok = p.reponsesAcceptees.some((a) => normaliser(a) === normaliser(texte));
return { score: ok ? points : 0, maxScore: points, estCorrect: ok };
```

Le corpus, **avant correction**, déclarait **39 réponses acceptées pour 9 fables**, dont
**38 tenaient en un seul mot** (la 39ᵉ était « pas encore », dans *La Laitière*). Rejeu sur la
question de la Cigale — « Que veut-elle dire ? » —, tel que `npm run corpus` le calcule
directement sur `noterExercice` (`docs/CORPUS-FABLES.md`, § 3) :

| Réponse tapée | Sortie du moteur |
|---|---|
| `travailler` | 10/10 · correct |
| `Insouciance` | 10/10 · correct (casse et accents normalisés) |
| « Il fallait travailler au lieu de chanter. » | **0/10 · faux** |
| « elle veut dire qu'elle doit travailler maintenant » | **0/10 · faux** |

Or la consigne affichée disait « Réponds avec tes propres mots, en une ou deux phrases ».
L'item était donc **auto-contradictoire** : l'élève qui obéissait obtenait 0, l'élève qui
tapait un mot isolé obtenait 10 — et ce mot, dans **75,0 %** des cas, se lisait déjà dans la
morale, le texte ou le corrigé type posés sur la même page.

**Correction appliquée le 15/10/2026** (après arbitrage, consignée en
`docs/AUDIT-2026-10.md` § 5.10) : les réponses acceptées des 9 fables sont devenues des
**énoncés de une à deux lignes** (« elle lui reproche de ne pas avoir travaillé », « elle n'a
rien prévu pour l'hiver », « tout flatteur vit aux dépens de celui qui l'écoute »), soit
**30 chaînes dont 0 en un seul mot**, et la consigne a été alignée : « Réponds en une phrase
courte, avec les mots de la fable ». Le recouvrement lexical mesuré tombe à **23 %** — la
fuite de la réponse vers l'écran est réduite, sans disparaître : `elle subit les conséquences`
se lit encore dans le corrigé type.

**Ce que la correction ne corrige pas, et qu'il faut écrire.** La règle du moteur est restée
ce qu'elle est : une égalité exacte. Une réponse qui **contient** la chaîne attendue mais ne
lui est pas identique — « elle subit les conséquences de son insouciance, parce qu'elle n'a
rien gardé » — obtient 0. Et cette note n'est pas un détail de barème : le statut « terminée »
d'une fable exige qu'au moins une tentative de **chacun** de ses exercices soit marquée
`estCorrect === true` (`src/lib/queries.ts:182`, même règle dans
`src/lib/statistiques.ts:308`). Tant que l'élève ne retombe pas exactement sur l'une des
chaînes acceptées — ou tant que le maître ne corrige pas la copie —, la fable reste ouverte,
les badges ne se déclenchent pas. Une bonne réponse formulée librement bloque donc la
progression. C'est un **artefact de l'automatisation**, pas une mesure de la compréhension,
et la seule façon honnête de le traiter est de le rendre visible : soit une option de
contenance (chapitre 4, arbitrée au chapitre 5), soit le retrait des réponses acceptées — ce
qui bascule l'item en correction humaine, comportement déjà disponible et seul utilisé, avant
correction, par *Le Lièvre et la Tortue* (`{score: null}`). Ce cas d'école — une
fonctionnalité correctement implémentée mais faussement paramétrée, dont l'effet était
invisible jusqu'au rejeu — alimente la discussion du chapitre 3 (§ 3.3) et la grille du
chapitre 8 : c'est un défaut de **spécification**, pas de code.

Une seconde faille, de même nature, touche un item tenu pour mécanique. Le texte à trous est
noté par comparaison de chaînes après normalisation ; encore faut-il que le mot attendu se
lise dans ce que l'élève a sous les yeux. Le calcul montre le contraire pour huit des
vingt-quatre réponses attendues : dans quatre fables, la phrase trouée n'est pas une phrase
du récit mais la **sentence morale**, que la page affiche par ailleurs en carte « La morale »
(`docs/CORPUS-FABLES.md`, § 6). L'item compte comme repérage lexical ; il fonctionne comme
recopie de la leçon — et, pour *Le Lièvre et la Tortue*, la réponse « partir » ne peut se
trouver que dans « il faut partir à point », c'est-à-dire dans la morale.

Il faut ajouter une circonstance aggravante, qui n'est pas une question de notation mais
de séquence. L'ordre des blocs du parcours est écrit par `construireBlocs()`
(`scripts/seed-complet.mjs`) : texte, illustration, QCM, vrai-faux, texte à trous, vidéo,
question sur la vidéo, remise en ordre, associations, **morale en position dix**, question
ouverte **en position onze**, activité H5P. L'élève a donc la morale sous les yeux au
moment où on lui demande ce que « dansez maintenant » veut dire — et le vocabulaire de la
morale est celui qui fait score. La plateforme n'a pas été conçue pour tricher : elle a été
conçue sans que l'ordre soit pensé comme une variable didactique. C'est exactement le point
que Sensevy isole sous le titre « la place du dévoilement de la morale dans le dispositif »
(A.35) : dans sa leçon sur *Les Animaux malades de la peste*, la décision didactique
majeure consistait à faire de la leçon finale celle du travail spécifique de la morale ;
la variable est la position, et ses effets portent sur ce que l'élève peut faire de sa
réponse.

**Ce que cette section engage dans la conception.** (1) L'éditeur de parcours doit rendre
lisible l'ordre des blocs — il le fait, l'ordre est contigu et affiché — et doit
**avertir** lorsque la morale est placée avant un item d'interprétation. C'est une
exigence nouvelle, consignée au chapitre 4. (2) Les items d'inférence doivent pouvoir être
marqués « non auto-corrigibles » dès la création — et l'éditeur doit refuser un paramétrage
incohérent : des réponses acceptées d'un seul mot sous une consigne qui demande une phrase.
(2 bis) La normalisation utilisée pour la comparaison est celle du texte à trous ; elle efface
les accents et la casse. Elle est adaptée à un mot à rétablir, pas à une réponse que l'on
veut voir formulée. (3) Le mémoire renonce à présenter le taux de réussite
de la question ouverte comme un indicateur de compréhension : il mesure, au mieux, la
recognition lexicale. Cette réserve sera rappelée au chapitre 3 et au chapitre 8.

---

## 2.4 La fable en écriture : ce que le dispositif ne demande pas d'écrire

La fable est, dans la tradition de sa didactique, un support d'écriture autant que de
lecture. Les activités décrites par Masseron comprennent la réécriture, la paraphrase de
la morale, et l'écriture d'une fable elle-même — avec une évaluation des productions en
forme de synthèse (A.33, sections 3.1 à 3.4). Le répertoire usuel des pratiques est
connu : dire la fable, la transformer (chute, destinataire, époque), transposer la morale
en situation moderne, écrire une morale pour un récit donné, composer une fable sur un
schéma d'action. Sensevy et ses co-auteurs montrent, sur *Le Loup et l'Agneau* travaillé au
CE1, que « écrire pour lire » n'est pas un slogan : le tableau paraphrase-texte-commentaire
et les écrits intermédiaires, individuels et collectifs, y tiennent l'essentiel du travail
d'interprétation (repéré, notice non entièrement vérifiée — `memoire/02` § 4 ; cité ici
comme orientation, non comme preuve).

Le constat côté Fablio est simple et se lit dans le schéma de données : **il n'y a pas
d'espace d'écriture dans l'application**. La seule production attendue d'un élève est la
réponse à une question ouverte, champ `reponse` d'une tentative, borné, une ligne de saisie
dans le joueur d'exercices, évalué par mots-clés ou renvoyé à la correction enseignante.
Les huit types d'exercices livrés (`src/lib/exercices.ts`, `TYPES_EXERCICES`) n'en
comportent aucun qui relève de la composition : `texte_trous` fait rétablir des mots,
`ordre` faire placer des unités fournies, `association` faire relier deux listes. Les blocs
pédagogiques déclarés pour l'avenir (`TYPES_BLOCS_FUTURS`, dont `document`, `citation`,
`encadre`) ne contiennent pas non plus de type « écrit long ». Une lectré attentive du
parcours élève confirme : la surface de saisie la plus large de toute l'application est le
champ de réponse de la question ouverte.

Cette absence n'est pas un oubli de développement. Elle résulte d'un arbitrage de
périmètre, écrit dans le cahier des charges comme contrainte : le dispositif se donne pour
objet la **compréhension** et la **trace de compréhension**, avec un coût d'exploitation
nul et une correction supportable par un enseignant seul. Corriger des écrits longs de
cent élèves suppose un temps de correction que l'application ne réduit pas — elle le
constaterait (le file de correction existe, elle est déjà saturée par les 33 tentatives
en attente de la cohorte simulée). La décision a donc été de ne pas créer d'attente qu'un
seul maître ne peut satisfaire. Mais le coût doit être dit, et il est élevé : en renonçant
à l'écriture, Fablio renonce à la moitié de ce que la fable permet à l'école. Il renonce
aussi, indirectement, à la modalité la mieux attestée de la tradition scolaire de la
fable — la récitation, qui est de l'oral écrit — alors même que l'application sait lire un
texte à voix haute (synthèse vocale, `src/lib/medias.ts`, `/api/tts`) mais pas faire dire.

**Ce que cette section engage dans la conception.** Deux lignes directrices. (1) Le
mémoire ne revendique pas le « production d'écrit » dans son titre et dans ses
conclusions ; l'énoncé de travail retenu (ch. 0) mentionne compréhension **et** production,
et cette tension est assumée comme un écart entre l'intention et le livrable, discuté au
chapitre 8. (2) La conception garde la place ouverte : `reponsesAcceptees` absent produit
un `{score: null}` plutôt qu'une note aberrante ; le type de bloc est un registre extensible
où « écrit long » peut entrer sans migration ; et la file de correction enseignant existe,
avec son export CSV. Une extension d'écriture est donc une modification de produit, pas un
réengendrage du dispositif — argument développé au chapitre 5 et chiffré au chapitre 8.

---

## 2.5 Vocabulaire et syntaxe : la langue de la fable, langue seconde

La tradition didactique traite le lexique vieilli de la fable comme un obstacle
**et** comme une ressource : obstacle à la première lecture, ressource pour l'étude de la
langue dès lors que la lecture en corpus est possible (A.33). Le débat est bien connu des
praticiens de la lecture expliquée : Vapereau, en 1894, plaide pour l'étude « minutieuse »
d'un apologue en dehors des programmes, précisément parce que sa langue résiste (A.38).

Le transfert de ce débat à notre terrain demande une précaution, et c'est la décision D6
qui l'impose. Les élèves de 3ᵉ à 5ᵉ année de l'enseignement de base tunisien ne lisent pas
la fable dans leur langue scolaire première : l'arabe est langue d'enseignement, le
français est « première langue étrangère », et le curriculum de 2019 le place dès la
2ᵉ année à raison de deux heures par semaine, en phase d'immersion et de découverte
(A.22) ; l'anglais arrive en 4ᵉ année (A.23a). Un élève de 3ᵉ année a donc, au moment de
lire *Le Loup et l'Agneau*, entre un et deux ans de français scolaire. Dans ce cas, la
question n'est pas seulement « ce mot est-il archaïque ? » mais « ce mot est-il
**utilisable** ? », et la question n'est pas seulement « ce temps est-il littéraire ? »
mais « ce temps est-il, dans cette classe, un temps de lecture ou un temps de langue ? »

**Mesures du corpus.** Trois faits se lisent dans `docs/CORPUS-FABLES.md` et dans
`scripts/donnees-fablio.mjs`.

1. **Des formes figées conservées sans marque.** Le texte de *La Cigale et la Fourmi* rendu
   à l'élève contient « J'en suis fort aie » — graphie ancienne de « fort aise » — et celui du
   *Lièvre et la Tortue* s'ouvre sur « Partie la première », tour absolu que le vers de 1668
   rendait par la coupe. Aucune de ces deux formes n'est glosée dans la base, aucune n'est
   signalée : l'élève de 3ᵉ année qui découvre le français en 2ᵉ année (A.22) rencontre une
   graphie qu'il ne retrouvera jamais ailleurs, et que la **synthèse vocale lit telle quelle**
   (`src/lib/medias.ts`) — sans indication de prononciation pour « aie ».
2. **Un mélange de régimes temporels d'une fable à l'autre, et dans une même fable.**
   *Le Lièvre et la Tortue* commence à l'imparfait (« se moquait ») et passe au présent de
   narration (« dit », « accepte », « avance », « broute », « se couche », « s'endort »,
   « touche »), trois temps dans trois paragraphes de 56 mots ;
   *La Cigale* combine plus-que-parfait, passé simple (« alla demander », « demanda ») et
   présent du dialogue. Le passé simple, temps de lecture par excellence en langue
   première, est ici un temps que l'élève n'a pas à produire : le corpus ne le signale
   nulle part, et l'application n'offre pas de glose.
3. **Un traitement de la graphie par le moteur, pas par la didactique.** La normalisation
   des réponses (`normaliser` : minuscule, suppression des diacritiques par décomposition
   NFD, unification de l'apostrophe) fait que l'orthographe **accentuée n'est jamais
   jugée** dans un texte à trous. Pour un public apprenant, c'est une décision lourde de
   conséquences : l'exercice le plus lexical du dispositif est celui qui ne peut pas
   enseigner l'accent. Ce n'est pas un défaut — c'est un choix, mais un choix qui n'a été
   écrit nulle part avant ce mémoire (`memoire/00` § 12).

En miroir, une ressource réelle : les **23 trous** du corpus n'appellent que **4 noms
propres** (Cigale, Corbeau, Lion, Rat) ; les 19 autres portent sur des mots de contenu
(« chanté », « froids », « perché », « fromage », « courir », « partir », « s'enfler »,
« creva », « fort », « meilleure », « tiens », « plie », « romps », « couvée »,
« se répand »), dont sept verbes à des formes que rien d'autre dans l'application ne fait travailler. L'exercice lexical
est donc bien un travail sur le vocabulaire du récit — sauf qu'une partie de ce vocabulaire
n'est plus dans le récit : sur les **24 réponses attendues**, **8 ne se lisent pas dans le
texte donné à lire** (mesure de `npm run corpus`, § 6). Le trou de *La Fourmi et la Colombe*
(5ᵉ année) fait ainsi rétablir « On a souvent besoin d'un plus [petit] que [soi] » — la
sentence morale, qui ne figure pas dans les 43 mots du récit mais dans la carte « La morale »
affichée plus bas sur la même page. La consigne « Retrouve les mots » promet un retour au
texte ; elle autorise une recopie depuis la leçon.

**Ce que cette section engage dans la conception.** (1) La tradition est explicite : avant
l'analyse, la voix — « Préalablement, je le lis, le
fais lire et relire par les élèves » (A.38). La plateforme doit permettre
d'**annoter** la difficulté lexicale d'un mot, ou à défaut de le fournir dans une banque
(les `banque` du texte à trous existent déjà, avec leurre) : l'ingénierie est là, la
fonction didactique est absente. (2) Le créateur de texte à trous doit signaler, item par item,
si la phrase à compléter est
empruntée au récit ou à la morale — c'est une case de plus dans l'éditeur, et cela change ce
que la note veut dire. (3) Le moteur de normalisation doit exposer une option
par exercice — juger l'accent ou ne pas le juger — afin que le choix devienne une décision
de l'enseignant et non un effet de la bibliothèque. (4) Le mémoire énonce une règle pour
l'exploitation : dans une classe où le français est langue seconde, la fable est d'abord
**entendue** (lecture magistrale ou synthèse vocale), ensuite morcelée en items ; l'ordre
des blocs du parcours devrait en tenir compte, ce qui rejoint la réserve de § 2.3.

---

## 2.6 Transposition didactique appliquée au corpus : trois opérations, une variable figée

Chevallard a nommé le mouvement qui transforme un savoir en objet d'enseignement
(« transposition didactique »), et le concept a été utilisé ici au chapitre 1 pour penser
le passage du texte à la fable paramétrée (A.6). Le corpus de Fablio s'y prête
particulièrement, parce qu'il est **accessible au calcul** : il ne s'agit pas de discuter
une politique éditoriale, mais de relever ce qu'un fichier de données fait à dix textes
précis. Trois opérations se distinguent.

**(a) La versification est supprimée par remise en prose.** Les dix textes sont de la prose
continue, en deux ou trois paragraphes ; l'édition de référence (notice 29) est, elle, un
récit versifié. La conservation y est inégale, et l'échantillon le plus court le montre :
*La Cigale et la Fourmi* tient ici en 60 mots de prose, dont le dialogue central, et
« Eh bien ! dansez maintenant » y reste la dernière ligne du texte donné à lire — c'est
précisément cette ligne que la question ouverte demandera d'interpréter. En revanche le texte donné à lire ne dit **pas pourquoi** la Fourmi
refuse : il conserve l'interrogatoire (« Que faisiez-vous au temps chaud ? »), la réponse, la
pique — pas le motif. La discussion que la fable rend possible n'a plus de prise, et le
témoin de 1894 dit pourquoi la nuance compte : la morale, écrit Vapereau du *Lièvre et la
Tortue*, « placée en tête, et pour ainsi dire en vedette, n'a rien d'abstrait et reste
étroitement liée à l'action » (A.38) — liée, donc dépendante de ce qui l'entoure.

⚠ *Réserve de méthode.* Ce qui précède est affirmé sur ce que **la base contient** — un texte
de 60 mots où le motif manque — et non sur une collation vers par vers de l'édition de
référence, qui reste à mener (annexe C, `memoire/01` § 7). Autrement dit : nous documentons
une **absence dans le texte donné à lire**, pas une perte mesurée sur le texte source. La
distinction n'est pas rhétorique ; sans la collation, la seconde affirmation serait une
opinion.

À l'inverse, *Le Corbeau et le Renard* conserve tels
quels l'incipit (« Maître Corbeau, sur un arbre perché, tenait en son bec un fromage ») et
le compliment du Renard — « Que vous êtes joli ! que vous me semblez beau ! » et « vous êtes
le phénix des hôtes de ces bois » sont repris mot à mot — et la formule conclusive que le Renard
prononce dans le texte, « Apprenez que tout flatteur vit aux dépens de celui qui l'écoute ».
Ici l'adaptation ne perd rien : elle **redouble**. La moralité stockée dans la colonne
`morale` — « Il ne faut pas se fier aux flatteurs : ils vivent aux dépens de ceux qui les
écoutent » — dit deux fois ce que le personnage a déjà dit, une fois en vers, une fois en
langage courant. La fonction de la morale change de statut : non plus l'inférence que le
lecteur doit faire, mais la glose qu'on lui fournit.
L'opération n'est donc pas uniforme : selon la fable, l'adaptation **abrège** ou **recopie**,
sans critère éditorial déclaré. Cette hétérogénéité est le point : elle dit que le
paramétrage a été fait texte par texte, à la main, sans règle écrite — ce qui est
précisément ce qu'une ingénierie doit se reprocher, au sens de Barbier (A.8). Le corpus
comporte d'ailleurs une trace de ce travail manuel : dans *Le Corbeau et le Renard*, la
phrase « le Renard le prit et dit » commence par une minuscule après le point final de la
phrase précédente, et le correctif n'a pas été jugé nécessaire (`scripts/donnees-fablio.mjs`).

**(b) La moralité est extraite, détachée, glosée — et déplacée.** Dans la base, la morale
est une colonne (`fables.morale`), distincte du texte : la séparation corps / âme est donc
inscrite dans le schéma, et elle y est la seule forme possible. Dans le corpus, **10 morales sur
10** tiennent en une phrase,
et **10 sur 10** ont la forme « sentence : explication » : *La Laitière* — « Il ne faut pas
bâtir de châteaux en Espagne : vendre la peau de l'ours avant de l'avoir tué » ; *Le Loup
et l'Agneau* — « La raison du plus fort est toujours la meilleure : les injustes cherchent
des prétextes, pas des preuves » ; *Le Petit Poisson et le Pêcheur* — « Un tiens vaut mieux
que deux tu l'auras : il faut savoir saisir ce qu'on a plutôt qu'attendre un profit
incertain ». L'une, celle du *Lièvre et la Tortue*, reprend un vers de La Fontaine — Vapereau le
cite
tel quel en 1894 : « Rien ne sert de courir, il faut partir à point » (A.38). Une autre
reformule une réplique que le récit de la base contient déjà : le Renard dit « Apprenez que
tout flatteur vit aux dépens de celui qui l'écoute », et la moralité en fait « Il ne faut pas
se fier aux flatteurs : ils vivent aux dépens de ceux qui les écoutent » — même contenu,
deux fois dit, une fois en vers, une fois en injonction. Une troisième, enfin, juxtapose deux
formules figées sans que la seconde explique la première : *La Laitière et le Pot au lait* —
« Il ne faut pas bâtir de châteaux en Espagne : vendre la peau de l'ours avant de l'avoir
tué ». Le deux-points promet une glose ; il donne un second proverbe. Sur dix, six contiennent
la tournure impersonnelle « il faut » ou « il ne faut pas » et
trois commencent par elle — mesure calculée par `npm run corpus` (§ 2 du rapport) : la
moralité est énoncée comme consigne. C'est le « niveau injonctif ou pragmatique explicite »
que Lebrun reprochait aux adaptations scolaires d'effacer l'ambiguïté (A.34) — et l'on peut
ajouter, à lire Vapereau, que la tradition tenait déjà cette explicitation pour un risque :
c'est précisément parce que le vers initial est « en vedette » et « étroitement lié à
l'action » qu'il se laisse expliquer ; détaché de son vers et modernisé en « il faut », il
devient une règle à retenir. Deux conséquences. La première est générique : la fable la plus
célèbre du corpus,
*La Cigale et la Fourmi*, n'a **pas** de moralité détachée chez La Fontaine — le cas que la
Préface prévoit quand elle laisse au lecteur le soin de suppléer — et elle en reçoit une,
prescriptive et non négociable, dans la base : « Il faut penser à l'avenir : travailler
pendant qu'il est temps, pour ne pas mendier plus tard. » La seconde est structurelle : le vers
initial du *Lièvre et la
Tortue* (« Rien ne sert de courir ; il faut partir à point »), que l'auteur place en tête —
singularité que Vapereau remarquait déjà en 1894, y voyant une morale « placée en tête, et
pour ainsi dire en vedette », qui « n'a rien d'abstrait » et demeure « inséparable du vers qui
suit, et qui met immédiatement en scène les personnages » (A.38) —, est **déplacé à la fin**,
découpé de ce qui le suit et de ce qui le précède, et logé dans la carte « La morale »
affichée en clôture de parcours (`src/app/eleve/fables/[id]/page.tsx:116-205`). Le dispositif
normalise ainsi la
variable que la Préface thématise : la position. Il ne peut exprimer que le régime d'Ésope,
et il l'impose à dix fables dont deux, au moins, en changeaient.

**(c) Le réseau est défait.** La Fontaine enchaîne *Le Lion et le Rat* et *La Colombe et la
Fourmi* — II, 11 et II, 12 dans la numérotation d'usage (notice 39) — et
annonce lui-même le dispositif dans son vers d'ouverture : « De cette vérité deux fables
feront foi… ». Dans le corpus de Fablio, les deux textes deviennent des
leçons indépendantes, affectées à des niveaux différents — *Le Lion et le Rat* en 4ᵉ année,
*La Fourmi et la Colombe* en 5ᵉ — et la sentence « On a souvent besoin d'un plus petit que soi »
. La première reçoit la sentence « patience et longueur de temps font plus
que force », amputée de son second terme, « ni que rage » ; la seconde reçoit « On a souvent
besoin d'un plus petit que soi », et le titre de La Fontaine — *La Colombe et la Fourmi* —
est inversé en *La Fourmi et la Colombe*.
L'effet est double : la démonstration par redoublement, qui est une propriété du recueil,
disparaît ; et la formule perd la moitié de ce qui la faisait tenir. Masseron, pour qui
la fable s'enseigne en corpus et par mise en réseau des textes (A.33), aurait nommé cela
une perte de l'objet d'apprentissage.

Ces trois opérations ne sont pas imputables au numérique. Elles sont imputables à un
**schéma** : une table `fables` avec `titre`, `texte`, `morale`, un parcours de blocs
ordonnés, un exercice par type. La transposition n'est pas seulement « du savoir savant au
savoir enseigné » : entre les deux, il y a un format de données qui rend certaines
représentations impossibles à exprimer. C'est ce que le chapitre 1 avait nommé, à la suite
de Chevallard, une **transposition en paramétrage** (ch. 1 § 1.1), et le corpus en fournit
la démonstration la plus nette du mémoire. Lebrun (A.34) décrivait l'adaptation scolaire
comme un nivellement de l'ambiguïté au profit de la valeur à transmettre ; notre corpus
ajoute un étage : l'adaptation est non seulement écrite, elle est **typée**, et le type est
ce qui, ensuite, ne peut plus être dit.

**Ce que cette section engage dans la conception.** (1) Le modèle de données doit prévoir ce
qu'il ne fait pas encore : une moralité *positionnée* (avant / après / implicite), un champ
de provenance du texte (édition, date, nature des modifications), une notion de **groupement**
de fables — car le recueil est l'unité pertinente du genre, et le diptyque du *Lion et le
Rat* n'est pas deux leçons mais une — et une distinction, pour chaque trou d'un texte à
trous, entre mot du récit et mot de la morale. Ces trois
exigences entrent au cahier des charges du chapitre 4, au titre des corrections à mener.
(2) L'éditeur doit documenter l'adaptation : si un enseignant réécrit une fable, la
plateforme devrait conserver la trace de l'original, ne serait-ce que pour pouvoir dire au
jury de quel texte il s'agit. (3) Enfin, la démonstration interdit deux phrases
fallacieuses qu'un mémoire en technologies éducatives écrit facilement : « la plateforme
propose les fables de La Fontaine » (elle propose des prose adaptées) et « l'outil respecte
le genre » (il en respecte deux invariants sur trois).

---

## 2.7 De l'objet-livre au parcours interactif : gains, pertes, et deux mesures

Un récit de 55 mots, illustré, lu à voix haute, suivi de douze blocs : que devient la
fable quand elle cesse d'être une page ? Trois gains, trois risques, et deux mesures.

**Gains.** (i) La **segmentation** : le découpage en blocs rend traitable un texte dont la
continuité écrase, pour un lecteur de langue seconde, et permet d'intercaler la question au
moment voulu — c'est la structure même de l'interactivité structurelle décrite au
ch. 1 § 1.3. (ii) Le **retour immédiat** : la vérification d'une réponse ne dépend plus du
maître ; Hattie et Timperley situent le feedback parmi les leviers les plus puissants de la
variation observée (A.11), et le dispositif le paramètre fable par fable. (iii) La
**conservation de la trace** : 5 754 tentatives, dont 33 en attente, dans la base de
démonstration, sont un volume qu'aucun cahier ne tient ; c'est ce qui rend possible les
tableaux du chapitre 6 — et, réciproquement, c'est ce qui rend le suivi de chaque élève
matériellement concevable dans une classe de trente.

**Risques.** (i) L'**éclatement de la continuité** : dans le parcours, le texte n'est plus
l'objet mais la ressource de vérifications successives. L'application le dit elle-même, sur
la page de lecture, avec une consigne qu'il faut citer parce qu'elle est un document
d'indice : « Lis bien l'histoire : les réponses des exercices s'y cachent ! »
(`src/app/eleve/fables/[id]/page.tsx`). Le contrat de lecture offert à l'élève est un
contrat de **repérage** ; or la § 2.3 a mesuré que le repérage est exactement la catégorie
d'items où le dispositif est le plus performant. L'outil et la consigne s'alignent l'un
l'autre, et cet alignement n'est pas neutre. (ii) La **surcharge illustrative** : l'image
peut cesser d'être un instrument de vérification pour devenir un ornement qui capte
l'attention ; le corpus a été repris sur ce point (une illustration par fable, légendée par
la scène peinte, `npm run visuels` ; 13 visuels distincts pour 11 titres en base, cf.
`docs/AUDIT-2026-10.md` § 5.8) — correction qui a eu lieu parce que l'anomalie avait été
mesurée, pas seulement soupçonnée. (iii) La **perte de la dimension orale** : la récitation
et le débat interprétatif, cœur de la tradition scolaire de la fable (§ 2.2), ne sont pas
des objets de la base. La synthèse vocale compense partiellement — mais le lu est la
concaténation « titre + blocs texte + morale » (`texteALire`), une prose plate qui ne met
pas en voix le dialogue, et qui **lit la morale deux fois**, une fois comme bloc du parcours
et une fois comme carte de fin de page (`docs/CORPUS-FABLES.md`, § 6) : la machine répète
l'enseignement au lieu de le faire discuter.

**Deux mesures.** La première porte sur le support lui-même. La méta-analyse de Delgado,
Vargas, Ackerman et Salmerón (54 études, 171 055 participants, 2000-2017) établit un
avantage du papier sur le numérique pour la compréhension (g = −0,21), mais ce bénéfice est
**modéré par le genre du texte : il n'apparaît pas sur les textes strictement narratifs**
(A.37). Le mémoire doit s'en saisir pour deux raisons : d'abord, l'argument « l'écran nuit à
la lecture » est, appliqué à la fable, indémontré — le lieu commun est à écarter, non à
discuter ; ensuite, la brièveté de nos textes (55 mots) est justement le cas où l'on ne peut
pas conclure : la longueur des textes des études incluses est une variable que nous
n'avons pas. Ce que nous pouvons dire, en revanche, c'est que si l'avantage du papier tenait
à la construction d'un modèle mental sur un texte informatif long, notre objet n'est pas ce
texte-là.

La seconde mesure porte sur ce que l'écran donne à voir **à côté** du récit. Les dix fables
pointent **une seule** vidéo (un échantillon CC0 de la fondation MDN, `flower.mp4`), avec
deux arrêts à 2 et 5 secondes ; trois activités H5P sont recyclées sur les dix fables. Les
données elles-mêmes le déclarent — la description du bloc vidéo porte la mention « Exemple
CC0 (à remplacer par votre vidéo de classe) » —, ce qui est une honnêteté de l'auteur du
seed, pas une validation du contenu. Mais la conséquence didactique est nette : les items
de type `video_interactive` ne peuvent pas mesurer une compréhension de support, puisque le
support ne contient rien de la fable ; et les items `h5p` sortent du dispositif, ce que le
moteur sait faire (une activité externe entre dans le suivi) mais que le mémoire ne peut
pas compter comme une tâche de lecture. **Sur les 80 items des 10 fables, 20 relèvent d'un
support de démonstration et 10 d'une activité tierce.** Restent 50 items réellement
rapportés au texte, dont 12 demandent plus que sa surface (§ 2.3).

**Ce que cette section engage dans la conception.** (1) Le parcours doit offrir une entrée
« lire d'abord, répondre ensuite » : le texte complet visible avant le premier item, sans
question intercalée, avec un retour possible à la version continue. (2) La mise en voix doit
être distinguée de la lecture mécanique : la plateforme sait synthétiser ; elle ne sait pas
marquer un dialogue — la mise en voix est un paramètre éditorial absent, non un problème de
voix. (3) Le dispositif doit cesser de compter comme exercices de compréhension des items
portés par des supports de démonstration : l'éditeur devrait signaler un média non documenté
par le maître, par exemple par un badge « support d'exemple » sur l'item. (4) Enfin, la
question de l'écran est renvoyée, pour le chapitre 7, à ce que l'observation peut établir :
temps, incidents, autonomie — et non « papier ou écran ».

---

## 2.8 Bilan du chapitre : la fable est un support à forte affordance évaluative, et l'outillage
manque

Quatre résultats de ce chapitre structurent la suite.

1. **Le genre est défini par un rapport variable, non par une formule.** Corps et âme,
   oui ; mais la position de l'âme est une variable que La Fontaine lui-mêmethématise
   (A.30), et le corpus scolaire français a construit sa présence sur des prescriptions
   successives (A.32), non sur la nature du texte.
2. **Les opérations de lecture d'une fable sont cinq, et deux ne se laissent pas corriger
   automatiquement.** Notre corpus en demande douze sur soixante qui excèdent la surface du
   texte, et ces douze étaient notées sur un vocabulaire recouvrant à 75 % la morale (23 %
   après le recalibrage du paramétrage, § 5.12 de l'audit) — avec,
   de surcroît, une morale affichée avant la question qui demande son sens.
3. **La transposition en paramétrage est observable et chiffrable.** Trois opérations
   (remise en prose, extraction et glose de la moralité, dissolution du réseau) se lisent dans
   un fichier de données, avec dix exemples datés. Ce que le schéma ne sait pas représenter
   (position de la morale, provenance du texte, groupement de fables) se déduit du fichier.
4. **Le terrain tunisien ne prescrit pas la fable**, et l'absence est consignée : la
   justification retenue est pragmatique (domaine public, brièveté, compatibilité avec
   l'exposition réelle au français), et l'exposition contrainte du niveau (D6) oblige à
   traiter le lexique et la temporalité verbale comme des variables de conception, non
   comme des propriétés naturelles du support.

Reste une affirmation que ce chapitre autorise et que les suivants devront tenir. La fable,
parce qu'elle est brève, typisée, et articulée à une leçon, est un support dont la structure
**invite** l'exercice : identification, trame, cause, second sens, transfert — les cinq
opérations se traduisent presque mécaniquement en cinq formats d'items. C'est ce que nous
avons appelé sa forte affordance évaluative, et le corpus de Fablio le montre malgré lui :
60 de ses 60 items sur texte se rangent sans effort dans la typologie. Mais cette affordance
a un revers, mesuré lui aussi : le même formatage qui rend l'évaluation commode rend
possible l'appauvrissement — écrire la fable, la dire, débattre de sa morale, comparer deux
versions, tout cela n'a pas de colonne dans la base. Or c'est précisément de cet ensemble
-là dont les enseignants tunisiens disposent mal : la banque institutionnelle fournit des
ressources par niveau (A.24), les manuels existent, et aucun outillage léger, hors ligne et
maîtrisable par un instituteur seul ne permet de transformer un texte en parcours suivi.
L'absence n'est pas documentaire — aucune étude tunisienne de la fable scolaire n'a été
trouvée — mais elle est **technique** : personne ne propose à ce public un instrument que
l'on puisse emporter dans une classe sans réseau, sans compte tiers et sans licence. C'est
ce vide précis, et lui seul, qui motive le développement décrit aux chapitres 4 à 6.

### Limites de ce chapitre

Quatre restrictions, à rappeler avant d'en utiliser les conclusions.

1. **Le corpus mesuré est un jeu de démonstration**, écrit par l'auteur du mémoire : dix
   adaptations, non un état de la littérature scolaire ni un choix d'enseignant tunisien. Ce
   qui est affirmé au conditionnel dans `docs/CORPUS-FABLES.md` (§ 7) l'est ici de la même
   façon : les six items d'interprétation sur soixante, les sept réponses de trous venues de
   la morale, la récurrence de la vidéo, sont des propriétés du **jeu de données**, pas du
   moteur, qui sait faire les deux.
2. **La collation avec le texte de 1668 n'est pas faite.** Les constats de § 2.6 portent sur
   ce que la base contient ; l'édition de référence est fixée (notice 29) mais ses vers n'ont
   pas été relevés un à un (annexe C à produire). Aucune « perte » n'est donc chiffrée.
3. **Les notices de didactique sont vues, pas lues.** De Lebrun (A.34), Masseron (A.33),
   Bohnert (A.32) et Sensevy (A.35), ce mémoire a consulté l'en-tête bibliographique, la
   pagination et le plan détaillé ; Persée ne livre pas le corps du texte dans le sable. Les
   formules citées de Lebrun ont été relevées sur la page ; tout le reste est employé comme
   **cadre descriptif**, non comme preuve. C'est consigné notice par notice dans `memoire/02`.
4. **Le terrain tunisien reste documentaire.** Aucun texte officiel tunisien prescrivant la
   fable n'a été trouvé (§ 2.2) ; l'absence n'est pas une preuve d'absence, mais elle interdit
   d'écrire que Fablio « répond aux programmes ». Ce qu'il peut revendiquer, c'est la
   compatibilité avec le temps scolaire et le niveau de langue tels que les notices 21, 22, 25
   les établissent.

**Ce que cette section engage dans la conception.** Le chapitre 3 prendra la relève sur le
seul point que celui-ci a traité en survol : ce que signifie exactement « évaluer » dans un
exercice automatique, quand une réponse est un énoncé. Les cinq opérations de lecture
(identification, trame, cause, second sens, transfert) deviennent la grille de la typologie
des huit types d'exercices ; les quatre exigences nouvelles issues de ce chapitre — morale
positionnée, provenance du texte, ordre « lire avant répondre », items non auto-corrigibles
déclarés — entrent au cahier des charges du chapitre 4, où elles seront either retenues,
either écartées avec leur coût écrit.
