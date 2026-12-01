/**
 * Extra editorial content for each Tekton film page (/films/<slug>/, /en/films/<slug>/).
 * Numbers (VLT, UV %, thickness) are NEVER written here: they come from products.ts /
 * productsEn.ts so the film pages cannot disagree with the product list.
 */
import type { TagKey } from './taxonomy';

export interface FilmExtra {
  slug: string;
  tags: TagKey[];
  glossary: string[];
  /** Other film slugs worth comparing. */
  related: string[];
  fr: { bestFor: string[]; keepInMind: string[] };
  en: { bestFor: string[]; keepInMind: string[] };
}

export const filmExtras: FilmExtra[] = [
  {
    slug: 'clarion',
    tags: ['chaleur', 'uv', 'eblouissement', 'residentiel'],
    glossary: ['vlt', 'uv', 'pellicule-solaire', 'tser'],
    related: ['keramos', 'silver-reflective'],
    fr: {
      bestFor: [
        'Les pièces où l’on tient à garder toute la luminosité naturelle.',
        'Les fenêtres avec une belle vue qu’on ne veut surtout pas assombrir.',
        'Protéger planchers, meubles et tissus des rayons UV sans changer l’allure des fenêtres.',
      ],
      keepInMind: [
        'Avec une transmission lumineuse élevée, l’effet sur l’éblouissement et sur l’intimité est plus modeste qu’avec un film plus foncé.',
        'Le rejet de chaleur réel dépend de votre vitrage et de l’orientation des fenêtres : nous le confirmons lors de l’évaluation.',
      ],
    },
    en: {
      bestFor: [
        'Rooms where you want to keep all the natural light.',
        'Windows with a great view that you do not want to darken.',
        'Protecting floors, furniture and fabrics from UV without changing how the windows look.',
      ],
      keepInMind: [
        'With high visible light transmission, the effect on glare and privacy is more modest than with a darker film.',
        'Actual heat rejection depends on your glass and which way the windows face: we confirm it during the assessment.',
      ],
    },
  },
  {
    slug: 'keramos',
    tags: ['chaleur', 'uv', 'residentiel', 'commercial'],
    glossary: ['pellicule-ceramique', 'infrarouge', 'vlt', 'uv'],
    related: ['clarion', 'silver-reflective'],
    fr: {
      bestFor: [
        'Les façades dont on ne veut pas changer l’apparence : un film céramique reste discret de l’extérieur.',
        'Les pièces où l’on veut limiter la chaleur sans effet miroir.',
        'Les maisons et immeubles où des règles d’apparence encadrent les fenêtres.',
      ],
      keepInMind: [
        'Comme il réfléchit peu la lumière, il n’offre pas l’intimité de jour d’un film réfléchissant.',
        'Le résultat dépend du vitrage et de l’orientation ; c’est vérifié sur place avant la pose.',
      ],
    },
    en: {
      bestFor: [
        'Facades whose appearance you do not want to change: a ceramic film stays discreet from outside.',
        'Rooms where you want to limit heat without a mirror effect.',
        'Homes and buildings where appearance rules regulate the windows.',
      ],
      keepInMind: [
        'Because it reflects little light, it does not give the daytime privacy of a reflective film.',
        'Results depend on the glass and the orientation; this is checked on site before installation.',
      ],
    },
  },
  {
    slug: 'nocturna',
    tags: ['intimite', 'uv', 'residentiel'],
    glossary: ['pellicule-intimite', 'vlt', 'effet-miroir', 'pellicule-givree'],
    related: ['visio', 'frost'],
    fr: {
      bestFor: [
        'Les fenêtres face à la rue ou au voisin, quand on veut de l’intimité de jour sans effet miroir.',
        'Les pièces de vie où l’on veut garder une pièce vivante et lumineuse.',
        'Les façades où un aspect miroir ne conviendrait pas.',
      ],
      keepInMind: [
        'Comme tout film d’intimité transparent, son effet dépend de l’éclairage : le soir, lumière allumée à l’intérieur, on peut voir dedans.',
        'Pour une intimité constante jour et nuit, un film givré comme Frost est plus indiqué.',
      ],
    },
    en: {
      bestFor: [
        'Windows facing the street or a neighbour, when you want daytime privacy without a mirror effect.',
        'Living spaces where you want the room to stay lively and bright.',
        'Facades where a mirror look would not suit.',
      ],
      keepInMind: [
        'Like any transparent privacy film, its effect depends on lighting: in the evening, with the lights on inside, people can see in.',
        'For constant privacy day and night, a frosted film such as Frost is a better fit.',
      ],
    },
  },
  {
    slug: 'visio',
    tags: ['intimite', 'uv', 'residentiel', 'commercial'],
    glossary: ['pellicule-intimite', 'vlt', 'effet-miroir', 'reflexion'],
    related: ['nocturna', 'frost'],
    fr: {
      bestFor: [
        'Les fenêtres très exposées où l’on veut une intimité maximale le jour.',
        'Les espaces où l’on peut accepter une pièce nettement plus sombre en échange de discrétion.',
        'Les pièces d’usage surtout diurne.',
      ],
      keepInMind: [
        'Sa transmission lumineuse est très basse : la pièce sera nettement plus sombre qu’avec un film clair.',
        'L’intimité dépend de l’éclairage : elle ne remplace pas des rideaux le soir lumière allumée.',
      ],
    },
    en: {
      bestFor: [
        'Very exposed windows where you want maximum daytime privacy.',
        'Spaces where a noticeably darker room is an acceptable price for discretion.',
        'Rooms used mainly in daytime.',
      ],
      keepInMind: [
        'Its visible light transmission is very low: the room will be noticeably darker than with a clear film.',
        'Privacy depends on lighting: it does not replace curtains in the evening with the lights on.',
      ],
    },
  },
  {
    slug: 'frost',
    tags: ['decoratif', 'intimite', 'uv', 'residentiel', 'commercial'],
    glossary: ['pellicule-givree', 'pellicule-decorative', 'vlt'],
    related: ['nocturna', 'fortis-specialty'],
    fr: {
      bestFor: [
        'Les salles de bain, portes d’entrée et vitres latérales où l’intimité doit être constante.',
        'Les cloisons de bureau, portes vitrées et vitrines, pour l’image de marque et la discrétion.',
        'Obtenir le look du verre gravé sans remplacer la vitre.',
      ],
      keepInMind: [
        'Un film givré cache la vue dans les deux sens : c’est la vue directe qui disparaît, pas la lumière.',
        'Il peut couvrir toute la vitre ou seulement une bande, pour garder une partie de la vue.',
      ],
    },
    en: {
      bestFor: [
        'Bathrooms, front doors and sidelights where privacy has to be constant.',
        'Office partitions, glass doors and storefronts, for branding and discretion.',
        'Getting the look of etched glass without replacing the pane.',
      ],
      keepInMind: [
        'Frosted film hides the view both ways: it is the direct view that disappears, not the light.',
        'It can cover the whole pane or just a band, to keep part of the view.',
      ],
    },
  },
  {
    slug: 'bronze-reflective',
    tags: ['chaleur', 'uv', 'residentiel', 'commercial'],
    glossary: ['pellicule-reflechissante', 'effet-miroir', 'vlt', 'reflexion'],
    related: ['silver-reflective', 'keramos'],
    fr: {
      bestFor: [
        'Les fenêtres très ensoleillées, exposées au sud ou à l’ouest.',
        'Les façades où une teinte cuivrée s’harmonise avec le bâtiment.',
        'Réduire la chaleur et l’éblouissement tout en gagnant de l’intimité le jour.',
      ],
      keepInMind: [
        'L’aspect miroir de teinte cuivrée change l’apparence de la façade vue de l’extérieur : à valider avant la pose.',
        'Son intimité dépend de l’éclairage : le soir, lumière allumée, on peut voir à l’intérieur.',
      ],
    },
    en: {
      bestFor: [
        'Very sunny windows, facing south or west.',
        'Facades where a coppery tone blends with the building.',
        'Reducing heat and glare while gaining daytime privacy.',
      ],
      keepInMind: [
        'The coppery mirror look changes how the facade appears from outside: confirm it before installation.',
        'Its privacy depends on lighting: in the evening, with the lights on, people can see in.',
      ],
    },
  },
  {
    slug: 'silver-reflective',
    tags: ['chaleur', 'uv', 'residentiel', 'commercial'],
    glossary: ['pellicule-reflechissante', 'effet-miroir', 'tser', 'vlt'],
    related: ['bronze-reflective', 'keramos'],
    fr: {
      bestFor: [
        'Les façades qui reçoivent du soleil sans répit et où le rejet de chaleur est la priorité.',
        'Les bureaux et commerces aux grandes vitres exposées.',
        'Les projets où un aspect miroir argenté est acceptable.',
      ],
      keepInMind: [
        'L’aspect miroir argenté est bien visible de l’extérieur ; certaines copropriétés encadrent l’apparence des fenêtres.',
        'Son intimité dépend de l’éclairage : elle ne fonctionne pas le soir lumière allumée.',
      ],
    },
    en: {
      bestFor: [
        'Facades that get relentless sun, where heat rejection is the priority.',
        'Offices and shops with large exposed windows.',
        'Projects where a silver mirror look is acceptable.',
      ],
      keepInMind: [
        'The silver mirror look is clearly visible from outside; some condo associations regulate how windows look.',
        'Its privacy depends on lighting: it does not work in the evening with the lights on.',
      ],
    },
  },
  {
    slug: 'fortis',
    tags: ['securite', 'uv', 'residentiel', 'commercial'],
    glossary: ['pellicule-securite', 'epaisseur', 'systeme-ancrage', 'verre-trempe'],
    related: ['fortis-specialty', 'fortis-graffiti'],
    fr: {
      bestFor: [
        'Les portes-fenêtres et vitres du rez-de-chaussée où l’on veut ralentir une tentative d’entrée.',
        'Les vitrines et entrées commerciales.',
        'Retenir les éclats de verre en cas de bris accidentel.',
      ],
      keepInMind: [
        'Une pellicule de sécurité ne rend pas le verre incassable et ne remplace ni une alarme ni de bonnes serrures.',
        'Là où la résistance à l’intrusion est prioritaire, un système d’ancrage au cadre améliore la tenue de l’ensemble.',
      ],
    },
    en: {
      bestFor: [
        'Ground-floor patio doors and panes where you want to slow a break-in attempt.',
        'Storefronts and commercial entrances.',
        'Holding glass shards together in case of accidental breakage.',
      ],
      keepInMind: [
        'Security film does not make glass unbreakable and does not replace an alarm or good locks.',
        'Where intrusion resistance is the priority, an attachment system to the frame improves how the whole assembly holds.',
      ],
    },
  },
  {
    slug: 'fortis-specialty',
    tags: ['securite', 'decoratif', 'intimite', 'uv', 'commercial', 'residentiel'],
    glossary: ['pellicule-securite', 'pellicule-givree', 'epaisseur', 'pellicule-decorative'],
    related: ['fortis', 'frost'],
    fr: {
      bestFor: [
        'Les vitres où l’on veut à la fois renforcer le verre et obtenir un fini givré, réfléchissant ou teinté.',
        'Les portes d’entrée vitrées, cloisons et vitrines exposées.',
        'Éviter de superposer deux pellicules : un seul film, deux fonctions.',
      ],
      keepInMind: [
        'Le fini et l’épaisseur qui conviennent à votre vitre se confirment lors de l’évaluation.',
        'Comme pour tout film de sécurité, il retient le verre brisé sans rendre la vitre incassable.',
      ],
    },
    en: {
      bestFor: [
        'Glass where you want both to reinforce it and to get a frosted, reflective or tinted finish.',
        'Glass front doors, partitions and exposed storefronts.',
        'Avoiding layering two films: one film, two functions.',
      ],
      keepInMind: [
        'The finish and thickness that suit your glass are confirmed during the assessment.',
        'As with any security film, it holds broken glass together without making the pane unbreakable.',
      ],
    },
  },
  {
    slug: 'fortis-graffiti',
    tags: ['securite', 'uv', 'commercial'],
    glossary: ['anti-graffiti', 'pellicule-securite', 'couche-anti-rayures'],
    related: ['fortis', 'fortis-specialty'],
    fr: {
      bestFor: [
        'Les vitrines, entrées et vitres exposées au vandalisme.',
        'Protéger le verre des graffitis, des égratignures et des marques volontaires.',
        'Les commerces qui veulent remplacer un film plutôt qu’une vitre.',
      ],
      keepInMind: [
        'C’est un film sacrificiel : on le remplace quand il est abîmé, la vitre n’est pas touchée.',
        'Si les bris et les intrusions sont aussi une préoccupation, un film de sécurité est à considérer.',
      ],
    },
    en: {
      bestFor: [
        'Storefronts, entrances and glass exposed to vandalism.',
        'Protecting glass from graffiti, scratches and deliberate marks.',
        'Shops that would rather replace a film than a pane.',
      ],
      keepInMind: [
        'It is a sacrificial film: you replace it when it is damaged, the glass is not touched.',
        'If breakage and break-ins are also a concern, a security film is worth considering.',
      ],
    },
  },
];

export const filmExtraBySlug = (slug: string): FilmExtra | undefined => filmExtras.find((f) => f.slug === slug);
export const filmHref = (slug: string, lang: 'fr' | 'en'): string => (lang === 'en' ? `/en/films/${slug}/` : `/films/${slug}/`);
