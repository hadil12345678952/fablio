# Simulation de résultats — cohorte de démonstration

> Régénéré par `node scripts/rapport-simulation.mjs` le 2026-12-29 13:43 UTC.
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
| Élèves | 100 | 10 par enseignant, **chacun voyant 10 fables** |
| Fables publiées | 100 | **10 par enseignant** (les 10 fables du corpus, recopiées pour chacun) |
| Exercices publiés | 800 | 8 types × 100 fables |
| Blocs de parcours | 1200 | 12 par fable (texte, image, vidéo, exercices) |
| Tentatives | 3724 | étalées sur 45 jours, 37.2 par élève |
| À corriger à la main | 241 | score NULL (H5P sans validation auto) |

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

* chaque élève a **un avancement différent** : il a terminé plusieurs fables, en a
  **une en cours** (seule la moitié de ses exercices faits), et n'a pas encore
  ouvert les suivantes — le nombre de fables abordées dépend du niveau
  (CE2 : 3–6, CM1 : 4–8, CM2 : 6–10) ;
* les tentatives couvrent **45 jours** et **glissent avec l'ordre de travail**
  (la fable n° 1 est ancienne, la dernière fraîche), pour que le graphique
  « 14 derniers jours » ait une courbe au lieu d'être plat ou vide ;
* un élève peut **échouer puis réussir** (numéros de tentative 1..3) ;
* l'aptitude augmente légèrement à chaque fable travaillée (+1,2 point) :
  l'entraînement laisse une trace dans les statistiques ;
* `video_interactive` est noté **par paliers** (deux arrêts → 0, ½ ou 1 point) ;
* les scores sont **arrondis au quart de point**, comme dans l'UI de correction ;
* l'activité H5P sans validation automatique reste **en attente** (`score IS NULL`) ;
* `corrige_le` n'est renseigné que pour les tentatives déjà notées.

## Résultats par niveau (agrégats SQL)

| Niveau | Élèves | Tentatives | Points gagnés | Taux de réussite |
| --- | --- | --- | --- | --- |
| CE2 | 35 | 996 | 70.9 % | 54.5 % |
| CM1 | 30 | 1030 | 76.0 % | 63.1 % |
| CM2 | 35 | 1698 | 87.3 % | 79.3 % |

La progression CE2 → CM1 → CM2 est celle attendue : c'est le signal que les
moyennes ne mélangent pas les cohorts et que le regroupement par étiquette de
classe fonctionne.

## Résultats par type d'exercice (du plus dur au plus facile)

| Type | Tentatives | Réussite | Points gagnés | Durée moyenne |
| --- | --- | --- | --- | --- |
| `question_ouverte` | 464 | 47.0 % | 67.8 % | 134 s |
| `video_interactive` | 460 | 54.6 % | 64.3 % | 135 s |
| `qcm` | 453 | 73.3 % | 82.9 % | 137 s |
| `texte_trous` | 482 | 73.4 % | 83.5 % | 138 s |
| `ordre` | 466 | 74.0 % | 83.7 % | 138 s |
| `association` | 461 | 74.6 % | 84.0 % | 138 s |
| `vrai_faux` | 466 | 74.9 % | 84.1 % | 133 s |
| `h5p` | 472 | 78.8 % | 86.7 % | 133 s |

**Lecture.** Les dernières lignes désignent les exercices sur lesquels un
enseignant devrait insister en classe. `video_interactive` et les exercices à
notation partielle paraissent plus durs qu'ils ne le sont : leur score est
**fragmenté** (0, ½ ou 1) alors qu'un QCM est binaire — la colonne « points
gagnés » lisse mieux la difficulté réelle que la colonne « réussite ».

## Les 10 enseignants, vus par l'API

`GET /api/enseignant/stats/synthese`, en se connectant réellement en tant que
chacun : ce sont donc **exactement** les chiffres affichés dans le tableau de bord.

