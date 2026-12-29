# Chapitre 1 — Technologies numériques et faits éducatifs

*Ce chapitre est le premier rédigé. Il suit la décision D3 : il est écrit avant la
description du dispositif, et se termine donc, dans chaque section, par ce qu'il engage
dans la conception, sans anticiper les chapitres 4 à 7. Les références employées sont
exclusivement de statut A dans `memoire/02-BIBLIOGRAPHIE-VERIFIEE.md` ; les renvois
`[A.n]` y pointent. Conformément à la décision D5, aucune donnée chiffrée de performance
scolaire tunisienne n'y figure, parce qu'aucune n'est publiquement disponible.*

---

## 1.1 De la machine à enseigner au dispositif

Une illusion revient, presque à chaque décennie, depuis un siècle : celle selon laquelle
un matériel nouveau produirait un apprentissage nouveau. L'histoire des technologies
éducatives est moins celle des machines que celle des promesses attachées aux machines,
et il faut commencer par écarter la première pour pouvoir travailler sur la seconde.

L'exemple le plus net est celui de l'enseignement programmé. Le principe — décomposer le
savoir en pas élémentaires, faire répondre l'élève, renforcer immédiatement la réponse
juste — a été porté par une confiance considérable dans le matériau lui-même : la machine
à enseigner tenait lieu de méthode. Or le bilan que Hattie et Timperley (2007) tirent de
douze méta-analyses regroupant 196 études et 6 972 tailles d'effet, dont la moyenne est de
0,79, est sans ambiguïté : l'enseignement programmé obtient une taille d'effet de
**−0,04**, tandis que le **feedback** atteint **0,95**, le renforcement **0,94**, les
indices donnés avant la tâche **1,10**, et la louange **0,14** [A.11]. Le constat n'invalide
pas l'idée de faire répondre l'élève ; il déplace la question. Ce qui, dans la machine,
produisait quelque chose — s'il y avait quelque chose à produire — n'était ni le boîtier,
ni l'écran, ni le fait qu'il y eût une machine : c'était la nature et la ponctualité du
retour. Inversement, ce qui ne fonctionnait pas — la louange, à 0,14 — montre qu'un retour
peut être abondant, chaleureux, et pédagogiquement nul, parce qu'il porte sur la personne
de l'élève et non sur sa tâche.

