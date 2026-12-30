# Audit du dispositif — Fablio

**Phase 1 du mémoire — inventaire vérifié de la plateforme réellement développée.**

Ce document est le socle de preuve du mémoire. Aucune affirmation n'y figure sans
trace dans le dépôt, dans la base de données ou dans une exécution. Il fixe aussi la
liste de ce qui **n'existe pas** : un mémoire de Master ne doit pas présenter une
fonctionnalité envisagée comme une fonctionnalité livrée.

---

## 1. Méthode de l'audit et convention de preuve

Quatre sources ont été croisées, chacune reprenable par le jury :

| Source | Ce qu'elle établit | Comment la reproduire |
|---|---|---|
| Lecture du code (`src/`, `scripts/`) | règles métier réelles, barèmes, garde-fous | références `fichier:ligne` dans ce document |
| Base de données PostgreSQL (locale et production) | volumes, colonnes, contraintes, ce qui est effectivement tracé | `scripts/verifier-cohorte.mjs`, requêtes SQL citées |
| Exécution de l'application (serveur réel + API) | ce que l'utilisateur obtient vraiment | `npm run test:e2e`, `npm run verifier:cohorte`, `npm run test:pages` |
| Journaux de build et de déploiement (Vercel) | état de production, peuplement des données | identifiants de déploiement en § 11 |

Deux précautions ont été prises, elles engagent la validité du mémoire :

* **Ne pas confondre le corpus de démonstration et une expérimentation.** Les
  5 754 tentatives enregistrées sont **simulées par script** (`@§ 10`). Elles valident
  un moteur, elles ne décrivent aucun élève.
* **Ne pas surécrire l'interface.** Chaque capacité listée ci-dessous a été ouverte,
  soumise ou vérifiée par une requête sur l'instance locale.

---

## 2. Volumétrie mesurée

| Indicateur | Valeur |
|---|---|
| Code applicatif (`src/`) | **14 604 lignes**, 96 fichiers TypeScript / TSX |
| Scripts d'ingénierie et de recette (`scripts/`, `tests/`) | **5 895 lignes** |
| Pages (routes App Router rendant un HTML) | **16** — 5 publiques, 5 enseignant, 3 élève, 3 mots de passe |
| Points d'entrée d'API REST | **31** (58 méthodes HTTP exposées) |
| Tables | **10** |
| Types d'exercices livrés | **8** |
| Types de blocs de parcours livrés / déclarés | **5 / 14** |
| Badges élève | **7** |
| Contrôle qualité | **194/194** E2E · **496/496** recette de cohorte · **42/42** pages rendues · `tsc` 0 erreur · ESLint 0 erreur · build 32 routes |
| Historique de travail | 18 commits documentés (français, message = cause + correctif + preuve) |

---

## 3. Chaîne technologique

| Couche | Choix | Version | Justification pédagogique ou contextuelle |
|---|---|---|---|
| Framework | Next.js (App Router, rendu serveur) | 16.4.1 | une seule base de code pour l'HTML, l'API et les règles ; rendu serveur = pas de données d'élèves dans le navigateur |
| Vue | React | 19.2.6 | composants réutilisables pour les 8 éditeurs d'exercices |
| Typage | TypeScript (mode strict) | 5.9.3 | les payloads d'exercices sont des unions discriminées : un type mal formé se refuse à la compilation |
| Style | Tailwind CSS + jetons maison | 4.1.17 | référentiel visuel enfantin assumé (carte, badge, étiquette), sans dépendance graphique lourde |
| Accès aux données | Drizzle ORM + `pg` | 0.45.2 / 8.20.0 | schéma déclaré en code = le modèle conceptuel est **lisible dans le dépôt** (atout pour un mémoire) |
| Graphiques | Recharts | 3.10.1 | courbe d'activité, taux par fable, distribution des choix |
| Hachage | bcryptjs (coût 10) | 3.0.3 | mots de passe enseignants et PIN d'élèves jamais en clair |
| Base hébergée | Neon (PostgreSQL 17) | — | séparée du compute, gratuite au démarrage, connexion `sslmode=require` |
| Hébergement | Vercel | Node 26.x | un seul bouton pour l'enseignant-administrateur non spécialiste |
| Polices | Baloo 2, Nunito, Literata **auto-hébergées** | OFL 1.1 | zéro requête vers un tiers au chargement : ni fuite d'IP des élèves, ni dépendance d'un réseau d'école saturé |

Absence de dépendance à un fournisseur d'identité, d'un ORM graphique, d'un
gestionnaire d'état et d'un framework CSS applicatif : la plateforme tient avec six
dépendances de production. C'est un argument, pas une économie de moyens subie — voir § 12.

---

## 4. Modèle de données : ce qui est tracé, donc ce qui est analysable

