# Plan académique détaillé du mémoire

**Phase 2 — proposition de plan définitif, construite sur l'inventaire vérifié
(`memoire/00-AUDIT-DU-DISPOSITIF.md`).**

Le plan reprend l'architecture demandée (trois parties, huit chapitres) en la
**recalant** sur ce que la plateforme fait réellement. Il est désormais **verrouillé**
par les quatre arbitrages du candidat (§ 0).

---

## 0. Décisions de cadrage (arbitrées, elles valent contrat de rédaction)

| # | Décision | Ce qu'elle change |
|---|---|---|
| **D1** | **Une ou deux séances réelles sont accessibles** dans une classe | Le chapitre 7 n'est plus seulement un protocole : il devient une **épreuve d'usage en situation**, avec instruments de recueil et tableau de dépouillement à compléter pendant la séance. Elle porte sur l'**usage** (compréhension des consignes, autonomie, temps, incidents, engagement), **pas** sur des gains d'apprentissage : une ou deux séances ne mesurent aucun progrès. Le pré/post-test complet reste en § 7.6, présenté comme extension. |
| **D2** | **Volume : 120–150 pages** de corps (hors annexes) | La partie I est resserrée (3 chapitres de 12–14 p.), les chapitres 5 et 6 passent du Descriptif narratif au **démontré par figure et tableau**, et tout ce qui est liste détaillée part en annexe. Total visé : ≈ 127 p. |
| **D3** | **Rédaction linéaire** : introduction, puis I, II, III | Conséquence méthodologique : le cadre théorique est écrit **avant** la description du dispositif. Pour ne pas écrire une partie I hors-sujet, chaque section des chapitres 1 à 3 se termine par une ligne « *ce que cette section engage dans la conception* », qui annonce le chapitre 4 à 7 sans la dévoiler. La vérification de cohérence (phase 5) contrôlera que chaque concept invoqué dans la partie II et III a bien été posé en partie I. |
| **D5** | **Aucun accès aux chiffres du ministère tunisien de l'Éducation** | Le mémoire ne contient **aucun indicateur tunisien de performance en lecture** : ni résultat EGRA, ni taux national, ni taux d'équipement par école. La donnée fait défaut, non la rigueur. Trois effets : (a) le chapitre 1 remplace la démonstration chiffrée par l'analyse de **textes et d'épreuves officiels accessibles** (loi n° 2002-80, programmes de 2006, curriculum de 2019, rapport de performance 2021, épreuve de 3ᵉ année) ; (b) la justification du travail devient une **argumentation par l'indisponibilité** — l'État a un instrument de mesure de la lecture précoce, ses résultats ne sont pas publics ; (c) le chapitre 7 ne peut pas s'adosser à une baseline nationale : l'appréciation de la séance devient **celle de l'enseignant qui l'a vécue**, recueillie par une grille écrite à l'avance, et le mémoire l'annonce comme tel. |
| **D4** | **Nommage assumé** : « Fablio », son URL et ses comptes cités | Le jury peut ouvrir et tester l'application. Trois effets : (a) la protection SSO du projet Vercel devra être levée (décision de propriétaire, à anticiper avant la soutenance) ; (b) le mémoire doit **annoncer sur le site lui-même** que les données sont simulées — c'est déjà le cas sur l'accueil et dans `docs/`, à confirmer devant le jury ; (c) aucune donnée personnelle réelle ne doit apparaître dans une capture ni dans une annexe. |
| **D6** | **Les niveaux sont nommés à l'école tunisienne : 3ᵉ, 4ᵉ, 5ᵉ année de l'enseignement de base** (CE2/CM1/CM2 rétrogradés au statut d'alias acceptés) | Quatre effets. (a) Le **corpus et les attendus du chapitre 2** se calent sur la durée d'exposition tunisienne (le français commence en 2ᵉ année, 2 h/semaine), non sur l'équivalence française ; la correspondance est déclarée **approximative**. (b) Le chapitre 4 § 4.2 traite le niveau comme **contrainte de conception** : il n'y a pas de colonne `niveau`, l'étiquette est un texte libre que l'application doit savoir relire — d'où la source du vrai `src/lib/niveaux.ts` et son miroir `scripts/niveaux.mjs`. (c) Le chapitre 5 cite le piège technique découvert : quatre scripts dérivent le niveau par `left(etiquette, 3)`, coupable d'une classe fantôme avec « 3eA ». (d) Le renommage étant **effectif en production**, les codes de classe distribués avant le 15/10/2026 ne sont plus valides ; après la première séance réelle, plus aucun `--codes`. |

**Règles de rédaction issues de ces choix**, valables pour tous les chapitres :

* aucun chiffre sans source (ligne de code, requête, rapport de test, séance observée) ;
* aucune référence non vérifiée (cf. `memoire/02-BIBLIOGRAPHIE-VERIFIEE.md`) ;
* aucune capture inventée : les 24 vues sont produites sur l'instance déployée ;
* les 5 754 tentatives sont désignées partout comme **données de maquette** ;
* la partie I ne survole pas : elle **choisit** — un concept retenu doit être utilisé plus
  loin, sinon il sort.

---

## 1. Titre et positionnement

Trois propositions, de la plus descriptive à la plus argumentative :

1. **« Concevoir un environnement numérique d'apprentissage de la lecture par la
   fable au cycle 3. Ingénierie pédagogique, moteur d'exercices et suivi des
   apprentissages — réalisation de la plateforme Fablio. »**
2. **« De la fable au parcours interactif. Transformation du support de lecture et
   outillage de l'évaluation formative au cycle 3 : conception et développement d'une
   plateforme web. »**
3. **« Enseigner la lecture avec des fables numérisées. Conception, réalisation et
   validation d'un dispositif interactif de compréhension et de production d'écrit de la
   3ᵉ à la 5ᵉ année de l'enseignement de base. »** *(libellé retabulé après D6 — l'énoncé
   d'origine portait « au CE2–CM2 ».)*

Recommandation : la **1**, parce qu'elle nomme les trois contributions attendues d'un
Master *professionnel* — l'intention, le dispositif, la réalisation — et qu'elle borne
explicitement le périmètre scolaire (cycle 3).

## 2. Problématique

Le support-fable occupe une place stable dans l'enseignement du français au primaire,
mais son exploitation dépend presque entièrement de l'ingéniosité de l'enseignant :
le texte, la questioning, la correction et le suivi reposent sur des préparations
manuelles et sur des traces papier difficilement exploitables. Le numérique permet
d'interrompre la lecture par la question, de corriger instantanément une partie des
réponses, et de conserver une trace structurée de chaque tentative. Pourtant, la
littérature et la pratique enseignent que l'ajout d'écrans ne produit pas
mécaniquement des apprentissages : un outil mal conçu déporte la charge cognitive
vers l'interface, et une correction automatique mal calibrée évalue la recognition
plus que la compréhension.

**Problématique retenue :**

> Dans quelle mesure la conception et le développement d'un environnement numérique
> interactif adossé au support-fable transforment-ils, au cycle 3, les conditions
> d'enseignement de la lecture et de l'écriture — et que donnent-elles effectivement à
> faire à l'élève, à décider à l'enseignant, et à mesurer sur les apprentissages ?

Trois questions de recherche, chacune reprise par une partie :

* **QR1 (didactique)** — Que devient la transposition didactique d'une fable lorsque
  l'enseignant peut découper le texte en séquences et insérer une question à un point
  précis du récit ?
* **QR2 (ingénierie)** — Quels compromis de conception faut-il pour que l'automatisation
  de la correction **renforce** au lieu de déposséder l'enseignant de son évaluation ?
* **QR3 (évaluation et données)** — Quelles traces une plateforme doit-elle enregistrer,
  et quelles indicateurs en tirer, pour étayer une évaluation formative et un réglage
  de l'enseignement ?

**Hypothèses de travail** (à discuter en conclusion, non à démontrer par des données
que le mémoire ne possède pas) : H1 la séquentialité du parcours fait de l'objet-fable
un objet de travail ; H2 le `NULL` de correction (file d'attente) est une condition
d'acceptabilité du dispositif par les maîtres ; H3 sans indice de difficulté d'item ni
comparaison possible, les statistiques produites renseignent la classe, pas l'élève.

## 3. Méthodologie déclarée

Le mémoire revendique une **démarche de recherche de conception** (design-based
research, itérations analyse → conception → réalisation → épreuve), articulée en
quatre registres de preuve, de force décroissante :

1. **Analyse de l'existant** (didactique du français, usages de la fable, travaux sur
   l'évaluation formative et le learning analytics) → partie I ;
2. **Caution technique par l'exécution** : 194 contrôles de bout en bout, 496 contrôles
   de recette sur l'API réelle, 42 pages rendues, types et lint à zéro → chapitre 5 ;
3. **Validation par jeu de données simulé** : 100 élèves, 5 754 tentatives, corpus
   déterministe reproductible → chapitre 5 et annexe ;
4. **Protocole d'évaluation en classe, rédigé et non mis en œuvre** → chapitre 7,
   limitation assumée et discutée au chapitre 8.

Cette hiérarchie doit apparaître dès l'introduction : elle interdit la confusion
entre « la plateforme compte bien » et « la plateforme fait apprendre mieux ».

---

## 4. Plan détaillé

### INTRODUCTION GÉNÉRALE (6–8 p.)

1. Contexte : numérisation des écoles, hétérogénéité des équipements, persistance du
   manuel comme support unique de la séance de lecture.
2. Le français au cycle 3 : compréhension, lexique, production d'écrit ; la fable comme
   objet scolaire à fortes contraintes (brièveté, morale, personnages-animaux).
3. Ce que le numérique change de façon spécifique : interruption de la lecture par la
   question, retour immédiat, conservation de la trace.
4. Limites connues : écran-addiction, superficialité du clic, outils « prêts à penser »
   qui masque l'ingénierie, dépendance à des plateformes dont on ne maîtrise pas les
   données.
5. Terrain et objet : Fablio, plateforme conçue, développée et déployée dans le cadre de
   ce mémoire ; trois espaces (enseignant, élève, analyse).
6. Problématique, questions de recherche, hypothèses (§ 2 ci-dessus).
7. Méthodologie et statut des données (§ 3) — annonce explicite de l'absence d'
   expérimentation.
8. Annonce du plan.

### PARTIE I — CADRE THÉORIQUE ET CONCEPTUEL

#### Chapitre 1 — Technologies numériques et faits éducatifs (12 p.)

1.1 Genèse des technologies éducatives : de l'enseignement programmé — dont
   Hattie et Timperley (2007) rapportent une taille d'effet de −0,04 — aux dispositifs
   dits « de formation médiatisée » (Peraya et Charlier, 2002). La leçon à retenir :
   le déplacement du débat du **média** vers le **dispositif**.
1.2 Environnements numériques d'apprentissage : ce qu'un environnement de type
   « plateforme de cours » fournit réellement (dépôt de ressources, énoncé des devoirs,
   carnet de notes) et ce dont le cycle 3 a besoin (parcours court, feedback immédiat,
   pilotage par la difficulté) — écart que Fablio prétend combler.
1.3 Interactivité : distinction entre interactivité **opérationnelle** (le clic),
   **structurelle** (le système répond à l'état du savoir de l'élève) et **cognitive**
   (l'activité mentale de l'élève). *Ancre dispositif : les huit types d'exercices ne
   produisent de l'interactivité cognitive que si la consigne exige une inférence —
   d'où le rôle des questions ouvertes non auto-corrigées.*
1.4 Apprentissage actif et autonomie (Hmelo-Silver, 2004) ; coût de lecture de
   l'interface et lisibilité du retour, traités ici comme **données de conception**
   plutôt que comme théorie (aucune notice vérifiée sur la charge cognitive n'a été
   revue : voir § 6 du présent plan). *Ancre : deux rubriques seulement
   côté élève, score arrondi au quart pour rester lisible, aucune ressource tierce.*
1.5 Le cas tunisien, traité par les textes plutôt que par les chiffres (D5) :
   l'école fondamentale de neuf ans et le français « première langue étrangère »
   (loi n° 2002-80, art. 9 et 51) ; l'avancement du français à la 2ᵉ année depuis 2019
   (curriculum de 2019, 2 h/semaine) ; les objectifs du cycle préparatoire — lire,
   s'exprimer, devenir autonome (programmes de 2006) ; l'École virtuelle tunisienne
   et la banque de ressources du CNTE comme environnement numérique existant ;
   l'existence d'une évaluation précoce de la lecture (EGRA, depuis 2021) et
   **l'absence de diffusion publique de ses résultats**. *Ancre : comparaison de
   l'épreuve officielle de 3ᵉ année avec les huit types d'exercices — cinq items
   automatiquement corrigeables, trois non (§ 2 du fichier 02).*
1.6 Apports et limites mesurés dans la littérature (DEPP 2026 : pas d'effet notable des
   dotations du cycle 3 ; UNESCO 2023) ; équité numérique et continuité hors connexion.
   *Ancre : polices auto-hébergées, aucune ressource tierce, synthèse vocale à trois
   replis, aucune application mobile.*
1.7 Synthèse : trois conditions de pertinence d'un outil — fidélité aux prescriptions,
   maîtrise enseignante, exploitabilité des traces. Elles structurent les chapitres 4,
   6 et 7 ; toute section de ce mémoire qui ne sert pas l'une des trois est supprimée.

#### Chapitre 2 — La fable comme support didactique (14 p.)

2.1 Définition et invariants du genre (récit bref, anthropomorphisme, double énonciation,
   morale) ; statut scolaire de la fable, de la lecture « morale » à la lecture
   analytique.
2.2 Prescriptions et pratiques : place de la fable dans l'enseignement du français au
   primaire ; mémorisation, récitation, dictée, réécriture.
2.3 La fable en **lecture** : identification des personnages, reconstruction de la
   trame, inférences sur le comportement, compréhension de l'implicite (le second
   sens de la morale), ton et ironie.
2.4 La fable en **écriture** : réécriture d'une chute, transcription de la morale en
   situation moderne, transformation de points de vue, rédaction d'une fable
   (invention contrainte).
2.5 Vocabulaire et syntaxe : le lexique vieilli comme obstacle et comme ressource ;
   accords, temps du récit.
2.6 **Transposition didactique** (Chevallard) appliquée au corpus : le pôle
   « savoir savant » (le texte, sa langue, sa morale) → savoir enseigné → savoir
   évalué. *Ancre dispositif : c'est exactement ce que matérialise l'éditeur de
   parcours — l'enseignant découpe, questionne, corrige, note.*
2.7 De l'objet-livre au parcours interactif : ce que la numérisation **gagne**
   (segmentation, retour immédiat, trace) et ce qu'elle **met en risque** (surcharge illustrative,
   éclatement de la continuité de lecture, perte de la dimension orale et du dire-dire).
   *Ancre : dix illustrations distinctes, une par fable, légendées par la scène peinte —
   l'image au service de la vérification, pas de la décoration.*
