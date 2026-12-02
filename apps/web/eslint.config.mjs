// ESLint 9 (configuration « flat ») avec la configuration officielle de Next.js 15, comme la génère create-next-app.
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

export default [...compat.extends("next/core-web-vitals", "next/typescript"), { ignores: [".next/**", "out/**", "next-env.d.ts"] }];
