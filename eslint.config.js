import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores(["dist", "test-results", "playwright-report"]),
  js.configs.recommended,
  tseslint.configs.strict,
  { rules: { "@typescript-eslint/no-unused-vars": ["error", { ignoreRestSiblings: true }] } },
  { files: ["src/**/*.ts"], languageOptions: { globals: globals.browser } },
  { files: ["testes/**/*.ts", "scripts/**/*.js", "*.config.*"], languageOptions: { globals: globals.node } },
]);