2.8 Conclusion du chapitre : la fable est un support à forte affordance évaluative,
   mais son exploitation suppose un outillage léger que le marché n'offre pas au
   primaire francophone — d'où le développement d'une plateforme propre.

#### Chapitre 3 — Interactivité, évaluation et données d'apprentissage (13 p.)

3.1 Conception d'activités interactives : objet d'apprentissage, granularité,
   scénarisation ; exercice vs tâche.
3.2 **Typologie des exercices numériques** et ce que chaque type mesure réellement.
   Tableau à construire : les 8 types de Fablio ↔ composante évaluée (repérage
   d'information, inférence, mémorisation du récit, lexique, syntaxe, production
   courte, attention vidéo, activité externe) ↔ limites.
3.3 Notation partielle et seuils : ce que l'arrondi au quart, la pénalisation du
   leurre et le seuil « tous items exacts » changent dans l'interprétation d'une
   réponse. Discussion : le biais de reconnaissance dans les items à choix.
3.4 **Feedback** : feedback de vérification vs feedback d'élaboration
   (Hattie & Timperley) ; le dispositif fournit un message configuré par le maître
   *et* le corrigé détaillé en cas d'erreur.
3.5 Évaluation formative, sommative, diagnostique ; la question de la correction
   automatisée des réponses libres et de son acceptabilité.
