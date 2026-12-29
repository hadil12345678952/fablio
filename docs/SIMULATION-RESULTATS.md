# Simulation de résultats — cohorte de démonstration

> Régénéré par `node scripts/rapport-simulation.mjs` le 2026-12-29 16:23 UTC.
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
| Classes (codes de parrainage) | 13 | 3ᵉ / 4ᵉ / 5ᵉ année mélangées |
| Élèves | 100 | 10 par enseignant, **chacun voyant 10 fables** |
| Fables publiées | 100 | **10 par enseignant** (les 10 fables du corpus, recopiées pour chacun) |
| Exercices publiés | 800 | 8 types × 100 fables |
| Blocs de parcours | 1200 | 12 par fable (texte, image, vidéo, exercices) |
| Tentatives | 5754 | étalées sur 45 jours, 57.5 par élève |
| À corriger à la main | 33 | score NULL (H5P sans validation auto) |

## Modèle de génération

Tirage pseudo-aléatoire **à graine fixe** (`mulberry32`) + loi normale bornée par
niveau scolaire : deux exécutions donnent les mêmes ordres de grandeur, donc les
chiffres sont comparables entre la préproduction et la production.

| Niveau | Aptitude moyenne visée | Écart-type |
| --- | --- | --- |
| 3ᵉ année (ex-CE2) | 0,62 | 0,16 |
| 4ᵉ année (ex-CM1) | 0,70 | 0,14 |
| 5ᵉ année (ex-CM2) | 0,78 | 0,12 |

Comportements réalistes reproduits, calqués sur le moteur (`src/lib/exercices.ts`) :

* chaque élève a **un avancement différent** : il a terminé plusieurs fables, en a
  **une en cours** (seule la moitié de ses exercices faits), et n'a pas encore
  ouvert les suivantes — le nombre de fables abordées dépend du niveau
  (3ᵉ année : 3–6, 4ᵉ : 4–8, 5ᵉ : 6–10) ;
* les tentatives couvrent **45 jours** et **glissent avec l'ordre de travail**
  (la fable n° 1 est ancienne, la dernière fraîche), pour que le graphique
  « 14 derniers jours » ait une courbe au lieu d'être plat ou vide ;
* un élève peut **échouer puis recommencer** : jusqu'à 3 tentatives par exercice,
  chacune quelques minutes après la précédente, avec un taux de réussite qui monte
  à chaque essai (+15 points, +18 pour la question ouverte). Ce n'est pas un détail
  de remplissage : l'app ne compte une fable « terminée » que si **chaque exercice
  a au moins une tentative correcte**. Une seule tentative par exercice laisserait
  donc le tableau de bord élève à « 0 fable terminée » — ni badge, ni reprise ;
* l'aptitude augmente légèrement à chaque fable travaillée (+1,2 point) :
  l'entraînement laisse une trace dans les statistiques ;
