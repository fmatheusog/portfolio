// Check the Astro templates and the JavaScript and TypeScript used by the build.
import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores(['.astro/', 'dist/']),
  {
    files: ['**/*.{mjs,ts}'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
  },
  ...astro.configs.recommended,
]);