Dix tables (`src/db/schema.ts`). Les colonnes pertinentes pour le mémoire sont
soulignées.

```
enseignants (id, nom, email unique, mot_de_passe_hash, cree_le)
codes_parrainage (id → enseignant, code unique, etiquette, actif)
eleves (id → enseignant, → code, pseudo, pin_hash)
fables (id → enseignant, titre, texte, morale, image_url, audio_url, video_url,
        difficulte, publie, cible_code_ids jsonb, cree_le, modifie_le)
exercices (id → fable, type, consigne, payload jsonb, points,
           feedback_correct, feedback_incorrect, ordre, publie, max_tentatives)
blocs_fable (id, → fable, type, ordre contigu, titre, contenu jsonb,
             → exercice, visible)
tentatives (id, → eleve, → exercice, → fable, reponse jsonb,
            score, max_score, est_correct NULLABLE, numero, duree_secondes,
            corrige_le, cree_le)
jetons_reinitialisation (→ enseignant, jeton_hash, expire_le, utilise_le)
tentatives_connexion (cle PK, echecs, premiere_fenetre_le, derniere_le, bloque_jusqua)
sessions (token PK, type_utilisateur, → enseignant, → eleve, expire_le)
```

Trois décisions de modélisation structurent tout le reste :

1. **`tentatives.est_correct` peut valoir `NULL`.** Une réponse non encore notée
   (question ouverte sans réponse attendue, activité H5P à correction enseignante)
   n'est pas une erreur : elle entre dans une **file de correction**. Le numérique
   n'automatise pas ce qui ne doit pas l'être.
2. **`tentatives.numero` et `duree_secondes`.** L'application conserve la **tentative
   n° 1, 2, 3** et le **temps** passé : sans ces deux colonnes, aucune analyse de la
   persévérance ni de la difficulté relative n'est possible.
3. **`fables.cible_code_ids` : une fable est publiée *et* adressée.** La publication
   n'est pas mondiale ; elle peut être restreinte à une ou plusieurs classes
   (codes de parrainage). C'est la traduction technique d'une pratique réelle : la
   même fable n'est pas donnée aux mêmes moments selon le groupe.

Contraintes d'intégrité : clés étrangères en cascade (`on delete cascade`) sur les
fables, exercices, blocs et tentatives ; index sur `eleves(enseignant_id)`,
`exercices(fable_id)`, `tentatives(eleve_id, cree_le)` ; `ordre` des blocs contigu
0..n-1 garanti par **transaction** (`src/lib/blocs/service.ts`), l'invariant étant
re-vérifié explicitement par la suite E2E.

---

## 5. Le parcours pédagogique : la fable devient une séquence ordonnée de contenus

La fable n'est pas un champ de texte : c'une **suite de blocs** que l'enseignant
compose et réordonne (`blocs_fable`).

**Cinq types de blocs sont livrés et configurables** (`src/lib/blocs/registre.ts`) :

| Bloc | Contenu typé | Usage didactique |
|---|---|---|
| `texte` | markdown | épisode de lecture, consigne, rappel de la morale |
| `image` | url, **alt**, légende | observation, verbalisation avant lecture |
| `audio` | url, titre | lecture modelée — y compris **la voix de l'enseignant lui-même** |
| `video` | youtube-nocookie / vimeo / drive / fichier | mise en situation, corpus oral |
| `exercice` | *aucune logique* : référence vers un exercice existant | intercaler une évaluation **dans** le fil de lecture |

Neuf autres types (`document`, `pdf`, `citation`, `encadré`, `tableau`, `galerie`,
`question`, `activité`, `h5p`) sont **déclarés dans le registre mais inactifs** :
l'éditeur les affiche et l'interface dit textuellement « *Type non configurable en
V1* ». Ils sont présentés dans le mémoire comme traçabilité de conception, jamais
comme des fonctionnalités.

Le découpage en blocs est la décision la plus lourde de conséquences pédagogiques :
il autorise une **lecture interrompue par la question**, au point précis choisi par
l'enseignant (prélever une inférence avant la chute plutôt qu'après la lecture entière).
Un parcours standard de démonstration contient 12 blocs : texte d'ouverture,
illustration, trois exercices de compréhension, vidéo, trois exercices de langue,
morale, production écrite, activité H5P.

---

## 6. Le moteur d'exercices : huit types, et leurs règles de correction réelles

`src/lib/exercices.ts` — logique **pure**, partagée par le client (retour immédiat)
et le serveur (note enregistrée). C'est ce point qui évite que l'élève voie une note
différente de celle de l'enseignant.