Ce déplacement est exactement celui que décrit l'entrée « ingénierie » de l'*Encyclopédie
de la formation* : une intervention éducative est « une organisation d'activités ordonnées
autour d'une intention de provoquer des apprentissages » [A.8]. Le mot important n'est ni
« activité » ni « intention », c'est **organisation**. Elle suppose un objet d'étude
nouveau, qui n'est ni le logiciel, ni l'élève, ni l'enseignant pris séparément. Peraya et
Charlier le nomment : le **dispositif technopédagogique**, qu'ils proposent d'analyser
selon trois problématiques — l'adoption et la mise en œuvre d'une innovation, la
conception-développement-usage d'un environnement d'apprentissage, et les changements de
rôles vécus par les formateurs et les apprenants [A.9]. Ces trois problématiques ne sont
pas un ornement théorique de ce mémoire : elles en fixent le plan. La deuxième décide de
la partie II (Fablio a été conçu, il faut dire dans quelle intention et avec quelles
renonciations) ; la troisième décide du chapitre 8 (un enseignant qui paramètre des items
et corrige en file n'exerce plus le même métier) ; la première décide du chapitre 7, et
c'est la plus exigeante, car l'adoption est le seul endroit où l'on observe si
l'organisation tient dans une classe réelle.

Deux conséquences se tirent de ce qui précède, et elles commandent la suite.

La première tient à l'objet du savoir mis en scène. Transposer, c'est transformer : Chevallard
décrit le trajet du savoir savant au savoir enseigné, puis au savoir appris [A.6]. Une
fable de La Fontaine n'est pas, en classe de troisième année, le même objet que dans une
anthologie : elle devient support de lecture, puis objet d'exercices. Quand ce travail est
confié à un logiciel, une troisième transposition s'ajoute, dont personne ne parle
d'habitude : la transposition **en paramétrage**, où la compréhension attendue se traduit
en indices de bonnes réponses, en mots acceptés pour un trou, en nombre maximal de
tentatives. L'écueil est net : ce qui n'est pas formalisable disparaît du programme réel.
C'est pourquoi la section 1.3 portera sur la question du *type d'exercice*, qui est le lieu
exact où cette transposition s'opère.

La seconde tient au statut de l'artefact. Rabardel distingue l'artefact — l'objet fabriqué,
avec ses prescriptions d'usage — et l'**instrument**, qui est l'artefact approprié par un
sujet, c'est-à-dire traversé par des schèmes [A.7]. L'appropriation est double :
*instrumentalisation* (le sujet détourne l'objet, lui prête des usages non prévus) et
*instrumentation* (l'objet reconfigure les gestes du sujet). Entre les deux, l'artefact
tend à la **transparence** : plus il est utilisé, moins il est vu. Un mémoire sur un logiciel
d'enseignement ne peut donc pas se contenter de décrire le logiciel. Le logiciel n'est pas
l'instrument. L'instrument, c'est ce que l'enseignant en fait, et ce qu'il en reçoit.

> **Ce que cette section engage dans la conception.** L'objet annoncé est un dispositif,
> pas une application. Il en découle deux exigences écrites dans le cahier des charges :
> le dispositif doit être compréhensible *par le maître* sans intermédiaire technique
> (d'où l'absence d'administrateur et la construction du parcours depuis l'interface
> enseignante, § 4.2 et § 5.4), et il doit **laisser des traces parlantes**, sans quoi il
> n'y a pas d'instrumentation possible, seulement un usage (§ 6.3).

---

## 1.2 Environnements numériques d'apprentissage : ce qui est fourni, ce qui manque au cycle 3

Il existe aujourd'hui une forme standard du logiciel d'enseignement, suffisamment
répandue pour qu'on puisse la décrire sans la nommer : dépôt de ressources, énoncé des
travaux à rendre, carnet de notes, messagerie, parfois des questionnaires en ligne. Cette forme suppose trois
choses : un apprenant capable d'organiser seul son travail dans la durée, un enseignant
disposant de temps pour construire des ressources, et une institution capable de gérer des
comptes. Aucune de ces trois suppositions n'est remplie au cycle 3 de l'école
élémentaire, et la constatation n'est pas une critique des plateformes, c'est un fait de
destination.

Trois spécificités du cycle 3 redéfinissent le besoin.

**Le temps.** Une séance dure quarante-cinq minutes à une heure, dont il faut retrancher
l'installation, l'appel, la distribution du matériel et le rangement. Dans une école où
les postes sont partagés entre plusieurs classes, le temps effectivement dévolu à l'écran
par élève se compte en minutes, non en demi-journées. Un environnement conçu pour de
l'autoformation longue — parcours à reprendre, documents à consulter, forums — n'y trouve
pas sa place, non par manque de qualité, mais par manque de minutes.

**L'âge.** Lire une consigne à l'écran, comprendre ce qu'une interface attend, savoir où
l'on va : cela suppose des compétences que le cycle 3 est précisément en train de
construire. On ne peut pas faire de l'accès à l'outil une condition d'usage de l'outil,
sous peine de mesurer, non la compréhension du texte, la familiarité avec les interfaces.

**La médiation.** Au primaire, l'enseignant est présent pendant le travail. Le bon critère
n'est donc pas « l'élève peut-il se passer du maître ? », mais « que devient le travail du
maître pendant que l'élève agit ? » — question de répartition, non d'autonomie.

Le cas tunisien éclaire ce point par contraste. L'environnement numérique institutionnel
existe, et il est actif : l'École virtuelle tunisienne, opérée par le Centre national des
technologies en éducation, diffuse des contenus du primaire au baccalauréat, les sujets
d'examens nationaux avec leurs corrigés, des exercices interactifs et des ressources
numériques ; une banque de ressources par niveau et par matière, alimentée par des
instituteurs, est consultable pour le cycle primaire ; le Centre pédagogique national publie
les manuels et, depuis l'année 2023-2024, un **guide pédagogique en langue française pour la
troisième année de base** [A.24]. L'architecture est celle d'une **diffusion** : elle met du
contenu à disposition d'un adulte, l'enseignant, qui en fait ce qu'il veut en classe. Elle
ne fournit pas de quoi faire *pratiquer* un élève, ni de quoi voir ce qu'une classe a fait.
Ce n'est pas une lacune de ce service, dont la mission est autre ; c'est la place où un
outil comme celui qui nous occupe prétend s'insérer.

Ce que le cycle 3 attend, en conséquence, tient en quatre propriétés que la forme standard
ne remplit pas : des séquences courtes et bornées ; un retour immédiat sur la réponse ; une
maîtrise du contenu laissée à l'enseignant, qui seul connaît sa classe ; et des traces
exploitables, c'est-à-dire lisibles en quelques minutes entre deux séances. Quatre
propriétés, et non quatre fonctionnalités : elles portent la question du temps enseignant,
non celle du catalogue.

Deux cadres officiels complètent ce tableau, et il faut les citer parce qu'ils fixent ce
que l'école attend *déjà*, indépendamment de tout logiciel. En France, le décret
n° 2019-919 du 30 août 2019 crée le cadre de référence des compétences numériques : cinq
domaines, seize compétences, huit niveaux de maîtrise ; le brevet informatique et Internet
est remplacé, pour le niveau école, par une évaluation fondée sur ce cadre, et les niveaux
atteints en cours moyen deuxième année et en classe de sixième sont portés au dernier bilan
périodique du livret de la scolarité obligatoire [A.17, A.18]. Autrement dit : la compétence
numérique de l'élève est déjà une affaire institutionnelle, et un outil de lecture n'a ni à
la revendiquer, ni à s'en prévaloir. Pour les enseignants, le cadre européen DigCompEdu en
décrit six aires et vingt-deux compétences [A.16]. Rapporté à Fablio, le bilan est
étroit et c'est tant mieux : l'outil relève des aires 2 (ressources
numériques — l'enseignant fabrique et organise les parcours), 3 (enseignement et
apprentissage — mise en activité, auto-évaluation) et, partiellement, 5 (évaluation —
diagnostic par classe, file de corrections) ; il ne relève pas de l'aire 1 (engagement
professionnel), que la recherche sur les données pourrait nourrir mais que Fablio ne
structurera pas, ni de l'aire 4 (habilitation des apprenants), sauf par le ciblage par
classe et la borne de tentatives, ni de l'aire 6 (faciliter la compétence numérique des
apprenants), qui n'est pas son objet — c'est le CRCN qui l'est [A.17]. Un mémoire qui
prétendrait le contraire surévaluerait son objet.

> **Ce que cette section engage dans la conception.** Le périmètre du chapitre 4 est fixé
> par soustraction : ni messagerie, ni espace parent, ni dépôt de ressources, ni
> autoformation. Le chapitre 5 rendra compte du choix inverse, non moins structurant : le
> parcours élève est court, borné, et l'enseignant garde la main sur la publication.

---

## 1.3 Trois interactivité, et une seule qui compte

Le mot « interactif » est employé à propos de n'importe quel écran. Pour qu'il ait un sens
dans un travail didactique, il faut distinguer trois niveaux d'interactivité, que nous
nommerons, faute d'un usage stabilisé, *opérationnelle*, *structurelle* et *cognitive*.
Cette distinction n'est pas importée d'une théorie que nous n'aurions pas vérifiée : elle
est construite ici, dans ce mémoire, à partir de ce que le dispositif fait réellement.

L'interactivité **opérationnelle** est le clic. Elle est une condition nécessaire, jamais
suffisante : une page tournante est interactive au sens opérationnel, et n'apprend rien.
L'interactivité **structurelle** existe quand le système réagit à l'état de savoir de
l'élève : quand la suite dépend du résultat, quand une file attend une correction humaine,
quand un item est réservé à telle classe, quand un nombre maximal de tentatives borne la
reprise. L'interactivité **cognitive**, enfin, réside dans l'activité mentale de l'élève :
elle ne dépend pas du logiciel mais de ce que la consigne oblige à faire. Un questionnaire
à choix unique produit de l'interactivité cognitive si, et seulement si, choisir exige une
inférence ; il n'en produit pas si la réponse se lit mot pour mot dans le texte.

Le dispositif étudié ici fournit huit types d'exercices : choix multiple, vrai ou faux,
texte à trous, remise en ordre, association, question ouverte, vidéo interactive avec
points d'arrêt, et contenu importé au format de paquets pédagogiques. La liste n'est pas
un inventaire technologique : c'est la traduction d'un parti. Elle laisse de côté ce qui
se fait bien à l'écran mais mal à cet âge et sur ce temps libre — l'écriture longue, le
glisser-déposer libre, la dictée audio —, et ces renoncements seront chiffrés au
chapitre 4 (§ 4.5).

La thèse que nous voulons établir ici est la plus inconfortable pour un travail sur un
logiciel, et c'est pourquoi elle est nécessaire : **les types d'exercices ne produisent
pas, par eux-mêmes, de l'interactivité cognitive**. La preuve la plus forte de cette
proposition se trouve dans un document qui n'a rien à voir avec notre objet. Nous avons lu
intégralement une épreuve tunisienne officielle d'évaluation des acquis de troisième année
primaire, en lecture-compréhension [A.25]. Support : une dizaine de lignes de prose, huit items. Or
les cinq premiers items — relier par une flèche, entourer la bonne réponse, compléter par
des mots du texte, remplacer un mot souligné, écrire vrai ou faux — sont tous de formes que
notre plateforme corrige automatiquement. Les trois derniers ne le sont pas : « j'écris la
phrase qui le montre », « pourquoi Sarra est-elle triste ? », « "Laure est gentille" :
j'écris la phrase qui le dit ». Trois items sur huit exigent donc une
production écrite. La grille marginale de l'épreuve porte des codes de compétence distincts
(C1 à C5), mais le document n'en définit pas le contenu dans son corps : nous ne
prétendrons donc pas que ces trois items sont « les plus élevés » — nous constatons
seulement, ce qui suffit à l'argument, que **les épreuves officielles tunisiennes réservent
aux productions non automatisables la part du travail qui atteste la compréhension**.

La lecture que nous en retirons n'est pas un procès de l'automatisation, mais une règle de
partage. Ce que l'outil doit faire : les cinq premiers items, sans erreur de comptage, sans
latence, en autonomie, y compris quand l'enseignant est occupé ailleurs. Ce que l'outil ne
peut que transmettre : les trois derniers, c'est-à-dire la justification et l'inférence,
qui exigent un jugement. Un dispositif qui prétendrait automatiser le second travail aurait
cessé de mesurer la compréhension pour mesurer la conformité.

C'est ici que les travaux sur la compréhension de textes narratifs donnent leur plein
poids. Charolles a établi que la cohérence d'un texte obéit à des contraintes de
récurrence, de progressivité, de non-contradiction et de complétude [A.1] ; lire un récit,
c'est rétablir ces liaisons — reprendre un pronom à son antécédent, reconstituer ce que le
texte tait. Cèbe et Goigoux en tirent une programmation d'enseignement explicite où la
construction d'une représentation mentale, le traitement des implicites et la régulation de
la lecture occupent le centre [A.3, A.4]. Les items 6 à 8 de l'épreuve tunisienne
relèvent de cette logique : ils ne demandent pas ce que l'élève sait, mais ce que le texte
lui a fait faire. La plateforme, elle, ne peut que donner à l'enseignant les moyens de voir
ce travail : un type de question ouverte non auto-corrigée, une file d'attente de
corrections, un corrigé que l'adulte rédige et qui reste conservé.

Reste la question, inévitable, du coût de la correction. Elle sera traitée au chapitre 3
comme une question de feedback, et au chapitre 8 comme une question de métier. Notons
seulement, dès ici, une coïncidence qui mérite d'être dite : le principe de l'exploitation
pédagogique de l'erreur n'est pas importé dans le système tunisien par un logiciel, il y
est **prescrit**. Les programmes de français du cycle préparatoire rangent parmi les
principes méthodologiques « l'exploitation de l'erreur en vue d'une régulation constante
des démarches » [A.21]. Un outil qui, comme celui-ci, conserve l'erreur et la rend
consultable ne fait que donner un support technique à une intention institutionnelle
déjà formulée.

> **Ce que cette section engage dans la conception.** Le choix des huit types n'est pas un
> choix de largeur fonctionnelle, mais de seuil : tout ce qui est en deçà du jugement est
> automatisé, tout ce qui est en dessus est transmis. Le chapitre 6 devra montrer la
> chaîne complète de cette transmission — de l'enregistrement de la tentative à son
> affichage devant l'enseignant — sans quoi la distinction resterait déclarative.

---

## 1.4 Activité de l'élève et économie de l'interface

Le vocabulaire de l'apprentissage actif est aujourd'hui employé sans contrôle. Il faut
rappeler ce que la recherche dit, et ce qu'elle ne dit pas. Hmelo-Silver décrit l'apprentissage
par problèmes comme une méthode où l'élève apprend en résolvant un problème complexe sans
réponse unique, en identifiant ce qu'il lui faut apprendre, en autorégulant son travail et
en réfléchissant à l'efficacité des stratégies employées ; les objectifs visés sont un
savoir souple, des compétences de résolution, des compétences d'autodirection, des
compétences de collaboration et une motivation intrinsèque [A.12]. L'auteure ajoute deux
restrictions qu'on cite rarement : la recherche est abondante sur les trois premiers
objectifs, mince sur les deux derniers, et elle a été conduite presque entièrement hors de
l'école élémentaire, dans des formations médicales et dans des classes pour élèves
précoces. La transposition à des élèves de huit à onze ans, en français langue étrangère
ou seconde, n'est donc pas acquise : elle demeure à construire.

Conséquence pour notre objet : Fablio ne relève pas de l'apprentissage par problèmes. Il
relève de la pratique guidée, avec, à un endroit précis, une ouverture sur le problème —
la question ouverte, **une par fable, soit dix sur les quatre-vingts exercices du corpus**
(10 fables × 8 types, vérifiable dans `scripts/donnees-fablio.mjs`), où l'élève doit écrire
la preuve. Ce quota est le plus faible que l'on puisse donner à cette architecture, et il
faut l'assumer comme tel plutôt que de revendiquer un modèle qu'on ne remplit pas.

Une précision technique, sans laquelle l'argument serait trop beau. Le moteur ne juge pas
une réponse ouverte : il la compare, après normalisation (casse, accents, espaces), à une
liste de réponses acceptées (`src/lib/exercices.ts:243-360` et `normaliser()` en ligne 120).
Autrement dit, **l'auto-correction d'un item ouvert ne reconnaît pas une phrase, elle
reconnaît un mot-clé recopié**. Sur les dix questions ouvertes de la maquette, neuf portent
des mots-clés — pour la Cigale : « conséquences », « insouciance », « travailler »,
« prévoir » — et **une seule n'en porte aucun**, ce qui la place structurellement en file de
correction humaine. Le partage annoncé en § 1.3 n'est donc pas une intention de concepteur :
c'est une propriété du code, vérifiable, et c'est pour cela qu'il est crédible.

L'économie de l'interface, elle, n'est pas une préférence esthétique : elle est une contrainte
de terrain, et elle se vérifie dans le code. L'élève ne dispose que de trois vues — accueil,
fable, profil. L'accueil tient en trois blocs : reprendre la fable en cours, choisir parmi
les fables publiées, retrouver ce qui a été fait récemment. Il n'y a ni avatar, ni
monde à explorer, ni messagerie, ni classement. Le score n'est pas
rendu comme un pourcentage à virgule : il est rapporté au total de l'exercice puis arrondi
au **quart** (`arrondiQuart`, `src/lib/exercices.ts:241`), afin qu'un élève de neuf ans
puisse lire ce que son résultat signifie — sur un texte à trois trous valant 1 point, un
seul trou bien rempli donne 1/3, affiché **0,25**, et non « 33,3 % ». La navigation n'est
pas le lieu de l'effort ; l'effort doit être dans la lecture.

Cet arrondi n'est pas qu'un détail d'affichage, et nous y insistons parce qu'il engage
l'interprétation de toute donnée produite ensuite. La règle de notation du choix multiple
est `(bonnes − mauvaises) / nombre de bonnes réponses attendues`, plafonnée à zéro
(`src/lib/exercices.ts:249-266`). Lorsqu'un item ne comporte qu'une seule réponse exacte,
cette règle devient **tout ou rien** : l'élève qui a trouvé la bonne réponse et a, de plus,
coché une option erronée obtient **zéro**, non un demi-crédit. Il existe donc dans le
dispositif un biais de prudence : cocher une option dont on n'est pas sûr peut annuler une
réponse juste, ce qui n'est pas ce que l'on attend d'un élève de cycle 3, et ce qui fausse
la lecture de son taux de réussite.
Nous en rendrons compte au chapitre 3 (§ 3.3), où la notation partielle est discutée type
par type, et au chapitre 8, parmi les limites d'interprétation du taux de réussite.

Nous devons être explicite sur une limite de ce chapitre. On invoquerait volontiers ici la
théorie de la charge cognitive pour justifier ces choix. **Nous ne le ferons pas** : aucune
notice de cette littérature n'a été revue et vérifiée pour ce mémoire, et le fichier
bibliographique le consigne [voir `02-BIBLIOGRAPHIE-VERIFIEE.md`, § 6]. Nous parlons donc
d'**effort de navigation**, non de charge cognitive, et nous présentons ces choix pour ce
qu'ils sont objectivement : des décisions prises contre des contraintes matérielles — salle
informatique partagée, tablette qui passe de main en main, connexion d'école, quarante-cinq
minutes — et non l'application d'une théorie.

L'autre famille de décisions à discuter ici concerne ce que les auteurs appellent
couramment la motivation, et qu'il vaut mieux nommer : le retour. C'est le point où
l'écart entre l'intention et la mesure est le plus instructif. Black et Wiliam, dans leur
synthèse de plusieurs centaines d'études, établissent que les innovations conçues pour
renforcer l'évaluation fréquente et le retour produisent des gains d'apprentissage
substantiels, à condition que le retour soit porté sur la tâche, spécifique et
ponctuel ; ils observent en revanche que la notation et le classement peuvent déprimer la
motivation et la qualité de l'engagement [A.10]. Hattie et Timperley précisent la
distribution : le feedback efficace est celui qui répond à trois questions — où va
l'élève, où en est-il, que fait-il ensuite — et qu'il agit à quatre niveaux, la tâche, le
processus, la régulation, et le soi ; or le niveau le moins efficace est justement celui
qui flatte, quand il porte sur la personne [A.11].

Rapportée à un logiciel, cette littérature produit un test très simple, et ce test est
vérifiable dans le code et dans la base : **l'outil affiche-t-il un classement ?** Dans
Fablio, les listes d'élèves présentées à l'enseignant sont triées par **pseudonyme**
(`src/lib/statistiques.ts:210` et `:593`), non par points. Aucun classement par score
n'est exposé, ni à l'élève, ni à l'enseignant ; les sept badges reposent sur des
seuils atteints par l'élève lui-même — un premier exercice réussi, une fable terminée, dix
exercices tentés, quatre types essayés, trois fables terminées, cent points, trois cents
points (`src/lib/eleve/tableau-de-bord.ts:130-136`) — et non sur une position relative.
Le seul classement que nous ayons produit — « cinq premiers sur cent » — figure dans un
rapport interne de simulation, et n'existe dans aucune vue de l'application.
Ce n'était pas, au départ, une application de la littérature : c'est un effet de la
destination, un produit pour enfants de huit ans en classe. Nous le signalons parce que la
coïncidence est plus forte qu'une intention : une règle de conception vérifiée dans le
code, et qui se trouve alignée sur la plus solide des deux synthèses citées.

> **Ce que cette section engage dans la conception.** Les trois chapitres qui restent à
> écrire dans la partie I ne peuvent pas se passer d'un instrument pour parler du retour.
> Le chapitre 3 l'empruntera à Hattie et Timperley, et l'appliquera aux textes de retour
> réellement configurés dans la base, item par item — ce qui permettra de dire, chiffres à
> l'appui, à quels niveaux nos retours parlent, et à quel niveau ils se taisent.

---

## 1.5 Le cas tunisien : prescrire sans mesurer

Cette section poursuit un objectif modeste et indispensable : établir que le contexte de
l'expérimentation n'est pas un décor. Nous le faisons par les textes, parce que c'est ce
qui est accessible, et nous dirons à la fin ce que cette méthode exclut.

Le cadre légal est la loi d'orientation n° 2002-80 du 23 juillet 2002 relative à l'éducation
et à l'enseignement scolaire. Elle institue un enseignement de base de **neuf ans**, six
années d'école primaire et trois années de cycle préparatoire au collège ; elle confie à
l'école la maîtrise de l'arabe comme langue nationale **et de deux langues étrangères au
moins** (article 9) ; elle place l'enseignement des langues étrangères au premier cycle, comme
outils de communication et moyens d'accès direct aux productions de la pensée universelle
(article 51) [A.20]. Le français est ainsi la première langue étrangère étudiée par l'élève
tunisien, et il devient, au lycée, langue d'enseignement des disciplines scientifiques,
techniques et de gestion. Deux observations en découlent, qui intéressent directement notre
objet.

La première est chronologique. L'introduction du français a été avancée : historiquement en
troisième année du cycle primaire, autour de huit ans, avec un volume horaire hebdomadaire
important ; depuis l'année scolaire 2019-2020, en **deuxième année**, à sept ans, à raison
de deux heures par semaine, le programme de 2019 décrivant cette première approche comme
une phase d'immersion et de découverte, centrée sur la sensibilisation au système sonore,
l'éveil à la langue et des activités récréatives à dominante ludique [A.22]. L'anglais, de
son côté, est enseigné à partir de la quatrième année — une heure en quatrième, deux heures
en cinquième et sixième [A.23a]. La conséquence pour un support de lecture est
considérable, et elle est absente des travaux européens sur la littérature à l'école :
**la fable que nous mettons en exercice est lue dans une langue que l'élève ne tient que
depuis un peu plus de cent heures de contact, et dont la morale constitue, à elle seule,
une difficulté de second degré**. Un élève de troisième année qui rencontre « La Cigale et
la Fourmi » doit simultanément déchiffrer, comprendre un récit, accéder à un sens littéral
archaïque et reconstruire une intention allégorique. C'est beaucoup. C'est précisément
pourquoi ce mémoire porte la question des **implicites** et du lexique au chapitre 2, et non
celle de l'acculturation littéraire.

Une remarque de dénomination, qui n'est pas anodine pour un déploiement. La maquette
rangeait les élèves sous les noms de niveaux français — CE2, CM1, CM2 —, parce que le
corpus est français et que le développement a été mené en France ; l'école tunisienne
connaît les années de l'enseignement de base. La maquette employait donc, pour désigner son
public, un vocabulaire que ni l'enseignant ni l'inspecteur de la classe visitée n'emploient.

La décision a été prise et **mise en œuvre** : les niveaux sont désormais nommés
**3ᵉ, 4ᵉ et 5ᵉ année de l'enseignement de base**, la correspondance retenue étant
CE2 ≈ 3ᵉ année, CM1 ≈ 4ᵉ, CM2 ≈ 5ᵉ (`src/lib/niveaux.ts`, `scripts/niveaux.mjs`,
`scripts/renommer-niveaux.mjs`, et le rapport d'exécution en § 17 de
`memoire/00-AUDIT-DU-DISPOSITIF.md`). Deux faits techniques méritent d'être notés ici,
parce qu'ils disent quelque chose du dispositif, pas seulement du code.

D'abord, **le niveau n'est pas une donnée de l'application** : il n'existe aucune colonne
`niveau` dans la table des élèves. Il vit dans l'étiquette que l'enseignant donne à sa
classe, et le préfixe du code de parrainage en est dérivé. Renommer les niveaux n'a donc
demandé aucune migration — mais cela révèle que, dans le dispositif, **la classe est ce que
le maître en nomme** : l'outil n'impose pas sa typologie des niveaux, il la lit. C'est une
illustration minuscule et très concrète de l'*instrumentalisation* au sens de Rabardel
[A.7] : c'est l'usage qui fixe la catégorie.

Ensuite, la correspondance reste **approximative, et nous la laissons telle quelle** : un
élève tunisien de 3ᵉ année n'a pas derrière lui la même durée de scolarisation en français
qu'un élève français de CE2 dans sa langue scolaire. Le renommage aligne les mots,
non les situations : les attendus de lecture et le temps d'exposition à la langue, examinés
au chapitre 2, restent calés sur le contexte tunisien — âge de rencontre du français,
volume horaire, statut de langue étrangère — et non sur l'équivalence de libellé. Le
chapitre 4 (§ 4.2) reprend ce point en décrivant les utilisateurs, et le chapitre 7 devra
le vérifier en séance : si la consigne d'un item réputé « 3ᵉ année » échoue, ce sera la
preuve que l'étiquette recouvre mal la classe réelle — information qu'un nom hérité nous
aurait dissimulée.

La seconde observation est que la prescription est déjà, en 2006, de type actif. Les
programmes de français du cycle préparatoire énoncent trois orientations — développer la
compétence de lecture, affiner les capacités d'expression orale et écrite, développer
l'autonomie par l'acquisition de méthodes de travail — et, parmi les principes méthodologiques,
le recours à une **pédagogie active**, l'exploitation de l'erreur en vue d'une régulation
constante, la prise en compte des prérequis et des besoins, le décloisonnement des
activités, et la mise en œuvre de projets « pour utiliser les technologies de
l'information et de la communication » [A.21]. Il faut mesurer ce que cela veut dire :
l'écart souvent décrit entre les prescriptions francophones et les pédagogies actives
n'existe pas, ou plus, au niveau du texte. Ce qui manque n'est pas l'intention ; c'est
l'instrument, et surtout la mesure.

Car c'est ici que se loge l'absence qui structure ce mémoire. Le ministère de l'Éducation
s'est doté d'un instrument : son rapport annuel de performance pour 2021 indique, au titre
du programme « cycle préparatoire et secondaire », l'adoption d'une évaluation internationale
des acquis à partir de 2021, et la mise en place d'une **évaluation des compétences de base
précoces en lecture (EGRA)** pour les élèves de troisième année — en arabe — et de
**quatrième année — en français**, « dans l'attente de la généralisation de l'expérimentation »
aux sciences [A.23b]. L'instrument existe donc, et il porte exactement sur ce qui nous
intéresse. Nous n'avons pas pu obtenir ses résultats, ni par publication publique, ni par
communication institutionnelle. De même, les épreuves nationales et les corrigés sont
publiés, mais les taux de réussite ne le sont pas. Enfin, l'existence d'une procédure de
visa pour diffuser un outil éducatif parallèle [A.24] confirme que la place d'un logiciel
comme Fablio est, institutionnellement, **en aval** des dispositifs reconnus, non dans
leur périmètre.

La décision D5 acte cette situation, et il faut en tirer la position de recherche plutôt
que la plainte. Ce mémoire ne contiendra donc **aucun chiffre tunisien de performance en
lecture** : ni score EGRA, ni taux national de maîtrise, ni taux d'équipement par école.
Comparaison internationale reste, dans ces conditions, **structurelle** et non **ométrique** :
nous comparons ce qui est prescrit, non ce qui est obtenu. L'argument de nécessité du
chapitre 7 change alors de nature. Il n'affirme pas « il manque une preuve d'efficacité » —
formulation qui supposerait qu'il existe des preuves ailleurs. Il affirme : dans le
périmètre accessible, **il n'existe pas de donnée locale exploitable sur la lecture au
primaire** ; par suite, un dispositif nouveau doit être évalué par les traces qu'il produit
lui-même et par l'usage qu'en font ceux qui le mettent en œuvre. Cette position est plus
faible qu'une statistique nationale, et plus honnête qu'une extrapolation.

Un dernier élément de contexte doit être nommé, parce qu'il concerne le matériau même. La
qualité linguistique des manuels est, en Tunisie, un débat public : des erreurs relevées
dans le manuel de français de troisième année primaire ont conduit, en 2022, le ministère à
ouvrir un examen [A.28]. Nous n'en tirons aucune conclusion sur la politique
éditoriale ; nous en retenons une exigence de méthode. Le corpus de ce travail est fait de
dix textes, dont l'établissement, l'orthographe et la mise en page ont été vérifiés, et
dont chacun est porté par sa propre illustration. Dans un environnement où le support peut
être en défaut, la vérifiabilité du corpus cesse d'être un détail d'exécution pour devenir
un argument de conception.

> **Ce que cette section engage dans la conception.** Deux choses, qui seront démontrées
> aux chapitres 4 et 5 : le dispositif doit traiter le lexique et l'implicite comme des
> objets explicites (blocs audio, indices, corrigés rédigés par l'enseignant), et le corpus
> doit être **corrigible** — c'est-à-dire modifiable sans redéploiement, depuis
> l'interface, puisque la correction d'un texte n'est pas une fonction d'ingénieur.

---

## 1.6 Ce que les données disent réellement de l'effet

Nous disposons, pour la France, de travaux dont les résultats contredisent l'ordre dans
lequel le problème est habituellement posé. Deux documents de la direction de l'évaluation,
de la prospective et de la performance, publiés le 28 mai 2026, apportent sur ce point une
pièce d'instruction dont un mémoire sur un outil numérique ne peut pas faire l'économie.

Le premier est une étude d'impact de long terme des dotations en équipement numérique
(document de travail 2026-E11) [A.14]. Pour le **collège**, les dotations individuelles en
tablettes du plan numérique 2015-2017 produisent des effets mesurables en entrée en
sixième, de l'ordre de **+9 % à +25 %** en mathématiques et en français. Pour le **cycle 3**,
en revanche, les **classes mobiles** n'ont produit **aucun effet notable**, ni en français,
ni en mathématiques. La lecture exacte de ce résultat est la suivante : la dotation, à elle
seule, n'a rien produit au niveau de scolarité qui nous occupe. Deux interprétations sont
possibles — le matériel distribué n'était pas celui qui convenait, ou le dispositif autour
du matériel n'était pas construit — et l'étude ne tranche pas. Ce qui est acquis, c'est que
l'équipement n'est pas une variable explicative suffisante au cycle 3.

Le second document (Synthèse n° 3) porte sur les usages et leur préparation [A.13]. Trois
ordres de faits. D'abord, l'équipement reste très inégal, environ quatre fois plus présent
dans le second degré que dans le premier. Ensuite, les enseignants déclarent massivement que
les conditions ne sont pas réunies : environ la moitié des enseignants du collège jugent
l'infrastructure insuffisante pour y déployer l'intelligence artificielle, et 14 % seulement
déclarent en avoir utilisé au cours des douze derniers mois. Enfin — et c'est le point le
plus grave pour un travail qui porte sur l'école — la formation initiale est déclarée
préparatoire aux outils numériques par **26 %** des enseignants du collège et **14 %**
seulement des enseignants du premier degré, soit les valeurs les plus faibles comparées à
l'international. Le frein identifié n'est donc pas le désir, ni le matériel : c'est la
préparation professionnelle.

Le rapport mondial de suivi de l'UNESCO pour 2023, dont nous citons l'édition française,
conclut dans le même sens, avec une recommandation qui peut servir de règle à tout projet
de cette nature : la technologie doit être introduite dans l'éducation sur la base de
preuves montrant qu'elle est adaptée, équitable, transposable et durable ; elle doit servir
l'intérêt des apprenants et **compléter l'interaction en présentiel** avec les enseignants,
non s'y substituer [A.15]. Le rapport souligne aussi la fragmentation des preuves et le
poids des intérêts commerciaux dans l'évaluation des technologies éducatives — avertissement
méthodique qu'un candidat ne peut pas ignorer, puisque son objet est lui-même un logiciel.

Trois variables se dégagent, qui décident de l'effet, et aucune n'est le matériel : la
préparation des enseignants, la réalité des conditions matérielles, et la conception du
dispositif pour le cycle visé. Le chapitre 5 montrera que la troisième variable a été
traitée comme une contrainte de conception, non comme un argument de vente : six
dépendances, aucune police ni script ni mesure d'audience tierce, ressources servies depuis
le même domaine, synthèse vocale de secours en trois niveaux, médias en URL seule,
authentification bornée par des blocages temporaires. Ces choix ne sont pas des prouesses
d'ingénierie ; ils répondent à la première et à la deuxième variables — une école qui n'a
pas d'administrateur réseau, et une connexion qui peut manquer.

La troisième variable, la préparation, est celle qu'un mémoire ne peut pas démontrer tout
seul, mais qu'il peut rendre observable. C'est l'objet du chapitre 7 : non pas mesurer des
gains — une à deux séances ne mesurent rien de tel, et la décision D1 l'écrit — mais tester
si un enseignant qui n'a pas été formé à un tel outil parvient, en quinze minutes, à publier
un parcours, à le cibler sur sa classe, et à relire le résultat. Le temps de prise en main,
le nombre d'incidents et la compréhension des consignes par les élèves sont des données
d'appropriation, et l'appropriation est, chez Rabardel comme chez Peraya et Charlier, le
seul endroit où un artefact devient un instrument.

Enfin, une précaution, à énoncer une fois pour toutes. Les tailles d'effet de Hattie et
Timperley sont établies sur des populations et des dispositifs très différents d'un
exerciseur de lecture francophone ; elles servent ici de **grille d'analyse du retour**,
pas d'étalon de comparaison. Rien dans ce mémoire ne prétendra que Fablio « atteint un effet
de 0,95 ». Aucun effet n'est mesuré, parce qu'aucun gain n'est mesurable dans le temps
d'usage qui nous est accordé.

> **Ce que cette section engage dans la conception.** L'architecture est présentée au
> chapitre 5 comme une réponse à des conditions d'usage, et non comme un choix
> technologique. Le chapitre 8 reprendra la question en sens inverse : quelles limites
> ces réponses-là ont-elles produites (hébergement gratuit, mono-développeur, absence
> d'accessibilité certifiée, aucun moyen de supprimer un compte élève).

---

## 1.7 Synthèse : trois conditions, et ce qui en découle

Nous retenons de ce chapitre une position, trois conditions et quatre prohibitions.

La position : l'objet de ce mémoire n'est pas un logiciel mais un **dispositif**, c'est-à-dire
une organisation d'activités ordonnées dans une intention de provoquer des apprentissages
[A.8], analysée selon les trois problématiques de Peraya et Charlier [A.9]. Un logiciel n'a
pas d'effet ; un dispositif en a, et il a aussi un coût, distribué sur le maître.

Les trois conditions de pertinence d'un outil numérique pour la lecture au cycle 3, qui
organiseront la discussion des chapitres 4 à 8 :

| Condition | Ce qu'elle exige | Où elle est traitée |
|---|---|---|
| **Fidélité aux prescriptions** | que les tâches proposées correspondent à ce que les programmes et les épreuves attendent réellement d'un lecteur de troisième à sixième année | § 4.5 bis, § 2.3 |
| **Maîtrise enseignante** | que le contenu, le ciblage, la publication et le jugement restent dans la main de l'enseignant, sans intermédiaire technique | § 4.4, § 5.4, § 8.2 |
| **Exploitabilité des traces** | que l'activité produise des données lisibles en quelques minutes, triées par ce qui pose problème, et non par ce qui brille | § 6.3, § 7.4 |

Les quatre prohibitions, qui valent pour tout le mémoire : aucun chiffre tunisien de
performance en lecture (D5) ; aucun rang PIRLS ou TIMSS attribué à la Tunisie, faute de
participation vérifiée ; aucune revendication d'efficacité mesurée ; et aucune référence à
une théorie non vérifiée — d'où l'abandon, dans ce chapitre, de la charge cognitive au
profit d'une description en termes d'effort de navigation.

Le chapitre 2 peut maintenant traiter son objet propre : la fable, non comme genre
littéraire, mais comme **support didactique**, dans un système où elle est lue en langue
étrangère, à huit ans, et où sa difficulté spécifique — le second sens — est justement ce
que l'épreuve officielle ne peut pas automatiser.

---

### Sources de ce chapitre

[A.1] Charolles (1978) · [A.3] Cèbe & Goigoux (2009) · [A.4] Cèbe & Goigoux (2018) ·
[A.6] Chevallard (1985, 2ᵉ éd. 1991) · [A.7] Rabardel (1995) · [A.8] Barbier, Bourgeois,
Chapelle & Ruano-Borbalan (dir., 2009) · [A.9] Peraya & Charlier (dir., 2002) ·
[A.10] Black & Wiliam (1998) · [A.11] Hattie & Timperley (2007) · [A.12] Hmelo-Silver (2004) ·
[A.13] DEPP (2026), Synthèse n° 3 · [A.14] DEPP (2026), document de travail 2026-E11 ·
[A.15] UNESCO (2023), édition française · [A.16] Redecker (2017), DigCompEdu, JRC107466 ·
[A.17] décret n° 2019-919 · [A.18] note de service, BO n° 3 du 20 janvier 2022 ·
[A.28] *Tekiano*, 27 août 2022 (presse) · [A.20] loi d'orientation n° 2002-80 du 23 juillet 2002 ·
[A.21] Ministère de l'Éducation (Tunisie), *Programmes de français, cycle préparatoire*, 2006 ·
[A.22] Ministère de l'Éducation (Tunisie), *Curriculum de français, 2ᵉ année de l'enseignement
primaire*, septembre 2019 · [A.23a] Ministère de l'Éducation (Tunisie), *Curriculum of English for primary education*,
septembre 2019 · [A.23b] Ministère de l'Éducation (Tunisie), *Rapport annuel de performance
2021*, traduction française de l'unité GBO, septembre 2022 ·
[A.24] CNTE / CNP : École virtuelle tunisienne, banque de ressources du cycle primaire,
catalogue des manuels · [A.25] Épreuve officielle d'évaluation des acquis, 3ᵉ année,
lecture-compréhension, banque de ressources du CNTE.

Les renvois `A.n` sont détaillés, notice par notice, dans `memoire/02-BIBLIOGRAPHIE-VERIFIEE.md`.
Sauf mention contraire, les faits relatifs au dispositif sont établis dans
`memoire/00-AUDIT-DU-DISPOSITIF.md` et vérifiables dans le dépôt (`src/`, `scripts/`, `docs/`).

### Encadré — ce que ce chapitre n'affirme pas

1. Il n'affirme pas que les technologies éducatives sont inefficaces ; il constate qu'au
   cycle 3 français, les dotations testées n'ont pas produit d'effet notable, et que les
   variables décisives ne sont pas matérielles.
2. Il n'affirme pas que Fablio est un dispositif d'apprentissage actif au sens de
   Hmelo-Silver ; il relève de la pratique guidée avec une ouverture non automatisée.
3. Il n'affirme aucun effet sur la compréhension, et ne présente aucun résultat
   d'apprentissage : les 5 754 tentatives de la base sont des données de maquette.
4. Il n'invoque aucune théorie dont la notice n'ait été revue — d'où le silence sur la
   charge cognitive, explicitement signalé en § 1.4.
