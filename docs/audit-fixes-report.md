# SEO audit fixes: report (2026-12-14)

Branch `audit-fixes`, built on `seo-review`. Not pushed, not published.

## Status by item

| Item | Status |
|---|---|
| P1 phone, email, quote start | Done. Tested in the browser with Google sending switched off |
| P1 generate_lead | Website side done. Needs one change in the quote tool (`docs/quiz-lead-tracking.md`) |
| P1 GA4 admin, DebugView | Not done (needs your GA4 account) |
| P2 schema | Done. Google Rich Results Test and Schema.org validator not run |
| P2 Instagram / Facebook links | Done |
| P3 titles, descriptions | Done. 556 pages: no title over 60, no description over 155, no duplicates |
| P4 four area pages | Done (750 to 834 words). Pierrefonds project photos added |
| P5.1, P5.2 internal links | Done |
| P5.3 city pages | 48 of 136 (Laval, Longueuil, Vaudreuil-Dorion, Terrebonne, Pointe-Claire, Kirkland; 4 services, 2 languages) |
| P6.1 pricing | Done: $350 to $4,500+. The quote tool can show lower figures (from $210) |
| P6.2 FAQ answers | 40 rewritten (both homepages, 8 service pages). Guides, myths, comparisons, films, applications and location FAQs not rewritten |
| P6.3 to P6.6 new pages | Done, with placeholders for terms, specs, photos and your background |
| P7.1 caching, P7.2 lastmod | Done. Images cached one week, not forever, because their names do not change |
| P7.3 self-hosted fonts | Not done (optional) |

## To fill in before publishing

Placeholders show in the development preview and are hidden on the published site.

- Warranty length and terms (Tekton, Solarscreen, Coverstyl) and labour warranty
- Commercial project examples
- About page: your background and a photo

## Decided

- No Coverstyl or Solarscreen product details (specs, collections) will be added. Their pages stay general.

## Please check

- Pierrefonds kitchen and dining room case study (Tekton Visio 25 on both patio doors and the tall window, confirmed). The client agreed to be shown.
- The Visio product page lists 8% light transmission; the project used Visio 25.
- The About page names Francisco Vidal as the person running the company.
- Schema address is town only (Pierrefonds, QC). The business email was removed from the schema.
- City page text was written from general knowledge of each city. Read it for accuracy.
- Coverstyl films are for surfaces (doors, walls, furniture), not windows. The page says so.
- Dorval is mentioned in text but has no page of its own.
- The supplier name Visionnaire does not appear on the site.
- The English site has no online quote form, only phone and email.

## Files changed (compared with `seo-review`)

New: `docs/quiz-lead-tracking.md`, `docs/audit-fixes-report.md`, `public/_headers`,
`src/components/{InfoPage,Placeholder,PriceSection}.astro`, `src/data/cityDetails.ts`,
`src/data/pages/{hubs,info,types}.ts`, `src/lib/{lastmod.mjs,schema.ts}`,
`src/pages/{a-propos,garantie,produits/coverstyl,produits/solarscreen,services/pellicule-commerciale,locations/pierrefonds,locations/ouest-de-lile}/index.astro`,
`src/pages/en/{about,warranty,products/coverstyl,products/solarscreen,services/commercial-window-film,locations/pierrefonds,locations/west-island}/index.astro`

Changed:
- `astro.config.mjs`
- `src/components/{Analytics,ComparisonPage,Footer,GuidePage,Layout,MythPage}.astro`
- `src/data/{seoTitles,services,servicesEn}.ts`, `src/lib/seo.ts`
- `src/pages/index.astro`, `src/pages/en/index.astro`
- `src/pages/blog/index.astro`, `src/pages/{blog,en/blog}/[...slug]/index.astro`
- `src/pages/{services,en/services}/[service]/index.astro` and `[service]/[city]/index.astro`
- `src/pages/{locations,en/locations}/index.astro` and `[city]/index.astro`
- `src/pages/produits/index.astro`, `src/pages/en/products/index.astro`
- `src/pages/vitres-teintees/index.astro` and `[city]/index.astro`
- `src/pages/en/house-window-tint/index.astro` and `[city]/index.astro`
- `src/content/blog-en/bathroom-privacy-window-film-guide.md`
- `src/content/blog/`: `5-signes-pellicule-solaire`, `7-erreurs-courantes-en-choisissant-une-pellicule-pour-fenetres`, `8-questions-a-poser-a-un-installateur-de-pellicule`, `comment-choisir-sa-pellicule-pour-fenetres-5-questions`, `cout-installation-pellicule-solaire-quebec`, `lire-la-fiche-technique-dune-pellicule-pour-fenetres`, `orientation-des-fenetres-nord-sud-est-ouest-et-pellicule`, `pellicule-3m-vs-tekton-differences`, `pellicule-anti-uv-proteger-meubles`, `pellicule-decorative-givree-bureau`, `pellicule-fenetres-climatisation-ce-quil-faut-savoir`, `pellicule-intimite-salle-de-bain-guide`, `pellicule-pour-fenetres-et-hiver-quebecois`, `pellicule-securite-renforcer-fenetres`, `pellicule-solaire-vs-rideaux`, `preparer-sa-maison-pour-lete-pellicule-fenetres`