| Type | Étiquette | Réponse attendue | Notation (vérifiée ligne à ligne) | « Réussi » quand |
|---|---|---|---|---|
| `qcm` | QCM | indices des bonnes réponses, option multi-coches | `(bonnes − mauvaises) / nb bonnes`, plafonnée à 0, **arrondie au quart de point** | ratio = 1 |
| `vrai_faux` | Vrai / Faux | booléen | tout ou rien | réponse exacte |
| `texte_trous` | Texte à trous | liste de réponses **acceptées** par trou + banque de mots | nombre de trous corrects / total, arrondi au quart | tous les trous |
| `ordre` | Remise en ordre | séquence attendue des événements | nombre de positions exactes / total | tout exact |
| `association` | Association | paires gauche ↔ droite | nombre de paires exactes / total | tout exact |
| `question_ouverte` | Question ouverte | either accepted answers, either **none** | soit comparaison exacte après normalisation, soit **`score = NULL`** → correction humaine | selon le cas |
| `video_interactive` | Vidéo interactive | arrêts temporels + question + bonne option par arrêt | nombre d'arrêts corrects / total | tous les arrêts |
| `h5p` | Activité H5P | url d'un contenu externe + stratégie choisie | **soit validation automatique intégrale, soit attente de correction** : l'iframe d'un domaine tiers ne transmet pas son score de façon fiable | selon la stratégie |

Quatre propriétés de ce moteur méritent d'être discutées dans le mémoire plutôt que
d'être seulement décrites :

* **Partialité assumée.** Le point n'est pas binaire : un texte à trous sur six peut
  valoir 4 sur 6. Le score est arrondi au quart pour rester **lisible par un enfant**.
* **Le QCM pénalise les mauvaises options** (`bonnes − mauvaises`) : compléter au
  hasard ne paie pas. Ce choix a une conséquence mesurable sur le taux de réussite
  simulé — voir § 10.
* **Tolérance orthographique raisonnée.** `normaliser()` (`exercices.ts:120`) met en
  casse minuscule, **supprime les diacritiques** (NFD), unifie l'apostrophe typographique,
  retire les guillemets, compacte les espaces. «  L'ÉCOLE » = « l'ecole ». On juge la
  réponse, pas la frappe — mais on ne juge pas l'accentuation, ce qui, aux niveaux
  concernés (3ᵉ–5ᵉ année depuis § 17), est un **choix didactique à assumer et à limiter**
  (voir § 12).
* **La question ouverte peut rester à corriger à la main.** C'est la garantie que
  l'automatisation ne dépossède pas l'enseignant de l'évaluation de la production
  écrite.

À la soumission (`src/app/api/exercices/[id]/soumettre/route.ts`) : contrôle que la
fable est publiée, qu'elle est **adressée à la classe de l'élève**, que le quota de
tentatives n'est pas épuisé (`max_tentatives`, sinon 403) ; le temps est borné à
1 heure ; la ligne est insérée avec `numero = nb précédent + 1` ; la réponse renvoie
score, maximum, exactitude, **tentatives restantes**, message d'encouragement ou
d'aide configuré par l'enseignant, et, en cas d'erreur, **le corrigé détaillé**.

---

## 7. Points, statut de progression, badges

Le statut élève est calculé côté serveur (`src/lib/eleve/tableau-de-bord.ts`) :

* **points = somme des meilleurs scores par exercice** : rejouer n'ajoute rien, la
  reprise est permise sans être récompensée en soi ;
* **une fable est « terminée » lorsque chaque exercice possède au moins une tentative
  correcte** (`queries.ts:176`) — non pas « quand j'ai tout essayé » ;