| Enseignant | Classes | Niveaux | Fables au catalogue | Exercices | Élèves | Tentatives | Score moyen | Réussite |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Amina Belhadj | CE2A-D1, CE2B-D1 | CE2 | 10 | 80 | 10 | 286 | 71 % | 55 % |
| Fatma Zouari | CM2A-D9 | CM2 | 10 | 80 | 10 | 483 | 90 % | 85 % |
| Hedi Ben Salah | CM2B-D6 | CM2 | 10 | 80 | 10 | 485 | 87 % | 78 % |
| Karim Trabelsi | CM1A-D2 | CM1 | 10 | 80 | 10 | 353 | 82 % | 71 % |
| Mehdi Ayari | CM1A-D8, CM1B-D8 | CM1 | 10 | 80 | 10 | 313 | 77 % | 67 % |
| Nadia Khelifi | CM1B-D5 | CM1 | 10 | 80 | 10 | 364 | 68 % | 52 % |
| Rania Jaziri | CE2C-D7 | CE2 | 10 | 80 | 10 | 280 | 71 % | 56 % |
| Salma Gharbi | CM2A-D3 | CM2 | 10 | 80 | 10 | 502 | 84 % | 74 % |
| Sami Bouazizi | CE2B-D10, CM2C-D10 | CE2/CM2 | 10 | 80 | 10 | 369 | 79 % | 67 % |
| Youssef Mansour | CE2A-D4 | CE2 | 10 | 80 | 10 | 289 | 70 % | 57 % |

Sur 10 connexions API, 10
synthèses renvoyées en HTTP 200.

## Ce que trouve un élève dans son menu

Un élève ne voit que les fables publiées **de son enseignant** dont le code de
classe est ciblé — c'est une règle du produit (`fablesPourEleve` filtre sur
`enseignant_id`), pas une limite technique. Avec la cohorte actuelle :

| | |
|---|---|
| Fables visibles par élève | **10** (La Cigale et la Fourmi · Le Corbeau et le Renard · Le Lièvre et la Tortue…) |
| Exercices par fable | 8 (les 8 types du moteur) |
| Tentatives par élève | 37.2 en moyenne |

Trois états coexistent dans le menu, et c'est voulu : fable **terminée** (badge
vert), fable **en cours** (progression partielle), fable **non commencée**. Un
catalogue uniforme ne montrerait rien.

## Classement des élèves

**Cinq premiers sur 100 :**

| Élève | Niveau | Enseignant | Tentatives | Points gagnés |
| --- | --- | --- | --- | --- |
| amira4 | CM2 | Fatma Zouari | 41 | 99.6 % |
| zied10 | CM2 | Sami Bouazizi | 39 | 99.1 % |
| ilyes8 | CM2 | Sami Bouazizi | 60 | 98.3 % |
| lina3 | CE2 | Sami Bouazizi | 15 | 98.3 % |
| ines2 | CM2 | Fatma Zouari | 50 | 98.1 % |

**Cinq derniers :**

| Élève | Niveau | Enseignant | Tentatives | Points gagnés |
| --- | --- | --- | --- | --- |
| sirine7 | CE2 | Sami Bouazizi | 23 | 47.0 % |
| mariem8 | CE2 | Amina Belhadj | 33 | 46.1 % |
| kais4 | CE2 | Youssef Mansour | 38 | 43.1 % |
| chaima10 | CE2 | Rania Jaziri | 36 | 34.6 % |
| anis3 | CE2 | Rania Jaziri | 18 | 32.3 % |

L'écart entre le premier et le dernier (99.6 % contre
32.3 %) est volontaire : une classe homogène ne
montre rien. La page `/enseignant/eleves/[id]` détaille chaque profil.

## Voir l'application avec ces données

* **Enseignant** — page `/connexion`, un e-mail de la table ci-dessus, mot de passe
  `demo1234`. Tableau de bord, statistiques par fable, éditeur de parcours, export CSV.
* **Élève** — page `/connexion`, onglet élève : pseudo (ex. `amira4`),
  code de classe de la table ci-dessus, code secret `1234`.

## Vérification automatique

`node scripts/verifier-cohorte.mjs` contrôle, **par l'API réelle** et pour
 chacune des 100 fables :

1. connexion enseignant ;
2. dépublication puis **republication** de **ses 10 fables** via
   `PUT /api/enseignant/fables/[id]` — c'est ce chemin qui déclenche
   `validerFablePourPublication` (blocs visibles, contenu strict, exercices publiés) ;
3. les trois routes de statistiques (`synthese`, `fables/[id]`, `eleves`) ;
4. l'export CSV des résultats ;
5. la visibilité côté élève (`/api/eleve/fables` : 10 fables,
   8 exercices chacune) et le rendu de la page de lecture `/eleve/fables/[id]`.

> ⚠️ Ces chiffres sont une **maquette de données**, pas une mesure. Ils ne doivent
> jamais être présentés comme des résultats d'élèves réels.

