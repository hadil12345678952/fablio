# Traces stockées et moteur de notation : vérification par rejeu

> Généré par `node scripts/verifier-notation.mjs` à partir de la base locale
> (`DATABASE_URL` de `.env`) et du moteur **réel** `src/lib/exercices.ts`, importé
> en direct par Node. Aucune valeur n'est saisie à la main.

## 1. Ce que le test fait

La base locale contient **5884 tentatives**, dont **5754** appartiennent à la
cohorte documentée — les enseignants du domaine `@fablio-demo.edu`, ceux qu'insère
`npm run seed:complet` — et 130 au jeu de développement de
`scripts/seed.mjs`. Le rejeu porte sur les deux ; les compteurs les séparent, et le
mémoire ne cite que la cohorte.

Pour chaque tentative, le script reprend le payload de l'exercice et la réponse **telle
qu'elle est enregistrée**, appelle `noterExercice(type, payload, reponse, points)`, et
compare le résultat au couple `(score, est_correct)` stocké. Il classe aussi les couples
que le moteur ne peut **pas** produire du tout pour le type considéré — par exemple une
question ouverte notée 8/10, alors que la notation de ce type est tout-ou-rien.

## 2. Résultat par type d'exercice

| Type | Tentatives (dont corpus documenté) | Rejetées à l'identique | Divergentes | Couples impossibles | En attente (moteur) | En attente (base) | Réponses distinctes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| qcm | 720 (dont 683) | 540 | 0 | 180 | 0 | 0 | 2 |
| vrai_faux | 677 (dont 660) | 194 | 318 | 165 | 0 | 0 | 2 |
| texte_trous | 740 (dont 691) | 142 | 436 | 162 | 0 | 0 | 7 |
| ordre | 683 (dont 680) | 523 | 9 | 151 | 0 | 0 | 2 |
| association | 704 (dont 700) | 531 | 12 | 161 | 0 | 0 | 3 |
| question_ouverte | 822 (dont 805) | 2 | 76 | 744 | 151 | 2 | 4 |
| video_interactive | 857 (dont 855) | 476 | 381 | 0 | 0 | 0 | 3 |
| h5p | 681 (dont 680) | 270 | 257 | 154 | 368 | 34 | 2 |

**Total : 2678 rejeus conformes, 1489 divergents, 1717 couples que le moteur ne peut pas produire, sur 5884 tentatives.**

## 3. Exemples de divergence (jusqu'à 3 par type)

### qcm
- La Cigale et la Fourmi : stocké 5/10 · verdict false ; moteur donnerait 10/10 · verdict true
- La Cigale et la Fourmi : stocké 3/10 · verdict false ; moteur donnerait 10/10 · verdict true
- La Cigale et la Fourmi : stocké 4.5/10 · verdict false ; moteur donnerait 10/10 · verdict true

### vrai_faux
- La Cigale et la Fourmi : stocké 2/5 · verdict false ; moteur donnerait 0/5 · verdict false
- La Cigale et la Fourmi : stocké 5/5 · verdict true ; moteur donnerait 0/5 · verdict false
- La Cigale et la Fourmi : stocké 5/5 · verdict true ; moteur donnerait 0/5 · verdict false

### texte_trous
- La Cigale et la Fourmi : stocké 3.75/15 · verdict false ; moteur donnerait 15/15 · verdict true
- La Cigale et la Fourmi : stocké 6/15 · verdict false ; moteur donnerait 15/15 · verdict true
- La Cigale et la Fourmi : stocké 6.5/15 · verdict false ; moteur donnerait 15/15 · verdict true

### ordre
- La Cigale et la Fourmi : stocké 5.5/12 · verdict false ; moteur donnerait 12/12 · verdict true
- La Cigale et la Fourmi : stocké 4/12 · verdict false ; moteur donnerait 12/12 · verdict true
- La Cigale et la Fourmi : stocké 3.5/12 · verdict false ; moteur donnerait 12/12 · verdict true

### association
- La Cigale et la Fourmi : stocké 4/12 · verdict false ; moteur donnerait 12/12 · verdict true
- La Cigale et la Fourmi : stocké 4.75/12 · verdict false ; moteur donnerait 12/12 · verdict true
- La Cigale et la Fourmi : stocké 4.5/12 · verdict false ; moteur donnerait 12/12 · verdict true

### question_ouverte
- La Cigale et la Fourmi : stocké 2.75/10 · verdict false ; moteur donnerait 0/10 · verdict false
- La Cigale et la Fourmi : stocké 5/10 · verdict false ; moteur donnerait 0/10 · verdict false
- La Cigale et la Fourmi : stocké 6.75/10 · verdict false ; moteur donnerait 0/10 · verdict false

### video_interactive
- La Cigale et la Fourmi : stocké 0/8 · verdict false ; moteur donnerait 8/8 · verdict true
- La Cigale et la Fourmi : stocké 4/8 · verdict false ; moteur donnerait 8/8 · verdict true
- La Cigale et la Fourmi : stocké 0/8 · verdict false ; moteur donnerait 8/8 · verdict true

### h5p
- La Cigale et la Fourmi : stocké 4/10 · verdict false ; moteur donnerait null/10 · verdict null
- La Cigale et la Fourmi : stocké 4.75/10 · verdict false ; moteur donnerait null/10 · verdict null
- La Cigale et la Fourmi : stocké 4.25/10 · verdict false ; moteur donnerait null/10 · verdict null

## 4. Ce que ces chiffres autorisent — et n'autorisent pas

Les tentatives de la base sont des sorties du **modèle de simulation** de
`scripts/seed-complet.mjs` : le score y est tiré d'une loi adossée au niveau de l'élève
et au numéro de la tentative, et la réponse enregistrée est, pour l'immense majorité
d'entre elles, un **exemple fixe** (le dictionnaire `REPONSE_EXEMPLE`). Le tableau de
la section 2 mesure précisément cela : le rejeu du moteur ne reproduit pas les scores
stockés. Trois conséquences, à rappeler dans le mémoire :

1. **Les taux de réussite du corpus simulé ne sont pas des mesures du moteur.** Ils
   décrivent le modèle, pas le comportement de `noterExercice`. Ils ne peuvent donc
   servir qu'à démontrer les tableaux de bord, l'export CSV et la file de correction.
2. **Les couples `impossible`** montrent que certaines lignes ne pourraient pas exister
   après une séance réelle : la cohorte simulée contient des états que l'application
   ne produira jamais. C'est le coût de la simulation — et la raison pour laquelle le
   chapitre 7 du mémoire annonce une épreuve d'usage, pas un effet d'apprentissage.
3. **Le nombre de réponses distinctes** par type indique, lui, ce qui est réellement
   varié dans la base : une réponse distincte pour un type signifie que la trace ne
   porte aucune information sur l'élève, seulement sur le type d'exercice.

## 5. Ce que le script ne vérifie pas

- Il ne juge pas la **pertinence pédagogique** des barèmes : la question du poids
  relatif des items (5 points pour un vrai-faux, 15 pour un texte à trous, 10 pour une
  question ouverte) est traitée au chapitre 3 du mémoire, pas ici.
- Il ne rejoue pas les **tentatives en attente** comme un groupe de contrôle : leur
  score `null` est un état attendu de la file de correction, pas une divergence.
- Il tourne sur la base locale de démonstration. Contre la base de production, les
  compteurs changent (le même seed y a été rejoué), pas la conclusion.