* trois états de carte : **Terminée / En cours / À découvrir** ;
* **sept badges**, par palier : *Premier pas* (1 exercice réussi), *Petit lecteur*
  (1 fable terminée), *Persévérant* (10 exercices tentés), *Explorateur* (4 types
  d'exercices essayés), *Collectionneur* (3 fables terminées), *Étoile d'or*
  (100 points), *Champion des fables* (300 points). Deux paliers valorisent
  l'**essai**, deux la **régularité**, un la **variété**, deux le **volume**.

---

## 8. L'espace analytique : ce que l'enseignant peut réellement lire

C'est la dimension la plus aboutie du dispositif, et celle que le mémoire doit
valoriser. Inventaire exhaustif, par écran.

**Tableau de bord** — élèves inscrits, fables (total / publiées), exercices,
tentatives, score moyen %, taux de réussite, **courbe d'activité des 14 derniers
jours** (tentatives + moyenne), **réussite par fable**, dix activités récentes.

**Statistiques par fable** — élèves actifs, tentatives, taux de réussite global,
note moyenne, temps moyen, puis **pour chaque exercice** : tentatives, **nombre d'élèves
distincts**, taux de réussite, note moyenne, temps moyen, **distribution des choix**
(qui a voté quelle option — analyse des leurres), **erreurs fréquentes par trou**
(mots fautes les plus écrits, avec compteur), et la **file des réponses en attente**
(élève, réponse, date) avec correction intégrée à l'écran.

**Statistiques par élève** — points cumulés, activité 14 jours, fiche par fable
(exercices, réussis, meilleure note, tentatives, temps, **achevée**), historique
chronologique des tentatives.

**Classement / liste des élèves** — tentatives, score moyen, taux de réussite,
**temps total**, nombre de fables abordées, date de dernière activité.

**Export** — CSV, 11 colonnes (`Eleve;Classe / code;Fable;Exercice;Type;Tentative n°;
Score;Score max;Reussi;Duree (s);Date`), échappement des `;` et `"` (`statistiques.ts:640`),
export **placé sous contrainte de temps de fonction** (30 s).

Quatre visualisations Recharts : courbe d'activité, barres de taux (fable), barres de
distribution des choix, barres par exercice.

**Ce que l'analyse ne fait pas** (à dire avant que le jury ne le demande) : aucun
indice de facilité ni de **pouvoir discriminant** par item, aucune comparaison entre
classes ou entre années, aucune modélisation de la progression individuelle, aucune
alerte automatique, aucun export autre que CSV, aucune traçabilité du **clic à clic**
(seules la durée et la tentative numérotée sont conservées).

---

## 9. Sécurité, cloisonnement, données personnelles

| Mécanisme | Implémentation vérifiée |
|---|---|
| Rôles | deux types de comptes distincts (`enseignants`, `eleves`), jamais un champ rôle unique ; garde `enseignantConnecte()` / `eleveConnecte()` sur chaque route |
| Cloisonnement | **toute** requête est filtrée sur `enseignant_id` ; la suite E2E éprouve qu'un enseignant B ne lit ni ne modifie pas les fables, blocs, exercices, statistiques ni les CSV de l'enseignant A |
| Accès élève | pseudo + **code de classe** + PIN ; une fable n'est visible que si elle est publiée **et** ciblée sur son code |
| Sessions | jeton `randomBytes(32)`, table `sessions` avec expiration, cookie `fablio_session` **httpOnly**, **SameSite=Lax**, **Secure** en production, durée 30 jours, purge opportuniste des sessions mortes à la connexion, résolution en **une seule requête** |
| Mots de passe | bcrypt coût 10 ; PIN élève également haché |
| Anti-force-brute | table `tentatives_connexion`, fenêtre glissante : enseignant 5 échecs / 15 min → 10 min de blocage ; élève 5 échecs / 10 min → 5 min ; `429` + `Retry-After` mesurés en réel ; deux variables d'environnement pour durcir ou désactiver |
| CSRF | middleware **edge** : origine + en-tête requis sur les méthodes mutantes de `/api`, 403 vérifié ; les pages GET restent servies |
| Réinitialisation | jeton **hashé en base**, valable 1 h, **à usage unique** (`utilise_le`), réponse identique que l'adresse existe ou non (anti-énumération), livraison Resend ou **journalisation** si la clé manque |
| Médias | images **par URL uniquement** (aucun upload, donc aucune exécution de fichier) ; vidéos YouTube servies en **youtube-nocookie** |
| Tiers | **aucun script, aucune police, aucun analyseur tiers chargé par la page** ; la synthèse vocale passe par le serveur (`/api/tts` : OpenAI → repli Google → repli voix du navigateur) |
| Sanctions | variables d'environnement sensibles sur Vercel, `DATABASE_URL` en type *sensitive* (non relisible), pool borné par `PG_POOL_MAX` |

**Risques encore ouverts, assumés dans le mémoire (extrait de la revue technique)** :
absence de licence dans le dépôt ; `images.remotePatterns` trop permissif (l'optimiseur
peut servir de relais) ; PIN à 4 chiffres identique pour toute la classe de
démonstration ; cookie sans préfixe `__Host-` ; `rejectUnauthorized: false` dans un
chemin de test ; agrégats calculés sur des lectures non paginées de `tentatives` ;
absence d'intégration continue ; migrations non versionnées (push de schéma) ;
protection SSO de Vercel qui, en l'état, masque le site aux comptes externes.

---

## 10. Les données disponibles : une **maquette**, pas une expérimentation

Un jeu de démonstration réaliste est inséré par script
(`scripts/seed-complet.mjs`, aléatoire déterministe *mulberry32*, donc **reproductible
à l'identique**) :

10 enseignants · 13 codes de classe · 100 élèves des trois niveaux (nommés CE2-CM1-CM2
au jour de l'audit, 3ᵉ-4ᵉ-5ᵉ année depuis § 17) · 100 fables
(les 10 du corpus recopiées chez chacun, afin de respecter le cloisonnement) ·
800 exercices · 1 200 blocs · **5 754 tentatives** réparties sur 45 jours, dont
33 en attente de correction · 215 fables « terminées » au sens de l'application.

Réussite simulée par niveau : 3ᵉ année 77,9 %, 4ᵉ 77,6 %, 5ᵉ 86,4 % *(mêmes valeurs
avant et après le renommage — voir § 17.3)*. Par type :
vidéo 474/855, ouverte 475/805, association 527/700, trous 523/691, QCM 503/683,
ordre 521/680, H5P 493/680, vrai-faux 495/660.

**Statut épistémologique de ces chiffres.** Ils ont servi, et servent encore, à
démontrer quatre choses : que le schéma absorbe une charge réaliste ; que les requêtes
de statistiques ne renvoient pas zéro ; que les seuils métier (« fable terminée ») se
déclenchent comme prévu ; que le classement et les paliers de badges sont atteignables.
Ils ne démontrent **rien** sur les élèves, puisque aucun élève n'existe encore. Le
mémoire les présente comme *données de validation du dispositif* (chapitre 5) et le
chapitre 7 leur substitue un **protocole d'expérimentation** rédigé mais non exécuté.

Le corpus littéraire, lui, est réel et authentifié : dix fables de La Fontaine en
texte intégral (Cigale et Fourmi, Corbeau et Renard, Lièvre et Tortue, Lion et Rat,
Grenouille et Bœuf, Loup et Agneau, Petit Poisson et Pêcheur, Fourmi et Colombe,
Laitière et Pot au lait, Chêne et Roseau), chacune avec sa morale, son niveau visé,
son **illustration propre** (10 fichiers distincts, contrôlés par empreinte binaire)
et la description de la scène peinte, reprise en texte alternatif.

---

## 11. État de réalisation et d'exploitation

* Application **déployée et saine** : `https://fablio-hadil1.vercel.app`, build
  `dpl_5dnjT3DzWrM6CQAUjUFeeN7ym8q9`, état `READY`, sous-état `PROMOTED`, sonde
  `/api/health` → `{"ok":true,"courriel":"journal","bornage":"actif","schemaManquant":[]}`.
* Base de production **peuplée par la build elle-même** via un interrupteur
  `FABLIO_SEED_COHORTE`, retiré immédiatement après : la cohorte est donc
  reconstituable sans accès direct à la base, et le log de build conserve la trace
  de l'assertion de contrôle (« 13 visuels distincts pour 11 titres »).
* Documentation d'ingénierie jointe au dépôt : 11 documents, dont une revue de
  sécurité, un inventaire d'API, un rapport de tests et la liste régénérable des
  comptes de démonstration.

---

## 12. Ce qui n'existe pas (et que le mémoire ne doit pas promettre)

| Attendu possible | Réalité vérifiée | Conséquence pour le mémoire |
|---|---|---|
| Activité d'**écriture longue** | seul l'éditeur de texte court de la question ouverte ; pas de zone de composition enrichie, pas de versionnage d'une production, pas d'annotation par l'enseignant sur le texte de l'élève | le volet « écriture » est traité comme **amorce** (production courte, réemploi de formules) et non comme un atelier d'écriture |
| Banque de fables partagée entre enseignants | chaque enseignant recrée ou reçoit ses propres fables ; aucune fonction de mutualisation | présenté comme évolution majeure, et non comme un acquis |
| Import de médias (images, audio, vidéo) par téléversement | URL uniquement | limite d'usage réel en classe (données personnelles, hébergement) |
| Suppression d'un élève, suppression d'un compte, export/droit à l'effacement | **aucune route API** pour cela (seuls codes, fables, exercices et blocs sont supprimables) | gap RGPD explicitement signalé (§ 9) ; piste de travail |
| Correction automatique sémantique des réponses libres | comparaison normalisée de chaînes, sinon humaine | aucune promesse d'« IA qui corrige » ; usage éventuel d'un modèle de langue, évoqué en perspectives seulement |
| Remontée automatique du score H5P | impossible en iframe tierce : validation au choix de l'enseignant | discute la tension interopérabilité / autonomie de l'outil |
| Adaptation du parcours au profil de l'élève | aucun moteur adaptatif, aucun ordre dynamique | chapitre 8 : ce que l'analyse produit déjà, ce qu'il manque pour piloter |
| SCORM / xAPI ni d'interopérabilité avec un environnement numérique d'apprentissage, pas de multi-établissement, administration centrale, notifications, espace parents, application mobile hors ligne, accessibilité certifiée WCAG | aucun | périmètre explicite, assumé comme choix de conception (légèreté) puis discuté comme limite |
| Données expérimentales en classe | **néant** | protocole proposé, jamais des résultats inventés |

Sur l'accessibilité, l'état est intermédiaire et doit être dit tel quel : langue
`fr` déclarée, polices de lecture distinctes (serif pour le texte, ronde pour les
titres), `alt` sur les images et les blocs, `aria-label` (14 occurrences),
`focus-visible`, `sr-only`, respect de `prefers-reduced-motion`, lecture à voix
haute avec trois niveaux de repli et réglage de vitesse. Mais : aucun audit WCAG
documenté, pas de navigation complète vérifiée au clavier sur les huit éditeurs
d'exercices, pas de sous-titres automatiques, aucun contraste mesuré.

---

## 13. Faits porteurs pour la rédaction

Douze affirmations que le mémoire peut défendre sans risque, chacune adossée à
l'audit :

1. Le dispositif déplace l'enseignant du statut d'utilisateur de contenus vers celui
   d'**auteur** du parcours (fable, séquence de blocs, exercices, feedbacks).
2. L'interactivité n'est pas un ornement : le bloc `exercice` **insère** la question
   dans le fil de lecture, à l'endroit choisi.
3. Huit types d'exercices couvrent les composantes classiques de la compréhension
   (repérage, inférence, ordre du récit, lexique, oral/vidéo, production).
4. La notation est **partielle, bornée et justifiée** : quarts de point, leurre
   pénalisé, tolérance orthographique, seuil d'acquisition explicite.
5. Ce qui ne peut pas être automatisé reste **humain** : le `NULL` de `est_correct`
   matérialise une file de correction, et l'interface la traite.
6. L'évaluation formative est outillée : distribution des choix, leurres, erreurs
   orthographiques récurrentes par trou, temps moyen, tentatives par élève.
7. Le cloisonnement par enseignant et le ciblage par code de classe rendent le
   dispositif **utilisable par plusieurs classes** sans mutualisation involontaire.
8. La protection des données est conçue **par défaut** : rendu serveur, aucune
   ressource tierce, médias en `nocookie`, PIN et mots de passe hachés, bornage actif.
9. La légèreté de la chaîne (6 dépendances, aucune police externe) est un paramètre
   de **faisabilité en école**, pas un détail d'implémentation.
10. Le parcours élève est volontairement pauvre en options (deux rubriques) :
    la charge cognitive est investie dans la lecture, pas dans la navigation.
11. La réalisation est **vérifiée** : 194 contrôles de bout en bout, 496 contrôles
    de recette sur l'API réelle, 42 pages rendues, zéro erreur de types et de lint.
12. Les données de démonstration sont **traçables et reproductibles**, donc le
    dispositif peut être rejoué par un jury ou un futur utilisateur.

## 14. Angles morts à assumer

1. Aucun usage réel par des élèves à ce jour : le mémoire est un travail de
   **conception et de validation technique**, complété d'un protocole.
2. Le volet écriture reste mince par rapport au volet lecture.
3. Aucune ingénierie de la difficulté : l'enseignant choisit la sienne, la plateforme
   ne la suggère pas encore.
4. La production littéraire est contrainte à dix fables du répertoire : pas d'atelier
   de réécriture par les élèves.
5. Les indicateurs ne franchissent pas le seuil de l'inférence (aucun score de
   compétence latent, aucune comparaison longitudinale).
6. L'accessibilité est soignée sans être certifiée.
7. L'exploitation suppose un enseignant à l'aise avec l'outil : aucune documentation
   pédagogique intégrée à l'interface (l'aide est technique, pas didactique).
8. Un seul modèle économique et juridique testé : hébergement gratuit, un
   administrateur, aucun protocole d'établissement.

---

## 15. Décisions attendues pour la phase 3

1. Accès possible, même bref, à une classe (pilote de 10 à 20 élèves) : cela change
   la nature du chapitre 7, de protocole à expérimentation.
2. Volume et format exigés par l'établissement (nombre de pages, rendu PDF ou LaTeX,
   marges, pagination des annexes).
