# Comptes de démonstration — identifiants

> Généré par `node scripts/liste-comptes.mjs` le 2026-12-30 08:09 UTC, **à partir de la base
> réellement pointée par `DATABASE_URL`**. Ce ne sont pas des comptes de
> démonstration théoriques : ce sont ceux qui existent en base à cet instant.

## Règle de lecture

| Qui | Identifiant | Secret | Où se connecter |
|---|---|---|---|
| **Enseignant** | son e-mail (tableau ci-dessous) | mot de passe `demo1234` | page `/connexion`, onglet enseignant |
| **Élève** | son **pseudo** + le **code de sa classe** | code secret `1234` | page `/connexion`, onglet élève |

L'élève se connecte donc avec **trois** champs : pseudo, code de classe, code
secret. Le code de classe est celui de sa classe dans le tableau de son
enseignant.

## 10 enseignants de la cohorte de démonstration

Mot de passe commun : `demo1234`

| # | Nom | E-mail (= identifiant) | Mot de passe | Classes | Élèves | Fable publiée |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Amina Belhadj | `amina.belhadj.1@fablio-demo.edu` | `demo1234` | 3eA, 3eB | 10 | La Cigale et la Fourmi |
| 2 | Fatma Zouari | `fatma.zouari.9@fablio-demo.edu` | `demo1234` | 5eA | 10 | La Cigale et la Fourmi |
| 3 | Hedi Ben Salah | `hedi.ben-salah.6@fablio-demo.edu` | `demo1234` | 5eB | 10 | La Cigale et la Fourmi |
| 4 | Karim Trabelsi | `karim.trabelsi.2@fablio-demo.edu` | `demo1234` | 4eA | 10 | La Cigale et la Fourmi |
| 5 | Mehdi Ayari | `mehdi.ayari.8@fablio-demo.edu` | `demo1234` | 4eA, 4eB | 10 | La Cigale et la Fourmi |
| 6 | Nadia Khelifi | `nadia.khelifi.5@fablio-demo.edu` | `demo1234` | 4eB | 10 | La Cigale et la Fourmi |
| 7 | Rania Jaziri | `rania.jaziri.7@fablio-demo.edu` | `demo1234` | 3eC | 10 | La Cigale et la Fourmi |
| 8 | Salma Gharbi | `salma.gharbi.3@fablio-demo.edu` | `demo1234` | 5eA | 10 | La Cigale et la Fourmi |
| 9 | Sami Bouazizi | `sami.bouazizi.10@fablio-demo.edu` | `demo1234` | 3eB, 5eC | 10 | La Cigale et la Fourmi |
| 10 | Youssef Mansour | `youssef.mansour.4@fablio-demo.edu` | `demo1234` | 3eA | 10 | La Cigale et la Fourmi |

## Codes de classe

| Enseignant | Étiquette | Niveau | Code à saisir par l'élève | Actif |
| --- | --- | --- | --- | --- |
| Amina Belhadj | 3eA | 3ᵉ année | `3EA-D1` | oui |
| Amina Belhadj | 3eB | 3ᵉ année | `3EB-D1` | oui |
| Fatma Zouari | 5eA | 5ᵉ année | `5EA-D9` | oui |
| Hedi Ben Salah | 5eB | 5ᵉ année | `5EB-D6` | oui |
| Karim Trabelsi | 4eA | 4ᵉ année | `4EA-D2` | oui |
| Mehdi Ayari | 4eA | 4ᵉ année | `4EA-D8` | oui |
| Mehdi Ayari | 4eB | 4ᵉ année | `4EB-D8` | oui |
| Nadia Khelifi | 4eB | 4ᵉ année | `4EB-D5` | oui |
| Rania Jaziri | 3eC | 3ᵉ année | `3EC-D7` | oui |
| Salma Gharbi | 5eA | 5ᵉ année | `5EA-D3` | oui |
| Sami Bouazizi | 3eB | 3ᵉ année | `3EB-D10` | oui |
| Sami Bouazizi | 5eC | 5ᵉ année | `5EC-D10` | oui |
| Youssef Mansour | 3eA | 3ᵉ année | `3EA-D4` | oui |

## Tous les élèves (100)

Code secret commun : `1234`

