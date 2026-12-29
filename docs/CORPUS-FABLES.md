# Le corpus de fables, mesuré

> Généré par `node scripts/analyse-corpus.mjs` à partir de **`scripts/donnees-fablio.mjs`**
> (la source du seed, donc de ce qui est réellement inséré en base). Aucune valeur de ce
> fichier n'est saisie à la main : chacune est calculée, et chaque item est cité pour que
> la classification proposee puisse être contestée.

## 1. Les dix textes

| Fable | Niveau | Difficulté | Mots | Paragraphes | Répliques | Personnages mis en évidence |
| --- | --- | --- | --- | --- | --- | --- |
| La Cigale et la Fourmi | 3ᵉ année | facile | 60 | 3 | 1 | Cigale, Fourmi |
| Le Corbeau et le Renard | 3ᵉ année | facile | 87 | 3 | 2 | Corbeau, Renard |
| Le Lièvre et la Tortue | 3ᵉ année | facile | 56 | 3 | 1 | Lièvre, Tortue |
| Le Lion et le Rat | 4ᵉ année | moyen | 56 | 2 | 0 | petits, Lion, Rat |
| La Grenouille et le Bœuf | 4ᵉ année | moyen | 39 | 2 | 1 | Grenouille, Bœuf |
| Le Loup et l'Agneau | 4ᵉ année | moyen | 66 | 2 | 1 | Agneau, Loup |
| Le Petit Poisson et le Pêcheur | 5ᵉ année | difficile | 39 | 2 | 2 | Pêcheur, Poisson |
| La Fourmi et la Colombe | 5ᵉ année | difficile | 43 | 2 | 0 | Fourmi, Colombe |
| La Laitière et le Pot au lait | 3ᵉ année | facile | 54 | 2 | 0 | Perrette |
| Le Chêne et le Roseau | 5ᵉ année | difficile | 46 | 2 | 1 | Chêne, Roseau |

Total : 546 mots de récit pour dix fables, entre 39 et 87 mots chacune (moyenne 54.6).
Répartition par niveau : 3ᵉ année — 4 · 4ᵉ année — 3 · 5ᵉ année — 3.

## 2. Les dix morales, et leur forme

| Fable | Morale telle qu'elle est stockée | Deux parties |
| --- | --- | --- |
| La Cigale et la Fourmi | Il faut penser à l'avenir : travailler pendant qu'il est temps, pour ne pas mendier plus tard. | oui |
| Le Corbeau et le Renard | Il ne faut pas se fier aux flatteurs : ils vivent aux dépens de ceux qui les écoutent. | oui |
| Le Lièvre et la Tortue | Rien ne sert de courir, il faut partir à point : la constance vaut mieux que la vitesse sans effort. | oui |
| Le Lion et le Rat | Nul n'est si petit qu'il ne puisse être utile un jour : patience et longueur de temps font plus que force. | oui |
| La Grenouille et le Bœuf | Tout homme qui s'élève au-dessus de son état se perd : il faut se connaître et ne pas se gonfler d'orgueil. | oui |
| Le Loup et l'Agneau | La raison du plus fort est toujours la meilleure : les injustes cherchent des prétextes, pas des preuves. | oui |
| Le Petit Poisson et le Pêcheur | Un tiens vaut mieux que deux tu l'auras : il faut savoir saisir ce qu'on a plutôt qu'attendre un profit incertain. | oui |
| La Fourmi et la Colombe | On a souvent besoin d'un plus petit que soi : le bien fait retrouve toujours son chemin. | oui |
| La Laitière et le Pot au lait | Il ne faut pas bâtir de châteaux en Espagne : vendre la peau de l'ours avant de l'avoir tué. | oui |
| Le Chêne et le Roseau | La souplesse vaut mieux que la rigidité : plier permet de survivre au plus fort orage. | oui |

