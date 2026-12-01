/**
 * "Vrai ou faux" / myth-buster pages. FR: /idees-recues/<slug>/   EN: /en/myths/<slug>/
 * Verdicts are deliberately honest: some myths are true in part, or "it depends".
 * References (guides, glossary, products) and film numbers are checked/read at build time.
 */
import type { TagKey } from './taxonomy';
import type { ServiceKey } from './glossary';
import { glossary } from './glossary';
import { guides } from './guides';
import { products } from './products';

export type Verdict = 'faux' | 'vrai' | 'depend' | 'partiel';

export interface MythCopy {
  slug: string;
  /** The belief, as people say it. */
  claim: string;
  /** One-line verdict shown under the badge. */
  verdictText: string;
  short: string;
  why: string[];
  reality: string[];
  takeaways: string[];
  advice: string;
}

export interface Myth {
  key: string;
  verdict: Verdict;
  tags: TagKey[];
  service: ServiceKey;
  glossary: string[];
  guides: string[];
  products?: string[];
  fr: MythCopy;
  en: MythCopy;
}

const spec = (slug: string, match: RegExp): number => {
  const s = products.find((p) => p.slug === slug)?.specs.find((x) => match.test(x.label));
  if (!s) throw new Error(`myths: no spec ${match} for ${slug}`);
  return s.value;
};
const vlt = (slug: string) => spec(slug, /VLT/);

export const verdictLabel = (v: Verdict, lang: 'fr' | 'en'): string =>
  ({
    faux: lang === 'en' ? 'False' : 'Faux',
    vrai: lang === 'en' ? 'True' : 'Vrai',
    depend: lang === 'en' ? 'It depends' : 'Ça dépend',
    partiel: lang === 'en' ? 'Partly true' : 'En partie vrai',
  })[v];

