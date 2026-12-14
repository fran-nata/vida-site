export interface InfoContent {
  lang: 'fr' | 'en';
  path: string;
  alternatePath: string;
  title: string;
  description: string;
  crumb: string;
  parent?: { label: string; href: string };
  h1: string;
  /** Paragraphs and bullets may contain links. */
  intro: string[];
  sections: { heading: string; paragraphs?: string[]; bullets?: string[]; placeholder?: string }[];
  faqs?: { question: string; answer: string }[];
  /** Things still to be supplied, shown only in development. */
  placeholders?: string[];
  /** Set to add Service markup. */
  serviceType?: string;
  city?: string;
}