Toutes les morales (10/10) tiennent en une phrase, toutes (10/10) en deux parties séparées par « : » — une sentence, puis un commentaire qui la dit en langage courant.
Tournure injonctive : **6/10** morales contiennent « il faut » ou « il ne faut pas », dont **3** commencent par elle (La Cigale et la Fourmi ; Le Corbeau et le Renard ; La Laitière et le Pot au lait).

## 3. Ce que chaque exercice fait faire

Les colonnes donnent l'opération que l'item mesure : *reperage* (information explicite),
*causal* (un pourquoi), *implicite* (second sens, sens figuré), *transfert* (rapprocher de
sa propre expérience). La remise en ordre mesure la **trame**, les associations l'**exemplarité**
(relier un personnage ou un objet à un trait), le texte à trous le **lexique** : ces trois
opérations suivent du type d'exercice, non de la formulation de la consigne.

| Fable | QCM | Vrai-faux | Remise en ordre | Associations | Texte à trous | Question ouverte |
| --- | --- | --- | --- | --- | --- | --- |
| La Cigale et la Fourmi | reperage | verification | trame (5) | exemplarité (4) | lexique (3 trous, 1 nom propre) | implicite |
| Le Corbeau et le Renard | reperage | verification | trame (5) | exemplarité (4) | lexique (3 trous, 1 nom propre) | implicite |
| Le Lièvre et la Tortue | causal | verification | trame (5) | exemplarité (4) | lexique (2 trous) | transfert |
| Le Lion et le Rat | reperage | verification | trame (5) | exemplarité (4) | lexique (2 trous, 2 nom propre) | implicite |
| La Grenouille et le Bœuf | reperage | verification | trame (5) | exemplarité (4) | lexique (2 trous) | causal |
| Le Loup et l'Agneau | causal | verification | trame (5) | exemplarité (4) | lexique (2 trous) | transfert |
| Le Petit Poisson et le Pêcheur | reperage | verification | trame (5) | exemplarité (4) | lexique (2 trous, 3 variantes) | transfert |
| La Fourmi et la Colombe | reperage | verification | trame (5) | exemplarité (4) | lexique (2 trous) | implicite |
| La Laitière et le Pot au lait | reperage | verification | trame (5) | exemplarité (4) | lexique (3 trous) | implicite |
| Le Chêne et le Roseau | reperage | verification | trame (5) | exemplarité (4) | lexique (2 trous) | transfert |

### Les questions ouvertes, citées intégralement

- **La Cigale et la Fourmi** — À la fin, la Fourmi dit : « dansez maintenant ». Que veut-elle dire ?
  - 4 mot(s)-clé(s) accepté(s) : conséquences, insouciance, travailler, prévoir
  - dont 3 déjà lisible(s) dans la morale, le texte ou le corrigé type (75 %)
- **Le Corbeau et le Renard** — Quelle leçon le Renard donne-t-il à la fin ? Explique avec tes mots.
  - 5 mot(s)-clé(s) accepté(s) : flatteur, flatterie, mentir, vanité, intérêt
  - dont 3 déjà lisible(s) dans la morale, le texte ou le corrigé type (60 %)
- **Le Lièvre et la Tortue** — Donne un exemple de ta vie d'élève où la persévérance vaut mieux que la rapidité.
  - 0 mot(s)-clé(s) accepté(s) : aucun → correction manuelle systématique
  - dont 0 déjà lisible(s) dans la morale, le texte ou le corrigé type (—)
- **Le Lion et le Rat** — Que veut dire « il faut qu'on fasse service aux petits » ?
  - 4 mot(s)-clé(s) accepté(s) : mépriser, utile, petit, aide
  - dont 3 déjà lisible(s) dans la morale, le texte ou le corrigé type (75 %)
- **La Grenouille et le Bœuf** — Pourquoi la sœur de la Grenouille lui dit-elle « toujours moins » ?
  - 4 mot(s)-clé(s) accepté(s) : jamais, vérité, possible, orgueil
  - dont 3 déjà lisible(s) dans la morale, le texte ou le corrigé type (75 %)
