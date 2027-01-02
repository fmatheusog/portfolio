// Check the emitted HTML against the public route contract rather than the source registry.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { URL } from 'node:url';
import { runInNewContext } from 'node:vm';

const site = 'https://fmatheusog.github.io/portfolio/';
const routes = [
  { slug: '', language: 'en', links: { '/portfolio/en/': 'en', '/portfolio/pt-br/': 'pt-BR' } },
  { slug: 'en/', language: 'en', links: { '/portfolio/pt-br/': 'pt-BR' } },
  { slug: 'pt-br/', language: 'pt-BR', links: { '/portfolio/en/': 'en' } },
];

const dist = new URL('../dist/', import.meta.url);
const readRoute = (slug) => readFile(new URL(`${slug}index.html`, dist), 'utf8');

for (const route of routes) {
  test(`build emits standalone HTML at /portfolio/${route.slug}`, async () => {
    const html = await readRoute(route.slug);

    assert.match(html, /^<!doctype html>/i);
    assert.equal(html.match(/<html\b[^>]*\slang="([^"]+)"/)?.[1], route.language);
    assert.match(html, /<h1\b[^>]*>Felipe Mori<\/h1>/);
    assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], `${site}${route.slug}`);
    assert.match(html, /<a\b[^>]*href="#main"[^>]*>/);
    assert.match(html, /<main\b[^>]*id="main"[^>]*>/);

    // Plain anchors keep language navigation available when scripts are disabled.
    const links = Array.from(html.matchAll(/<a\b[^>]*>/g), ([anchor]) => anchor);
    for (const [href, language] of Object.entries(route.links)) {
      const switches = links.filter((anchor) => anchor.includes(`href="${href}"`) && anchor.includes(`lang="${language}"`));
      assert.equal(switches.length, 1, `Expected one ${language} language link to ${href}`);
      assert.match(switches[0], /data-locale=/);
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

    if (route.slug) {
      assert.doesNotMatch(html, /<script\b[^>]*data-locale-redirect/);
      assert.match(html, /aria-current="true"/);
      assert.match(html, /<button\b[^>]*type="button"[^>]*data-theme-toggle[^>]*hidden/);
      assert.match(html, /<h2\b[^>]*>Finance Copilot<\/h2>/);
      assert.ok(html.includes('https://fmatheusog.github.io/finance-copilot/'));
      assert.ok(html.includes('https://github.com/fmatheusog/finance-copilot/releases/tag/v1.0.0'));
      assert.ok(html.includes(`href="/portfolio/${route.slug}projects/finance-copilot/"`));
      const recording = route.language === 'en' ? 'aurora-revenue-may' : 'aurora-best-month';
      assert.ok(html.includes(`/packages/evals/demo/answers/${recording}.json`));
      const image = html.match(/<img\b[^>]*src="\/portfolio\/([^"]+\.webp)"[^>]*>/);
      assert.ok(image, 'Expected an optimized capture served under the Pages base');
      assert.match(image[0], /alt="[^"]+"/);
      assert.ok((await readFile(new URL(image[1], dist))).length > 0);
    }
  });
}

// A complete case pair ships with working local routes and the same release evidence in both locales.
for (const [slug, language, alternate, p95] of [
  ['en', 'en', 'pt-br', '28.5'],
  ['pt-br', 'pt-BR', 'en', '28,5'],
]) {
  test(`build emits the Finance case and its evidence in ${language}`, async () => {
    const suffix = 'projects/finance-copilot/';
    const html = await readRoute(`${slug}/${suffix}`);
    assert.match(html, new RegExp(`<html[^>]*lang="${language}"`));
    assert.match(html, /<h1\b[^>]*>Finance Copilot<\/h1>/);
    assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], `${site}${slug}/${suffix}`);
    for (const [hreflang, locale] of [['en', 'en'], ['pt-BR', 'pt-br'], ['x-default', 'en']]) {
      assert.ok(html.includes(`rel="alternate" hreflang="${hreflang}" href="${site}${locale}/${suffix}"`));
    }
    assert.ok(html.includes(`href="/portfolio/${alternate}/${suffix}"`));
    assert.ok(html.includes(`href="/portfolio/${slug}/"`));
    assert.doesNotMatch(html, /<script\b[^>]*data-locale-redirect/);

    for (const section of ['decisions', 'results', 'next', 'sources']) {
      assert.match(html, new RegExp(`<h2[^>]*id="${section}"[^>]*>[^<]+</h2>`));
    }
    for (const value of ['89/90', '30/30', `${p95} ms`]) assert.ok(html.includes(`>${value}</dd>`));

    const releaseRevision = '4f2d3ac239c4517a193abfaa30a4128ef44dd8a8';
    for (const source of [
      'docs/adr/0004-metric-catalog.md', 'docs/adr/0010-number-references.md', 'docs/adr/0009-store-session.md',
      'packages/metrics/src/isolation.db.test.ts', 'packages/evals/reports/cdc2020c0b6d',
      'docs/performance.md', 'docs/evaluation.md',
    ]) {
      assert.ok(html.includes(`/${releaseRevision}/${source}`));
    }
    assert.ok(html.includes('href="https://fmatheusog.github.io/finance-copilot/"'));
    assert.ok(html.includes('/releases/tag/v1.0.0'));
    const image = html.match(/<img\b[^>]*src="\/portfolio\/([^"]+\.webp)"[^>]*alt="[^"]+"[^>]*>/);
    assert.ok(image, 'Expected the case capture and alternative text');
    assert.ok((await readFile(new URL(image[1], dist))).length > 0);
  });
}

test('root redirects to a saved locale, browser locale or English in that order', async () => {
  const html = await readRoute('');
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
