// Real last-modified dates for the sitemap: the newest git commit among the files
// that hold each page's content. Without git history, pages simply get no date.
import { execSync } from 'node:child_process';
import fs from 'node:fs';

/** file path -> date of its latest commit */
function commitDates() {
  const dates = new Map();
  try {
    const log = execSync('git -c core.quotepath=off log --format=%x00%cI --name-only', { encoding: 'utf8', maxBuffer: 1 << 28 });
    let current = '';
    for (const line of log.split('\n')) {
      if (line.startsWith('\0')) current = line.slice(1);
      else if (line && !dates.has(line)) dates.set(line, current);
    }
  } catch {
    // Not a git checkout.
  }
  return dates;
}

const dates = commitDates();
const D = 'src/data/';
const data = (re) => [...dates.keys()].filter((f) => f.startsWith(D) && re.test(f.slice(D.length)));

// First match wins. Each entry: URL pattern -> data files that feed those pages.
const SOURCES = [
  [/\/(a-propos|about|garantie|warranty|pellicule-commerciale|commercial-window-film|coverstyl|solarscreen)\/$/, () => ['src/data/pages/info.ts']],
  [/\/locations\/(pierrefonds|ouest-de-lile|west-island)\/$/, () => ['src/data/pages/hubs.ts']],
  [/\/services\/[^/]+\/[^/]+\/$/, () => data(/^(services|comboIntros|cityDetails)/)],
  [/\/services\//, () => data(/^services/)],
  [/\/(vitres-teintees|house-window-tint)\//, () => data(/^(vitresTeintees|houseWindowTint)/)],
  [/\/locations\//, () => data(/^(cities|locationIntros|regionProfiles)/)],
  [/\/guides\//, () => data(/^guides/)],
  [/\/(idees-recues|myths)\//, () => data(/^myths/)],
  [/\/(lexique|glossary)\//, () => data(/^glossary/)],
  [/\/(comparatifs|comparisons)\//, () => data(/^comparison/)],
  [/\/films\//, () => data(/^films/)],
  [/\/applications\//, () => data(/^application/)],
  [/\/(projets|projects)\//, () => data(/^projects/)],
  [/\/(produits|products)\//, () => data(/^products/)],
  [/\/(sujets|topics)\//, () => data(/^taxonomy/)],
];

/** The page template that renders a URL path. */
function template(path) {
  const parts = path.split('/').filter(Boolean);
  let dir = 'src/pages';
  for (const part of parts) {
    if (fs.existsSync(`${dir}/${part}`)) dir = `${dir}/${part}`;
    else {
      const dynamic = fs.readdirSync(dir).find((n) => n.startsWith('['));
      if (!dynamic) return undefined;
      dir = `${dir}/${dynamic}`;
    }
  }
  return `${dir}/index.astro`;
}

export function lastmodFor(url) {
  const path = new URL(url).pathname;
  const files = [];
  const post = path.match(/^\/(en\/)?blog\/([^/]+)\/$/);
  if (post) files.push(`src/content/${post[1] ? 'blog-en' : 'blog'}/${post[2]}.md`);
  else {
    files.push(template(path));
    files.push(...(SOURCES.find(([re]) => re.test(path))?.[1]() ?? []));
    const blogIndex = path.match(/^\/(en\/)?blog\/$/);
    if (blogIndex) {
      const dir = `src/content/${blogIndex[1] ? 'blog-en' : 'blog'}/`;
      files.push(...[...dates.keys()].filter((f) => f.startsWith(dir)));
    }
  }
  const newest = files.map((f) => dates.get(f)).filter(Boolean).map((d) => Date.parse(d));
  return newest.length ? new Date(Math.max(...newest)).toISOString() : undefined;
}