- **Le Loup et l'Agneau** — Donne un exemple d'injustice où l'on cherche un prétexte plutôt qu'une preuve.
  - 4 mot(s)-clé(s) accepté(s) : prétexte, injustice, accuser, fort
  - dont 3 déjà lisible(s) dans la morale, le texte ou le corrigé type (75 %)
- **Le Petit Poisson et le Pêcheur** — Dans quels cas vaut-il mieux attendre un gain plus grand plutôt que de tout prendre tout de suite ?
  - 5 mot(s)-clé(s) accepté(s) : épargner, attendre, sûr, risque, semences
  - dont 3 déjà lisible(s) dans la morale, le texte ou le corrigé type (60 %)
- **La Fourmi et la Colombe** — Que signifie « On a souvent besoin d'un plus petit que soi » ?
  - 4 mot(s)-clé(s) accepté(s) : petit, faible, aider, reconnaissance
  - dont 3 déjà lisible(s) dans la morale, le texte ou le corrigé type (75 %)
- **La Laitière et le Pot au lait** — Que veut dire « vendre la peau de l'ours avant de l'avoir tué » ?
  - 5 mot(s)-clé(s) accepté(s) : pas encore, projet, gain, attendre, certain
  - dont 4 déjà lisible(s) dans la morale, le texte ou le corrigé type (80 %)
- **Le Chêne et le Roseau** — Donne un exemple où la souplesse est plus forte que la rigidité.
  - 4 mot(s)-clé(s) accepté(s) : souple, plier, adapter, survivre
  - dont 4 déjà lisible(s) dans la morale, le texte ou le corrigé type (100 %)

Recouvrement lexical moyen entre les mots-clés de correction automatique et le corpus de la fable : **75.0 %**.

Sur 24 réponses attendues par les textes à trous, **8 ne se lisent pas dans le récit** — dont 7 se lisent dans la morale, affichée sur la même page.

Total des items portant sur le texte : 10 QCM, 10 vrai-faux, 10 remises en ordre, 10 jeux d'associations, 10 textes à trous (23 trous, 24 variantes acceptées dont 4 noms propres), 10 questions ouvertes. S'y ajoutent 10 items de vidéo interactive portant 20 questions d'arrêt et 10 activités H5P.

## 4. Synthèse : sur les soixante items qui portent sur le texte

| Opération demandée | Items | Ce que l'élève doit faire |
| --- | --- | --- |
| verification | 10 | tenir un énoncé pour vrai ou faux |
| trame | 10 | remettre les événements dans l'ordre |
| exemplarite | 10 | relier un personnage ou un objet à un trait, donc déjà interpréter |
| lexique | 10 | rétablir un mot dans sa phrase |
| reperage | 8 | retrouver une information explicite du récit |
| implicite | 5 | dire ce qu'une formule veut dire, au second degré |
| transfert | 4 | rapprocher la fable d'une situation qui n'est pas dans le texte |
| causal | 3 | dire pourquoi |

Les items qui demandent plus que la surface du texte — implicite, mise en cause, transfert — : **12 sur 60**. Ce sont exactement ceux que la notation automatique traite le plus mal (§ 3, recouvrement lexical ci-dessus) : le dispositif est donc, dans son jeu de démonstration, plus outillé pour vérifier le repérage que pour évaluer l'interprétation.


## 5. Les supports associés

Ordre du parcours tel que le construit `construireBlocs()` (`scripts/seed-complet.mjs`) : texte de la fable, illustration, QCM, vrai-faux, texte à trous, vidéo, question sur la vidéo, remise en ordre, associations, **morale**, question ouverte, activité H5P — douze blocs, la morale en position dix, la question ouverte en position onze.

> ⚠ La morale précède la question ouverte : voir § 6.

