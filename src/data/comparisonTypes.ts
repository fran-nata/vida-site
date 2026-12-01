import type { TagKey } from './taxonomy';
import type { ServiceKey } from './glossary';

export interface ComparisonCopy {
  slug: string;
  title: string;
  short: string;
  intro: string;
  aLabel: string;
  bLabel: string;
  rows: { criterion: string; a: string; b: string }[];
  chooseA: string[];
  chooseB: string[];
  verdict: string;
  faq: { question: string; answer: string }[];
}

export interface Comparison {
  key: string;
  tags: TagKey[];
  service: ServiceKey;
  glossary: string[];
  /** Tekton film slugs. */
  products?: string[];
  /** Guide keys. */
  guides: string[];
  fr: ComparisonCopy;
  en: ComparisonCopy;
}