### Amina Belhadj — amina.belhadj.1@fablio-demo.edu · La Cigale et la Fourmi

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `adam7` | 3eA | `3EA-D1` | 3ᵉ année | 38 | `1234` |
| `ali3` | 3eA | `3EA-D1` | 3ᵉ année | 49 | `1234` |
| `khalil9` | 3eA | `3EA-D1` | 3ᵉ année | 45 | `1234` |
| `nour1` | 3eA | `3EA-D1` | 3ᵉ année | 23 | `1234` |
| `sami5` | 3eA | `3EA-D1` | 3ᵉ année | 26 | `1234` |
| `lina6` | 3eB | `3EB-D1` | 3ᵉ année | 56 | `1234` |
| `mariem8` | 3eB | `3EB-D1` | 3ᵉ année | 35 | `1234` |
| `rania4` | 3eB | `3EB-D1` | 3ᵉ année | 34 | `1234` |
| `sirine10` | 3eB | `3EB-D1` | 3ᵉ année | 40 | `1234` |
| `yasmine2` | 3eB | `3EB-D1` | 3ᵉ année | 28 | `1234` |

### Fatma Zouari — fatma.zouari.9@fablio-demo.edu · La Cigale et la Fourmi

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `ali7` | 5eA | `5EA-D9` | 5ᵉ année | 98 | `1234` |
| `amira4` | 5eA | `5EA-D9` | 5ᵉ année | 99 | `1234` |
| `ines2` | 5eA | `5EA-D9` | 5ᵉ année | 81 | `1234` |
| `lina10` | 5eA | `5EA-D9` | 5ᵉ année | 60 | `1234` |
| `nour5` | 5eA | `5EA-D9` | 5ᵉ année | 114 | `1234` |
| `rania8` | 5eA | `5EA-D9` | 5ᵉ année | 82 | `1234` |
| `sami9` | 5eA | `5EA-D9` | 5ᵉ année | 73 | `1234` |
| `tarek3` | 5eA | `5EA-D9` | 5ᵉ année | 53 | `1234` |
| `wassim1` | 5eA | `5EA-D9` | 5ᵉ année | 67 | `1234` |
| `yasmine6` | 5eA | `5EA-D9` | 5ᵉ année | 59 | `1234` |

### Hedi Ben Salah — hedi.ben-salah.6@fablio-demo.edu · La Cigale et la Fourmi

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `adam2` | 5eB | `5EB-D6` | 5ᵉ année | 94 | `1234` |
| `amal7` | 5eB | `5EB-D6` | 5ᵉ année | 63 | `1234` |
| `anis10` | 5eB | `5EB-D6` | 5ᵉ année | 85 | `1234` |
| `hela9` | 5eB | `5EB-D6` | 5ᵉ année | 79 | `1234` |
| `ilyes6` | 5eB | `5EB-D6` | 5ᵉ année | 67 | `1234` |
| `khalil4` | 5eB | `5EB-D6` | 5ᵉ année | 70 | `1234` |
| `lina1` | 5eB | `5EB-D6` | 5ᵉ année | 92 | `1234` |
| `mariem3` | 5eB | `5EB-D6` | 5ᵉ année | 50 | `1234` |
| `sirine5` | 5eB | `5EB-D6` | 5ᵉ année | 61 | `1234` |
| `zied8` | 5eB | `5EB-D6` | 5ᵉ année | 44 | `1234` |

### Karim Trabelsi — karim.trabelsi.2@fablio-demo.edu · La Cigale et la Fourmi

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `amal5` | 4eA | `4EA-D2` | 4ᵉ année | 74 | `1234` |
| `anis8` | 4eA | `4EA-D2` | 4ᵉ année | 33 | `1234` |
| `bilel10` | 4eA | `4EA-D2` | 4ᵉ année | 55 | `1234` |
| `hela7` | 4eA | `4EA-D2` | 4ᵉ année | 30 | `1234` |
| `ilyes4` | 4eA | `4EA-D2` | 4ᵉ année | 81 | `1234` |
| `khalil2` | 4eA | `4EA-D2` | 4ᵉ année | 64 | `1234` |
| `mariem1` | 4eA | `4EA-D2` | 4ᵉ année | 26 | `1234` |
| `salma9` | 4eA | `4EA-D2` | 4ᵉ année | 110 | `1234` |
| `sirine3` | 4eA | `4EA-D2` | 4ᵉ année | 44 | `1234` |
| `zied6` | 4eA | `4EA-D2` | 4ᵉ année | 72 | `1234` |