3.6 **Learning analytics** : définitions, niveaux (trace → indicateur → inférence),
   tableaux de bord enseignants, risques de quantification excessive et de
   surveillance. *Ancre : distribution des choix, leurres, erreurs orthographiques
   par trou, temps moyen, nombre d'élèves distincts par exercice — et l'absence
   d'indice discriminant, discutée.*
3.7 Du tableau de bord à la décision pédagogique : quelles informations changent
   effectivement la séance suivante ; le statut des traces non exploitées.

### PARTIE II — CONCEPTION ET DÉVELOPPEMENT DU DISPOSITIF

#### Chapitre 4 — Analyse des besoins et conception pédagogique (13 p.)

4.1 Origine du besoin : continuité du mémoire de recherche sur les fables ;
   observation des pratiques (préparation manuelle, traces papier, absence de suivi
   inter-séances).
4.2 Utilisateurs et rôles : l'enseignant-auteur, l'élève de 8 à 11 ans, l'absence
   délibérée d'administrateur et de parent ; contraintes d'usage (salle informatique,
   tablette partagée, connexion d'école).
4.3 Objectifs pédagogiques formulés (cinq) : comprendre un récit court, enrichir le
   lexique, identifier la morale et son second sens, produire un écrit court,
   autoriser l'auto-correction ; **objectifs non retenus** et pourquoi (récitation,
   dictée, travail de groupe).
