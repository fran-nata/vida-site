/**
 * Application pages: one per room / building type.
 * FR: /applications/<slug>/   EN: /en/applications/<slug>/
 * References (guides, glossary terms, films) are validated at build time.
 */
import type { Application } from './applicationTypes';
import { applicationsResidentiel } from './applications-residentiel';
import { applicationsCommercial } from './applications-commercial';
import { guides } from './guides';
import { glossary } from './glossary';
import { products } from './products';

export type { Application } from './applicationTypes';

export const applications: Application[] = [...applicationsResidentiel, ...applicationsCommercial];

export const applicationHref = (a: Application, lang: 'fr' | 'en'): string =>
  lang === 'en' ? `/en/applications/${a.en.slug}/` : `/applications/${a.fr.slug}/`;

(function validate() {
  const errors: string[] = [];
  const guideKeys = new Set(guides.map((g) => g.key));
  const glossaryKeys = new Set(glossary.map((g) => g.key));
  const productSlugs = new Set(products.map((p) => p.slug));
  const keys = new Set<string>();
  for (const a of applications) {
    if (keys.has(a.key)) errors.push(`duplicate application key ${a.key}`);
    keys.add(a.key);
    for (const k of a.guides) if (!guideKeys.has(k)) errors.push(`${a.key}: unknown guide "${k}"`);
    for (const k of a.glossary) if (!glossaryKeys.has(k)) errors.push(`${a.key}: unknown glossary key "${k}"`);
    for (const p of a.products) if (!productSlugs.has(p)) errors.push(`${a.key}: unknown product "${p}"`);
  }
  for (const lang of ['fr', 'en'] as const) {
    const slugs = applications.map((a) => a[lang].slug);
    const d = slugs.filter((s, i) => slugs.indexOf(s) !== i);
    if (d.length) errors.push(`duplicate ${lang} application slugs: ${d.join(', ')}`);
  }
  if (errors.length) throw new Error(`Invalid applications data:\n${errors.join('\n')}`);
})();
