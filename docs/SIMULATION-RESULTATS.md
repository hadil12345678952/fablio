# Simulation de résultats — cohorte de démonstration

> Régénéré par `node scripts/rapport-simulation.mjs` le 2026-12-29 10:31 UTC.
> Ne pas éditer à la main : chaque chiffre vient de la base ou de l'API réelle.

## Ce que c'est — et ce que ce n'est pas

Ces données sont **fabriquées pour la démonstration et la recette** : elles
permettent de voir l'application en charge réelle (tableaux de bord, statistiques
par fable, classement des élèves, export CSV, parcours élève) sans attendre de
vrais élèves. **Ce ne sont pas des résultats d'élèves.** Tout est identifiable et
supprimable en une commande :

```bash
node scripts/seed-complet.mjs --executer    # (re)créer la cohorte
node scripts/seed-complet.mjs --forcer      # la reconstruire de zéro
node scripts/seed-complet.mjs --supprimer   # la retirer intégralement
node scripts/seed-complet.mjs --rapport     # état chiffré de la base
node scripts/rapport-simulation.mjs         # ce document
```

Marqueurs : e-mails des enseignants en `@fablio-demo.edu` · mot de passe `demo1234` ·
code secret d'élève `1234`. La suppression est en cascade (fables, exercices,
blocs, élèves, codes, tentatives) et ne touche jamais le compte de démonstration
historique `demo.enseignant@fablio.tn`.

## Volumétrie

| Objet | Quantité | Détail |
| --- | --- | --- |
| Enseignants | 10 | noms tunisiens, 1 à 2 classes chacun |
| Classes (codes de parrainage) | 13 | CE2 / CM1 / CM2 mélangés |
| Élèves | 100 | 10 par enseignant |
| Fables publiées | 10 | 1 par enseignant, 10 fables de La Fontaine |
| Exercices publiés | 80 | 8 types × 10 fables |
| Blocs de parcours | 120 | 12 par fable (texte, image, vidéo, exercices) |
| Tentatives | 642 | étalées sur 45 jours |
| À corriger à la main | 40 | score NULL (H5P sans validation auto) |

## Modèle de génération

Tirage pseudo-aléatoire **à graine fixe** (`mulberry32`) + loi normale bornée par
niveau scolaire : deux exécutions donnent les mêmes ordres de grandeur, donc les
chiffres sont comparables entre la préproduction et la production.

| Niveau | Aptitude moyenne visée | Écart-type |
| --- | --- | --- |
| CE2 | 0,62 | 0,16 |
| CM1 | 0,70 | 0,14 |
| CM2 | 0,78 | 0,12 |

Comportements réalistes reproduits, calqués sur le moteur (`src/lib/exercices.ts`) :

* chaque élève ne fait **pas tout** (~80 % des exercices tentés) ;
* les tentatives couvrent **45 jours**, pour que la série temporelle ait une histoire ;
* un élève peut **échouer puis réussir** (numéros de tentative 1..3) ;
* `video_interactive` est noté **par paliers** (deux arrêts → 0, ½ ou 1 point) ;
* les scores sont **arrondis au quart de point**, comme dans l'UI de correction ;
* l'activité H5P sans validation automatique reste **en attente** (`score IS NULL`) ;
* `corrige_le` n'est renseigné que pour les tentatives déjà notées.

## Résultats par niveau (agrégats SQL)

| Niveau | Élèves | Tentatives | Points gagnés | Taux de réussite |
| --- | --- | --- | --- | --- |
| CE2 | 35 | 223 | 73.9 % | 57.6 % |
| CM1 | 30 | 190 | 78.1 % | 66.9 % |
| CM2 | 35 | 229 | 83.2 % | 72.5 % |

La progression CE2 → CM1 → CM2 est celle attendue : c'est le signal que les
moyennes ne mélangent pas les cohorts et que le regroupement par étiquette de
classe fonctionne.

## Résultats par type d'exercice (du plus dur au plus facile)

| Type | Tentatives | Réussite | Points gagnés | Durée moyenne |
| --- | --- | --- | --- | --- |
| `question_ouverte` | 87 | 41.4 % | 66.1 % | 146 s |
| `video_interactive` | 78 | 47.4 % | 60.3 % | 138 s |
| `ordre` | 82 | 67.1 % | 79.2 % | 133 s |
| `association` | 78 | 69.2 % | 81.1 % | 134 s |
| `texte_trous` | 83 | 74.7 % | 83.5 % | 150 s |
| `qcm` | 80 | 77.5 % | 86.4 % | 146 s |
| `vrai_faux` | 72 | 77.8 % | 86.3 % | 145 s |
| `h5p` | 82 | 78.6 % | 86.1 % | 143 s |

