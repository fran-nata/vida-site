import type { TagKey } from './taxonomy';
import type { ServiceKey } from './glossary';

export interface ApplicationCopy {
  slug: string;
  /** H1, e.g. "Pellicule pour fenêtres de salle de bain". */
  title: string;
  short: string;
  intro: string;
  /** Typical problems in this space. */
  problems: string[];
  /** Film types that fit, with the reason. */
  film: { title: string; text: string }[];
  /** What is checked on site. */
  check: string[];
  faq: { question: string; answer: string }[];
}

export interface Application {
  key: string;
  group: 'residential' | 'commercial';
  tags: TagKey[];
  service: ServiceKey;
  /** Guide keys (guides.ts) that go deeper on a specific problem. */
  guides: string[];
  glossary: string[];
  /** Tekton film slugs (products.ts). */
  products: string[];
  fr: ApplicationCopy;
  en: ApplicationCopy;
}