4.4 **Modèle pédagogique de la plateforme** : la leçon-fable comme séquence
   (observer → lire → comprendre → travailler la langue → écrire → morale), traduite
   en cinq types de blocs ; règles de publication ; notion de classe et ciblage.
4.5 Choix des huit types d'exercices : ce qui a été écarté (glisser-déposer libre,
   dictée audio, atelier d'écriture longue) et le coût de ces renoncements.
4.5 bis **Confrontation à l'épreuve officielle** (pièce 25 du fichier 02) : sur les huit
   items d'une épreuve tunisienne de lecture-compréhension de 3ᵉ année, cinq relèvent de
   types corrigés automatiquement par Fablio, trois — l'inférence causale et la preuve
   textuelle, qui portent les codes de compétence les plus élevés — exigent une production
   écrite et relèvent donc de la file de correction manuelle. L'argument n'est pas
   « Fablio couvre l'épreuve » mais : **la part non automatisable de la compréhension est
   précisément la part que l'outil ne peut que transmettre au maître**. S'y ajoute l'écart
   d'échelle : l'épreuve est notée sur quatre degrés de maîtrise, Fablio sur une proportion
   arrondie au quart — écart repris au chapitre 3 et au chapitre 8.
4.6 Cahier des charges : 27 exigences fonctionnelles + 9 exigences non fonctionnelles
   (hors-ligne des ressources, absence de tiers, simplicité de l'élève, cloisonnement,
   protection du mineur, reproductibilité des tests, coût d'exploitation nul,
   hébergement gratuit, maintenance mono-développeur). *Version intégrée en annexe A.*
4.7 Scénarios d'usage (trois, écrits en langage utilisateur) : première séance
   de la Cigale en 3ᵉ année ; reprise autonome en 5ᵉ année avec vidéo interactive ;
   semaine de suivi des questions ouvertes à corriger.
4.8 Matrice de traçabilité besoin → fonction → écran → route d'API → table → test.

#### Chapitre 5 — Architecture technique et réalisation (20 p.)

5.1 Vue d'ensemble : une application unique rendu-serveur, PostgreSQL, hébergement
   sur plateforme managée ; ce que le choix évite (deux codebases, API publique,
   synchronisation).
5.2 Frontend : App Router, composants, trois espaces, deux rubriques côté élève ;
   gestion des états du parcours ; rendu des blocs ; éditeurs des huit types.
5.3 Backend : 31 points d'entrée, routes d'authentification, de contenu, de soumission,
   de statistiques ; absence de couche intermédiaire et ce que cela suppose en rigueur.
5.4 **Moteur d'exercices** : logique pure partagée client/serveur ; table des règles
   de notation (celle de l'audit § 6) ; normalisation linguistique des réponses ;
   arrondi au quart ; cas `NULL`.
5.5 **Cycle de vie d'une leçon** : création → composition de blocs (invariant d'ordre
   sous transaction) → création d'exercices → validation de publication (règles
   serveur) → ciblage par classe → visibilité élève. Organigramme.
