// Keep locale slugs, HTML language tags and link labels together.
export const locales = [
  { slug: 'en', language: 'en', label: 'English', title: 'Portfolio' },
  { slug: 'pt-br', language: 'pt-BR', label: 'Português (Brasil)', title: 'Portfólio' },
] as const;

export type Locale = (typeof locales)[number];

// Astro normalizes the configured base to include the trailing slash.
export function localePath(locale: Locale) {
  return `${import.meta.env.BASE_URL}${locale.slug}/`;
}
