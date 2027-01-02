// Cover localized navigation and the rendered home under the deployed base.
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const base = '/portfolio/';

test('saves an explicit locale, but always respects a direct locale URL', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, locale: 'pt-PT' });
  try {
    const page = await context.newPage();
    await page.goto(base);
    await expect(page).toHaveURL(`${base}pt-br/`);
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('main')).toBeFocused();
    await page.getByRole('link', { name: 'English', exact: true }).click();
    await expect(page).toHaveURL(`${base}en/`);
    await page.goto(base);
    await expect(page).toHaveURL(`${base}en/`);
    await page.goto(`${base}pt-br/`);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  } finally {
    await context.close();
  }
});

test('allows no-script locale navigation and hides the inactive theme control', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, colorScheme: 'dark' });
  try {
    const page = await context.newPage();
    await page.goto(base);
    await expect(page).toHaveURL(base);
    await page.getByRole('link', { name: 'Português (Brasil)' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await page.getByRole('link', { name: 'English', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('button', { name: 'Dark mode' })).toBeHidden();
    await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
  } finally {
    await context.close();
  }
});

test('supports theme changes when preference storage is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Storage blocked', 'SecurityError'); },
    });
  });
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto(`${base}en/`);
  await page.getByRole('button', { name: 'Dark mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Dark mode' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('link', { name: 'Português (Brasil)' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
});

for (const locale of ['en', 'pt-br']) {
  for (const theme of ['light', 'dark'] as const) {
    for (const width of [360, 768, 1440]) {
      test(`${locale} home fits and passes axe in ${theme} at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 980 });
        await page.emulateMedia({ colorScheme: theme });
        await page.goto(`${base}${locale}/`);
        await expect(page.getByRole('heading', { name: 'Felipe Mori', level: 1 })).toBeVisible();
        await expect(page.getByRole('heading', { name: 'Finance Copilot', level: 2 })).toBeVisible();
        await page.evaluate(async () => {
          await document.fonts.ready;
          await document.querySelector<HTMLImageElement>('figure img')?.decode();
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