**Lecture.** Les dernières lignes désignent les exercices sur lesquels un
enseignant devrait insister en classe. `video_interactive` et les exercices à
notation partielle paraissent plus durs qu'ils ne le sont : leur score est
**fragmenté** (0, ½ ou 1) alors qu'un QCM est binaire — la colonne « points
gagnés » lisse mieux la difficulté réelle que la colonne « réussite ».

## Les 10 enseignants, vus par l'API

`GET /api/enseignant/stats/synthese`, en se connectant réellement en tant que
chacun : ce sont donc **exactement** les chiffres affichés dans le tableau de bord.

| Enseignant | Classes | Niveaux | Fable publiée | Élèves | Fables | Exercices | Tentatives | Score moyen | Réussite |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Amina Belhadj | CE2A-D1, CE2B-D1 | CE2 | La Cigale et la Fourmi | 10 | 1 | 8 | 60 | 78 % | 63 % |
| Fatma Zouari | CM2A-D9 | CM2 | La Laitière et le Pot au lait | 10 | 1 | 8 | 70 | 76 % | 61 % |
| Hedi Ben Salah | CM2B-D6 | CM2 | Le Loup et l'Agneau | 10 | 1 | 8 | 70 | 89 % | 84 % |
| Karim Trabelsi | CM1A-D2 | CM1 | Le Corbeau et le Renard | 10 | 1 | 8 | 58 | 84 % | 74 % |
| Mehdi Ayari | CM1A-D8, CM1B-D8 | CM1 | La Fourmi et la Colombe | 10 | 1 | 8 | 63 | 78 % | 68 % |
| Nadia Khelifi | CM1B-D5 | CM1 | La Grenouille et le Bœuf | 10 | 1 | 8 | 69 | 72 % | 58 % |
| Rania Jaziri | CE2C-D7 | CE2 | Le Petit Poisson et le Pêcheur | 10 | 1 | 8 | 67 | 68 % | 50 % |
| Salma Gharbi | CM2A-D3 | CM2 | Le Lièvre et la Tortue | 10 | 1 | 8 | 58 | 77 % | 61 % |
| Sami Bouazizi | CE2B-D10, CM2C-D10 | CE2/CM2 | Le Chêne et le Roseau | 10 | 1 | 8 | 66 | 78 % | 67 % |
| Youssef Mansour | CE2A-D4 | CE2 | Le Lion et le Rat | 10 | 1 | 8 | 61 | 79 % | 66 % |

Sur 10 connexions API, 10
synthèses renvoyées en HTTP 200.

## Classement des élèves

**Cinq premiers sur 100 :**

| Élève | Niveau | Enseignant | Tentatives | Points gagnés |
| --- | --- | --- | --- | --- |
| nour10 | CE2 | Youssef Mansour | 5 | 100.0 % |
| salma9 | CM1 | Karim Trabelsi | 4 | 100.0 % |
| sirine10 | CE2 | Amina Belhadj | 5 | 100.0 % |
| tarek1 | CM1 | Nadia Khelifi | 6 | 100.0 % |
| khalil4 | CM2 | Hedi Ben Salah | 8 | 99.7 % |

**Cinq derniers :**

| Élève | Niveau | Enseignant | Tentatives | Points gagnés |
| --- | --- | --- | --- | --- |
| sami7 | CM1 | Nadia Khelifi | 6 | 44.0 % |
| dorra7 | CM1 | Mehdi Ayari | 6 | 42.2 % |
| amira2 | CM1 | Nadia Khelifi | 8 | 39.2 % |
| nour1 | CE2 | Amina Belhadj | 4 | 33.8 % |
| rania1 | CE2 | Sami Bouazizi | 7 | 33.6 % |

L'écart entre le premier et le dernier (100.0 % contre
33.6 %) est volontaire : une classe homogène ne
montre rien. La page `/enseignant/eleves/[id]` détaille chaque profil.

## Voir l'application avec ces données

* **Enseignant** — page `/connexion`, un e-mail de la table ci-dessus, mot de passe
  `demo1234`. Tableau de bord, statistiques par fable, éditeur de parcours, export CSV.
* **Élève** — page `/connexion`, onglet élève : pseudo (ex. `nour10`),
  code de classe de la table ci-dessus, code secret `1234`.

## Vérification automatique

`node scripts/verifier-cohorte.mjs` contrôle, **par l'API réelle** et pour
 chacune des 10 fables :

1. connexion enseignant ;
2. dépublication puis **republication** via `PUT /api/enseignant/fables/[id]` —
   c'est ce chemin qui déclenche `validerFablePourPublication` (blocs visibles,
   contenu strict, exercices publiés) ;
3. les trois routes de statistiques (`synthese`, `fables/[id]`, `eleves`) ;
4. l'export CSV des résultats ;
5. la visibilité côté élève (`/api/eleve/fables`, 8 exercices) et le rendu de la
   page de lecture `/eleve/fables/[id]`.

> ⚠️ Ces chiffres sont une **maquette de données**, pas une mesure. Ils ne doivent
> jamais être présentés comme des résultats d'élèves réels.