5.6 Parcours élève et notation : contrôle d'accès, quota de tentatives, tentative
   numérotée, temps, feedback, corrigé ; calcul des points (meilleurs scores) ;
   statut « terminée » ; sept badges.
5.7 **Base de données** : modèle conceptuel (10 entités), modèle logique,
   trois index ; discussion de `est_correct NULLABLE` et de `payload` JSONB
   (polyvalence contre interrogeabilité).
5.8 **Production des statistiques** : agrégations SQL et incohérences évitées
   (distincts par exercice, moyenne des meilleurs scores, fenêtres de temps venues
   de l'horloge de la base) ; export CSV.
5.9 **Sécurité et données personnelles** : sessions, cloisonnement, bornage,
   CSRF, réinitialisation à usage unique, médias ; conformité et risques ouverts.
5.10 Qualité logicielle comme garantie du discours : suites de tests, recette sur
   API réelle, validation des payloads par le moteur lui-même, contrôle d'unicité
   binaire des illustrations, déploiement reproductible.
5.11 Arbitrages et renoncements techniques (le plus instructif) : upload abandonné,
   score H5P non récupérable, questions ouvertes non notées sans réponses attendues,
   migration sans versionnement, agrégats non paginés, polices auto-hébergées.

#### Chapitre 6 — Fonctionnalités et expérience utilisateur (15 p., captures réelles)

6.1 Entrée et comptes : inscription enseignant, codes de classe, connexion élève à
   trois identifiants ; discussion sur la friction assumée du PIN.
6.2 **Espace enseignant — créer** : formulaire de fable, éditeur de parcours
   (ajouter, réordonner, dupliquer, masquer, aperçu élève), création des huit types
   d'exercices, points, feedbacks, quota, publication.
6.3 **Espace enseignant — diffuser** : codes de parrainage, ciblage par classe,
   publication/dépublication et ses règles.
6.4 **Espace élève — lire** : bibliothèque et ses trois statuts, parcours de lecture,
   écoute (voix de l'enseignant, synthèse vocale, navigateur), images légendées.
6.5 **Espace élève — répondre** : rendus des huit types, retour immédiat, corrigé,
   tentatives restantes, points et badges, profil.
6.6 **Espace d'analyse** : tableau de bord, fiche de fable, distribution des choix,
   erreurs par trou, file de correction, fiche élève, classement, export CSV.
6.7 Parcours complet illustré : la même fable vue par l'enseignant qui la compose,
   l'élève qui la lit, le tableau de bord qui la rend lisible.
6.8 Ergonomie perçue : ce que l'interface dit quand elle ne sait pas faire
   (« Type non configurable en V1 »), messages d'erreur en français élève.

*Note : les captures seront réelles, produites sur l'instance déployée selon un plan
de capture de 24 vues (annexe F). Aucune capture ne sera simulée.*

### PARTIE III — ÉPREUVE DU DISPOSITIF ET DISCUSSION

#### Chapitre 7 — Épreuve du dispositif : scénario, validation technique, usage en classe (16–18 p.)

7.1 Scénario pédagogique complet (le cas « La Cigale et la Fourmi », 3ᵉ année) :
   niveau, objectifs, compétences, déroulé en cinq temps, consignes élève, rôle du maître,
   rôle de la plateforme, modalités d'évaluation, différenciation par ciblage de classe.
   *Le scénario s'appuie sur les 12 blocs réellement présents dans le corpus.*
7.2 Ce que la plateforme permet dans ce scénario, et ce qu'elle refuse (récitation,
   discussion à voix haute, écriture longue) : l'écart est instructif, pas un aveu.
7.3 **Validation technique obtenue** : suites de recette (194 / 496 / 54 rendus de
   pages), jeu de données
   simulé (5 754 tentatives, 33 corrections en attente, 215 fables achevées, réussite par
   type), et surtout ce que cette validation **ne prouve pas**.
7.4 **Épreuve d'usage en classe réelle** (une à deux séances, D1) :
   * visée : test d'usage et de faisabilité, non test d'efficacité ;
   * dispositif : classe, nombre d'élèves, supports (postes / tablette), durée,
     accompagnement de l'observateur, fable et parcours utilisés (le parcours livré) ;
   * instruments construits et joints en annexe K :
     grille d'observation (12 indicateurs), fiche de chronométrage des cinq temps,
     journal d'incidents, questionnaires élève (5 items, compréhensible à 8–10 ans),
     entretien enseignant semi-directif (6 relances), fiche de préparation remplie avant ;
   * seuils d'interprétabilité annoncés à l'avance : avec 25 élèves observés une séance,
     seules des observations **qualitatives et des ordres de grandeur** sont licites ;
   * tableau de dépouillement **à compléter en situation** (annexe K2) : le mémoire
     présente la structure, les colonnes vides, et les règles de remplissage ;
   * ce qui sera intégré au § 7.5 dès réception des relevés.
7.5 Résultats de l'épreuve d'usage (à saisir après la ou les séances) : autonomie de
   navigation, temps réel par bloc, taux de complétion, consignes mal comprises,
   incidents techniques, perception des élèves et du maître, écart avec le scénario conçu.
7.6 **Extension : protocole de test d'efficacité** (si un pilote multi-séances devient
   possible avant la soutenance) : deux classes appariées, 6 fables, pré/post différés
   6 semaines, variables (littéral / inférentiel / lexical / écrit court), plan d'analyse
   (modèle mixte, taille d'effet), éthique et consentement, calendrier.
7.7 Comment les traces réellement produites par la plateforme (`numero`, `duree_secondes`,
   `score`, `est_correct`, distribution des choix) alimentent chacun de ces volets —
   c'est la jonction entre le chapitre 5 (ce qui est enregistré) et le 7 (ce qui s'analyse).

