// Charge les VALIDATEURS RÉELS de l'application (TypeScript) dans Node.
//   Plutôt que de recopier les règles — copie qui dérive dès qu'on modifie le
//   moteur — on bundle les modules sources avec esbuild (déjà dépendance du
//   projet) et on les importe. Les deux modules traversés sont « purs » :
//   aucune dépendance à la base, à next/* ou à server-only.
//
//   src/lib/blocs/validation.ts → validerContenuBloc
//   src/lib/exercices.ts        → validerPayload, TYPES_EXERCICES
import path from "node:path";
import url from "node:url";
import esbuild from "esbuild";

const racine = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");

const ENTREE = `
export { validerContenuBloc } from "./src/lib/blocs/validation";
export { validerPayload, TYPES_EXERCICES } from "./src/lib/exercices";
`;

let cache = null;

/** @returns {Promise<{validerContenuBloc: Function, validerPayload: Function, TYPES_EXERCICES: string[]}>} */
export async function chargerContrat() {
  if (cache) return cache;
  const resultat = await esbuild.build({
    stdin: { contents: ENTREE, resolveDir: racine, loader: "ts", sourcefile: "contrat.ts" },
    bundle: true,
    format: "esm",
    platform: "neutral",
    target: "es2022",
    write: false,
    alias: { "@": path.join(racine, "src") },
    logLevel: "silent",
  });
  const code = resultat.outputFiles[0].text;
  cache = await import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);
  return cache;
}