* `video_interactive` est noté **par paliers** (deux arrêts → 0, ½ ou 1 point) ;
* les scores sont **arrondis au quart de point**, comme dans l'UI de correction ;
* l'activité H5P sans validation automatique part en file d'attente, mais on n'en
  laisse **en attente qu'une sur dix** (`score IS NULL`) : la file doit exister,
  mais un exercice non noté ne compte jamais « réussi » et bloquerait la moitié du
  corpus (5 fables du corpus sur 10 n'ont pas de validation automatique) ;
* `corrige_le` n'est renseigné que pour les tentatives déjà notées.

## Résultats par niveau (agrégats SQL)

| Niveau | Élèves | Tentatives | Points gagnés | Taux de réussite |
| --- | --- | --- | --- | --- |
| 3ᵉ année | 35 | 1461 | 77.9 % | 65.5 % |
| 4ᵉ année | 30 | 1766 | 77.6 % | 63.4 % |
| 5ᵉ année | 35 | 2527 | 86.4 % | 77.5 % |

La progression 3ᵉ → 4ᵉ → 5ᵉ année est celle attendue : c'est le signal que les
moyennes ne mélangent pas les cohorts et que le regroupement par étiquette de
classe fonctionne.

## Résultats par type d'exercice (du plus dur au plus facile)

| Type | Tentatives | Réussite | Points gagnés | Durée moyenne |
| --- | --- | --- | --- | --- |
| `video_interactive` | 855 | 55.4 % | 68.2 % | 133 s |
| `question_ouverte` | 805 | 59.0 % | 76.0 % | 138 s |
| `qcm` | 683 | 73.6 % | 83.5 % | 134 s |
| `vrai_faux` | 660 | 75.0 % | 84.1 % | 137 s |
| `association` | 700 | 75.3 % | 84.6 % | 135 s |
| `texte_trous` | 691 | 75.7 % | 84.9 % | 132 s |
| `h5p` | 680 | 76.2 % | 85.1 % | 132 s |
| `ordre` | 680 | 76.6 % | 85.2 % | 136 s |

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
| Amina Belhadj | 3EA-D1, 3EB-D1 | 3ᵉ année | 10 | 80 | 10 | 374 | 80 % | 70 % |
| Fatma Zouari | 5EA-D9 | 5ᵉ année | 10 | 80 | 10 | 786 | 82 % | 71 % |
| Hedi Ben Salah | 5EB-D6 | 5ᵉ année | 10 | 80 | 10 | 705 | 88 % | 82 % |
| Karim Trabelsi | 4EA-D2 | 4ᵉ année | 10 | 80 | 10 | 589 | 74 % | 60 % |
| Mehdi Ayari | 4EA-D8, 4EB-D8 | 4ᵉ année | 10 | 80 | 10 | 529 | 80 % | 69 % |
| Nadia Khelifi | 4EB-D5 | 4ᵉ année | 10 | 80 | 10 | 648 | 76 % | 62 % |
| Rania Jaziri | 3EC-D7 | 3ᵉ année | 10 | 80 | 10 | 481 | 78 % | 67 % |
| Salma Gharbi | 5EA-D3 | 5ᵉ année | 10 | 80 | 10 | 677 | 87 % | 80 % |
| Sami Bouazizi | 3EB-D10, 5EC-D10 | 3ᵉ année / 5ᵉ année | 10 | 80 | 10 | 531 | 83 % | 73 % |
| Youssef Mansour | 3EA-D4 | 3ᵉ année | 10 | 80 | 10 | 434 | 74 % | 60 % |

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
| Tentatives par élève | 57.5 en moyenne |
| Fables abordées par élève | 6.3 sur 10 |
| **Fables « terminées » par élève** | **2.2** (215 au total) |
| Élèves sans fable terminée | 19 sur 100 — les plus faibles, encore en cours |

Trois états coexistent dans le menu, et c'est voulu : fable **terminée** (badge
vert), fable **en cours** (progression partielle), fable **non commencée**. Un
catalogue uniforme ne montrerait rien. La colonne « terminées » ci-dessus est
comptée **avec la règle de l'app**, pas avec la nôtre : 215
fables réellement achevées sur 100 élèves.

## Classement des élèves

**Cinq premiers sur 100 :**

| Élève | Niveau | Enseignant | Tentatives | Points gagnés |
| --- | --- | --- | --- | --- |
| zied1 | 3ᵉ année | Rania Jaziri | 15 | 100.0 % |
| aymen4 | 4ᵉ année | Mehdi Ayari | 57 | 99.4 % |
| wassim6 | 3ᵉ année | Youssef Mansour | 24 | 99.3 % |
| lina8 | 4ᵉ année | Nadia Khelifi | 57 | 98.4 % |
| amal7 | 5ᵉ année | Hedi Ben Salah | 63 | 98.3 % |

**Cinq derniers :**

| Élève | Niveau | Enseignant | Tentatives | Points gagnés |
| --- | --- | --- | --- | --- |
| sami7 | 4ᵉ année | Nadia Khelifi | 117 | 59.6 % |
| ilyes4 | 4ᵉ année | Karim Trabelsi | 81 | 58.4 % |
| nesrine3 | 3ᵉ année | Youssef Mansour | 60 | 57.2 % |
| chaima10 | 3ᵉ année | Rania Jaziri | 71 | 56.3 % |
| amira9 | 3ᵉ année | Youssef Mansour | 58 | 54.6 % |