export const myths: Myth[] = [
  {
    key: 'maison-sombre',
    verdict: 'depend',
    tags: ['chaleur', 'eblouissement', 'residentiel'],
    service: 'solaire',
    glossary: ['vlt', 'pellicule-ceramique', 'eblouissement'],
    guides: ['salon-sud', 'bureau-domicile'],
    products: ['clarion', 'keramos', 'visio'],
    fr: {
      slug: 'une-pellicule-rend-la-maison-sombre',
      claim: 'Une pellicule rend la maison sombre',
      verdictText: "Ça dépend du film : certains laissent presque toute la lumière, d'autres assombrissent nettement.",
      short: `Pas forcément. Selon nos fiches, Clarion laisse passer ${vlt('clarion')} % de la lumière visible, Visio seulement ${vlt('visio')} %. Le film se choisit selon la luminosité voulue.`,
      why: [
        "On pense à une vitre teintée de voiture, très foncée.",
        "Certains films, surtout réfléchissants ou d'intimité, assombrissent réellement la pièce.",
      ],
      reality: [
        `La transmission lumineuse (VLT) varie énormément d'un film à l'autre. Dans notre gamme, Clarion a une VLT de ${vlt('clarion')} %, Keramos de ${vlt('keramos')} %, tandis que Visio descend à ${vlt('visio')} %.`,
        "Un film clair garde la pièce lumineuse et change peu l'apparence de la fenêtre. Un film plus foncé réduit davantage l'éblouissement et offre plus d'intimité de jour, au prix d'une pièce plus sombre.",
        "C'est donc un choix, pas une fatalité : on part de ce qui vous dérange (chaleur, éblouissement, intimité) et on ajuste la luminosité.",
      ],
      takeaways: [
        "La luminosité d'une pièce dépend de la VLT du film choisi.",
        "Un film clair ou céramique garde presque toute la lumière.",
        "Plus le film est foncé, plus l'éblouissement et la visibilité diminuent.",
      ],
      advice: "Dites-nous si la luminosité est une priorité : nous choisirons le film en conséquence et vous le montrerons sur un échantillon lors de l'évaluation.",
    },
    en: {
      slug: 'window-film-makes-the-house-dark',
      claim: 'Window film makes the house dark',
      verdictText: 'It depends on the film: some let almost all the light through, others darken noticeably.',
      short: `Not necessarily. According to our spec sheets, Clarion lets ${vlt('clarion')}% of visible light through, Visio only ${vlt('visio')}%. The film is chosen for the brightness you want.`,
      why: [
        'People think of a very dark car window tint.',
        'Some films, especially reflective or privacy ones, really do darken the room.',
      ],
      reality: [
        `Visible light transmission (VLT) varies enormously from one film to another. In our range, Clarion has a VLT of ${vlt('clarion')}%, Keramos ${vlt('keramos')}%, while Visio goes down to ${vlt('visio')}%.`,
        'A clear film keeps the room bright and barely changes how the window looks. A darker film reduces glare more and gives more daytime privacy, at the cost of a darker room.',
        'So it is a choice, not a given: we start from what bothers you (heat, glare, privacy) and adjust the brightness.',
      ],
      takeaways: [
        'A room’s brightness depends on the VLT of the chosen film.',
        'A clear or ceramic film keeps almost all the light.',
        'The darker the film, the more glare and visibility drop.',
      ],
      advice: 'Tell us if brightness is a priority: we will choose the film accordingly and show you a sample during the assessment.',
    },
  },
  {
    key: 'casse-les-vitres',
    verdict: 'depend',
    tags: ['vitrage', 'installation'],
    service: 'solaire',
    glossary: ['stress-thermique', 'double-vitrage', 'low-e'],
    guides: ['bris-thermique', 'fenetres-low-e'],
    fr: {
      slug: 'une-pellicule-fait-casser-les-vitres',
      claim: 'Une pellicule fait casser les vitres',
      verdictText: "Rarement, mais le risque existe avec certains films et certains vitrages : c'est pourquoi on vérifie avant la pose.",
      short: "Le stress thermique peut fissurer une vitre dans certains cas. Un film adapté et une évaluation sérieuse permettent de maîtriser ce risque.",
      why: [
        "On a entendu une histoire de vitre fissurée après une pose.",
        "Certains films très absorbants chauffent réellement le verre.",
      ],
      reality: [
        "Une vitre peut fissurer quand une partie chauffe beaucoup plus qu'une autre. Un film qui absorbe beaucoup de chaleur augmente la température du verre, ce qui peut accroître le risque sur certains vitrages : grande taille, déjà teinté, bords abîmés.",
        "Ce n'est pas une fatalité. Les fabricants publient des recommandations selon le type et la taille du verre, et un film clair ou réfléchissant absorbe en général moins de chaleur qu'un film foncé absorbant.",
        "Aucune pose ne ramène le risque à zéro sur un verre déjà endommagé (éclat sur un bord, fissure) : on le signale avant d'installer.",
      ],
      takeaways: [
        "Le risque vient surtout des films très absorbants sur certains vitrages.",
        "Il se gère en choisissant un film compatible avec le verre.",
        "Un verre déjà endommagé demande une attention particulière.",
      ],
      advice: "Faites évaluer votre vitrage avant de choisir un film. Un installateur sérieux vérifie le type, la taille et l'état du verre.",
    },
    en: {
      slug: 'window-film-makes-windows-crack',
      claim: 'Window film makes windows crack',
      verdictText: 'Rarely, but the risk exists with some films and some glass: that is why we check before installing.',
      short: 'Thermal stress can crack a pane in some cases. A suitable film and a serious assessment keep this risk under control.',
      why: [
        'People have heard a story about a pane cracking after an installation.',
        'Some highly absorbent films really do heat the glass.',
      ],
      reality: [
        'A pane can crack when one part gets much hotter than another. A film that absorbs a lot of heat raises the glass temperature, which can increase the risk on some glass: large, already tinted, damaged edges.',
        'It is not inevitable. Manufacturers publish guidance by glass type and size, and a clear or reflective film generally absorbs less heat than a dark absorbent one.',
        'No installation brings the risk to zero on already damaged glass (an edge chip, a crack): we point it out before installing.',
      ],
      takeaways: [
        'The risk mainly comes from highly absorbent films on certain glass.',
        'It is managed by choosing a film compatible with the glass.',
        'Already damaged glass needs particular attention.',
      ],
      advice: 'Have your glass assessed before choosing a film. A serious installer checks the type, size and condition of the glass.',
    },
  },
  {
    key: 'se-decolle',
    verdict: 'depend',
    tags: ['installation'],
    service: 'solaire',
    glossary: ['adhesif', 'temps-de-sechage', 'pose-interieure'],
    guides: ['bulles-apres-pose'],
    fr: {
      slug: 'une-pellicule-se-decolle-ou-jaunit',
      claim: 'Une pellicule se décolle ou jaunit avec le temps',
      verdictText: "Ça dépend de la qualité du film et de la pose : un film de qualité bien posé est conçu pour rester clair.",
      short: "Un film bas de gamme ou mal posé peut former des bulles, se décoller ou changer de teinte. Un film de qualité posé correctement est conçu pour durer.",
      why: [
        "On a déjà vu de vieilles pellicules bullées ou violacées, souvent posées à la maison ou avec des produits d'entrée de gamme.",
        "Les films exposés à l'extérieur vieillissent plus vite.",
      ],
      reality: [
        "La tenue d'une pellicule dépend de trois choses : la qualité du film et de son adhésif, la qualité de la pose, et l'exposition. Un adhésif de qualité reste clair avec le temps et permet un retrait propre.",
        "Une pose intérieure protège le film des intempéries ; une pose extérieure l'expose à la pluie, aux UV et au gel, et a généralement une durée de vie plus courte.",
        "Un peu de voile ou de petites bulles d'eau juste après la pose sont normaux : c'est le temps de séchage, pas un défaut.",
      ],
      takeaways: [
        "La qualité du film et de la pose fait la différence.",
        "La pose intérieure est la plus durable.",
        "Voile et bulles d'eau après la pose sont normaux pendant le séchage.",
      ],
      advice: "Demandez le nom du film, son fabricant et ses conditions de garantie avant de décider, et comparez des films de fabricants reconnus.",
    },
    en: {
      slug: 'window-film-peels-or-yellows',
      claim: 'Window film peels or turns yellow over time',
      verdictText: 'It depends on film quality and installation: a quality film installed properly is designed to stay clear.',
      short: 'A cheap or badly installed film can bubble, peel or change colour. A quality film installed correctly is designed to last.',
      why: [
        'People have seen old bubbled or purplish films, often installed at home or with entry-level products.',
        'Films exposed outdoors age faster.',
      ],
      reality: [
        'How a film holds up depends on three things: the quality of the film and its adhesive, the quality of the installation, and exposure. A quality adhesive stays clear over time and allows clean removal.',
        'An interior installation protects the film from the weather; an exterior installation exposes it to rain, UV and frost, and generally has a shorter life.',
        'A little haze or small water bubbles right after installation are normal: it is curing time, not a defect.',
      ],
      takeaways: [
        'Film and installation quality make the difference.',
        'Interior installation is the most durable.',
        'Haze and water bubbles after installation are normal during curing.',
      ],
      advice: 'Ask for the film’s name, its manufacturer and its warranty terms before deciding, and compare films from recognised manufacturers.',
    },
  },
  {
    key: 'annule-garantie',
    verdict: 'depend',
    tags: ['vitrage', 'installation'],
    service: 'solaire',
    glossary: ['double-vitrage', 'low-e', 'stress-thermique'],
    guides: ['fenetres-low-e', 'pellicule-ou-remplacer'],
    fr: {
      slug: 'une-pellicule-annule-la-garantie-des-fenetres',
      claim: 'Une pellicule annule la garantie des fenêtres',
      verdictText: "Ça dépend du fabricant de vos fenêtres : certains encadrent les pellicules, d'autres non.",
      short: "Il n'y a pas de règle unique. Les conditions varient selon le fabricant de fenêtres ; il faut les vérifier avant l'installation.",
      why: [
        "Certaines garanties de fenêtres mentionnent les films ou les revêtements ajoutés.",
        "Le risque de stress thermique inquiète les fabricants.",
      ],
      reality: [
        "Chaque fabricant de fenêtres a ses propres conditions. Certains autorisent les pellicules d'un type précis, d'autres excluent les bris causés par un film, d'autres ne disent rien.",
        "Le plus sûr est de lire la garantie de vos fenêtres, ou de demander au fabricant ou au détaillant, avant de poser un film.",
        "Choisir un film compatible avec votre vitrage et le faire poser par un professionnel réduit les risques.",
      ],
      takeaways: [
        "Il n'existe pas de réponse universelle : cela dépend du fabricant.",
        "Vérifiez la garantie avant l'installation, par écrit si possible.",
        "Un film compatible avec le vitrage limite les risques de bris.",
      ],
      advice: "Gardez la facture ou la fiche de vos fenêtres : elle aide à identifier le vitrage et à poser la bonne question au fabricant.",
    },
    en: {
      slug: 'window-film-voids-window-warranty',
      claim: 'Window film voids the window warranty',
      verdictText: 'It depends on your window manufacturer: some regulate films, others do not.',
      short: 'There is no single rule. Terms vary by window manufacturer; they should be checked before installation.',
      why: [
        'Some window warranties mention added films or coatings.',
        'The risk of thermal stress worries manufacturers.',
      ],
      reality: [
        'Each window manufacturer has its own terms. Some allow certain types of film, others exclude breakage caused by a film, others say nothing.',
        'The safest approach is to read your window warranty, or ask the manufacturer or retailer, before applying film.',
        'Choosing a film compatible with your glass and having it installed by a professional reduces the risks.',
      ],
      takeaways: [
        'There is no universal answer: it depends on the manufacturer.',
        'Check the warranty before installation, in writing if possible.',
        'A film compatible with the glass limits the risk of breakage.',
      ],
      advice: 'Keep your windows’ invoice or spec sheet: it helps identify the glass and ask the manufacturer the right question.',
    },
  },
  {
    key: 'changer-fenetres',
    verdict: 'faux',
    tags: ['vitrage', 'chaleur', 'residentiel'],
    service: 'solaire',
    glossary: ['pellicule-solaire', 'double-vitrage', 'retrait'],
    guides: ['pellicule-ou-remplacer', 'chambre-surchauffe'],
    fr: {
      slug: 'il-faut-changer-les-fenetres-pour-regler-la-chaleur',
      claim: 'Il faut changer ses fenêtres pour régler un problème de chaleur ou d’intimité',
      verdictText: "Faux dans la plupart des cas : si vos fenêtres sont en bon état, une pellicule règle souvent le problème.",
      short: "Si vos fenêtres sont en bon état, une pellicule règle souvent la chaleur, l'éblouissement ou l'intimité. Le remplacement s'impose si elles sont abîmées ou mal scellées.",
      why: [
        "Quand une pièce surchauffe, on suppose que les fenêtres sont en cause.",
        "Des fenêtres neuves isolent mieux, ce qui laisse croire qu'elles règlent tout.",
      ],
      reality: [
        "Une pellicule agit sur ce qui traverse le verre : chaleur du soleil, UV, lumière, vue. Elle règle donc bien la surchauffe, l'éblouissement et l'intimité sans travaux.",
        "Le remplacement améliore l'isolation, l'étanchéité et le fonctionnement. Il est justifié quand les fenêtres sont pourries, mal scellées (buée entre les vitres), ne ferment plus bien, ou quand l'isolation hivernale est l'objectif principal.",
        "Même des fenêtres neuves peuvent laisser entrer beaucoup de soleil : le remplacement ne règle pas à lui seul une pièce orientée ouest.",
      ],
      takeaways: [
        "Pellicule : chaleur du soleil, éblouissement, UV, intimité.",
        "Remplacement : isolation, étanchéité, état de la fenêtre.",
        "Les deux peuvent se combiner.",
      ],
      advice: "Si une fenêtre montre de la buée entre les vitres, des courants d'air ou un cadre abîmé, nous vous le dirons : une pellicule ne réglera pas ce problème.",
    },
    en: {
      slug: 'you-must-replace-windows-to-fix-heat',
      claim: 'You have to replace your windows to fix a heat or privacy problem',
      verdictText: 'False in most cases: if your windows are in good shape, film often solves the problem.',
      short: 'If your windows are in good shape, film often fixes heat, glare or privacy. Replacement is called for if they are damaged or poorly sealed.',
      why: [
        'When a room overheats, people assume the windows are at fault.',
        'New windows insulate better, which suggests they fix everything.',
      ],
      reality: [
        'Film acts on what passes through the glass: solar heat, UV, light, the view. It therefore fixes overheating, glare and privacy well, without construction.',
        'Replacement improves insulation, sealing and operation. It is justified when windows are rotten, poorly sealed (fog between panes), no longer close properly, or when winter insulation is the main goal.',
        'Even new windows can let in a lot of sun: replacement alone does not fix a west-facing room.',
      ],
      takeaways: [
        'Film: solar heat, glare, UV, privacy.',
        'Replacement: insulation, sealing, condition of the window.',
        'The two can be combined.',
      ],
      advice: 'If a window shows fog between the panes, drafts or a damaged frame, we will tell you: film will not fix that problem.',
    },
  },
  {
    key: 'miroir-jour-nuit',
    verdict: 'faux',
    tags: ['intimite'],
    service: 'intimite',
    glossary: ['effet-miroir', 'pellicule-reflechissante', 'pellicule-givree'],
    guides: ['intimite-le-soir', 'coin-de-rue'],
    products: ['frost', 'silver-reflective'],
    fr: {
      slug: 'un-film-reflechissant-protege-jour-et-nuit',
      claim: 'Un film réfléchissant donne de l’intimité jour et nuit',
      verdictText: "Faux : l'effet miroir s'inverse la nuit, quand l'intérieur est plus éclairé que l'extérieur.",
      short: "Un film réfléchissant protège du côté le plus sombre. Le jour, c'est l'intérieur ; le soir, lumière allumée, c'est l'extérieur qui voit chez vous.",
      why: [
        "On voit des vitres miroir le jour et on imagine qu'elles le restent.",
        "Le terme « miroir sans tain » laisse croire à un effet permanent.",
      ],
      reality: [
        "Un film réfléchissant renvoie une partie de la lumière et en laisse passer une autre : on voit surtout la lumière du côté le plus éclairé. Le jour, l'extérieur est plus lumineux, donc les passants voient leur reflet.",
        "Le soir, l'intérieur éclairé devient plus lumineux : ce sont les occupants qui voient leur reflet, et les passants voient à l'intérieur.",
        "Pour une intimité constante, il faut un film qui brouille la vue, comme un givré, ou garder des rideaux pour la nuit.",
      ],
      takeaways: [
        "L'effet miroir dépend de l'éclairage relatif.",
        "Le soir, lumière allumée, on peut voir dedans.",
        "Givré pour une intimité constante ; réfléchissant pour le jour.",
      ],
      advice: "Avant de choisir un film d'intimité, déterminez à quel moment vous en avez besoin, de jour seulement ou aussi le soir.",
    },
    en: {
      slug: 'reflective-film-protects-day-and-night',
      claim: 'Reflective film gives privacy day and night',
      verdictText: 'False: the mirror effect reverses at night, when the inside is brighter than the outside.',
      short: 'Reflective film protects from the darker side. In daytime that is the inside; in the evening, with the lights on, the outside can see in.',
      why: [
        'People see mirror-like windows in daytime and imagine they stay that way.',
        'The term "one-way mirror" suggests a permanent effect.',
      ],
      reality: [
        'Reflective film bounces some light back and lets some through: you mostly see light from the brighter side. In daytime the outside is brighter, so passers-by see their own reflection.',
        'In the evening the lit interior becomes brighter: the occupants see their reflection, and passers-by see in.',
        'For constant privacy you need a film that blurs the view, like frosted film, or curtains for the night.',
      ],
      takeaways: [
        'The mirror effect depends on relative lighting.',
        'In the evening, with the lights on, people can see in.',
        'Frosted for constant privacy; reflective for daytime.',
      ],
      advice: 'Before choosing a privacy film, decide when you need it: daytime only, or evening too.',
    },
  },
  {
    key: 'fonce-bloque-plus',
    verdict: 'faux',
    tags: ['chaleur', 'uv'],
    service: 'solaire',
    glossary: ['vlt', 'tser', 'pellicule-ceramique', 'uv'],
    guides: ['salon-sud', 'plancher-decolore'],
    products: ['clarion', 'keramos'],
    fr: {
      slug: 'un-film-fonce-bloque-plus-de-chaleur-et-duv',
      claim: 'Un film foncé bloque plus de chaleur et d’UV qu’un film clair',
      verdictText: "Faux : la teinte ne dit rien de la performance. Les UV sont bloqués même par des films très clairs.",
      short: `La plupart des films bloquent la quasi-totalité des UV, quelle que soit leur teinte. Clarion, qui laisse passer ${vlt('clarion')} % de la lumière, bloque ${spec('clarion', /UV/)} % des UV.`,
      why: [
        "Instinctivement, plus c'est foncé, plus on croit que ça protège.",
        "Les premiers films du marché étaient surtout des films foncés.",
      ],
      reality: [
        `Les UV et la chaleur ne dépendent pas de la teinte visible. Selon nos fiches, Clarion (VLT ${vlt('clarion')} %) et Visio (VLT ${vlt('visio')} %) bloquent tous deux ${spec('clarion', /UV/)} % des rayons UV.`,
        "Pour la chaleur, ce n'est pas la teinte mais la technologie du film qui compte : un film céramique peut rester clair tout en rejetant beaucoup de chaleur, parce qu'il vise surtout l'infrarouge.",
        "Un film plus foncé réduit en revanche davantage l'éblouissement et la visibilité depuis l'extérieur.",
      ],
      takeaways: [
        "La protection UV ne dépend pas de la teinte.",
        "Un film clair performant peut bien réduire la chaleur.",
        "La teinte sert surtout à régler l'éblouissement et l'intimité.",
      ],
      advice: "Comparez les films sur leur transmission lumineuse (VLT), le blocage des UV et le rejet d'énergie solaire, pas seulement sur leur teinte.",
    },
    en: {
      slug: 'dark-film-blocks-more-heat-and-uv',
      claim: 'A dark film blocks more heat and UV than a clear one',
      verdictText: 'False: shade says nothing about performance. UV is blocked even by very clear films.',
      short: `Most films block nearly all UV, whatever their shade. Clarion, which lets ${vlt('clarion')}% of light through, blocks ${spec('clarion', /UV/)}% of UV.`,
      why: [
        'Instinctively, the darker it is, the more protective it seems.',
        'The first films on the market were mostly dark ones.',
      ],
      reality: [
        `UV and heat do not depend on the visible shade. According to our spec sheets, Clarion (VLT ${vlt('clarion')}%) and Visio (VLT ${vlt('visio')}%) both block ${spec('clarion', /UV/)}% of UV rays.`,
        'For heat, it is the film’s technology that counts, not the shade: a ceramic film can stay clear while rejecting a lot of heat, because it mainly targets infrared.',
        'A darker film does, however, reduce glare and visibility from outside more.',
      ],
      takeaways: [
        'UV protection does not depend on shade.',
        'A high-performance clear film can reduce heat well.',
        'Shade mainly adjusts glare and privacy.',
      ],
      advice: 'Compare films on visible light transmission (VLT), UV blocking and solar energy rejection, not just shade.',
    },
  },
  {
    key: 'incassable',
    verdict: 'faux',
    tags: ['securite'],
    service: 'securite',
    glossary: ['pellicule-securite', 'systeme-ancrage', 'epaisseur'],
    guides: ['porte-fenetre', 'enfants-eclats'],
    products: ['fortis'],
    fr: {
      slug: 'une-pellicule-de-securite-rend-la-vitre-incassable',
      claim: 'Une pellicule de sécurité rend la vitre incassable',
      verdictText: "Faux : le verre se brise toujours, mais ses fragments restent en place.",
      short: "Une pellicule de sécurité retient les éclats et ralentit une intrusion, mais ne rend pas la vitre incassable et ne remplace ni serrures ni alarme.",
      why: [
        "Le nom « pellicule de sécurité » laisse imaginer une protection totale.",
        "Les photos de vitres fissurées mais encore en place impressionnent.",
      ],
      reality: [
        "Le rôle d'une pellicule de sécurité est de retenir les fragments du verre brisé ensemble. La vitre se fissure, mais reste en place : l'effraction est ralentie et les éclats ne sont pas projetés.",
        "Sa performance dépend de son épaisseur, du vitrage et de la façon dont elle est retenue dans le cadre. Un système d'ancrage améliore la tenue de l'ensemble.",
        "Elle ne renforce ni le cadre ni la serrure, et ne remplace pas un système d'alarme ni un verre de sécurité exigé par le code.",
      ],
      takeaways: [
        "Elle retient les éclats, elle ne rend pas le verre incassable.",
        "L'épaisseur et l'ancrage améliorent la performance.",
        "Elle complète les serrures et l'alarme, sans les remplacer.",
      ],
      advice: "Pour une porte-fenêtre ou une vitrine, on évalue le niveau de protection visé et on propose l'épaisseur et l'ancrage adaptés.",
    },
    en: {
      slug: 'security-film-makes-glass-unbreakable',
      claim: 'Security film makes glass unbreakable',
      verdictText: 'False: the glass still breaks, but its fragments stay in place.',
      short: 'Security film holds fragments together and slows a break-in, but does not make glass unbreakable and does not replace locks or an alarm.',
      why: [
        'The name "security film" suggests total protection.',
        'Photos of cracked but still-intact panes are impressive.',
      ],
      reality: [
        'A security film’s role is to hold the pieces of broken glass together. The pane cracks but stays in place: a break-in is slowed and shards are not thrown.',
        'Its performance depends on its thickness, the glass and how it is held in the frame. An attachment system improves how the whole assembly holds.',
        'It does not strengthen the frame or the lock, and does not replace an alarm system or code-required safety glass.',
      ],
      takeaways: [
        'It holds shards together; it does not make glass unbreakable.',
        'Thickness and attachment improve performance.',
        'It complements locks and the alarm without replacing them.',
      ],
      advice: 'For a patio door or storefront, we assess the level of protection you are aiming for and propose the right thickness and attachment.',
    },
  },
  {
    key: 'irreversible',
    verdict: 'faux',
    tags: ['installation', 'residentiel'],
    service: 'solaire',
    glossary: ['retrait', 'adhesif', 'entretien'],
    guides: ['locataire', 'pellicule-ou-remplacer'],
    fr: {
      slug: 'on-ne-peut-pas-retirer-une-pellicule',
      claim: 'Une pellicule ne peut plus être retirée une fois posée',
      verdictText: "Faux : un professionnel peut la retirer et nettoyer l'adhésif sans abîmer le verre.",
      short: "Une pellicule se retire : le film se décolle et les résidus d'adhésif se nettoient. C'est ce qui la rend adaptée aux locataires et aux changements d'image de marque.",
      why: [
        "On pense à un autocollant qui laisse des traces collantes.",
        "Le retrait fait peur quand on a vu un film vieux de plusieurs années.",
      ],
      reality: [
        "Le retrait d'une pellicule consiste à décoller le film, puis à nettoyer les résidus d'adhésif. Fait correctement, il ne laisse pas de trace sur le verre.",
        "Un adhésif de qualité est conçu pour permettre ce retrait propre. Sur les vitrages sensibles ou à revêtement, mieux vaut confier l'opération à un professionnel plutôt qu'utiliser des lames ou des produits forts.",
        "C'est pourquoi la pellicule est une solution réversible : on peut la remplacer, changer de film ou la retirer à la vente d'une maison ou à la fin d'un bail.",
      ],
      takeaways: [
        "Le retrait est possible et propre s'il est bien fait.",
        "À confier à un professionnel sur les vitrages sensibles.",
        "La réversibilité facilite les décisions : locataires, changement d'image.",
      ],
      advice: "Si vous êtes locataire ou prévoyez un changement, parlez-en au moment de l'estimation : on tient compte du retrait dans le choix du film.",
    },
    en: {
      slug: 'window-film-cannot-be-removed',
      claim: 'Window film cannot be removed once applied',
      verdictText: 'False: a professional can remove it and clean off the adhesive without damaging the glass.',
      short: 'Film can be removed: it peels off and adhesive residue is cleaned away. That is what makes it suitable for renters and rebranding.',
      why: [
        'People think of a sticker that leaves sticky marks.',
        'Removal sounds scary when you have seen a film that is several years old.',
      ],
      reality: [
        'Removing a film means peeling it off and then cleaning away adhesive residue. Done properly, it leaves no mark on the glass.',
        'A quality adhesive is designed to allow that clean removal. On sensitive or coated glass, it is better to have a professional do it rather than using blades or harsh products.',
        'That is why film is a reversible solution: you can replace it, switch films or remove it when selling a house or at the end of a lease.',
      ],
      takeaways: [
        'Removal is possible and clean if done properly.',
        'Best left to a professional on sensitive glass.',
        'Reversibility makes decisions easier: renters, rebranding.',
      ],
      advice: 'If you rent or plan a change, mention it at the estimate: removal is taken into account when choosing the film.',
    },
  },
  {
    key: 'inutile-hiver',
    verdict: 'depend',
    tags: ['chaleur', 'residentiel'],
    service: 'solaire',
    glossary: ['shgc', 'orientation', 'confort-thermique'],
    guides: ['salon-sud', 'pellicule-ou-remplacer'],
    fr: {
      slug: 'une-pellicule-fait-perdre-la-chaleur-du-soleil-en-hiver',
      claim: 'Une pellicule solaire nous prive de la chaleur gratuite du soleil en hiver',
      verdictText: "Ça dépend de l'orientation : sur une fenêtre plein sud, il y a un compromis ; ailleurs, l'effet est faible.",
      short: "Une pellicule solaire réduit aussi un peu le gain de chaleur du soleil l'hiver. Le compromis concerne surtout les fenêtres orientées sud.",
      why: [
        "Au Québec, le soleil d'hiver réchauffe agréablement les pièces orientées sud.",
        "Un film qui bloque la chaleur l'été en bloque logiquement un peu l'hiver.",
      ],
      reality: [
        "C'est vrai : un film qui limite le gain solaire fait aussi baisser un peu le gain de chaleur gratuit en hiver, surtout sur une fenêtre plein sud qui reçoit un soleil bas et direct.",
        "L'effet est moins marqué sur les fenêtres orientées nord et est, qui reçoivent peu de soleil direct, et le problème de surchauffe est souvent plus important en été qu'il ne l'est en hiver.",
        "On peut aussi choisir un film plus clair, qui limite moins le gain solaire, pour les pièces où la chaleur hivernale compte.",
      ],
      takeaways: [
        "Le compromis existe surtout pour les fenêtres plein sud.",
        "Les fenêtres nord et est sont peu concernées.",
        "Un film clair limite moins le gain solaire hivernal.",
      ],
      advice: "Dites-nous quelles pièces profitent du soleil d'hiver : on peut traiter seulement les fenêtres qui posent problème en été.",
    },
    en: {
      slug: 'solar-film-costs-you-free-winter-heat',
      claim: 'Solar film takes away free winter sun heat',
      verdictText: 'It depends on orientation: on a due-south window there is a trade-off; elsewhere the effect is small.',
      short: 'Solar film also slightly reduces solar heat gain in winter. The trade-off mainly concerns south-facing windows.',
      why: [
        'In Quebec, winter sun pleasantly warms south-facing rooms.',
        'A film that blocks heat in summer logically blocks a little in winter too.',
      ],
      reality: [
        'It is true: a film that limits solar gain also lowers free heat gain a little in winter, especially on a due-south window that gets low, direct sun.',
        'The effect is less pronounced on north- and east-facing windows, which get little direct sun, and overheating is often a bigger issue in summer than in winter.',
        'A clearer film, which limits solar gain less, can also be chosen for rooms where winter warmth matters.',
      ],
      takeaways: [
        'The trade-off mainly exists for due-south windows.',
        'North and east windows are little affected.',
        'A clear film limits winter solar gain less.',
      ],
      advice: 'Tell us which rooms benefit from winter sun: we can treat only the windows that cause problems in summer.',
    },
  },
  {
    key: 'toutes-pareilles',
    verdict: 'faux',
    tags: ['chaleur', 'intimite', 'securite', 'decoratif'],
    service: 'solaire',
    glossary: ['vlt', 'tser', 'epaisseur', 'pellicule-ceramique'],
    guides: ['pellicule-ou-remplacer', 'salon-sud'],
    products: ['clarion', 'visio', 'frost', 'fortis'],
    fr: {
      slug: 'toutes-les-pellicules-pour-fenetres-se-valent',
      claim: 'Toutes les pellicules pour fenêtres se valent',
      verdictText: "Faux : un film solaire, d'intimité, de sécurité ou décoratif ne répond pas au même besoin.",
      short: `Un film se choisit selon un besoin : chaleur, intimité, sécurité, décor. Dans notre gamme, la transmission lumineuse va de ${vlt('visio')} % (Visio) à ${vlt('frost')} % (Frost).`,
      why: [
        "De l'extérieur, toutes les pellicules ressemblent à une vitre un peu teintée.",
        "Certains vendeurs parlent de « la pellicule » comme d'un produit unique.",
      ],
      reality: [
        `Les films diffèrent par leur fonction et leurs caractéristiques. Dans la gamme Tekton que nous installons, la transmission lumineuse varie de ${vlt('visio')} % pour Visio à ${vlt('clarion')} % pour Clarion et ${vlt('frost')} % pour Frost. Les films de sécurité Fortis vont jusqu'à ${spec('fortis', /paisseur/)} mil d'épaisseur.`,
        "Un film solaire vise la chaleur et les UV, un film d'intimité la visibilité, un film de sécurité la tenue du verre en cas de bris, un film décoratif l'apparence. Un mauvais choix de film donne un mauvais résultat, même bien posé.",
        "Le fabricant, l'adhésif, la couche de surface et les garanties diffèrent aussi d'un produit à l'autre.",
      ],
      takeaways: [
        "Le bon film dépend du besoin : chaleur, intimité, sécurité ou décor.",
        "Les caractéristiques varient beaucoup d'un film à l'autre.",
        "Comparez des films précis, pas « la pellicule » en général.",
      ],
      advice: "Demandez toujours le nom exact du film proposé et sa fiche technique, et comparez-les entre soumissions.",
    },
    en: {
      slug: 'all-window-films-are-the-same',
      claim: 'All window films are the same',
      verdictText: 'False: a solar, privacy, security or decorative film does not meet the same need.',
      short: `A film is chosen for a need: heat, privacy, security, decor. In our range, visible light transmission goes from ${vlt('visio')}% (Visio) to ${vlt('frost')}% (Frost).`,
      why: [
        'From outside, all films look like slightly tinted glass.',
        'Some sellers talk about "the film" as if it were a single product.',
      ],
      reality: [
        `Films differ in function and characteristics. In the Tekton range we install, visible light transmission varies from ${vlt('visio')}% for Visio to ${vlt('clarion')}% for Clarion and ${vlt('frost')}% for Frost. Fortis security films go up to ${spec('fortis', /paisseur/)} mil thick.`,
        'A solar film targets heat and UV, a privacy film visibility, a security film how the glass holds if it breaks, a decorative film the look. A wrong film choice gives a wrong result, even when well installed.',
        'The manufacturer, adhesive, surface coating and warranties also differ from one product to another.',
      ],
      takeaways: [
        'The right film depends on the need: heat, privacy, security or decor.',
        'Characteristics vary widely from one film to another.',
        'Compare specific films, not "film" in general.',
      ],
      advice: 'Always ask for the exact name of the proposed film and its spec sheet, and compare them across quotes.',
    },
  },
  {
    key: 'low-e-suffit',
    verdict: 'faux',
    tags: ['vitrage', 'chaleur'],
    service: 'solaire',
    glossary: ['low-e', 'shgc', 'double-vitrage', 'tser'],
    guides: ['fenetres-low-e', 'chambre-surchauffe'],
    fr: {
      slug: 'avec-des-fenetres-low-e-une-pellicule-est-inutile',
      claim: 'Avec des fenêtres neuves Low-E, une pellicule est inutile',
      verdictText: "Faux : le Low-E isole, il ne contrôle pas forcément le soleil, l'éblouissement ni l'intimité.",
      short: "Le revêtement Low-E améliore l'isolation. Une pièce orientée ouest peut quand même surchauffer, éblouir ou manquer d'intimité avec des fenêtres neuves.",
      why: [
        "Des fenêtres neuves se vendent comme « haute performance ».",
        "On confond isolation et contrôle du soleil.",
      ],
      reality: [
        "Le verre Low-E limite surtout les échanges de chaleur par rayonnement, pour mieux isoler. Selon le revêtement, il laisse encore entrer une part plus ou moins grande de la chaleur du soleil.",
        "Il n'offre aucune intimité et ne réduit l'éblouissement que de façon limitée.",
        "On peut poser une pellicule sur un verre Low-E, à condition de choisir un film compatible avec le vitrage, ce qui est vérifié avant la pose.",
      ],
      takeaways: [
        "Low-E : isolation. Pellicule : soleil, éblouissement, intimité.",
        "Des fenêtres neuves peuvent surchauffer quand même.",
        "Les deux se complètent, avec un film compatible.",
      ],
      advice: "Gardez la fiche de vos fenêtres : elle nous aide à identifier le vitrage et à choisir un film compatible.",
    },
    en: {
      slug: 'with-low-e-windows-film-is-pointless',
      claim: 'With new Low-E windows, window film is pointless',
      verdictText: 'False: Low-E insulates, it does not necessarily control sun, glare or privacy.',
      short: 'Low-E coating improves insulation. A west-facing room can still overheat, glare or lack privacy with new windows.',
      why: [
        'New windows are sold as "high performance".',
        'People confuse insulation with sun control.',
      ],
      reality: [
        'Low-E glass mainly limits radiant heat transfer, to insulate better. Depending on the coating, it still lets in a larger or smaller share of the sun’s heat.',
        'It offers no privacy and reduces glare only to a limited extent.',
        'Film can go on Low-E glass, as long as a compatible film is chosen, which is checked before installation.',
      ],
      takeaways: [
        'Low-E: insulation. Film: sun, glare, privacy.',
        'New windows can still overheat.',
        'The two complement each other, with a compatible film.',
      ],
      advice: 'Keep your windows’ spec sheet: it helps us identify the glass and choose a compatible film.',
    },
  },
  {
    key: 'bulles-defaut',
    verdict: 'faux',
    tags: ['installation'],
    service: 'solaire',
    glossary: ['temps-de-sechage', 'adhesif', 'entretien'],
    guides: ['bulles-apres-pose'],
    fr: {
      slug: 'des-bulles-apres-la-pose-signifient-une-mauvaise-installation',
      claim: 'Des bulles ou un voile après la pose signifient une mauvaise installation',
      verdictText: "Faux la plupart du temps : c'est l'eau du séchage, qui disparaît d'elle-même.",
      short: "Un léger voile et de petites poches d'eau sont normaux pendant le temps de séchage. Une bulle d'air nette ou une poussière visible, elles, sont à signaler.",
      why: [
        "Le lendemain de la pose, la vitre paraît trouble.",
        "Des bulles d'eau ressemblent à des défauts.",
      ],
      reality: [
        "Un peu d'eau de la solution de pose reste entre le film et le verre et s'évapore lentement à travers la pellicule. Pendant ce temps, on voit un voile ou de petites bulles d'eau qui disparaissent d'elles-mêmes.",
        "La durée dépend du film, de la saison et de l'ensoleillement : plus longue l'hiver et sur les fenêtres peu ensoleillées.",
        "Une bulle d'air nette qui ne bouge pas, ou une poussière bien visible, est un vrai défaut : à signaler à l'installateur.",
      ],
      takeaways: [
        "Voile et bulles d'eau : normaux pendant le séchage.",
        "Ne pas presser ni nettoyer la face du film pendant cette période.",
        "Une bulle d'air ou une poussière nette qui persiste est à signaler.",
      ],
      advice: "Demandez à votre installateur le délai de séchage prévu et à partir de quand vous pouvez nettoyer la vitre.",
    },
    en: {
      slug: 'bubbles-after-installation-mean-bad-work',
      claim: 'Bubbles or haze after installation mean poor workmanship',
      verdictText: 'Mostly false: it is curing water, which disappears on its own.',
      short: 'A slight haze and small water pockets are normal during curing. A sharp air bubble or visible dust, on the other hand, should be reported.',
      why: [
        'The day after installation, the glass looks cloudy.',
        'Water bubbles look like defects.',
      ],
      reality: [
        'A little of the mounting solution stays between the film and the glass and slowly evaporates through the film. Meanwhile you see haze or small water bubbles that disappear on their own.',
        'How long it takes depends on the film, the season and sun exposure: longer in winter and on windows that get little sun.',
        'A sharp air bubble that does not move, or clearly visible dust, is a real defect: report it to the installer.',
      ],
      takeaways: [
        'Haze and water bubbles: normal during curing.',
        'Do not press or clean the filmed side during this period.',
        'A persistent air bubble or sharp dust speck should be reported.',
      ],
      advice: 'Ask your installer for the expected curing time and when you can clean the glass.',
    },
  },
  {
    key: 'seulement-chaleur',
    verdict: 'faux',
    tags: ['chaleur', 'intimite', 'securite', 'decoratif', 'uv'],
    service: 'solaire',
    glossary: ['pellicule-solaire', 'pellicule-intimite', 'pellicule-securite', 'pellicule-decorative'],
    guides: ['porte-entree', 'vitrine-decoloree', 'porte-fenetre'],
    fr: {
      slug: 'une-pellicule-ne-sert-quaux-fenetres-trop-chaudes',
      claim: 'Une pellicule ne sert qu’à réduire la chaleur',
      verdictText: "Faux : il existe aussi des films d'intimité, de sécurité, anti-UV, anti-graffiti et décoratifs.",
      short: "La chaleur n'est qu'une des raisons. Intimité, sécurité du verre, protection des planchers, décor et protection contre le vandalisme comptent aussi.",
      why: [
        "On associe d'abord les pellicules à la chaleur de l'été.",
        "Les films de voiture, mieux connus, sont surtout solaires.",
      ],
      reality: [
        "Les pellicules architecturales répondent à plusieurs besoins : contrôle solaire, intimité (givré ou réfléchissant), sécurité (retenir les éclats), protection anti-graffiti, protection UV des planchers et des meubles, et décoration des vitres et cloisons.",
        "Une même fenêtre peut cumuler plusieurs besoins, par exemple une porte d'entrée vitrée qui demande de l'intimité et une meilleure tenue du verre.",
        "C'est pourquoi on commence par ce qui vous dérange, avant de parler de film.",
      ],
      takeaways: [
        "Chaleur, intimité, sécurité, UV, décor : plusieurs besoins possibles.",
        "Chaque besoin a ses films adaptés.",
        "On peut combiner plusieurs fonctions sur une même vitre.",
      ],
      advice: "Listez ce qui vous dérange dans chaque pièce, pas seulement la chaleur : on construit la solution à partir de là.",
    },
    en: {
      slug: 'window-film-is-only-for-heat',
      claim: 'Window film is only for reducing heat',
      verdictText: 'False: there are also privacy, security, UV-blocking, anti-graffiti and decorative films.',
      short: 'Heat is only one reason. Privacy, glass security, floor protection, decor and protection against vandalism count too.',
      why: [
        'People first associate film with summer heat.',
        'Car films, better known, are mostly solar films.',
      ],
      reality: [
        'Architectural films meet several needs: solar control, privacy (frosted or reflective), security (holding shards), anti-graffiti protection, UV protection for floors and furniture, and decoration of glass and partitions.',
        'One window can combine several needs, for example a glass front door that needs privacy and better glass retention.',
        'That is why we start with what bothers you, before talking about film.',
      ],
      takeaways: [
        'Heat, privacy, security, UV, decor: several possible needs.',
        'Each need has its suitable films.',
        'Several functions can be combined on one pane.',
      ],
      advice: 'List what bothers you in each room, not just heat: we build the solution from there.',
    },
  },
];

