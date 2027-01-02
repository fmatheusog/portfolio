// Publish only cases with a released project and a complete locale pair.
import { finance, financeCopy } from './finance';
import { localePath, type Locale } from './locales';

export const cases = {
  'finance-copilot': { project: finance, copy: financeCopy },
};

export type CaseSlug = keyof typeof cases;

// Use one path for the home link, language switch and search metadata.
export function casePath(locale: Locale, slug: CaseSlug) {
  return `${localePath(locale)}projects/${slug}/`;
}
