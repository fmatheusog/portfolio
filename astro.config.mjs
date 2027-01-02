// Match the GitHub Pages mount point in development, build and preview.
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://fmatheusog.github.io',
  base: '/portfolio/',
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory' },
});
