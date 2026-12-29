/**
 * Niveaux scolaires — copie conforme de `src/lib/niveaux.ts`, en JavaScript pur,
 * pour les scripts de préparation des données et de recette.
 *
 * ⚠ Les deux fichiers doivent rester d'accord. `scripts/verifier-cohorte.mjs`
 * contrôle que les jetons déclarés ici et dans le module TypeScript sont identiques,
 * dans le même ordre, et que les alias le sont aussi.
 *
 * Correspondance assumée (et annoncée dans le mémoire, chapitre 1 § 1.5) :
 *   CE2 ≈ 3ᵉ année de l'enseignement de base · CM1 ≈ 4ᵉ · CM2 ≈ 5ᵉ
 */

export const NIVEAUX = [
  {
    code: "3e",
    annee: 3,
    libelle: "3ᵉ année",
    libelleOfficiel: "3ᵉ année de l'enseignement de base",
    age: "8-9 ans",
    alias: ["CE2", "3ème", "3eme", "3e"],
  },
  {
    code: "4e",
    annee: 4,
    libelle: "4ᵉ année",
    libelleOfficiel: "4ᵉ année de l'enseignement de base",
    age: "9-10 ans",
    alias: ["CM1", "4ème", "4eme", "4e"],
  },
  {
    code: "5e",
    annee: 5,
    libelle: "5ᵉ année",
    libelleOfficiel: "5ᵉ année de l'enseignement de base",
    age: "10-11 ans",
    alias: ["CM2", "5ème", "5eme", "5e"],
  },
];

export const CODES_NIVEAUX = NIVEAUX.map((n) => n.code);
const PAR_CODE = new Map(NIVEAUX.map((n) => [n.code, n]));
const PAR_ALIAS = new Map();
for (const niveau of NIVEAUX) {
  PAR_ALIAS.set(niveau.code.toLowerCase(), niveau);
  for (const alias of niveau.alias) PAR_ALIAS.set(alias.toLowerCase(), niveau);
}

export function niveauDepuisJeton(valeur) {
  if (!valeur) return null;
  return PAR_ALIAS.get(String(valeur).trim().toLowerCase()) ?? null;
}

export function niveauDepuisEtiquette(etiquette) {
  const direct = niveauDepuisJeton(etiquette);
  if (direct) return direct;
  if (!etiquette) return null;
  // Pas de frontière de mot : « 3eA » n'en offre aucune après le « e ».
  const annee = String(etiquette).match(/^\s*(\d)/);
  if (annee) return PAR_CODE.get(`${annee[1]}e`) ?? null;
  for (const niveau of NIVEAUX) {
    if (
      niveau.alias.some((alias) =>
        String(etiquette).trim().toUpperCase().startsWith(alias.toUpperCase())
      )
    )
      return niveau;
  }
  return null;
}

/** Jeton canonique (« 3e ») depuis une étiquette de classe, ou « — ». */
export function codeNiveau(etiquette) {
  return niveauDepuisEtiquette(etiquette)?.code ?? "—";
}

export function libelleNiveau(etiquette, variante = "court") {
  const niveau = niveauDepuisEtiquette(etiquette);
  if (!niveau) return "—";
  return variante === "officiel" ? niveau.libelleOfficiel : niveau.libelle;
}

/**
 * Expression SQL qui remplace l'ancienne dérivation `left(etiquette, 3)` : elle
 * reconnaît les jetons nouveaux comme les hérités, et renvoie le jeton canonique.
 * À employer dans tout agrégat par niveau.
 */
export const SQL_NIVEAU = `coalesce(
  substring(c.etiquette from '(CE2|CM1|CM2|[0-9]e|3ème|4ème|5ème)'),
  substring(c.etiquette from '^([0-9])e?[A-Z]?'),
  '—'
)`;

/** Mappe un jeton SQL (éventuellement hérité) vers le jeton canonique. */
export function canoniseDepuisSQL(valeurSQL) {
  return codeNiveau(valeurSQL);
}
