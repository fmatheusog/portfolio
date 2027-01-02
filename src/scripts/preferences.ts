// Persist explicit language changes without intercepting native link navigation.
for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-locale]')) {
  link.addEventListener('click', () => {
    if (!link.dataset.locale) return;
    try {
      localStorage.setItem('portfolio-locale', link.dataset.locale);
    } catch {
      // The link works independently of storage.
    }
  });
}

const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
if (button) {
  const root = document.documentElement;
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;
  const sync = () => button.setAttribute('aria-pressed', String(isDark()));

  systemTheme.addEventListener('change', sync);
  button.addEventListener('click', () => {
    const theme = isDark() ? 'light' : 'dark';
    root.dataset.theme = theme;
    sync();
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // The current document keeps the selected theme even if storage is blocked.
    }
  });
  sync();
  button.hidden = false;
}
