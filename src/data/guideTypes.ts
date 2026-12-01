import type { TagKey } from './taxonomy';
import type { ServiceKey } from './glossary';

export interface GuideCopy {
  slug: string;
  /** The question as a visitor would ask it. */
  title: string;
  /** One or two sentences: used on cards, in search results and as the meta description. */
  short: string;
  intro: string;
  why: string[];
  options: { title: string; text: string }[];
  advice: string;
  limits: string[];
  faq: { question: string; answer: string }[];
}

export interface Guide {
  key: string;
  tags: TagKey[];
  /** Glossary term keys (glossary.ts). */
  glossary: string[];
  service: ServiceKey;
  /** Tekton product slugs (products.ts) worth considering. Names and taglines come from the product data. */
  products?: string[];
  /** Project id (projects.ts) that illustrates the situation. */
  project?: string;
  fr: GuideCopy;
  en: GuideCopy;
}
