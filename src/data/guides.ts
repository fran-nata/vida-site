/**
 * Problem → solution guides. FR pages: /guides/<slug>/, EN pages: /en/guides/<slug>/.
 * To add a guide, add an entry to one of the guides-*.ts files. References to glossary terms,
 * products and projects are checked at build time below, so a typo fails the build.
 */
import type { Guide } from './guideTypes';
import { guidesChaleur } from './guides-chaleur';
import { guidesIntimite } from './guides-intimite';
import { guidesVitrage } from './guides-vitrage';
import { glossary } from './glossary';
import { products } from './products';
import { projects } from './projects';

export type { Guide } from './guideTypes';

export const guides: Guide[] = [...guidesChaleur, ...guidesIntimite, ...guidesVitrage];

export const guideHref = (g: Guide, lang: 'fr' | 'en'): string =>
  lang === 'en' ? `/en/guides/${g.en.slug}/` : `/guides/${g.fr.slug}/`;

(function validate() {
  const errors: string[] = [];
  const glossaryKeys = new Set(glossary.map((g) => g.key));
  const productSlugs = new Set(products.map((p) => p.slug));
  const projectIds = new Set(projects.map((p) => p.id));
  const seen = new Set<string>();
  for (const g of guides) {
    if (seen.has(g.key)) errors.push(`duplicate guide key ${g.key}`);
    seen.add(g.key);
    for (const k of g.glossary) if (!glossaryKeys.has(k)) errors.push(`${g.key}: unknown glossary key "${k}"`);
    for (const p of g.products ?? []) if (!productSlugs.has(p)) errors.push(`${g.key}: unknown product "${p}"`);
    if (g.project && !projectIds.has(g.project)) errors.push(`${g.key}: unknown project "${g.project}"`);
  }
  for (const lang of ['fr', 'en'] as const) {
    const slugs = guides.map((g) => g[lang].slug);
    const dupes = slugs.filter((s, i) => slugs.indexOf(s) !== i);
    if (dupes.length) errors.push(`duplicate ${lang} slugs: ${dupes.join(', ')}`);
  }
  if (errors.length) throw new Error(`Invalid guides data:\n${errors.join('\n')}`);
})();