3. Politique d'anonymisation : nom de la plateforme, URL, établissement, academy.
4. ~~Accès aux bases bibliographiques~~ — **fait** : 25 notices vérifiées avec identifiant,
   4 travaux retirés faute de notice, 8 recherches consignées comme vides
   (`memoire/02-BIBLIOGRAPHIE-VERIFIEE.md`).

---

## 16. Faits vérifiés après l'audit, pendant la rédaction

Ils complètent § 13 et § 14 ; tous trois sont contrôlables dans le dépôt et ont été employés
au chapitre 1.

| # | Fait vérifié | Preuve | Portée pour le mémoire |
|---|---|---|---|
| 1 | Le corpus compte **80 exercices = 10 fables × 8 types**, avec exactement **une question ouverte par fable** | `scripts/donnees-fablio.mjs` (clés `qcm`, `vrai_faux`, `texte_trous`, `ordre`, `association`, `question_ouverte`, `video_interactive`, `h5p` : dix occurrences chacune) | la part non auto-corrigible du corpus est **10/80 = 12,5 %** : chiffre exact, à opposer à toute demande de « preuve d'automatisation » |
| 2 | Sur ces dix questions ouvertes, **neuf** portent des mots-clés (`reponsesAcceptees`) et **une seule n'en porte aucun** | `scripts/donnees-fablio.mjs:115,186,257,327,397,467,537,607,677,747` — la ligne 257 porte la liste vide | la file de correction manuelle n'est pas un artifice de démo : un item y est structurellement. Mais l'auto-correction d'un item ouvert est une **égalité normalisée de chaînes**, donc elle reconnaît un mot recopié, pas une phrase. **Depuis, le paramétrage a été recalibré** : 30 réponses acceptées, aucune en un seul mot, consigne alignée (`docs/AUDIT-2026-10.md` § 5.12) — la règle d'égalité, elle, subsiste |
| 3 | Aucun classement par score n'est exposé : les listes d'élèves sont **triées par pseudonyme** | `src/lib/statistiques.ts:210` et `:593` (`localeCompare` sur `pseudo`) ; le « cinq premiers sur cent » n'existe que dans `docs/SIMULATION-RESULTATS.md:150` | appui vérifiable de l'alignement sur Black & Wiliam (la notation et le classement peuvent déprimer l'engagement). A été un effet de la destination, pas une application de la littérature — à dire tel quel |
| 4 | Notation d'un choix multiple à réponse unique = **tout ou rien**, par pénalisation des options erronées | `src/lib/exercices.ts:249-266` : `Math.max(0, (hits − faux) / Math.max(1, cor.size))` ; arrondi au quart en `:241` | **biais d'interprétation du taux de réussite** (77,9 % / 77,6 % / 86,4 % par niveau) : un élève qui a trouvé et a hésité marque 0. À écrire au chapitre 3 (§ 3.3) et au chapitre 8, jamais à taire |
| 5 | Les niveaux de la cohorte étaient nommés **CE2 / CM1 / CM2** (système français) alors que le terrain visé est tunisien | **traité** : renommés en 3ᵉ / 4ᵉ / 5ᵉ année — voir § 17 | Point clos le 15/10/2026. Le chapitre 1 § 1.5 annonce la correspondance et le chapitre 4 § 4.2 la reprend. |

---

## 17. Renommage des niveaux — CE2/CM1/CM2 → 3ᵉ/4ᵉ/5ᵉ année (15/10/2026)

### 17.1 Ce qui a été trouvé avant de toucher quoi que ce soit

Il n'existe **aucune colonne `eleves.niveau`** dans le schéma (`src/db/schema.ts`).
Le niveau est porté par deux choses seulement : l'**étiquette** de la classe
(`codes_parrainage.etiquette`, saisie par l'enseignant) et le **préfixe lisible** du code
généré (`genererParrainage` en tire le début : « 3eA · Groupe A » → `3EAGROUPE-XXXXX`).
Conséquence directe : **renommer les niveaux ne demande aucune migration de schéma**.

En revanche, trois dérivaient le niveau par `left(etiquette, 3)` — hypothèse implicite que
le jeton fait exactement trois caractères : `scripts/seed-complet.mjs:351`,
`scripts/rapport-simulation.mjs:73` et `:113`, `scripts/liste-comptes.mjs:74`. Avec
« 3eA », cette coupe donnait `3eA` comme niveau, et le regroupement SQL produisait des
classes fantômes. C'est le vrai risque du renommage, et il était invisible tant que tous
les jetons faisaient trois lettres.

### 17.2 Ce qui a été fait

| Endroit | Ce qui a changé |
|---|---|
| `src/lib/niveaux.ts` *(nouveau)* | Source du vrai pour l'application : trois niveaux (`3e`, `4e`, `5e`), libellés courts et officiels, tranches d'âge, aliases hérités (`CE2`, `CM1`, `CM2` acceptés), attendus de lecture par niveau. Deux fonctions de reconnaissance : `niveauDepuisJeton`, `niveauDepuisEtiquette`. |
| `scripts/niveaux.mjs` *(nouveau)* | Copie conforme en JavaScript pour les scripts, plus `SQL_NIVEAU`, l'expression Postgres qui remplace `left(etiquette, 3)`. |
| `scripts/verifier-cohorte.mjs` | **14 contrôles nouveaux**, dont la conformité des deux déclarations (jetons et alias), la reconnaissance de huit formes d'étiquette (`3eA`, `3EA`, `CM1`, `3`, `3ème année`…), l'absence de nom hérité en base et la détection du niveau de chaque élève. 482 → **496**. |
| `scripts/renommer-niveaux.mjs` *(nouveau)*, `npm run niveaux` | Retabule les étiquettes et, sur option `--codes`, les codes de classe. Par défaut : simulation sans écriture ; par défaut encore, **comptes de démonstration seulement** (domaines marqueurs) ; transaction unique ; rapport avant/après. |
| `scripts/vercel-build.mjs` | Étape explicite `FABLIO_RENAME_NIVEAUX=1\|codes`, production seulement, silencieuse sinon — le renommage ne peut pas surprendre un déploiement. |
| `scripts/donnees-fablio.mjs` | Niveaux des fables, classes des dix enseignants (`3eA`…`5eC`), profils d'aptitude par niveau, `NIVEAUX` importé de la source unique. |
| `scripts/seed-complet.mjs`, `rapport-simulation.mjs`, `liste-comptes.mjs`, `seed.mjs` | Dérivation du niveau par `SQL_NIVEAU` ; libellés affichés ; codes de démo `3EA-DEMO1`, `3EB-DEMO2`. |
| `src/app/page.tsx`, `src/app/layout.tsx`, `formulaires-auth.tsx`, `gestion-codes.tsx`, `exercices.ts` | Copy grand public (« Cycle 3 · 3ᵉ, 4ᵉ, 5ᵉ année »), métadonnées, exemples de codes. Dans le formulaire de création de classe : trois pastilles de niveau et **reconnaissance en direct** (« Niveau reconnu : 3ᵉ année de l'enseignement de base · 8-9 ans »). |
| `docs/` | `COMPTES-DEMO.md` et `SIMULATION-RESULTATS.md` régénérés depuis la base ; colonne « Niveau » ajoutée ; note de retabulation en tête d'`AUDIT-2026-10.md` (le document reste l'état constaté au jour de l'audit) ; identifiants corrigés dans README, business-logic, replication-status, test-report. |

### 17.3 Ce qui a été vérifié après coup

| Contrôle | Résultat |
|---|---|
| `npx tsc --noEmit` | 0 erreur |
| ESLint sur les fichiers touchés | 0 erreur |
| `next build` | 32 routes |
| `node scripts/seed-complet.mjs --forcer --executer` | cohorte reconstruite ; **mêmes chiffres** : 5 754 tentatives, 33 en attente, réussite 77,9 / 77,6 / 86,4 % |
| `node scripts/verifier-cohorte.mjs` | **496/496** |
| `node tests/e2e-fablio.mjs` | **194/194** |
| `npm run niveaux` | 0 nom hérité en base |

**Le point méthodologique, à citer tel quel au chapitre 5.** Le renommage n'a déplacé
aucun chiffre : la graine de simulation est fixe et les seuils d'aptitude ont été
reportés à l'identique sur les nouveaux jetons (0,62 → 3ᵉ année, 0,70 → 4ᵉ, 0,78 → 5ᵉ).
Si les taux de réussite avaient bougé, cela aurait révélé que le niveau entrait
furtivement dans un calcul — il n'y entre pas : c'est un libellé de classe.

### 17.4 Ce que le renommage laisse ouvert

1. **La correspondance reste approximative**, et le mémoire doit la dire telle quelle :
   un élève tunisien de 3ᵉ année n'a pas douze mois de français derrière lui comme un
   CE2 français en a dans sa langue scolaire. Les corpus et les attendus du chapitre 2
   sont calés sur l'âge et sur la durée d'exposition tunisiennes, non sur l'équivalence.
2. **Le 6ᵉ année n'est pas couvert** par la liste des niveaux, alors que le terrain
   pourrait l'être : à décider avant les séances, pas après.
3. **Un code changé invalide un identifiant distribué.** D'où la règle posée dans le
   script : après la première séance réelle, plus aucun `--codes`.

### 17.5 Application en production — la trace qui vaut pour le mémoire

Le renommage ne vaut comme décision que s'il est **effectif là où les séances se
dérouleront**. Il l'est. Le déploiement `dpl_jNuogXe4TmJdM9Aii5dzj5gDHey5` (commit
`5229d8a`, `READY`, sous-état `PROMOTED`, alias `fablio-hadil1.vercel.app`) a été lancé
avec deux variables de build détruites après usage, et son log porte :

```
▸ Niveaux : renommage (codes)
Comptes analysés : @fablio.tn et @fablio-demo.edu
Classes portant un nom hérité : 0
✓ Renommage des niveaux terminé.
```

Le point à retenir pour le chapitre 5 n'est pas le renommage lui-même mais ce qu'il a
coûté : une source du vrai unique, son miroir script, une expression SQL partagée, trois
contrôles automatiques. C'est le prix de la cohérence d'un vocabulaire — et la preuve
que le vocabulaire, ici, **est** une donnée de conception.

**Limite de la preuve.** Le site est derrière la protection de déploiement Vercel
(authentification SSO) : ce qui est attesté, c'est le log de build et l'état du projet
(4 variables, plus aucune variable de peuplement ou de renommage), pas une capture de
page. Les captures d'écran restent à produire par l'exploitant lui-même, connecté.
