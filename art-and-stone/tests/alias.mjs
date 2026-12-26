// Pour `npm test` sans dépendance : résout l'alias « @/… » de tsconfig.json vers la racine du projet (fichiers .ts).
import { registerHooks } from "node:module";
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const racine = new URL("../", import.meta.url);
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const base = fileURLToPath(new URL(specifier.slice(2), racine));
      for (const fichier of [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`]) {
        if (existsSync(fichier) && !fichier.endsWith("/")) return nextResolve(pathToFileURL(fichier).href, context);
      }
    }
    return nextResolve(specifier, context);
  },
});
