// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Saída buildada do Storybook (não lintar JS minificado)
    "storybook-static/**",
  ]),
  {
    rules: {
      // Regra experimental do React Compiler. Dispara em carregamento de dados
      // no mount (padrão legítimo aqui: ler token/buscar board ao montar).
      // Mantemos como aviso para não quebrar o CI por um padrão idiomático.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
  ...storybook.configs["flat/recommended"]
]);

export default eslintConfig;