### Mehdi Ayari — mehdi.ayari.8@fablio-demo.edu · La Cigale et la Fourmi

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `chaima3` | 4eA | `4EA-D8` | 4ᵉ année | 64 | `1234` |
| `dorra7` | 4eA | `4EA-D8` | 4ᵉ année | 52 | `1234` |
| `ines9` | 4eA | `4EA-D8` | 4ᵉ année | 48 | `1234` |
| `nesrine5` | 4eA | `4EA-D8` | 4ᵉ année | 37 | `1234` |
| `yara1` | 4eA | `4EA-D8` | 4ᵉ année | 55 | `1234` |
| `aymen4` | 4eB | `4EB-D8` | 4ᵉ année | 57 | `1234` |
| `kais6` | 4eB | `4EB-D8` | 4ᵉ année | 53 | `1234` |
| `rayan2` | 4eB | `4EB-D8` | 4ᵉ année | 70 | `1234` |
| `tarek10` | 4eB | `4EB-D8` | 4ᵉ année | 33 | `1234` |
| `wassim8` | 4eB | `4EB-D8` | 4ᵉ année | 60 | `1234` |

### Nadia Khelifi — nadia.khelifi.5@fablio-demo.edu · La Cigale et la Fourmi

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `adam9` | 4eB | `4EB-D5` | 4ᵉ année | 77 | `1234` |
| `ali5` | 4eB | `4EB-D5` | 4ᵉ année | 39 | `1234` |
| `amira2` | 4eB | `4EB-D5` | 4ᵉ année | 31 | `1234` |
| `lina8` | 4eB | `4EB-D5` | 4ᵉ année | 57 | `1234` |
| `mariem10` | 4eB | `4EB-D5` | 4ᵉ année | 44 | `1234` |
| `nour3` | 4eB | `4EB-D5` | 4ᵉ année | 92 | `1234` |
| `rania6` | 4eB | `4EB-D5` | 4ᵉ année | 84 | `1234` |
| `sami7` | 4eB | `4EB-D5` | 4ᵉ année | 117 | `1234` |
| `tarek1` | 4eB | `4EB-D5` | 4ᵉ année | 70 | `1234` |
| `yasmine4` | 4eB | `4EB-D5` | 4ᵉ année | 37 | `1234` |

### Rania Jaziri — rania.jaziri.7@fablio-demo.edu · La Cigale et la Fourmi

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `anis3` | 3eC | `3EC-D7` | 3ᵉ année | 42 | `1234` |
| `bilel5` | 3eC | `3EC-D7` | 3ᵉ année | 38 | `1234` |
| `chaima10` | 3eC | `3EC-D7` | 3ᵉ année | 71 | `1234` |
| `hela2` | 3eC | `3EC-D7` | 3ᵉ année | 43 | `1234` |
| `mohamed7` | 3eC | `3EC-D7` | 3ᵉ année | 71 | `1234` |
| `rania6` | 3eC | `3EC-D7` | 3ᵉ année | 37 | `1234` |
| `rayan9` | 3eC | `3EC-D7` | 3ᵉ année | 63 | `1234` |
| `salma4` | 3eC | `3EC-D7` | 3ᵉ année | 62 | `1234` |
| `yara8` | 3eC | `3EC-D7` | 3ᵉ année | 39 | `1234` |
| `zied1` | 3eC | `3EC-D7` | 3ᵉ année | 15 | `1234` |

### Salma Gharbi — salma.gharbi.3@fablio-demo.edu · La Cigale et la Fourmi

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `anis1` | 5eA | `5EA-D3` | 5ᵉ année | 76 | `1234` |
| `aymen9` | 5eA | `5EA-D3` | 5ᵉ année | 42 | `1234` |
| `bilel3` | 5eA | `5EA-D3` | 5ᵉ année | 83 | `1234` |
| `chaima8` | 5eA | `5EA-D3` | 5ᵉ année | 69 | `1234` |
| `mohamed5` | 5eA | `5EA-D3` | 5ᵉ année | 88 | `1234` |
| `nesrine10` | 5eA | `5EA-D3` | 5ᵉ année | 42 | `1234` |
| `rania4` | 5eA | `5EA-D3` | 5ᵉ année | 97 | `1234` |
| `rayan7` | 5eA | `5EA-D3` | 5ᵉ année | 55 | `1234` |
| `salma2` | 5eA | `5EA-D3` | 5ᵉ année | 42 | `1234` |
| `yara6` | 5eA | `5EA-D3` | 5ᵉ année | 83 | `1234` |

