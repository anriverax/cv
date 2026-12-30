import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

// El formato lo decide Prettier; aqui solo quedan reglas que detectan errores.
export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  prettier,
  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } },
    rules: {
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-misused-promises": ["error", { checksVoidReturn: false }],
      "no-duplicate-imports": "error",
      "no-else-return": "warn",
      "prefer-template": "error",
      // Los cambios de idioma y el CV usan enlaces normales para que actue el proxy de idiomas.
      "@next/next/no-html-link-for-pages": "off"
    }
  },
  globalIgnores([".next/**", "next-env.d.ts"])
]);
