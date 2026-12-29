import { NextResponse } from "next/server";
import { db } from "@/db";
import { fables } from "@/db/schema";
import { enseignantConnecte, erreurJson, lireCorps } from "@/lib/api";
import { fablesDeEnseignant } from "@/lib/queries";
import { validerChampsFable } from "@/lib/validation";

// GET /api/enseignant/fables
export async function GET() {
  const auth = await enseignantConnecte();
  if ("echec" in auth) return auth.echec;
  return NextResponse.json({
    fables: await fablesDeEnseignant(auth.enseignant.id),
  });
}

// POST /api/enseignant/fables — création d'une fable
export async function POST(req: Request) {
  const auth = await enseignantConnecte();
  if ("echec" in auth) return auth.echec;

  const corps = await lireCorps(req);
  if (!corps) return erreurJson("Requête invalide.");
  const resultat = validerChampsFable(corps);
  if (!resultat.ok) return erreurJson(resultat.erreur);

  // ANOMALIE CORRIGÉE (revue du 15/10) : `resultat.donnees` contient `publie`,
  // donc un POST {"publie": true} créait une fable **déjà publiée** en
  // contournant `validerFablePourPublication` — la bascule `PUT`, elle, valide
  // le parcours. Une fable neuve n'a ni bloc ni exercice : elle devenait
  // visible des élèves sous forme de parcours vide.
  // Règle rétablie : la création produit TOUJOURS un brouillon ; publier passe
  // par la bascule validée. L'interface est déjà dans ce cas (formulaire-fable
  // initialise `publie` à false pour une fable neuve) — aucun changement d'UI.
  const [cree] = await db
    .insert(fables)
    .values({
      enseignantId: auth.enseignant.id,
      ...resultat.donnees,
      publie: false,
    })
    .returning();
  return NextResponse.json({ ok: true, fable: cree });
}
