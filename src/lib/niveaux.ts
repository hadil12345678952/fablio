/**
 * Niveaux scolaires — source unique du vrai pour l'application.
 *
 * Décision de cadrage (chapitre 1, § 1.5 ; chapitre 4, § 4.2) : le terrain visé
 * est tunisien, où l'on parle d'« année de l'enseignement de base », et non de
 * CE2 / CM1 / CM2. Les niveaux de la maquette sont donc nommés 3ᵉ, 4ᵉ et 5ᵉ année.
 *
 * La correspondance retenue, qui n'est pas une identité :
 *
 *   CE2 (8-9 ans, France) ≈ 3ᵉ année de base (8 ans, Tunisie)
 *   CM1 (9-10 ans)        ≈ 4ᵉ année
 *   CM2 (10-11 ans)       ≈ 5ᵉ année
 *
 * Elle est approximative pour deux raisons, que le mémoire doit énoncer plutôt que
 * de les masquer : l'âge d'entrée dans le français n'est pas le même (le français
 * commence en 2ᵉ année à sept ans, à raison de deux heures par semaine), et les
 * attendus de lecture ne sont pas ceux du programme français.
 *
 * Les anciens noms restent reconnus (`alias`), parce que des données de démonstration
 * et des documents antérieurs les portent.
 *
 * ⚠ `scripts/niveaux.mjs` doit rester conforme à ce fichier : la cohérence est
 * contrôlée par `scripts/verifier-cohorte.mjs`.
 */

export type CodeNiveau = "3e" | "4e" | "5e";

export interface Niveau {
  /** Jeton compact, utilisé dans les étiquettes de classe (« 3eA ») et les exports. */
  code: CodeNiveau;
  /** Rang dans l'enseignement de base tunisien. */
  annee: number;
  /** Libellé à afficher. */
  libelle: string;
  /** Libellé officiel long, pour les documents. */
  libelleOfficiel: string;
  /** Ages scolarisés typiques. */
  age: string;
  /** Noms de l'ancien système (français), acceptés en entrée. */
  alias: string[];
  /** Ce que le programme attend en lecture à ce niveau, en une ligne. */
  attendu: string;
}

export const NIVEAUX: readonly Niveau[] = [
  {
    code: "3e",
    annee: 3,
    libelle: "3ᵉ année",
    libelleOfficiel: "3ᵉ année de l'enseignement de base",
    age: "8-9 ans",
    alias: ["CE2", "3ème", "3eme", "3e"],
    attendu:
      "Première année de lecture autonome en français : déchiffrage, phrases courtes, " +
      "repérage d'informations explicites.",
  },
  {
    code: "4e",
    annee: 4,
    libelle: "4ᵉ année",
    libelleOfficiel: "4ᵉ année de l'enseignement de base",
    age: "9-10 ans",
    alias: ["CM1", "4ème", "4eme", "4e"],
    attendu:
      "Récit court compris dans sa suite d'événements ; premières inférences, " +
      "reprise des liaisons entre phrases.",
  },
  {
    code: "5e",
    annee: 5,
    libelle: "5ᵉ année",
    libelleOfficiel: "5ᵉ année de l'enseignement de base",
    age: "10-11 ans",
    alias: ["CM2", "5ème", "5eme", "5e"],
    attendu:
      "Implicites et point de vue des personnages ; morale à second sens ; " +
      "justification par le texte.",
  },
] as const;

const PAR_CODE = new Map<string, Niveau>(NIVEAUX.map((n) => [n.code, n]));

const PAR_ALIAS = new Map<string, Niveau>();
for (const niveau of NIVEAUX) {
  PAR_ALIAS.set(niveau.code.toLowerCase(), niveau);
  for (const alias of niveau.alias) PAR_ALIAS.set(alias.toLowerCase(), niveau);
}

/** Reconnaît un niveau depuis un jeton (« 3e », « CE2 »), quelle que soit la casse. */
export function niveauDepuisJeton(valeur: string | null | undefined): Niveau | null {
  if (!valeur) return null;
  const propre = valeur.trim().toLowerCase();
  return PAR_ALIAS.get(propre) ?? null;
}

/**
 * Reconnaît un niveau depuis une étiquette de classe (« 3eA », « CE2 · Groupe B »,
 * « 3ème année »). L'ancienne dérivation par `left(etiquette, 3)` est abandonnée :
 * elle cassait dès que l'étiquette changeait de longueur.
 */
export function niveauDepuisEtiquette(etiquette: string | null | undefined): Niveau | null {
  const direct = niveauDepuisJeton(etiquette ?? undefined);
  if (direct) return direct;
  if (!etiquette) return null;
  // « 3eA », « 3EA-X7K2Q », « 3ème année », « 3 année », « 3 » — la frontière de mot
  // est volontairement absente : « 3eA » n'en possède aucune après le « e ».
  const annee = etiquette.match(/^\s*(\d)/);
  if (annee) return PAR_CODE.get(`${annee[1]}e`) ?? null;
  // Alias en tête d'étiquette : « CE2 · Groupe A »
  for (const niveau of NIVEAUX) {
    if (niveau.alias.some((alias) => etiquette.trim().toUpperCase().startsWith(alias.toUpperCase())))
      return niveau;
  }
  return null;
}

/** Libellé à afficher, ou « — » si le niveau n'est pas identifiable. */
export function libelleNiveau(
  valeur: string | null | undefined,
  variante: "court" | "officiel" = "court"
): string {
  const niveau = niveauDepuisEtiquette(valeur);
  if (!niveau) return "—";
  return variante === "officiel" ? niveau.libelleOfficiel : niveau.libelle;
}

/** Mentions prêtes pour la interface et les métadonnées. */
export const MENTION_NIVEAUX = "3ᵉ, 4ᵉ, 5ᵉ année";
export const MENTION_NIVEAUX_LONGUE = "3ᵉ, 4ᵉ et 5ᵉ année de l'enseignement de base";

/** Jetons, dans l'ordre — pour les filtres et les itérations. */
export const CODES_NIVEAUX: readonly CodeNiveau[] = NIVEAUX.map((n) => n.code);
