# Comptes de démonstration — identifiants

> Généré par `node scripts/liste-comptes.mjs` le 2026-12-29 11:27 UTC, **à partir de la base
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
| 1 | Amina Belhadj | `amina.belhadj.1@fablio-demo.edu` | `demo1234` | CE2A, CE2B | 10 | La Cigale et la Fourmi |
| 2 | Fatma Zouari | `fatma.zouari.9@fablio-demo.edu` | `demo1234` | CM2A | 10 | La Laitière et le Pot au lait |
| 3 | Hedi Ben Salah | `hedi.ben-salah.6@fablio-demo.edu` | `demo1234` | CM2B | 10 | Le Loup et l'Agneau |
| 4 | Karim Trabelsi | `karim.trabelsi.2@fablio-demo.edu` | `demo1234` | CM1A | 10 | Le Corbeau et le Renard |
| 5 | Mehdi Ayari | `mehdi.ayari.8@fablio-demo.edu` | `demo1234` | CM1A, CM1B | 10 | La Fourmi et la Colombe |
| 6 | Nadia Khelifi | `nadia.khelifi.5@fablio-demo.edu` | `demo1234` | CM1B | 10 | La Grenouille et le Bœuf |
| 7 | Rania Jaziri | `rania.jaziri.7@fablio-demo.edu` | `demo1234` | CE2C | 10 | Le Petit Poisson et le Pêcheur |
| 8 | Salma Gharbi | `salma.gharbi.3@fablio-demo.edu` | `demo1234` | CM2A | 10 | Le Lièvre et la Tortue |
| 9 | Sami Bouazizi | `sami.bouazizi.10@fablio-demo.edu` | `demo1234` | CE2B, CM2C | 10 | Le Chêne et le Roseau |
| 10 | Youssef Mansour | `youssef.mansour.4@fablio-demo.edu` | `demo1234` | CE2A | 10 | Le Lion et le Rat |

## Codes de classe

| Enseignant | Étiquette | Code à saisir par l'élève | Actif |
| --- | --- | --- | --- |
| Amina Belhadj | CE2A | `CE2A-D1` | oui |
| Amina Belhadj | CE2B | `CE2B-D1` | oui |
| Fatma Zouari | CM2A | `CM2A-D9` | oui |
| Hedi Ben Salah | CM2B | `CM2B-D6` | oui |
| Karim Trabelsi | CM1A | `CM1A-D2` | oui |
| Mehdi Ayari | CM1A | `CM1A-D8` | oui |
| Mehdi Ayari | CM1B | `CM1B-D8` | oui |
| Nadia Khelifi | CM1B | `CM1B-D5` | oui |
| Rania Jaziri | CE2C | `CE2C-D7` | oui |
| Salma Gharbi | CM2A | `CM2A-D3` | oui |
| Sami Bouazizi | CE2B | `CE2B-D10` | oui |
| Sami Bouazizi | CM2C | `CM2C-D10` | oui |
| Youssef Mansour | CE2A | `CE2A-D4` | oui |

## Tous les élèves (100)

Code secret commun : `1234`

### Amina Belhadj — amina.belhadj.1@fablio-demo.edu · La Cigale et la Fourmi

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `adam7` | CE2A | `CE2A-D1` | CE2 | 7 | `1234` |
| `ali3` | CE2A | `CE2A-D1` | CE2 | 7 | `1234` |
| `khalil9` | CE2A | `CE2A-D1` | CE2 | 6 | `1234` |
| `nour1` | CE2A | `CE2A-D1` | CE2 | 4 | `1234` |
| `sami5` | CE2A | `CE2A-D1` | CE2 | 7 | `1234` |
| `lina6` | CE2B | `CE2B-D1` | CE2 | 6 | `1234` |
| `mariem8` | CE2B | `CE2B-D1` | CE2 | 7 | `1234` |
| `rania4` | CE2B | `CE2B-D1` | CE2 | 6 | `1234` |
| `sirine10` | CE2B | `CE2B-D1` | CE2 | 5 | `1234` |
| `yasmine2` | CE2B | `CE2B-D1` | CE2 | 5 | `1234` |

### Fatma Zouari — fatma.zouari.9@fablio-demo.edu · La Laitière et le Pot au lait

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `ali7` | CM2A | `CM2A-D9` | CM2 | 6 | `1234` |
| `amira4` | CM2A | `CM2A-D9` | CM2 | 6 | `1234` |
| `ines2` | CM2A | `CM2A-D9` | CM2 | 7 | `1234` |
| `lina10` | CM2A | `CM2A-D9` | CM2 | 7 | `1234` |
| `nour5` | CM2A | `CM2A-D9` | CM2 | 8 | `1234` |
| `rania8` | CM2A | `CM2A-D9` | CM2 | 6 | `1234` |
| `sami9` | CM2A | `CM2A-D9` | CM2 | 8 | `1234` |
| `tarek3` | CM2A | `CM2A-D9` | CM2 | 6 | `1234` |
| `wassim1` | CM2A | `CM2A-D9` | CM2 | 8 | `1234` |
| `yasmine6` | CM2A | `CM2A-D9` | CM2 | 8 | `1234` |