| Fable | Vidéo | Arrêts | H5P |
| --- | --- | --- | --- |
| La Cigale et la Fourmi | flower.mp4 | 2 s, 5 s | 1013 |
| Le Corbeau et le Renard | flower.mp4 | 2 s, 5 s | 1063 |
| Le Lièvre et la Tortue | flower.mp4 | 2 s, 5 s | 1130 |
| Le Lion et le Rat | flower.mp4 | 2 s, 5 s | 1013 |
| La Grenouille et le Bœuf | flower.mp4 | 2 s, 5 s | 1063 |
| Le Loup et l'Agneau | flower.mp4 | 2 s, 5 s | 1130 |
| Le Petit Poisson et le Pêcheur | flower.mp4 | 2 s, 5 s | 1013 |
| La Fourmi et la Colombe | flower.mp4 | 2 s, 5 s | 1063 |
| La Laitière et le Pot au lait | flower.mp4 | 2 s, 5 s | 1130 |
| Le Chêne et le Roseau | flower.mp4 | 2 s, 5 s | 1013 |

Vidéos distinctes : **1** (flower.mp4).
Activités H5P distinctes : **3** pour 10 fables.

## 6. Anomalies relevées par le calcul

- Le Lièvre et la Tortue : question ouverte sans réponse acceptée → toujours en correction manuelle
- Le Lièvre et la Tortue : 1 réponse(s) de texte à trou ne se lisent pas dans le récit mais dans la MORALE (partir) — la phrase à compléter est la sentence morale, qui s'affiche sur la même page : l'exercice porte sur la recopie de la leçon, non sur la lecture du récit
- Le Loup et l'Agneau : 2 réponse(s) de texte à trou ne se lisent pas dans le récit mais dans la MORALE (fort, meilleure) — la phrase à compléter est la sentence morale, qui s'affiche sur la même page : l'exercice porte sur la recopie de la leçon, non sur la lecture du récit
- Le Petit Poisson et le Pêcheur : 2 réponse(s) de texte à trou ne se lisent pas dans le récit mais dans la MORALE (tiens, tu l'auras) — la phrase à compléter est la sentence morale, qui s'affiche sur la même page : l'exercice porte sur la recopie de la leçon, non sur la lecture du récit
- Le Petit Poisson et le Pêcheur : le trou 1 accepte 2 chaînes incompatibles entre elles (tiens / un peu) — deux réponses qui ne peuvent pas toutes deux compléter la même phrase
- La Fourmi et la Colombe : 2 réponse(s) de texte à trou ne se lisent pas dans le récit mais dans la MORALE (petit, soi) — la phrase à compléter est la sentence morale, qui s'affiche sur la même page : l'exercice porte sur la recopie de la leçon, non sur la lecture du récit
- Le Chêne et le Roseau : les 4 mots-clés de correction se lisent tous dans la morale ou le texte
- les 10 fables pointent la MÊME vidéo (flower.mp4) : les arrêts ne peuvent pas porter sur le récit
- 3 activités H5P distinctes pour 10 fables : la même activité externe est recyclée
- la morale est posée comme bloc de texte AVANT la question ouverte dans le parcours construit par `construireBlocs()` : l'élève a donc la réponse sous les yeux en rédigeant, et la correction par mots-clés (75 % de recouvrement lexical) peut être satisfaite par recopie
- la morale est affichée deux fois dans la page élève : une fois comme bloc du parcours, une fois comme carte « La morale » rendue par la page — et deux fois dans le lu de la synthèse vocale

## 7. Ce que ce fichier ne dit pas

- Il mesure le **jeu de données de démonstration**, pas ce qu'un enseignant composerait
  lui-même : l'éditeur laisse choisir les blocs, les questions et les réponses acceptées.
- Il ne dit rien de la **difficulté réelle** des items : la classification porte sur la
  formulation de la consigne, pas sur le coût cognitif de la réponse.
- Les taux de réussite simulés ne figurent pas ici : ils sont dans
  `docs/SIMULATION-RESULTATS.md`, régénéré depuis la base.
