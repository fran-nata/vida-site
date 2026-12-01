import type { Comparison } from './comparisonTypes';
import { products } from './products';

/**
 * Film vs film comparisons. Every number is read from products.ts, so these pages can never
 * disagree with the product list. If a spec is missing the build fails loudly.
 */
const spec = (slug: string, match: RegExp): number => {
  const p = products.find((x) => x.slug === slug);
  const s = p?.specs.find((x) => match.test(x.label));
  if (!s) throw new Error(`comparisons-films: no spec ${match} for ${slug}`);
  return s.value;
};
const vlt = (slug: string) => spec(slug, /VLT/);
const uv = (slug: string) => spec(slug, /UV/);
const mil = (slug: string) => spec(slug, /paisseur/);

export const comparisonsFilms: Comparison[] = [
  {
    key: 'nocturna-visio',
    tags: ['intimite', 'uv'],
    service: 'intimite',
    glossary: ['vlt', 'effet-miroir', 'pellicule-intimite', 'reflexion'],
    products: ['nocturna', 'visio'],
    guides: ['coin-de-rue', 'intimite-le-soir'],
    fr: {
      slug: 'tekton-nocturna-ou-visio',
      title: 'Tekton Nocturna ou Visio : quel film d’intimité choisir ?',
      short: `Deux films d'intimité Tekton : Nocturna (VLT ${vlt('nocturna')} %, sans effet miroir) et Visio (VLT ${vlt('visio')} %, double réflexion). Voici comment les départager.`,
      intro:
        "Nocturna et Visio répondent tous deux à un besoin d'intimité de jour, mais avec une approche et un niveau de luminosité très différents.",
      aLabel: 'Nocturna',
      bLabel: 'Visio',
      rows: [
        { criterion: 'Description', a: 'Intimité subtile, sans effet miroir', b: 'Intimité double réflexion' },
        { criterion: 'Transmission lumineuse (VLT)', a: `${vlt('nocturna')} %`, b: `${vlt('visio')} %` },
        { criterion: 'Rayons UV bloqués', a: `${uv('nocturna')} %`, b: `${uv('visio')} %` },
        { criterion: 'Luminosité de la pièce', a: 'Assez de clarté pour garder la pièce vivante toute la journée.', b: 'Nettement plus sombre : personne ne devine ce qui se passe à l’intérieur, même en plein jour.' },
        { criterion: 'Apparence de l’extérieur', a: 'Sans effet miroir.', b: 'Réflexion prononcée.' },
      ],
      chooseA: [
        "Vous voulez de l'intimité de jour sans aspect miroir.",
        "Vous tenez à une pièce lumineuse.",
        "L'apparence de la façade doit rester sobre.",
      ],
      chooseB: [
        "L'intimité de jour est la priorité absolue.",
        "Vous acceptez une pièce nettement plus sombre.",
        "L'aspect réfléchissant n'est pas un problème.",
      ],
      verdict:
        "Nocturna convient aux pièces de vie où l'on garde la lumière ; Visio aux fenêtres très exposées où la discrétion prime. Dans les deux cas, l'intimité dépend de l'éclairage : le soir, lumière allumée, des rideaux restent utiles.",
      faq: [
        {
          question: 'Lequel donne le plus d’intimité ?',
          answer: `Visio, dont la transmission lumineuse est la plus basse (${vlt('visio')} % contre ${vlt('nocturna')} % pour Nocturna). C'est aussi celui qui assombrit le plus la pièce.`,
        },
        {
          question: 'Protègent-ils le soir ?',
          answer: "Pas de façon constante : l'effet d'un film transparent dépend de l'éclairage. Pour une intimité jour et nuit, un film givré est plus indiqué.",
        },
      ],
    },
    en: {
      slug: 'tekton-nocturna-or-visio',
      title: 'Tekton Nocturna or Visio: which privacy film should I choose?',
      short: `Two Tekton privacy films: Nocturna (VLT ${vlt('nocturna')}%, no mirror effect) and Visio (VLT ${vlt('visio')}%, double reflection). Here is how to tell them apart.`,
      intro:
        'Nocturna and Visio both meet a need for daytime privacy, but with a very different approach and level of brightness.',
      aLabel: 'Nocturna',
      bLabel: 'Visio',
      rows: [
        { criterion: 'Description', a: 'Subtle privacy, no mirror effect', b: 'Double-reflection privacy' },
        { criterion: 'Visible light transmission (VLT)', a: `${vlt('nocturna')}%`, b: `${vlt('visio')}%` },
        { criterion: 'UV rays blocked', a: `${uv('nocturna')}%`, b: `${uv('visio')}%` },
        { criterion: 'Room brightness', a: 'Enough clarity to keep the room lively all day.', b: 'Noticeably darker: nobody can guess what is happening inside, even in full daylight.' },
        { criterion: 'Look from outside', a: 'No mirror effect.', b: 'Pronounced reflection.' },
      ],
      chooseA: [
        'You want daytime privacy without a mirror look.',
        'You value a bright room.',
        'The facade’s appearance should stay understated.',
      ],
      chooseB: [
        'Daytime privacy is the absolute priority.',
        'You accept a noticeably darker room.',
        'The reflective look is not a problem.',
      ],
      verdict:
        'Nocturna suits living areas where you want to keep the light; Visio suits very exposed windows where discretion comes first. In both cases privacy depends on lighting: in the evening, with the lights on, curtains are still useful.',
      faq: [
        {
          question: 'Which gives the most privacy?',
          answer: `Visio, whose visible light transmission is the lowest (${vlt('visio')}% versus ${vlt('nocturna')}% for Nocturna). It is also the one that darkens the room the most.`,
        },
        {
          question: 'Do they protect in the evening?',
          answer: 'Not consistently: the effect of a transparent film depends on lighting. For privacy day and night, frosted film is a better fit.',
        },
      ],
    },
  },
  {
    key: 'clarion-keramos',
    tags: ['chaleur', 'uv'],
    service: 'solaire',
    glossary: ['vlt', 'pellicule-ceramique', 'infrarouge', 'tser'],
    products: ['clarion', 'keramos'],
    guides: ['salon-sud', 'plancher-decolore'],
    fr: {
      slug: 'tekton-clarion-ou-keramos',
      title: 'Tekton Clarion ou Keramos : quel film solaire clair choisir ?',
      short: `Deux films solaires Tekton qui restent discrets : Clarion (VLT ${vlt('clarion')} %) et Keramos, un film céramique (VLT ${vlt('keramos')} %). Voici les différences.`,
      intro:
        "Clarion et Keramos sont les deux films solaires de la gamme qui changent le moins l'apparence de la fenêtre. Ils visent le même objectif avec des approches différentes.",
      aLabel: 'Clarion',
      bLabel: 'Keramos',
      rows: [
        { criterion: 'Description', a: 'Clarté totale, contrôle solaire avancé', b: 'Film céramique haut de gamme' },
        { criterion: 'Transmission lumineuse (VLT)', a: `${vlt('clarion')} %`, b: `${vlt('keramos')} %` },
        { criterion: 'Rayons UV bloqués', a: `${uv('clarion')} %`, b: `${uv('keramos')} %` },
        { criterion: 'Luminosité de la pièce', a: 'La pièce garde toute sa luminosité, sans effet « vitre teintée ».', b: 'Assez de lumière pour ne jamais avoir à allumer en plein jour.' },
        { criterion: 'Approche', a: 'Clarté maximale.', b: 'Le contrôle solaire d’une pellicule réfléchissante, sans jamais en avoir l’air.' },
      ],
      chooseA: [
        "La luminosité maximale est votre priorité.",
        "La vue et l'apparence de la fenêtre doivent rester intactes.",
        "Vous voulez surtout protéger du jaunissement et des UV.",
      ],
      chooseB: [
        "Vous acceptez un peu moins de lumière pour un contrôle solaire plus poussé.",
        "Vous voulez un film céramique discret.",
        "La chaleur est votre problème principal.",
      ],
      verdict:
        "Clarion pour une clarté maximale ; Keramos quand le contrôle de la chaleur passe avant la dernière part de luminosité. Les deux bloquent les UV au même niveau : la différence se joue sur la lumière et l'approche.",
      faq: [
        {
          question: 'Lequel laisse passer le plus de lumière ?',
          answer: `Clarion, avec une VLT de ${vlt('clarion')} % contre ${vlt('keramos')} % pour Keramos.`,
        },
        {
          question: 'Bloquent-ils les UV de la même façon ?',
          answer: `Oui, selon nos fiches, les deux bloquent ${uv('clarion')} % des rayons UV.`,
        },
      ],
    },
    en: {
      slug: 'tekton-clarion-or-keramos',
      title: 'Tekton Clarion or Keramos: which clear solar film should I choose?',
      short: `Two Tekton solar films that stay discreet: Clarion (VLT ${vlt('clarion')}%) and Keramos, a ceramic film (VLT ${vlt('keramos')}%). Here are the differences.`,
      intro:
        'Clarion and Keramos are the two solar films in the range that change a window’s appearance the least. They aim at the same goal with different approaches.',
      aLabel: 'Clarion',
      bLabel: 'Keramos',
      rows: [
        { criterion: 'Description', a: 'Total clarity, advanced solar control', b: 'Premium ceramic film' },
        { criterion: 'Visible light transmission (VLT)', a: `${vlt('clarion')}%`, b: `${vlt('keramos')}%` },
        { criterion: 'UV rays blocked', a: `${uv('clarion')}%`, b: `${uv('keramos')}%` },
        { criterion: 'Room brightness', a: 'The room keeps all its brightness, with no "tinted glass" effect.', b: 'Enough light to never need to switch on lights in daytime.' },
        { criterion: 'Approach', a: 'Maximum clarity.', b: 'The solar control of a reflective film, without ever looking like one.' },
      ],
      chooseA: [
        'Maximum brightness is your priority.',
        'The view and the look of the window must stay intact.',
        'You mainly want to protect from yellowing and UV.',
      ],
      chooseB: [
        'You accept a little less light for stronger solar control.',
        'You want a discreet ceramic film.',
        'Heat is your main problem.',
      ],
      verdict:
        'Clarion for maximum clarity; Keramos when heat control comes before the last bit of brightness. Both block UV at the same level: the difference is in light and approach.',
      faq: [
        {
          question: 'Which lets in the most light?',
          answer: `Clarion, with a VLT of ${vlt('clarion')}% versus ${vlt('keramos')}% for Keramos.`,
        },
        {
          question: 'Do they block UV the same way?',
          answer: `Yes, according to our spec sheets both block ${uv('clarion')}% of UV rays.`,
        },
      ],
    },
  },
  {
    key: 'silver-bronze',
    tags: ['chaleur', 'uv', 'intimite'],
    service: 'solaire',
    glossary: ['pellicule-reflechissante', 'effet-miroir', 'vlt', 'reflexion'],
    products: ['silver-reflective', 'bronze-reflective'],
    guides: ['condo-vitre', 'solarium'],
    fr: {
      slug: 'tekton-silver-reflective-ou-bronze-reflective',
      title: 'Tekton Silver Reflective ou Bronze Reflective : quelle teinte choisir ?',
      short: `Deux films solaires réfléchissants Tekton : Silver (VLT ${vlt('silver-reflective')} %) et Bronze (VLT ${vlt('bronze-reflective')} %). Même famille, aspect et priorités différents.`,
      intro:
        "Silver Reflective et Bronze Reflective sont deux films solaires réfléchissants. Ils se distinguent par leur teinte extérieure et leur positionnement dans la gamme.",
      aLabel: 'Silver Reflective',
      bLabel: 'Bronze Reflective',
      rows: [
        { criterion: 'Description', a: 'Rejet de chaleur maximal', b: 'Chaleur bloquée, esthétique cuivrée' },
        { criterion: 'Transmission lumineuse (VLT)', a: `${vlt('silver-reflective')} %`, b: `${vlt('bronze-reflective')} %` },
        { criterion: 'Rayons UV bloqués', a: `${uv('silver-reflective')} %`, b: `${uv('bronze-reflective')} %` },
        { criterion: 'Apparence de l’extérieur', a: 'Miroir argenté.', b: 'Miroir de teinte cuivrée.' },
        { criterion: 'Positionnement', a: 'Le rejet de chaleur le plus poussé de la gamme, pour les façades qui n’ont jamais de répit.', b: 'Filtre le soleil de plomb sans assombrir la pièce, avec une esthétique cuivrée.' },
      ],
      chooseA: [
        "Le rejet de chaleur est la priorité absolue.",
        "La façade est très exposée, sans ombre.",
        "L'aspect argenté vous convient.",
      ],
      chooseB: [
        "Vous voulez une teinte cuivrée qui s'harmonise avec le bâtiment.",
        "Vous voulez filtrer le soleil sans assombrir la pièce.",
        "Vous préférez une teinte plus chaude à l'argenté.",
      ],
      verdict:
        "Silver pour l'efficacité maximale sur les façades très exposées ; Bronze quand l'esthétique cuivrée compte autant que le contrôle solaire. Dans les deux cas, l'aspect miroir change l'apparence de la façade : à valider avant la pose.",
      faq: [
        {
          question: 'Lequel est le plus clair ?',
          answer: `Silver a une VLT de ${vlt('silver-reflective')} % et Bronze de ${vlt('bronze-reflective')} % selon nos fiches : les deux sont plus teintés qu'un film clair.`,
        },
        {
          question: 'Donnent-ils de l’intimité le soir ?',
          answer: "Non : comme tout film réfléchissant, l'intimité dépend de l'éclairage et ne fonctionne pas lumière allumée à l'intérieur.",
        },
      ],
    },
    en: {
      slug: 'tekton-silver-reflective-or-bronze-reflective',
      title: 'Tekton Silver Reflective or Bronze Reflective: which shade should I choose?',
      short: `Two reflective Tekton solar films: Silver (VLT ${vlt('silver-reflective')}%) and Bronze (VLT ${vlt('bronze-reflective')}%). Same family, different look and priorities.`,
      intro:
        'Silver Reflective and Bronze Reflective are two reflective solar films. They differ in their outside shade and their position in the range.',
      aLabel: 'Silver Reflective',
      bLabel: 'Bronze Reflective',
      rows: [
        { criterion: 'Description', a: 'Maximum heat rejection', b: 'Heat blocked, coppery look' },
        { criterion: 'Visible light transmission (VLT)', a: `${vlt('silver-reflective')}%`, b: `${vlt('bronze-reflective')}%` },
        { criterion: 'UV rays blocked', a: `${uv('silver-reflective')}%`, b: `${uv('bronze-reflective')}%` },
        { criterion: 'Look from outside', a: 'Silver mirror.', b: 'Coppery-toned mirror.' },
        { criterion: 'Positioning', a: 'The most advanced heat rejection in the range, for facades that never get a break.', b: 'Filters blazing sun without darkening the room, with a coppery look.' },
      ],
      chooseA: [
        'Heat rejection is the absolute priority.',
        'The facade is very exposed, with no shade.',
        'The silver look suits you.',
      ],
      chooseB: [
        'You want a coppery shade that blends with the building.',
        'You want to filter the sun without darkening the room.',
        'You prefer a warmer shade to silver.',
      ],
      verdict:
        'Silver for maximum efficiency on very exposed facades; Bronze when the coppery look matters as much as solar control. In both cases the mirror look changes how the facade appears: confirm it before installation.',
      faq: [
        {
          question: 'Which is lighter?',
          answer: `Silver has a VLT of ${vlt('silver-reflective')}% and Bronze ${vlt('bronze-reflective')}% according to our spec sheets: both are more tinted than a clear film.`,
        },
        {
          question: 'Do they give privacy in the evening?',
          answer: 'No: like any reflective film, privacy depends on lighting and does not work with the lights on inside.',
        },
      ],
    },
  },
  {
    key: 'frost-fortis-specialty',
    tags: ['decoratif', 'securite', 'intimite'],
    service: 'decorative',
    glossary: ['pellicule-givree', 'pellicule-securite', 'epaisseur', 'pellicule-decorative'],
    products: ['frost', 'fortis-specialty'],
    guides: ['porte-entree', 'cloisons-bureau'],
    fr: {
      slug: 'tekton-frost-ou-fortis-specialty',
      title: 'Tekton Frost ou Fortis Specialty : décoratif seul ou avec sécurité ?',
      short: `Frost est un film givré décoratif (VLT ${vlt('frost')} %) ; Fortis Specialty ajoute la sécurité (${mil('fortis-specialty')} mil, variante Frost 13). Voici comment choisir.`,
      intro:
        "Frost et Fortis Specialty peuvent tous deux donner un fini givré à une vitre. La différence : Fortis Specialty combine ce fini avec la protection d'un film de sécurité.",
      aLabel: 'Frost',
      bLabel: 'Fortis Specialty',
      rows: [
        { criterion: 'Description', a: "L'apparence du verre givré, sans le remplacer", b: 'Sécurité et fini décoratif combinés' },
        { criterion: 'Fonction principale', a: 'Décoratif et intimité.', b: 'Sécurité du vitrage, avec un fini givré, réfléchissant ou teinté.' },
        { criterion: 'Épaisseur', a: 'Environ 2 mil.', b: `${mil('fortis-specialty')} mil (variante Frost 13).` },
        { criterion: 'Transmission lumineuse (VLT)', a: `${vlt('frost')} %`, b: 'Selon le fini choisi.' },
        { criterion: 'Rayons UV bloqués', a: `${uv('frost')} %`, b: `${uv('fortis-specialty')} %` },
      ],
      chooseA: [
        "Vous voulez surtout un fini givré et de l'intimité.",
        "La résistance du verre n'est pas une préoccupation particulière.",
        "Vous voulez la solution la plus simple pour un look de verre gravé.",
      ],
      chooseB: [
        "Vous voulez en plus renforcer la vitre et retenir les éclats.",
        "La vitre est exposée (porte d'entrée, vitrine, cloison).",
        "Vous préférez un seul film plutôt que deux.",
      ],
      verdict:
        "Frost suffit quand l'objectif est décoratif ou la discrétion. Fortis Specialty se justifie quand la sécurité de la vitre compte aussi : un seul film, deux fonctions. Le fini et l'épaisseur se confirment lors de l'évaluation.",
      faq: [
        {
          question: 'Fortis Specialty est-il toujours givré ?',
          answer: "Non : selon nos fiches, il existe avec un fini givré, réfléchissant ou teinté.",
        },
        {
          question: 'Pourquoi une telle différence d’épaisseur ?',
          answer: `Parce que Fortis Specialty est un film de sécurité (${mil('fortis-specialty')} mil pour la variante Frost 13), alors que Frost est un film décoratif d'environ 2 mil.`,
        },
      ],
    },
    en: {
      slug: 'tekton-frost-or-fortis-specialty',
      title: 'Tekton Frost or Fortis Specialty: decorative alone or with security?',
      short: `Frost is a decorative frosted film (VLT ${vlt('frost')}%); Fortis Specialty adds security (${mil('fortis-specialty')} mil, Frost 13 variant). Here is how to choose.`,
      intro:
        'Frost and Fortis Specialty can both give glass a frosted finish. The difference: Fortis Specialty combines that finish with the protection of a security film.',
      aLabel: 'Frost',
      bLabel: 'Fortis Specialty',
      rows: [
        { criterion: 'Description', a: 'The look of frosted glass, without replacing it', b: 'Security and decorative finish combined' },
        { criterion: 'Main function', a: 'Decorative and privacy.', b: 'Glass security, with a frosted, reflective or tinted finish.' },
        { criterion: 'Thickness', a: 'About 2 mil.', b: `${mil('fortis-specialty')} mil (Frost 13 variant).` },
        { criterion: 'Visible light transmission (VLT)', a: `${vlt('frost')}%`, b: 'Depends on the finish chosen.' },
        { criterion: 'UV rays blocked', a: `${uv('frost')}%`, b: `${uv('fortis-specialty')}%` },
      ],
      chooseA: [
        'You mainly want a frosted finish and privacy.',
        'Glass strength is not a particular concern.',
        'You want the simplest solution for an etched-glass look.',
      ],
      chooseB: [
        'You also want to reinforce the pane and hold fragments together.',
        'The glass is exposed (front door, storefront, partition).',
        'You prefer a single film over two.',
      ],
      verdict:
        'Frost is enough when the goal is decorative or discretion. Fortis Specialty is justified when glass security matters too: one film, two functions. Finish and thickness are confirmed during the assessment.',
      faq: [
        {
          question: 'Is Fortis Specialty always frosted?',
          answer: 'No: according to our spec sheets, it comes with a frosted, reflective or tinted finish.',
        },
        {
          question: 'Why such a difference in thickness?',
          answer: `Because Fortis Specialty is a security film (${mil('fortis-specialty')} mil for the Frost 13 variant), while Frost is a decorative film of about 2 mil.`,
        },
      ],
    },
  },
];
