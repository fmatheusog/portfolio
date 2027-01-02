// Check the emitted HTML against the public route contract rather than the source registry.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { URL } from 'node:url';
import { runInNewContext } from 'node:vm';

const site = 'https://fmatheusog.github.io/portfolio/';
const routes = [
  { slug: '', language: 'en', title: 'Felipe Mori', links: { '/portfolio/en/': 'en', '/portfolio/pt-br/': 'pt-BR' } },
  { slug: 'en/', language: 'en', title: 'Portfolio', links: { '/portfolio/pt-br/': 'pt-BR' } },
  { slug: 'pt-br/', language: 'pt-BR', title: 'Portfólio', links: { '/portfolio/en/': 'en' } },
];

for (const route of routes) {
  test(`build emits standalone HTML at /portfolio/${route.slug}`, async () => {
    const html = await readFile(new URL(`../dist/${route.slug}index.html`, import.meta.url), 'utf8');

    assert.match(html, /^<!doctype html>/i);
    assert.equal(html.match(/<html\b[^>]*\slang="([^"]+)"/)?.[1], route.language);
    assert.equal(html.match(/<h1\b[^>]*>([^<]+)<\/h1>/)?.[1], route.title);
    assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], `${site}${route.slug}`);

    // Plain anchors keep language navigation available when scripts are disabled.
    const links = Array.from(html.matchAll(/<a\b[^>]*>/g), ([anchor]) => anchor);
    for (const [href, language] of Object.entries(route.links)) {
      const switches = links.filter((anchor) => anchor.includes(`href="${href}"`) && anchor.includes(`lang="${language}"`));
      assert.equal(switches.length, 1, `Expected one ${language} language link to ${href}`);
      assert.match(switches[0], /data-locale=/);
    }
    if (route.slug) assert.doesNotMatch(html, /<script\b[^>]*data-locale-redirect/);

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

test('root redirects to a saved locale, browser locale or English in that order', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
  const redirect = html.match(/<script\b[^>]*data-locale-redirect[^>]*>([\s\S]+?)<\/script>/)?.[1];
  assert.ok(redirect);
  const links = Array.from(html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*data-locale="([^"]+)"/g),
    ([, href, locale]) => ({ href, dataset: { locale } }));

  for (const { saved, languages, language, blocked, expected } of [
    { saved: 'en', languages: ['pt-BR'], expected: 'en' },
    { saved: 'pt-br', languages: ['en-US'], expected: 'pt-br' },
    { saved: 'es', languages: ['es-ES', 'pt-PT', 'en'], expected: 'pt-br' },
    { languages: ['es-ES', 'en-GB', 'pt-BR'], expected: 'en' },
    { languages: ['es-ES'], expected: 'en' },
    { languages: [], language: 'pt', expected: 'pt-br' },
    { languages: ['pt-BR'], blocked: true, expected: 'pt-br' },
  ]) {
    const destinations = [];
    runInNewContext(redirect, {
      document: { querySelectorAll: () => links },
      localStorage: {
        getItem(key) {
          assert.equal(key, 'portfolio-locale');
          if (blocked) throw new Error('Storage disabled');
          return saved;
        },
      },
      navigator: { languages, language },
      location: { replace: (href) => destinations.push(href) },
    });
    assert.deepEqual(destinations, [`/portfolio/${expected}/`]);
  }
});