#### Chapitre 8 — Évaluation du dispositif et discussion (12 p.)

8.1 Grille d'évaluation multi-critères (pertinence pédagogique, utilité enseignante,
   utilisabilité, accessibilité, interactivité, fiabilité de correction, pertinence
   des indicateurs, protection des données, faisabilité d'exploitation) ; pour chacun :
   ce qui est établi, ce qui est présumé, ce qui est manquant.
8.2 Points forts établis par l'audit : autoriale enseignante, insertion de la question
   dans le fil, partialité de la notation, file humaine de correction, légèreté de
   la chaîne, cloisonnement.
8.3 Limites : volet écriture mince, absence de mutualisation, indicateurs sans
   inférence, accessibilité non certifiée, dépendance à un développeur unique,
   périmètre juridique et RGPD à documenter.
8.4 Conditions d'intégration dans les pratiques : temps de préparation,
   infrastructure de l'école, place dans l'emploi du temps, formation, politique de
   données de l'établissement ; ce qu'il faudrait pour passer d'un outil personnel à
   un outil d'école.
8.5 Relecture des trois questions de recherche et des hypothèses.
8.6 Perspectives hiérarchisées : (a) écriture longue et annotation par le maître ;
   (b) banque de fables partagée ; (c) indice de facilité et de discrimination par
   item ; (d) import de médias et effacement RGPD ; (e) interopérabilité (LTS /
   xAPI) ; (f) multilingue et adaptation au contexte tunisien / arabe ; (g) adaptation
   du parcours.

### CONCLUSION GÉNÉRALE (5–7 p.)