L'écart entre le premier et le dernier (100.0 % contre
54.6 %) est volontaire : une classe homogène ne
montre rien. La page `/enseignant/eleves/[id]` détaille chaque profil.

## Un visuel par fable

Dix fables, dix illustrations. Le nom du fichier est **dérivé du titre** dans le corpus
(`slugDe`, `scripts/donnees-fablio.mjs`) et chaque image est décrite par la scène
qu'elle peint (`SCENES`), reprise en texte alternatif et en légende du bloc `image` du
parcours : une photo qui raconterait une autre fable se voit donc à l'œil. Le contrôle est
**binaire**, pas textuel — deux noms différents peuvent désigner les mêmes octets.

| Fable | Illustration | Scène réellement peinte | Variantes en base |
| --- | --- | --- | --- |
| La Cigale et la Fourmi | `cigale-fourmi.jpg` | La Cigale, bec ouvert, demande du secours à la Fourmi, qui reste à sa porte. | 1 ✓ |
| Le Corbeau et le Renard | `corbeau-renard.jpg` | Le Corbeau perché, un fromage dans le bec, écoute le Renard, posté au pied de l'arbre. | 1 ✓ |
| Le Lièvre et la Tortue | `lievre-tortue.jpg` | Le Lièvre détale en courant ; la Tortue avance, sans s'arrêter, vers le buisson qui marque le but. | 1 ✓ |
| Le Lion et le Rat | `lion-rat.jpg` | Le Lion, pris dans un filet de cordes, gronde ; le Rat est en train de ronger un nœud. | 1 ✓ |
| La Grenouille et le Bœuf | `grenouille-boeuf.jpg` | La Grenouille, gonflée comme une boule, fait face au Bœuf qui paît tranquillement. | 1 ✓ |
| Le Loup et l'Agneau | `loup-agneau.jpg` | Le Loup, debout dans le courant, désigne l'Agneau qui boit plus bas au bord de l'eau. | 1 ✓ |
| Le Petit Poisson et le Pêcheur | `petit-poisson-pecheur.jpg` | Le petit poisson saute hors de l'eau vers le Pêcheur, agenouillé sur la berge, les mains tendues. | 1 ✓ |
| La Fourmi et la Colombe | `fourmi-colombe.jpg` | Une Fourmi agrippée à un brin d'herbe au milieu du ruisseau ; la Colombe, sur sa branche, lui porte secours. | 1 ✓ |
| La Laitière et le Pot au lait | `laitiere-pot-au-lait.jpg` | Perrette, le pot au lait sur la tête, chemine vers la ville : le lait déjà renversé coule dans le chemin. | 1 ✓ |
| Le Chêne et le Roseau | `chene-roseau.jpg` | Le Chêne déraciné et déchiré par le vent, à côté du Roseau qui ploie sans rompre. | 1 ✓ |

Quatre garde-fous tiennent ensemble : `validerCohorte()` (fichier présent, empreinte md5
unique), l'assertion qui suit le `COMMIT` du seed (`count(distinct image_url)` ≥
`count(distinct titre)` en base — la colonne « Variantes » ci-dessus),
`scripts/verifier-cohorte.mjs` (alignement `blocs_fable` ↔ `fables.image_url`) et la
section 23 de `tests/e2e-fablio.mjs` (octets réellement servis). `npm run visuels`
rappelle la géométrie du corpus (1000×545, JPEG, ≤ 200 ko) et signale une copie.

## Voir l'application avec ces données

* **Enseignant** — page `/connexion`, un e-mail de la table ci-dessus, mot de passe
  `demo1234`. Tableau de bord, statistiques par fable, éditeur de parcours, export CSV.
* **Élève** — page `/connexion`, onglet élève : pseudo (ex. `zied1`),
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

