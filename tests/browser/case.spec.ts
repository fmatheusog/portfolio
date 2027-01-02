// Exercise deep links, real captures and equivalent locale navigation against the production build.
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const base = '/portfolio/';
const suffix = 'projects/finance-copilot/';

test('opens the localized case from home and switches locale without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(`${base}en/`);
    await page.getByRole('link', { name: 'Read the case study' }).click();
    await expect(page).toHaveURL(`${base}en/${suffix}`);
    await page.getByRole('link', { name: 'Português (Brasil)' }).click();
    await expect(page).toHaveURL(`${base}pt-br/${suffix}`);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await page.getByRole('link', { name: 'Voltar ao portfólio' }).click();
    await expect(page).toHaveURL(`${base}pt-br/`);
  } finally {
    await context.close();
  }
});

test('keeps an explicit case locale when a saved locale differs', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio-locale', 'pt-br'));
  await page.goto(`${base}en/${suffix}`);
  await expect(page).toHaveURL(`${base}en/${suffix}`);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

// Each rendered variant checks the theme, image loading, reflow and WCAG axe rules.
for (const locale of ['en', 'pt-br']) {
  for (const theme of ['light', 'dark'] as const) {
    for (const width of [360, 768, 1440]) {
      test(`${locale} Finance case fits and passes axe in ${theme} at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 980 });
        await page.emulateMedia({ colorScheme: theme });
        await page.goto(`${base}${locale}/${suffix}`);
        await expect(page.getByRole('heading', { name: 'Finance Copilot', level: 1 })).toBeVisible();
        await page.locator('figure img').evaluate(async (image: HTMLImageElement) => {
          await document.fonts.ready;
          await image.decode();
        });
        await expect(page.locator('html')).toHaveCSS('color-scheme', theme);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
      });
    }
  }
}
