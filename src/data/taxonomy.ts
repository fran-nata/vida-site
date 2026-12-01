/**
 * Shared topic tags. Every content item (service, glossary term, blog post, product, project)
 * carries some of these keys; the "À lire aussi" block and the topic hub pages are built from
 * them, so links between pages stay in sync automatically.
 */
export type TagKey =
  | 'chaleur'
  | 'eblouissement'
  | 'uv'
  | 'intimite'
  | 'securite'
  | 'decoratif'
  | 'vitrage'
  | 'installation'
  | 'residentiel'
  | 'commercial';

export interface Tag {
  key: TagKey;
  fr: { slug: string; label: string; intro: string };
  en: { slug: string; label: string; intro: string };
}

export const tags: Tag[] = [
  {
    key: 'chaleur',
    fr: {
      slug: 'chaleur-confort-thermique',
      label: 'Chaleur et confort thermique',
      intro: "Les pièces qui surchauffent derrière de grandes fenêtres, surtout orientées sud ou ouest : comment la pellicule solaire limite la chaleur du soleil, et les notions à connaître pour comparer les films.",
    },
    en: {
      slug: 'heat-thermal-comfort',
      label: 'Heat and thermal comfort',
      intro: 'Rooms that overheat behind large windows, especially south- or west-facing ones: how solar film limits heat from the sun, and the terms to know when comparing films.',
    },
  },
  {
    key: 'eblouissement',
    fr: {
      slug: 'eblouissement',
      label: 'Éblouissement',
      intro: "Le soleil qui aveugle sur les écrans, la télé ou le poste de travail : ce qui cause l'éblouissement et comment une pellicule le réduit sans plonger la pièce dans le noir.",
    },
    en: {
      slug: 'glare',
      label: 'Glare',
      intro: 'Sun glare on screens, the TV or a workstation: what causes it and how window film reduces it without plunging the room into darkness.',
    },
  },
  {
    key: 'uv',
    fr: {
      slug: 'rayons-uv-decoloration',
      label: 'Rayons UV et décoloration',
      intro: "Les rayons UV traversent le verre ordinaire et font pâlir planchers, meubles et tissus. Tout sur la protection UV des pellicules pour fenêtres.",
    },
    en: {
      slug: 'uv-rays-fading',
      label: 'UV rays and fading',
      intro: 'UV rays pass through ordinary glass and fade floors, furniture and fabrics. Everything about the UV protection of window films.',
    },
  },
  {
    key: 'intimite',
    fr: {
      slug: 'intimite',
      label: 'Intimité',
      intro: "Vis-à-vis avec la rue ou les voisins, salle de bain, porte d'entrée, bureau : les pellicules d'intimité, l'effet miroir de jour et leurs limites, expliqués simplement.",
    },
    en: {
      slug: 'privacy',
      label: 'Privacy',
      intro: 'Facing the street or the neighbours, bathrooms, front doors, offices: privacy films, the daytime mirror effect and its limits, explained simply.',
    },
  },
  {
    key: 'securite',
    fr: {
      slug: 'securite-vitrage',
      label: 'Sécurité du vitrage',
      intro: "Bris de verre, tentatives d'entrée par effraction, graffitis : ce que fait une pellicule de sécurité, ce qu'elle ne fait pas, et les termes techniques à connaître.",
    },
    en: {
      slug: 'glass-security',
      label: 'Glass security',
      intro: 'Broken glass, break-in attempts, graffiti: what security film does, what it does not do, and the technical terms to know.',
    },
  },
  {
    key: 'decoratif',
    fr: {
      slug: 'pellicule-decorative-givree',
      label: 'Décoratif et givré',
      intro: "Cloisons vitrées, portes, vitrines : les pellicules givrées et décoratives pour l'image de marque, l'intimité légère et un look moderne, sans rénovation.",
    },
    en: {
      slug: 'decorative-frosted-film',
      label: 'Decorative and frosted',
      intro: 'Glass partitions, doors, storefronts: frosted and decorative films for branding, light privacy and a modern look, without renovation.',
    },
  },
  {
    key: 'vitrage',
    fr: {
      slug: 'types-de-vitrage',
      label: 'Types de vitrage',
      intro: "Double vitrage, verre trempé, feuilleté ou Low-E : bien connaître son vitrage aide à choisir la bonne pellicule et à éviter les mauvaises surprises.",
    },
    en: {
      slug: 'glass-types',
      label: 'Glass types',
      intro: 'Double glazing, tempered, laminated or Low-E glass: knowing your glass helps you choose the right film and avoid surprises.',
    },
  },
  {
    key: 'installation',
    fr: {
      slug: 'installation-entretien',
      label: 'Installation et entretien',
      intro: "Pose intérieure ou extérieure, temps de séchage, entretien, retrait : ce qui se passe avant, pendant et après l'installation d'une pellicule.",
    },
    en: {
      slug: 'installation-care',
      label: 'Installation and care',
      intro: 'Interior or exterior installation, curing time, cleaning, removal: what happens before, during and after a window film installation.',
    },
  },
  {
    key: 'residentiel',
    fr: {
      slug: 'residentiel',
      label: 'Résidentiel',
      intro: "Maisons et condos : les situations les plus courantes chez les particuliers, des fenêtres qui surchauffent à la salle de bain trop exposée.",
    },
    en: {
      slug: 'residential',
      label: 'Residential',
      intro: 'Houses and condos: the most common situations for homeowners, from overheating windows to an overexposed bathroom.',
    },
  },
  {
    key: 'commercial',
    fr: {
      slug: 'commercial',
      label: 'Commercial',
      intro: "Bureaux, cliniques, commerces et vitrines : confort des employés, discrétion des clients, image de marque et protection du vitrage.",
    },
    en: {
      slug: 'commercial',
      label: 'Commercial',
      intro: 'Offices, clinics, shops and storefronts: staff comfort, client discretion, branding and glass protection.',
    },
  },
];

export const tagByKey = (key: TagKey): Tag => {
  const t = tags.find((x) => x.key === key);
  if (!t) throw new Error(`Unknown tag ${key}`);
  return t;
};

export const topicHref = (key: TagKey, lang: 'fr' | 'en'): string =>
  lang === 'en' ? `/en/topics/${tagByKey(key).en.slug}/` : `/sujets/${tagByKey(key).fr.slug}/`;
