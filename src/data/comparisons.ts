/**
 * Comparison pages. FR: /comparatifs/<slug>/   EN: /en/comparisons/<slug>/
 * Film-vs-film pages read their numbers from products.ts (see comparisons-films.ts).
 */
import type { Comparison } from './comparisonTypes';
import { comparisonsConcepts } from './comparisons-concepts';
import { comparisonsFilms } from './comparisons-films';
import { guides } from './guides';
import { glossary } from './glossary';
import { products } from './products';

export type { Comparison } from './comparisonTypes';

export const comparisons: Comparison[] = [...comparisonsConcepts, ...comparisonsFilms];

export const comparisonHref = (c: Comparison, lang: 'fr' | 'en'): string =>
  lang === 'en' ? `/en/comparisons/${c.en.slug}/` : `/comparatifs/${c.fr.slug}/`;

(function validate() {
  const errors: string[] = [];
  const guideKeys = new Set(guides.map((g) => g.key));
  const glossaryKeys = new Set(glossary.map((g) => g.key));
  const productSlugs = new Set(products.map((p) => p.slug));
  const keys = new Set<string>();
  for (const c of comparisons) {
    if (keys.has(c.key)) errors.push(`duplicate comparison key ${c.key}`);
    keys.add(c.key);
    for (const k of c.guides) if (!guideKeys.has(k)) errors.push(`${c.key}: unknown guide "${k}"`);
    for (const k of c.glossary) if (!glossaryKeys.has(k)) errors.push(`${c.key}: unknown glossary key "${k}"`);
    for (const p of c.products ?? []) if (!productSlugs.has(p)) errors.push(`${c.key}: unknown product "${p}"`);
  }
  for (const lang of ['fr', 'en'] as const) {
    const slugs = comparisons.map((c) => c[lang].slug);
    const d = slugs.filter((s, i) => slugs.indexOf(s) !== i);
    if (d.length) errors.push(`duplicate ${lang} comparison slugs: ${d.join(', ')}`);
  }
  if (errors.length) throw new Error(`Invalid comparisons data:\n${errors.join('\n')}`);
})();