Bilan ; objectifs atteints et non atteints ; apports pour la pratique enseignante ;
compétences mobilisées (didactique du français, ingénierie pédagogique,
développement full-stack, conduite d'un projet technique avec recette) ; limites
réitérées ; réponse argumentée à la problématique ; perspectives.

### BIBLIOGRAPHIE (APA 7ᵉ) ET ANNEXES

Annexes prévues : A cahier des charges complet · B matrice besoins/fonctions ·
C modèle conceptuel de données · D diagramme de cas d'utilisation ·
E deux diagrammes de séquence · F plan de capture des 24 vues ·
G le corpus de dix fables et ses illustrations · H un parcours de 12 blocs en détail ·
I règles de notation par type (tableau exhaustif) · J protocole d'expérimentation ·
K questionnaires et grilles · L extrait du rapport de tests · M journal de conception
(decisions → motifs) · N extraits de code documentés.

---

## 5. Inventaire des figures et tableaux

| # | Élément | Chap. | Mode de production prévu |
|---|---|---|---|
| F1 | Architecture générale (navigation, rendu serveur, API, base, hébergement) | 5.1 | SVG tracé à la main, sourcé sur le dépôt réel |
| F2 | Diagramme de cas d'utilisation (2 acteurs, 14 cas) | 4.2/5 | Mermaid + export |
| F3 | Deux diagrammes de séquence (soumettre une réponse ; publier une fable) | 5.5/5.6 | Mermaid |
| F4 | Modèle conceptuel de données (10 entités, relations, colonnes utiles) | 5.7 | SVG (lecture plus stable que Mermaid sur 10 entités) |
| F5 | Organigramme du cycle de vie de la leçon | 5.5 | SVG |
| F6 | Carte des écrans (arborescence des 16 pages par espace) | 6 | SVG |
| F7 | Schéma du parcours-fable (blocs 0..11 avec inserts d'exercices) | 4.4 | SVG |
| F8–F31 | **24 captures réelles** (création, éditeur, exercices, publication, codes, lecture, quatre types d'exercices, tableaux de bord, distribution, file de correction, CSV) | 6 | plan de capture sur l'instance déployée |
| T0 | Mesure du corpus de démonstration : longueur des textes, forme des morales, opération de chaque item, recouvrement lexical, supports | 2.1, 2.3, 2.5, 2.6, 2.7 | **calculé** — `npm run corpus` → `docs/CORPUS-FABLES.md` (`scripts/analyse-corpus.mjs`) |
| T0 bis | Report intégral du corpus (textes, morales, huit items par fable, corrigés, arrêts vidéo) | annexe | **calculé** — `npm run corpus:annexe` → `memoire/annexes/corpus-fablio.txt` |
| T1 | Huit types d'exercices ↔ composante évaluée ↔ limite | 3.2 | tableau rédigé — **données prêtes** : barèmes lus en base (10·5·15·12·12·10·8·10, soit 82 points par fable), règles de `noterExercice`, rejeu `npm run verifier:notation` |
| T2 | Table des règles de notation réelles | 5.4 | dérivée du code, vérifiée |
| T3 | Matrice besoin → fonction → écran → route → table → test | 4.8 | construite depuis l'audit |
| T4 | Volumétrie du dispositif | 2 | mesurée |
| T5 | Badges et paliers | 5.6 | vérifiée dans le code |
| T6 | Inventaire des indicateurs analytics par écran | 5.8/6.6 | vérifié |
| T7 | Tableau de sécurité / conformité (mécanisme, implémentation, risque ouvert) | 5.9 | issu de la revue |
| T8 | Jeu de données simulé : résultats par niveau et par type | 7.3 | régénéré par script |
| T9 | Grille d'évaluation multi-critères + statut de preuve | 8.1 | rédigée |
| T10 | Limites et contremesures | 8.3 | rédigée |

Les diagrammes seront **fournis en deux formats** (source textuelle Mermaid/SVG
versionnée, rendu image) ; aucun ne représentera une architecture qui n'existe pas.

## 6. Stratégie documentaire

Principe : **aucune référence sans vérification**. Chaque entrée est contrôlée (auteur,
titre, année, éditeur, DOI ou URL stable) avant d'entrer dans le texte ; ce qui ne peut
pas être vérifié est écarté, et l'absence est consignée.

Le résultat de cette phase est consignément dans **`memoire/02-BIBLIOGRAPHIE-VERIFIEE.md`** :
notices vérifiées (statut A), notices à fermer (statut B), recherches restées vides
(statut C). Le fichier 02 **remplace** toute liste provisoire antérieure.

Cible corrigée par l'atelier : **une quarantaine de notices vérifiées, pas quatre-vingt
invérifiables.** Une référence non revue est un risque ; une absence assumée est une
position. Chaque notice A porte une note de deux lignes disant **l'usage qui en est fait**
(concept, méthode, chiffre, contre-argument) ; une référence sans fonction est écartée.

Ancrages retenus, par axe :

| Axe | Ancre vérifiée | Ce qu'elle apporte |
|---|---|---|
| Transposition didactique | Chevallard (1985 / 1991) | le concept pivot : la fable lettrée → fable scolaire → fable paramétrée |
| Outil / instrument | Rabardel (1995) | genèse instrumentale : ce que le paramétrage fait au geste enseignant |
| Dispositif | Peraya & Charlier (2002) ; Barbier et al. (2009) | notion de dispositif technopédagogique ; ingénierie de formation vs pédagogique |
| Compréhension des récits | Charolles (1978) ; Cèbe & Goigoux (2009, 2018) | critères de cohérence ; ce que doit comporter un enseignement explicite de la compréhension |
| Erreur | Astolfi (1997) | l'erreur comme indicateur, non comme faute |
| Feedback et évaluation | Black & Wiliam (1998) ; Hattie & Timperley (2007) | grille d'analyse des retours réellement paramétrés dans la base |
| Apprentissage actif | Hmelo-Silver (2004) | mise en tension avec l'exercice à réponse fermée |
| Preuves sur le numérique | DEPP (2026, Synthèse n° 3 et doc. 2026-E11) ; UNESCO (2023) | **l'appui empirique principal** : pas d'effet notable des dotations du cycle 3 |
| Cadres | décret n° 2019-919 (CRCN) ; Redecker & Punie (2017, DigCompEdu) | compétences attendues d'un élève de cycle 3 et d'un enseignant |

Axes restés **sans notice vérifiée** — le mémoire doit le dire au lieu de combler :

1. **la fable comme support numérique interactif au primaire** (recherche menée, rien
   trouvé : c'est ce qui fait l'originalité du travail, et il faut l'écrire) ;
2. **la littérature tunisienne** de didactique du français (à aller chercher sur place :
   ANRT, Faculté des Sciences de Tunis, Revue des sciences de l'éducation) ;
3. **charge cognitive et multimédia** (Sweller, Mayer) et **analytique des apprentissages**
   (Ferguson, Selwyn) : axes déclarés dans la première version de ce plan, **aucune notice
   revue** → soit vérifiés en phase 4, soit retirés du plan ;
4. **PISA / PIRLS / TIMSS pour la Tunisie** : non vérifié, donc **aucun chiffre** (D4).

## 7. Volume recalibré (D2 : 120–150 p. de corps)

| Partie | Contenu | Pages visées |
|---|---|---|
| — | Introduction générale | 6 |
| I | Ch. 1 (12) · Ch. 2 (14) · Ch. 3 (13) | **39** |
| II | Ch. 4 (13) · Ch. 5 (20) · Ch. 6 (15) | **48** |
| III | Ch. 7 (17) · Ch. 8 (12) | **29** |
| — | Conclusion | 5 |
| **Total corps** | | **≈ 127** |
| — | Bibliographie APA 7 (≈ 80 notices) | 6–8 |
| — | Annexes A–N | 30–45 (hors pagination principale) |

Leviers de compression retenus : listes détaillées → annexes ; description d'écran →
figure légendée ; développements historiques du ch. 1 → une section de 3 pages ;
longues citations → paraphrase référencée (une citation directe toutes les 3 pages au plus).

**Ordre de rédaction (D3, linéaire)** : introduction → 1 → 2 → 3 → 4 → 5 → 6 → 7 →
conclusion → 8 (la grille d'évaluation est plus juste une fois l'épreuve d'usage dépouillée)
→ réécriture de l'introduction → annexes. L'introduction est donc écrite deux fois,
comme il se doit.

## 8. Ce que ce plan change au canevas initial, et pourquoi

1. Le chapitre 7 devient **scénario + validation technique + épreuve d'usage réelle**.
   Une ou deux séances sont accessibles (D1) : ce n'est pas rien — cela autorise un test
   d'usage documenté — mais ce n'est pas un test d'efficacité. Le chapitre annonce donc,
   avant de recueillir la moindre donnée, ce qu'il pourra et ne pourra pas conclure :
   c'est ce qui rend une petite observation respectable devant un jury.
2. Le chapitre 2 gagne une section sur la **transposition didactique matérialisée**
   par l'éditeur : c'est le concept qui relie le cadre théorique à la réalisation,
   donc le fil rouge du mémoire.
3. Le chapitre 3 intègre une discussion sur les **limites de la correction
   automatique**, directement issue d'un choix de conception réel (le `NULL`).
4. Une partie « arbitrages et renoncements » est ajoutée au chapitre 5 : dans un
   mémoire professionnel, ce qui a été écarté et pourquoi vaut plus qu'une liste de
   fonctionnalités.
5. Les risques ouverts de sécurité et de conformité sont **assumés dans le corps**
   (chap. 5.9 et 8.3) au lieu d'être cachés : ils témoignent d'une conduite
   responsable du projet, notamment sur les données de mineurs.

## 9. État d'avancement de la rédaction (tenu à jour à chaque commit)

| Élément | Fichier | État | Volume |
|---|---|---|---|
| Audit du dispositif existant | `memoire/00-AUDIT-DU-DISPOSITIF.md` | écrit, § 17 tenu à jour | ≈ 510 l. |
| Plan académique, décisions D1–D6 | ce fichier | écrit | ≈ 520 l. |
| Bibliographie vérifiée, statuts A/B/C | `memoire/02-BIBLIOGRAPHIE-VERIFIEE.md` | **39 notices statut A**, dont 10 ouvertes pour le chapitre 2 ; 12 lignes statut B ; 9 recherches vides | ≈ 240 l. |
| Chapitre 1 — Cadre | `memoire/03-CHAPITRE-1.md` | rédigé (§ 1.1–1.7) | 6 631 mots |
| **Chapitre 2 — La fable comme support didactique** | `memoire/04-CHAPITRE-2.md` | **rédigé (§ 2.1–2.8 + limites)**, sourcé sur le corpus mesuré et sur les notices A.29–A.39 | **≈ 7 900 mots** |
| Mesures de corpus | `docs/CORPUS-FABLES.md` | régénérable (`npm run corpus`) ; **19 anomalies** consignées, dont le rejeu du moteur sur les réponses ouvertes | ≈ 180 l. |
| Rejeu du moteur sur les traces | `docs/VERIFICATION-NOTATION.md` | régénérable (`npm run verifier:notation`) ; 5 884 tentatives, 1 717 couples impossibles | ≈ 90 l. |
| Paramétrage recalibré de la question ouverte | `scripts/donnees-fablio.mjs`, `scripts/seed-complet.mjs` | **corrigé le 15/10/2026** (30 chaînes, 0 mot isolé, consigne alignée) — la règle d'égalité du moteur subsiste, see `docs/AUDIT-2026-10.md` § 5.12 | — |
| Annexe corpus | `memoire/annexes/corpus-fablio.txt` | régénérable (`npm run corpus:annexe`) | 753 l. |
| Chapitres 3 à 8, introduction, conclusion | — | **non écrits** | — |
| Captures d'écran F8–F31 (24) | `docs/PLAN-CAPTURES.md` | **plan livré, captures à tirer** : 24 fiches (adresse, compte, ce qui doit être visible, légende, chapitre). Décision du 15/10 : capturer sur l'**instance locale** (base identique à la production), le SSO Vercel bloquant la navigation depuis le sable (`memoire/00` § 17.4) | — |
| Figures F1–F7, tableaux T1–T10 | — | non produits | — |

Trois remarques de méthode, qui engagent la suite. (1) Le chapitre 2 a été écrit **après**
la mesure du corpus, non avant : les sections 2.1, 2.3, 2.5, 2.6 et 2.7 citent des chiffres
que `npm run corpus` régénère, ce qui rend le chapitre réfutable commande par commande.
(2) Deux affirmations que le premier jet contenait ont été **retirées** faute de source
ouverte dans le sable — une citation de l'Épître au Dauphin et une comparaison vers par vers
avec le texte de 1668 ; elles sont consignées en statut B et en réserve de méthode
(`memoire/02` § 4, ch. 2 § 2.6). (3) Le chapitre 3 héritera des deux constats chiffrés du
chapitre 2 — 12 items sur 60 au-dessus de la surface du texte, 75 % de recouvrement lexical avant recalibrage (§ 5.12 de l'audit) —
pour traiter la correction automatique comme un choix didactique, non comme un détail
technique.
