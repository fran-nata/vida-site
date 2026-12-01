/**
 * Link the first mention of each glossary term in an article's rendered HTML to its glossary
 * page (at most `max` links). Text inside headings, existing links and code is left alone.
 * Works on the HTML string so it does not depend on the Markdown processor.
 */
import { glossary, glossaryHref } from '../data/glossary';

const SKIP = new Set(['a', 'code', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function patterns(lang: 'fr' | 'en') {
  return glossary.map((g) => {
    const aliases = [...g[lang].aliases].sort((a, b) => b.length - a.length);
    const acronymsOnly = aliases.every((a) => a === a.toUpperCase());
    return {
      href: glossaryHref(g, lang),
      re: new RegExp(`(?<![\\p{L}\\p{N}])(${aliases.map(escape).join('|')})(?![\\p{L}\\p{N}])`, acronymsOnly ? 'u' : 'iu'),
    };
  });
}

export function linkGlossaryTerms(html: string, lang: 'fr' | 'en', max = 6): string {
  const pending = patterns(lang);
  const parts = html.split(/(<[^>]+>)/);
  const stack: string[] = [];
  let count = 0;
  for (let i = 0; i < parts.length && count < max; i++) {
    const part = parts[i];
    if (!part) continue;
    if (part.startsWith('<')) {
      const m = /^<\/?\s*([a-zA-Z0-9]+)/.exec(part);
      if (!m) continue;
      const tag = m[1].toLowerCase();
      if (!SKIP.has(tag)) continue;
      if (part.startsWith('</')) {
        const idx = stack.lastIndexOf(tag);
        if (idx !== -1) stack.splice(idx, 1);
      } else if (!part.endsWith('/>')) {
        stack.push(tag);
      }
      continue;
    }
    if (stack.length) continue;
    let text = part;
    let out = '';
    // Several terms may appear in the same text run.
    for (;;) {
      let best: { p: number; index: number; match: string } | null = null;
      for (let p = 0; p < pending.length; p++) {
        const m = pending[p].re.exec(text);
        if (m && (!best || m.index < best.index)) best = { p, index: m.index, match: m[0] };
      }
      if (!best || count >= max) break;
      out += text.slice(0, best.index) + `<a href="${pending[best.p].href}" class="glossary-link">${best.match}</a>`;
      text = text.slice(best.index + best.match.length);
      pending.splice(best.p, 1);
      count++;
    }
    parts[i] = out + text;
  }
  return parts.join('');
}