(function validate() {
  const errors: string[] = [];
  const glossaryKeys = new Set(glossary.map((g) => g.key));
  const guideKeys = new Set(guides.map((g) => g.key));
  const productSlugs = new Set(products.map((p) => p.slug));
  const keys = new Set<string>();
  for (const m of myths) {
    if (keys.has(m.key)) errors.push(`duplicate myth key ${m.key}`);
    keys.add(m.key);
    for (const k of m.glossary) if (!glossaryKeys.has(k)) errors.push(`${m.key}: unknown glossary key "${k}"`);
    for (const k of m.guides) if (!guideKeys.has(k)) errors.push(`${m.key}: unknown guide "${k}"`);
    for (const p of m.products ?? []) if (!productSlugs.has(p)) errors.push(`${m.key}: unknown product "${p}"`);
  }
  for (const lang of ['fr', 'en'] as const) {
    const slugs = myths.map((m) => m[lang].slug);
    const d = slugs.filter((s, i) => slugs.indexOf(s) !== i);
    if (d.length) errors.push(`duplicate ${lang} myth slugs: ${d.join(', ')}`);
  }
  if (errors.length) throw new Error(`Invalid myths data:\n${errors.join('\n')}`);
})();

export const mythHref = (m: Myth, lang: 'fr' | 'en'): string =>
  lang === 'en' ? `/en/myths/${m.en.slug}/` : `/idees-recues/${m.fr.slug}/`;