### Hedi Ben Salah — hedi.ben-salah.6@fablio-demo.edu · Le Loup et l'Agneau

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `adam2` | CM2B | `CM2B-D6` | CM2 | 7 | `1234` |
| `amal7` | CM2B | `CM2B-D6` | CM2 | 5 | `1234` |
| `anis10` | CM2B | `CM2B-D6` | CM2 | 7 | `1234` |
| `hela9` | CM2B | `CM2B-D6` | CM2 | 7 | `1234` |
| `ilyes6` | CM2B | `CM2B-D6` | CM2 | 7 | `1234` |
| `khalil4` | CM2B | `CM2B-D6` | CM2 | 8 | `1234` |
| `lina1` | CM2B | `CM2B-D6` | CM2 | 8 | `1234` |
| `mariem3` | CM2B | `CM2B-D6` | CM2 | 7 | `1234` |
| `sirine5` | CM2B | `CM2B-D6` | CM2 | 8 | `1234` |
| `zied8` | CM2B | `CM2B-D6` | CM2 | 6 | `1234` |

### Karim Trabelsi — karim.trabelsi.2@fablio-demo.edu · Le Corbeau et le Renard

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `amal5` | CM1A | `CM1A-D2` | CM1 | 7 | `1234` |
| `anis8` | CM1A | `CM1A-D2` | CM1 | 6 | `1234` |
| `bilel10` | CM1A | `CM1A-D2` | CM1 | 7 | `1234` |
| `hela7` | CM1A | `CM1A-D2` | CM1 | 5 | `1234` |
| `ilyes4` | CM1A | `CM1A-D2` | CM1 | 8 | `1234` |
| `khalil2` | CM1A | `CM1A-D2` | CM1 | 7 | `1234` |
| `mariem1` | CM1A | `CM1A-D2` | CM1 | 5 | `1234` |
| `salma9` | CM1A | `CM1A-D2` | CM1 | 4 | `1234` |
| `sirine3` | CM1A | `CM1A-D2` | CM1 | 4 | `1234` |
| `zied6` | CM1A | `CM1A-D2` | CM1 | 5 | `1234` |

### Mehdi Ayari — mehdi.ayari.8@fablio-demo.edu · La Fourmi et la Colombe

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `chaima3` | CM1A | `CM1A-D8` | CM1 | 6 | `1234` |
| `dorra7` | CM1A | `CM1A-D8` | CM1 | 6 | `1234` |
| `ines9` | CM1A | `CM1A-D8` | CM1 | 6 | `1234` |
| `nesrine5` | CM1A | `CM1A-D8` | CM1 | 8 | `1234` |
| `yara1` | CM1A | `CM1A-D8` | CM1 | 7 | `1234` |
| `aymen4` | CM1B | `CM1B-D8` | CM1 | 6 | `1234` |
| `kais6` | CM1B | `CM1B-D8` | CM1 | 6 | `1234` |
| `rayan2` | CM1B | `CM1B-D8` | CM1 | 5 | `1234` |
| `tarek10` | CM1B | `CM1B-D8` | CM1 | 7 | `1234` |
| `wassim8` | CM1B | `CM1B-D8` | CM1 | 6 | `1234` |

### Nadia Khelifi — nadia.khelifi.5@fablio-demo.edu · La Grenouille et le Bœuf

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `adam9` | CM1B | `CM1B-D5` | CM1 | 7 | `1234` |
| `ali5` | CM1B | `CM1B-D5` | CM1 | 5 | `1234` |
| `amira2` | CM1B | `CM1B-D5` | CM1 | 8 | `1234` |
| `lina8` | CM1B | `CM1B-D5` | CM1 | 8 | `1234` |
| `mariem10` | CM1B | `CM1B-D5` | CM1 | 8 | `1234` |
| `nour3` | CM1B | `CM1B-D5` | CM1 | 6 | `1234` |
| `rania6` | CM1B | `CM1B-D5` | CM1 | 8 | `1234` |
| `sami7` | CM1B | `CM1B-D5` | CM1 | 6 | `1234` |
| `tarek1` | CM1B | `CM1B-D5` | CM1 | 6 | `1234` |
| `yasmine4` | CM1B | `CM1B-D5` | CM1 | 7 | `1234` |

