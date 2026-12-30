# Fablio — Chaque fable devient une leçon complète

Plateforme web éducative (français) pour la lecture et la compréhension au
**cycle 3 (3ᵉ, 4ᵉ, 5ᵉ année de l'enseignement de base)** — les équivalents tunisiens
des anciens CE2 / CM1 / CM2, qui restent acceptés comme alias (`src/lib/niveaux.ts`) :
l'enseignant compose sa fable — texte, illustration,
audio, vidéo et exercices (**8 formats**) —, les élèves rejoignent la classe avec un
**code de parrainage** (sans email), et l'enseignant suit les réponses grâce à des
**statistiques détaillées** (graphiques, erreurs fréquentes, file de correction,
export CSV/PDF).

### Fonctionnalités multimédia

| Fonction | Détail |
|---|---|
| 🔊 **Lecture à voix haute** | Bouton « Écouter la fable » : API serveur `/api/tts` (OpenAI si `OPENAI_API_KEY`, sinon service gratuit sans clé, repli sur la voix du navigateur) |
| 🎬 **Vidéo interactive** | YouTube / Vimeo / Drive / MP4 ; l'enseignant place des questions à des instants précis, la vidéo se met en pause |
| 🧩 **Activités H5P** | Intégration par code `<iframe>` ou URL (h5p.org, h5p.com, Lumi), redimensionnement automatique, entrée dans le suivi |
| 🖼️ **Images par lien** | Liens directs ou de partage **Google Drive / Dropbox**, convertis automatiquement en URL affichable |

- **Stack** : Next.js 16 (App Router) · React 19 · PostgreSQL + Drizzle ORM ·
  Tailwind CSS v4 · Recharts · bcrypt · sessions par cookie httpOnly ·
  **polices auto-hébergées** (le build ne dépend d'aucun service externe).
- **Sécurité** : bornage anti-force-brute des deux connexions (compteur en base,
  fenêtre glissante, 429 + `Retry-After`), contrôle d'origine (CSRF) sur toutes les
  méthodes mutantes de `/api`, en-têtes de sécurité HTTP, jetons de réinitialisation
  hachés et à usage unique, `npm audit --omit=dev` **à zéro**.
- **Public** : enseignants du primaire et élèves de 8 à 11 ans (âges déclarés par
  niveau dans `src/lib/niveaux.ts` : 8-9, 9-10, 10-11).

## Démarrage local

```bash
npm ci                       # lockfile versionné : installation reproductible
cp .env.example .env           # renseigner DATABASE_URL (PostgreSQL local)
npm run db:setup               # ou : npx drizzle-kit push — crée les 10 tables
npm run db:seed                # données de démonstration (optionnel)
npm run db:blocs               # parcours par blocs à partir des fables existantes
npm run dev                    # http://localhost:3000
```

### Comptes de démonstration

Deux niveaux de comptes existent, et **la liste complète se lit d'une commande** :

```bash
npm run comptes          # écrit docs/COMPTES-DEMO.md et l'affiche
npm run comptes -- --stdin   # affiche seulement (sans toucher au dépôt)
```

```bash
DATABASE_URL="postgresql://…neon…?sslmode=require" npm run comptes   # base en ligne
```

**① Compte de démonstration historique** (créé par `npm run db:seed`) :

| Rôle | Identifiants |
|---|---|
| Enseignant | `demo.enseignant@fablio.tn` / `demo1234` |
| Codes de classe | `3EA-DEMO1`, `3EB-DEMO2` |
| Élèves | `lina`, `samy`, `nour` — code secret `1234` |

**② Cohorte riche** (créée par `npm run db:cohorte`) — **10 enseignants** qui se
connectent par e-mail, mot de passe `demo1234`. Chacun possède **les 10 fables du
corpus** (100 fables, 800 exercices, 1 200 blocs au total) : un compte enseignant
montre un catalogue, pas une ligne. La classe ciblée est la ou les siennes, donc
**chaque élève voit les 10 fables** lui aussi.

| # | Enseignant | E-mail | Classe(s) → code |
|---|---|---|---|
| 1 | Amina Belhadj | `amina.belhadj.1@fablio-demo.edu` | 3EA-D1, 3EB-D1 |
| 2 | Karim Trabelsi | `karim.trabelsi.2@fablio-demo.edu` | 4EA-D2 |
| 3 | Salma Gharbi | `salma.gharbi.3@fablio-demo.edu` | 5EA-D3 |
| 4 | Youssef Mansour | `youssef.mansour.4@fablio-demo.edu` | 3EA-D4 |
| 5 | Nadia Khelifi | `nadia.khelifi.5@fablio-demo.edu` | 4EB-D5 |
| 6 | Hedi Ben Salah | `hedi.ben-salah.6@fablio-demo.edu` | 5EB-D6 |
| 7 | Rania Jaziri | `rania.jaziri.7@fablio-demo.edu` | 3EC-D7 |
| 8 | Mehdi Ayari | `mehdi.ayari.8@fablio-demo.edu` | 4EA-D8, 4EB-D8 |
| 9 | Fatma Zouari | `fatma.zouari.9@fablio-demo.edu` | 5EA-D9 |
| 10 | Sami Bouazizi | `sami.bouazizi.10@fablio-demo.edu` | 3EB-D10, 5EC-D10 |

**100 élèves** (10 par enseignant), code secret `1234` partout. L'élève se
connecte avec **pseudo + code de classe + code secret**. Les pseudos sont
numérotés (`adam7`, `ines2`, `wassim8`, …) : la liste exacte par classe est dans
**[`docs/COMPTES-DEMO.md`](docs/COMPTES-DEMO.md)**.

Les 10 fables : La Cigale et la Fourmi · Le Corbeau et le Renard · Le Lièvre et
la Tortue · Le Lion et le Rat · La Grenouille et le Bœuf · Le Loup et l'Agneau ·
Le Petit Poisson et le Pêcheur · La Fourmi et la Colombe · La Laitière et le Pot
au lait · Le Chêne et le Roseau — **chacune avec sa propre illustration**, peinte
pour sa scène (`public/images/fables/`, nom dérivé du titre, `npm run visuels`).

> ⚠️ Identifiants volontairement faibles et uniformes : ils n'ouvrent que des
> comptes de démonstration. `node scripts/seed-complet.mjs --supprimer` les retire
> tous (cascade), sans toucher au compte historique.

## Scripts utiles

| Commande | Rôle |
|---|---|
| `npm run dev` | serveur de développement |
| `npm run build` / `npm start` | build et serveur de production |
| `npm run db:setup` | applique le DDL idempotent (bases existantes incluses) |
| `npm run db:push` | applique le schéma Drizzle à la base de `DATABASE_URL` |
| `npm run db:seed` | charge la démonstration (idempotent) |
| `npm run db:blocs` | migre les fables vers le parcours par blocs |
| `npm run demo:reset` | remet la base de démo dans l'état du seed |
| `npm run typecheck` / `npm run lint` | types (0 erreur) et ESLint (0 erreur) |
| `npm run db:cohorte` | insère la cohorte de démonstration (10 maîtres, 100 élèves, résultats simulés) ; `--forcer`, `--supprimer`, `--rapport` en suffixe |
| `npm run verifier:cohorte` | recette de la cohorte **par l'API réelle** (496 contrôles) |
| `npm run test:pages` | les pages de l'app rendues avec ces données (54 rendus, 0 échec) |
| `npm run niveaux` | retabulation CE2/CM1/CM2 → 3ᵉ/4ᵉ/5ᵉ année ; simulateur par défaut, `--executer` pour écrire, `--codes` pour les préfixes |
| `npm run corpus` | **analyse le corpus de fables** : ce que chaque item demande vraiment, et écrit `docs/CORPUS-FABLES.md` (`--strict` sort sur 1 si une anomalie subsiste) |
| `npm run verifier:notation` | **rejoue `noterExercice` sur les traces stockées** : ce que le moteur aurait donné, ce que la base contient, et les couples (score, verdict) impossibles → `docs/VERIFICATION-NOTATION.md` |
| `npm run corpus:annexe` | **reporte le corpus intégral** (textes, morales, huit items par fable, corrigés, arrêts vidéo) dans `memoire/annexes/corpus-fablio.txt` |
| `docs/PLAN-CAPTURES.md` | **24 fiches de capture** (F8-F31) : adresse, compte, ce qui doit être visible, légende prête, chapitre destinataire |
| `npm run test:e2e` | **suite fonctionnelle de bout en bout** (194 vérifications, serveur réel) |
| `npm run visuels` | géométrie et unicité des illustrations (une fable, une photo) ; `visuels:verser` recode ce qui dépasse |
| `npm run comptes` | régénère `docs/COMPTES-DEMO.md` |
| `npm run audit:deps` | audit de sécurité des dépendances de production |

## Déploiement en production

Voir le manuel complet **[DEPLOIEMENT.md](./DEPLOIEMENT.md)** (Vercel + Neon,
schéma, seed, variables d'environnement, dépannage).

## Structure

```
src/middleware.ts       contrôle d'origine (CSRF) sur /api — edge, sans accès à la base
src/db/schema.ts        modèle de données (10 tables, relations, index)
src/lib/exercices.ts    moteur d'exercices (payloads, notation, mélanges)
src/lib/auth.ts         sessions, hachage bcrypt, gardes de rôle
src/lib/securite.ts     bornage anti-force-brute (fenêtre glissante, en base)
src/lib/queries.ts      requêtes métier partagées
src/lib/statistiques.ts agrégations + export CSV
src/app/api/…           31 endpoints REST
src/app/enseignant/…    tableau de bord, fables, codes, élèves, statistiques
src/app/eleve/…         bibliothèque, lecture, exercices, profil
src/components/…        joueur d'exercices (8 types), éditeurs, graphiques
```

Déploiement : la commande de build est `node scripts/vercel-build.mjs` (voir
`vercel.json`) — le push de schéma **ne s'exécute qu'en production**, jamais depuis
un aperçu, pour qu'une branche testée n'écrive jamais dans la base réelle.

Projet open source, conçu dans le cadre d'un master professionnel en
technologies éducatives. (⚠ aucun fichier `LICENSE` n'est encore présent : voir
`docs/AUDIT-2026-10.md` §2.1.)
