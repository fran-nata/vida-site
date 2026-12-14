import { site } from './site';

export const BRAND = site.name;
export const TITLE_MAX = 60;
export const DESC_MAX = 155;

/** First candidate that fits `max`; otherwise the last one cut at a word boundary. */
export function fitTitle(candidates: string[], max = TITLE_MAX): string {
  const clean = candidates.map((c) => c.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const fit = clean.find((c) => c.length <= max);
  if (fit) return fit;
  const last = clean[clean.length - 1] ?? BRAND;
  const cut = last.slice(0, max - 1);
  return cut.slice(0, Math.max(cut.lastIndexOf(' '), 20)).replace(/[\s,:;|–-]+$/, '') + '…';
}

/** `core | Brand` when it fits, else `core`. */
export const titleWithBrand = (core: string, max = TITLE_MAX): string => fitTitle([`${core} | ${BRAND}`, core], max);

/**
 * Keeps whole sentences when possible, otherwise cuts at a word boundary.
 * Never ends mid-word; adds an ellipsis only when it had to cut inside a sentence.
 */
export function fitDescription(text: string, max = DESC_MAX): string {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const head = t.slice(0, max);
  const sentenceEnd = Math.max(head.lastIndexOf('. '), head.lastIndexOf('! '), head.lastIndexOf('? '));
  if (sentenceEnd >= 80) return head.slice(0, sentenceEnd + 1);
  const wordEnd = head.slice(0, max - 1).lastIndexOf(' ');
  return head.slice(0, wordEnd).replace(/[\s,:;–-]+$/, '') + '…';
}

/** Description with an optional call-to-action tail, only if it still fits. */
export function descWithCta(text: string, cta: string, max = DESC_MAX): string {
  const base = fitDescription(text, max);
  const withCta = `${base.replace(/…$/, '')} ${cta}`;
  return base.endsWith('…') || withCta.length > max ? base : withCta;
}

export const ogLocale = (lang: 'fr' | 'en'): string => (lang === 'en' ? 'en_CA' : 'fr_CA');

/** Keyword blocks per service (keys = service slugs in services.ts / servicesEn.ts). */
export const serviceSeo: Record<string, { fr: { head: string; headShort: string; benefit: string }; en: { head: string; headShort: string; benefit: string } }> = {
  'pellicule-solaire': {
    fr: { head: 'Pellicule solaire pour fenêtres', headShort: 'Pellicule solaire', benefit: "réduit la chaleur, l'éblouissement et les UV" },
    en: { head: 'Solar window film', headShort: 'Solar window film', benefit: 'cuts heat, glare and UV' },
  },
  'pellicule-intimite': {
    fr: { head: "Pellicule d'intimité pour fenêtres", headShort: "Pellicule d'intimité", benefit: "plus d'intimité sans perdre la lumière" },
    en: { head: 'Privacy window film', headShort: 'Privacy window film', benefit: 'privacy without losing the light' },
  },
  'pellicule-securite': {
    fr: { head: 'Pellicule de sécurité pour fenêtres', headShort: 'Pellicule de sécurité', benefit: 'retient le verre en cas de bris' },
    en: { head: 'Security window film', headShort: 'Security window film', benefit: 'holds glass together if it breaks' },
  },
  'pellicule-decorative': {
    fr: { head: 'Pellicule décorative pour fenêtres', headShort: 'Pellicule décorative', benefit: 'verre givré et motifs sur mesure' },
    en: { head: 'Decorative window film', headShort: 'Decorative window film', benefit: 'frosted glass look and custom patterns' },
  },
};
// English service slugs map onto the same keyword blocks.
serviceSeo['heat-control-window-film'] = serviceSeo['pellicule-solaire'];
serviceSeo['privacy-window-film'] = serviceSeo['pellicule-intimite'];
serviceSeo['security-window-film'] = serviceSeo['pellicule-securite'];
serviceSeo['decorative-window-film'] = serviceSeo['pellicule-decorative'];