### Rania Jaziri — rania.jaziri.7@fablio-demo.edu · Le Petit Poisson et le Pêcheur

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `anis3` | CE2C | `CE2C-D7` | CE2 | 6 | `1234` |
| `bilel5` | CE2C | `CE2C-D7` | CE2 | 7 | `1234` |
| `chaima10` | CE2C | `CE2C-D7` | CE2 | 7 | `1234` |
| `hela2` | CE2C | `CE2C-D7` | CE2 | 6 | `1234` |
| `mohamed7` | CE2C | `CE2C-D7` | CE2 | 7 | `1234` |
| `rania6` | CE2C | `CE2C-D7` | CE2 | 6 | `1234` |
| `rayan9` | CE2C | `CE2C-D7` | CE2 | 7 | `1234` |
| `salma4` | CE2C | `CE2C-D7` | CE2 | 8 | `1234` |
| `yara8` | CE2C | `CE2C-D7` | CE2 | 6 | `1234` |
| `zied1` | CE2C | `CE2C-D7` | CE2 | 7 | `1234` |

### Salma Gharbi — salma.gharbi.3@fablio-demo.edu · Le Lièvre et la Tortue

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `anis1` | CM2A | `CM2A-D3` | CM2 | 7 | `1234` |
| `aymen9` | CM2A | `CM2A-D3` | CM2 | 6 | `1234` |
| `bilel3` | CM2A | `CM2A-D3` | CM2 | 5 | `1234` |
| `chaima8` | CM2A | `CM2A-D3` | CM2 | 5 | `1234` |
| `mohamed5` | CM2A | `CM2A-D3` | CM2 | 6 | `1234` |
| `nesrine10` | CM2A | `CM2A-D3` | CM2 | 7 | `1234` |
| `rania4` | CM2A | `CM2A-D3` | CM2 | 6 | `1234` |
| `rayan7` | CM2A | `CM2A-D3` | CM2 | 5 | `1234` |
| `salma2` | CM2A | `CM2A-D3` | CM2 | 5 | `1234` |
| `yara6` | CM2A | `CM2A-D3` | CM2 | 6 | `1234` |

### Sami Bouazizi — sami.bouazizi.10@fablio-demo.edu · Le Chêne et le Roseau

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `amal9` | CE2B | `CE2B-D10` | CE2 | 8 | `1234` |
| `lina3` | CE2B | `CE2B-D10` | CE2 | 8 | `1234` |
| `mariem5` | CE2B | `CE2B-D10` | CE2 | 6 | `1234` |
| `rania1` | CE2B | `CE2B-D10` | CE2 | 7 | `1234` |
| `sirine7` | CE2B | `CE2B-D10` | CE2 | 6 | `1234` |
| `adam4` | CM2C | `CM2C-D10` | CM2 | 6 | `1234` |
| `ilyes8` | CM2C | `CM2C-D10` | CM2 | 5 | `1234` |
| `khalil6` | CM2C | `CM2C-D10` | CM2 | 6 | `1234` |
| `sami2` | CM2C | `CM2C-D10` | CM2 | 6 | `1234` |
| `zied10` | CM2C | `CM2C-D10` | CM2 | 8 | `1234` |

### Youssef Mansour — youssef.mansour.4@fablio-demo.edu · Le Lion et le Rat

| Pseudo | Classe | Code de classe | Niveau | Tentatives | Code secret |
| --- | --- | --- | --- | --- | --- |
| `amira9` | CE2A | `CE2A-D4` | CE2 | 8 | `1234` |
| `aymen2` | CE2A | `CE2A-D4` | CE2 | 5 | `1234` |
| `chaima1` | CE2A | `CE2A-D4` | CE2 | 5 | `1234` |
| `dorra5` | CE2A | `CE2A-D4` | CE2 | 6 | `1234` |
| `ines7` | CE2A | `CE2A-D4` | CE2 | 6 | `1234` |
| `kais4` | CE2A | `CE2A-D4` | CE2 | 6 | `1234` |
| `nesrine3` | CE2A | `CE2A-D4` | CE2 | 6 | `1234` |
| `nour10` | CE2A | `CE2A-D4` | CE2 | 5 | `1234` |
| `tarek8` | CE2A | `CE2A-D4` | CE2 | 6 | `1234` |
| `wassim6` | CE2A | `CE2A-D4` | CE2 | 8 | `1234` |

## Comptes hors cohorte (présents dans la même base)

| Rôle | Identifiant | Secret | Classes | Élèves |
| --- | --- | --- | --- | --- |
| enseignant | `demo.enseignant@fablio.tn` | mot de passe `demo1234` (réinitialisable par `npm run demo:reset`) | CE2A-DEMO1, CE2B-DEMO2 | lina, nour, samy |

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