### Sami Bouazizi — sami.bouazizi.10@fablio-demo.edu · La Cigale et la Fourmi

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `amal9` | 3eB | `3EB-D10` | 3ᵉ année | 32 | `1234` |
| `lina3` | 3eB | `3EB-D10` | 3ᵉ année | 31 | `1234` |
| `mariem5` | 3eB | `3EB-D10` | 3ᵉ année | 35 | `1234` |
| `rania1` | 3eB | `3EB-D10` | 3ᵉ année | 50 | `1234` |
| `sirine7` | 3eB | `3EB-D10` | 3ᵉ année | 24 | `1234` |
| `adam4` | 5eC | `5EC-D10` | 5ᵉ année | 68 | `1234` |
| `ilyes8` | 5eC | `5EC-D10` | 5ᵉ année | 68 | `1234` |
| `khalil6` | 5eC | `5EC-D10` | 5ᵉ année | 70 | `1234` |
| `sami2` | 5eC | `5EC-D10` | 5ᵉ année | 88 | `1234` |
| `zied10` | 5eC | `5EC-D10` | 5ᵉ année | 65 | `1234` |

### Youssef Mansour — youssef.mansour.4@fablio-demo.edu · La Cigale et la Fourmi

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `amira9` | 3eA | `3EA-D4` | 3ᵉ année | 58 | `1234` |
| `aymen2` | 3eA | `3EA-D4` | 3ᵉ année | 34 | `1234` |
| `chaima1` | 3eA | `3EA-D4` | 3ᵉ année | 47 | `1234` |
| `dorra5` | 3eA | `3EA-D4` | 3ᵉ année | 29 | `1234` |
| `ines7` | 3eA | `3EA-D4` | 3ᵉ année | 28 | `1234` |
| `kais4` | 3eA | `3EA-D4` | 3ᵉ année | 54 | `1234` |
| `nesrine3` | 3eA | `3EA-D4` | 3ᵉ année | 60 | `1234` |
| `nour10` | 3eA | `3EA-D4` | 3ᵉ année | 51 | `1234` |
| `tarek8` | 3eA | `3EA-D4` | 3ᵉ année | 49 | `1234` |
| `wassim6` | 3eA | `3EA-D4` | 3ᵉ année | 24 | `1234` |

## Comptes hors cohorte (présents dans la même base)

| Rôle | Identifiant | Secret | Classes | Élèves |
| --- | --- | --- | --- | --- |
| enseignant | `brute.my8tzsll@fablio.test` | mot de passe `demo1234` (réinitialisable par `npm run demo:reset`) | — | — |
| enseignant | `demo.enseignant@fablio.tn` | mot de passe `demo1234` (réinitialisable par `npm run demo:reset`) | 3EA-DEMO1, 3EB-DEMO2 | lina, maxmy8tzsll, nour, pbmy8tzsll, samy |
| enseignant | `prof.my8tzsll@fablio.test` | mot de passe `demo1234` (réinitialisable par `npm run demo:reset`) | — | — |

## Trois remarques utiles

1. **Un élève ne voit que la fable de SON enseignant.** Le cloisonnement est fait
   par `enseignant_id` côté requête : se tromper d'élève donne un catalogue vide,
   pas les données d'un voisin.
2. **La fable est affectée aux classes ciblées** (`fables.cible_code_ids`). Dans
   cette cohorte, toutes les classes de l'enseignant sont ciblées — un élève ne se
   retrouve jamais devant un parcours vide.
3. **Ces comptes sont supprimables en une commande** :
   `node scripts/seed-complet.mjs --supprimer`. Le compte de démonstration
   historique (`demo.enseignant@fablio.tn`) n'est pas touché.

## Si vous visez la base de production

La liste est identique (le générateur est **déterministe**), mais pour la vérifier
contre la base en ligne :

```bash
DATABASE_URL="postgresql://…@ep-…neon.tech/neondb?sslmode=require" \
  node scripts/liste-comptes.mjs
```

Le même dump est consultable dans la console Neon, ou dans l'application :
page enseignant → `/enseignant/codes` (codes de classes) et
`/enseignant/eleves` (listes d'élèves).
