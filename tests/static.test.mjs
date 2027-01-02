// Check the emitted HTML against the public route contract rather than the source registry.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { URL } from 'node:url';

const site = 'https://fmatheusog.github.io/portfolio/';
const routes = [
  { slug: '', language: 'en', links: ['/portfolio/en/', '/portfolio/pt-br/'] },
  { slug: 'en/', language: 'en', links: ['/portfolio/pt-br/'] },
  { slug: 'pt-br/', language: 'pt-BR', links: ['/portfolio/en/'] },
];

for (const route of routes) {
  test(`build emits standalone HTML at /portfolio/${route.slug}`, async () => {
    const html = await readFile(new URL(`../dist/${route.slug}index.html`, import.meta.url), 'utf8');

    assert.match(html, /^<!doctype html>/i);
    assert.equal(html.match(/<html\b[^>]*\slang="([^"]+)"/)?.[1], route.language);
    assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], `${site}${route.slug}`);

    // Plain anchors keep language navigation available when scripts are disabled.
    const links = Array.from(html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g), ([, href]) => href);
    for (const href of route.links) {
      assert.ok(links.includes(href), `Expected a language link to ${href}`);
    }

    const alternates = Array.from(
      html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g),
      ([, language, href]) => [language, href],
    );
    assert.deepEqual(Object.fromEntries(alternates), {
      en: `${site}en/`,
      'pt-BR': `${site}pt-br/`,
      'x-default': site,
    });
  });
}
