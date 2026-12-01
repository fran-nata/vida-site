import { getCollection } from 'astro:content';
import { services } from '../data/services';
import { servicesEn } from '../data/servicesEn';
import { products } from '../data/products';
import { productsEn } from '../data/productsEn';
import { publishedProjects } from '../data/projects';
import { glossary, glossaryHref } from '../data/glossary';
import { guides, guideHref } from '../data/guides';
import { applications, applicationHref } from '../data/applications';
import { comparisons, comparisonHref } from '../data/comparisons';
import { filmHref } from '../data/films';
import { myths, mythHref } from '../data/myths';
import type { TagKey } from '../data/taxonomy';

export type Lang = 'fr' | 'en';
export type Kind = 'service' | 'guide' | 'application' | 'comparison' | 'myth' | 'glossary' | 'blog' | 'project' | 'product';

export interface IndexEntry {
  kind: Kind;
  title: string;
  description: string;
  href: string;
  tags: TagKey[];
}

const serviceTags: Record<string, TagKey[]> = {
  'pellicule-solaire': ['chaleur', 'eblouissement', 'uv', 'residentiel', 'commercial'],
  'heat-control-window-film': ['chaleur', 'eblouissement', 'uv', 'residentiel', 'commercial'],
  'pellicule-intimite': ['intimite', 'residentiel', 'commercial'],
  'privacy-window-film': ['intimite', 'residentiel', 'commercial'],
  'pellicule-securite': ['securite', 'residentiel', 'commercial'],
  'security-window-film': ['securite', 'residentiel', 'commercial'],
  'pellicule-decorative': ['decoratif', 'intimite', 'commercial'],
  'decorative-window-film': ['decoratif', 'intimite', 'commercial'],
};

const productTags: Record<string, TagKey[]> = {
  solaire: ['chaleur', 'uv', 'eblouissement'],
  intimite: ['intimite'],
  securite: ['securite'],
  decorative: ['decoratif', 'intimite'],
};

export const kindLabel = (kind: Kind, lang: Lang): string =>
  ({
    service: lang === 'en' ? 'Service' : 'Service',
    guide: lang === 'en' ? 'Guide' : 'Guide pratique',
    application: lang === 'en' ? 'By space' : 'Par espace',
    comparison: lang === 'en' ? 'Comparison' : 'Comparatif',
    myth: lang === 'en' ? 'True or false?' : 'Vrai ou faux ?',
    glossary: lang === 'en' ? 'Glossary' : 'Lexique',
    blog: lang === 'en' ? 'Blog' : 'Blogue',
    project: lang === 'en' ? 'Our work' : 'Réalisation',
    product: lang === 'en' ? 'Tekton film' : 'Film Tekton',
  })[kind];

const cache = new Map<Lang, IndexEntry[]>();

export async function getContentIndex(lang: Lang): Promise<IndexEntry[]> {
  const hit = cache.get(lang);
  if (hit) return hit;
  const isEn = lang === 'en';
  const entries: IndexEntry[] = [];

  for (const s of isEn ? servicesEn : services) {
    entries.push({
      kind: 'service',
      title: s.name,
      description: s.metaDescription,
      href: isEn ? `/en/services/${s.slug}/` : `/services/${s.slug}/`,
      tags: serviceTags[s.slug] ?? [],
    });
  }
  entries.push(
    isEn
      ? { kind: 'service', title: 'House window tint', description: 'Residential window tint for houses and condos in Montreal and nearby areas.', href: '/en/house-window-tint/', tags: ['residentiel', 'chaleur', 'intimite'] }
      : { kind: 'service', title: 'Vitres teintées résidentielles', description: 'Vitres teintées pour maisons et condos à Montréal et dans les environs.', href: '/vitres-teintees/', tags: ['residentiel', 'chaleur', 'intimite'] },
  );

  for (const g of guides) {
    entries.push({ kind: 'guide', title: g[lang].title, description: g[lang].short, href: guideHref(g, lang), tags: g.tags });
  }

  for (const a of applications) {
    entries.push({ kind: 'application', title: a[lang].title, description: a[lang].short, href: applicationHref(a, lang), tags: a.tags });
  }

  for (const c of comparisons) {
    entries.push({ kind: 'comparison', title: c[lang].title, description: c[lang].short, href: comparisonHref(c, lang), tags: c.tags });
  }

  for (const m of myths) {
    entries.push({ kind: 'myth', title: `${isEn ? '“' : '« '}${m[lang].claim}${isEn ? '”' : ' »'}`, description: m[lang].short, href: mythHref(m, lang), tags: m.tags });
  }

  for (const g of glossary) {
    entries.push({ kind: 'glossary', title: g[lang].term, description: g[lang].short, href: glossaryHref(g, lang), tags: g.tags });
  }

  const posts = await getCollection(isEn ? 'blogEn' : 'blog');
  for (const p of posts) {
    entries.push({
      kind: 'blog',
      title: p.data.title,
      description: p.data.description,
      href: isEn ? `/en/blog/${p.id}/` : `/blog/${p.id}/`,
      tags: (p.data.tags ?? []) as TagKey[],
    });
  }

  for (const pr of publishedProjects) {
    const c = pr[lang];
    entries.push({ kind: 'project', title: c.title, description: c.cardSummary, href: isEn ? `/en/projects/${c.slug}/` : `/projets/${c.slug}/`, tags: pr.tags });
  }

  for (const pd of isEn ? productsEn : products) {
    entries.push({
      kind: 'product',
      title: `Tekton ${pd.name}`,
      description: pd.hook,
      href: filmHref(pd.slug, lang),
      tags: productTags[pd.category] ?? [],
    });
  }

  cache.set(lang, entries);
  return entries;
}

/** Related pages: most shared tags first, at most `perKind` per kind for variety. */
export async function getRelated(lang: Lang, tags: TagKey[], excludeHref: string | undefined, limit = 6, perKind = 2): Promise<IndexEntry[]> {
  const all = await getContentIndex(lang);
  const want = new Set(tags);
  const kindOrder: Kind[] = ['guide', 'myth', 'comparison', 'application', 'glossary', 'blog', 'project', 'service', 'product'];
  const scored = all
    .filter((e) => e.href !== excludeHref)
    .map((e) => ({ e, score: e.tags.filter((t) => want.has(t)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || kindOrder.indexOf(a.e.kind) - kindOrder.indexOf(b.e.kind) || a.e.title.localeCompare(b.e.title));
  const out: IndexEntry[] = [];
  const perKindCount = new Map<Kind, number>();
  for (const { e } of scored) {
    const n = perKindCount.get(e.kind) ?? 0;
    if (n >= perKind) continue;
    out.push(e);
    perKindCount.set(e.kind, n + 1);
    if (out.length >= limit) break;
  }
  return out;
}
