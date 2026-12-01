import type { Application } from './applicationTypes';

/** Residential rooms and building types. */
export const applicationsResidentiel: Application[] = [
  {
    key: 'maison',
    group: 'residential',
    tags: ['chaleur', 'intimite', 'uv', 'residentiel'],
    service: 'solaire',
    guides: ['chambre-surchauffe', 'salon-sud', 'plancher-decolore', 'coin-de-rue'],
    glossary: ['orientation', 'pellicule-solaire', 'tser', 'decoloration'],
    products: ['clarion', 'keramos', 'nocturna'],
    fr: {
      slug: 'maison-unifamiliale',
      title: 'Pellicule pour fenêtres de maison unifamiliale',
      short: "Chaleur dans les chambres, salon trop exposé, planchers qui pâlissent : les problèmes d'une maison se règlent fenêtre par fenêtre, sans travaux.",
      intro:
        "Dans une maison, les fenêtres n'ont pas toutes les mêmes besoins. Celles qui reçoivent le soleil de l'ouest ne posent pas le même problème que celles qui donnent sur la rue. C'est pourquoi on traite rarement toute la maison avec un seul film.",
      problems: [
        "Des chambres ou pièces à l'étage qui surchauffent en fin de journée.",
        "Un salon aux grandes fenêtres exposé au soleil et aux regards.",
        "Des planchers de bois, des meubles et des tissus qui décolorent près des fenêtres.",
        "Des rideaux gardés fermés pour l'intimité, au détriment de la lumière.",
      ],
      film: [
        { title: 'Film solaire clair ou céramique', text: "Pour les pièces de vie et les chambres : on réduit la chaleur et les UV en gardant la lumière et la vue." },
        { title: "Film d'intimité", text: "Pour les fenêtres face à la rue ou au voisin, selon que l'on veut un effet miroir de jour ou un fini givré." },
        { title: 'Un film différent par fenêtre', text: "Il est courant de combiner : solaire au sud et à l'ouest, givré pour la salle de bain, film d'intimité côté rue." },
      ],
      check: [
        "L'orientation de chaque fenêtre et le soleil qu'elle reçoit.",
        "Le type de vitrage : double vitrage, revêtement Low-E, taille des vitres.",
        "Ce qui vous dérange le plus : chaleur, éblouissement, décoloration ou intimité.",
      ],
      faq: [
        {
          question: 'Faut-il traiter toutes les fenêtres de la maison ?',
          answer: "Non. On cible les fenêtres qui posent problème, souvent celles orientées ouest et sud, et celles qui donnent sur la rue ou le voisin.",
        },
        {
          question: 'Les fenêtres de ma maison sont récentes : est-ce compatible ?',
          answer: "Dans la grande majorité des cas, oui. On vérifie le vitrage et on choisit un film compatible lors de l'évaluation.",
        },
      ],
    },
    en: {
      slug: 'single-family-home',
      title: 'Window film for single-family homes',
      short: 'Hot bedrooms, an exposed living room, fading floors: a home’s problems are solved window by window, without construction.',
      intro:
        'In a house, not every window has the same needs. The ones that catch the western sun do not pose the same problem as the ones that face the street. That is why a whole house is rarely treated with a single film.',
      problems: [
        'Bedrooms or upstairs rooms that overheat late in the day.',
        'A living room with large windows exposed to the sun and to view.',
        'Hardwood floors, furniture and fabrics that fade near the windows.',
        'Curtains kept closed for privacy, at the expense of daylight.',
      ],
      film: [
        { title: 'Clear or ceramic solar film', text: 'For living areas and bedrooms: it reduces heat and UV while keeping light and the view.' },
        { title: 'Privacy film', text: 'For windows facing the street or a neighbour, depending on whether you want a daytime mirror effect or a frosted finish.' },
        { title: 'A different film per window', text: 'Combining is common: solar on the south and west sides, frosted for the bathroom, privacy film on the street side.' },
      ],
      check: [
        'Each window’s orientation and how much sun it gets.',
        'The type of glass: double glazing, Low-E coating, pane size.',
        'What bothers you most: heat, glare, fading or privacy.',
      ],
      faq: [
        {
          question: 'Do I need to treat every window in the house?',
          answer: 'No. We target the windows that cause problems, often those facing west and south, and those facing the street or the neighbour.',
        },
        {
          question: 'My windows are recent: is that compatible?',
          answer: 'In the vast majority of cases, yes. We check the glass and choose a compatible film during the assessment.',
        },
      ],
    },
  },
  {
    key: 'condo',
    group: 'residential',
    tags: ['chaleur', 'eblouissement', 'intimite', 'residentiel'],
    service: 'solaire',
    guides: ['condo-vitre', 'condo-vis-a-vis', 'locataire', 'fenetres-low-e'],
    glossary: ['double-vitrage', 'low-e', 'stress-thermique', 'effet-miroir'],
    products: ['keramos', 'silver-reflective', 'visio'],
    fr: {
      slug: 'condo',
      title: 'Pellicule pour fenêtres de condo',
      short: "Murs de fenêtres, vis-à-vis rapprochés, règles de copropriété : un condo demande un film choisi avec soin, posé depuis l'intérieur.",
      intro:
        "Les condos ont de grandes surfaces vitrées exposées, parfois en hauteur, et des voisins à quelques mètres. La pellicule se pose de l'intérieur, sans toucher à la façade, mais l'apparence extérieure peut être encadrée par la copropriété.",
      problems: [
        "Des baies vitrées qui laissent entrer beaucoup de chaleur et d'éblouissement.",
        "Un vis-à-vis avec l'immeuble d'en face.",
        "Des stores gardés mi-clos en permanence.",
        "Des règles de copropriété sur l'apparence des fenêtres.",
      ],
      film: [
        { title: 'Film céramique ou clair', text: "Réduit la chaleur sans changer l'apparence extérieure, ce qui facilite l'accord de la copropriété." },
        { title: "Film réfléchissant", text: "Rejette davantage de chaleur et donne de l'intimité de jour, mais l'aspect miroir est visible de l'extérieur." },
        { title: "Film d'intimité ou givré partiel", text: "Pour la zone en vis-à-vis direct, tout en gardant la vue ailleurs." },
      ],
      check: [
        "Les règles de la déclaration de copropriété sur l'apparence de la façade.",
        "Le vitrage, souvent un double vitrage Low-E, et la taille des vitres.",
        "Si le logement est loué : l'accord du propriétaire.",
      ],
      faq: [
        {
          question: 'Faut-il l’accord du syndicat ?',
          answer: "Ça dépend de votre déclaration de copropriété. Si le film change l'apparence de la façade, il est prudent de vérifier avant la pose.",
        },
        {
          question: 'La pellicule peut-elle être retirée si je vends ?',
          answer: "Oui, un professionnel peut la retirer sans abîmer le verre.",
        },
      ],
    },
    en: {
      slug: 'condo',
      title: 'Window film for condos',
      short: 'Walls of windows, close neighbours, condo rules: a condo calls for a carefully chosen film, installed from the inside.',
      intro:
        'Condos have large exposed glass areas, sometimes high up, and neighbours a few metres away. Film is applied from the inside without touching the facade, but the outside appearance may be regulated by the association.',
      problems: [
        'Picture windows that let in a lot of heat and glare.',
        'A view straight into the building opposite.',
        'Blinds kept half-closed all the time.',
        'Condo rules about how the windows look.',
      ],
      film: [
        { title: 'Ceramic or clear film', text: 'Reduces heat without changing the outside appearance, which makes association approval easier.' },
        { title: 'Reflective film', text: 'Rejects more heat and gives daytime privacy, but the mirror look is visible from outside.' },
        { title: 'Privacy or partial frosted film', text: 'For the area directly facing the neighbours, while keeping the view elsewhere.' },
      ],
      check: [
        'The rules in the declaration of co-ownership about the facade’s appearance.',
        'The glass, often Low-E double glazing, and the pane size.',
        'If the unit is rented: the landlord’s approval.',
      ],
      faq: [
        {
          question: 'Do I need the association’s approval?',
          answer: 'It depends on your declaration of co-ownership. If the film changes how the facade looks, it is wise to check before installation.',
        },
        {
          question: 'Can the film be removed if I sell?',
          answer: 'Yes, a professional can remove it without damaging the glass.',
        },
      ],
    },
  },
  {
    key: 'salle-de-bain',
    group: 'residential',
    tags: ['intimite', 'residentiel'],
    service: 'intimite',
    guides: ['salle-de-bain', 'intimite-le-soir'],
    glossary: ['pellicule-givree', 'effet-miroir', 'pellicule-intimite'],
    products: ['frost', 'fortis-specialty'],
    fr: {
      slug: 'salle-de-bain',
      title: 'Pellicule pour fenêtres de salle de bain',
      short: "Une salle de bain demande une intimité constante, jour et soir. Un film givré, en pleine vitre ou en bande, la donne sans perdre la lumière.",
      intro:
        "La fenêtre de salle de bain est l'une des plus demandées, parce que c'est là que l'intimité compte le plus, et que la lumière du jour est précieuse.",
      problems: [
        "Une fenêtre face au voisin, à la cour ou à la rue.",
        "Un store fermé en permanence qui prive la pièce de lumière.",
        "Une pièce utilisée le soir, lumière allumée, quand un film réfléchissant ne protège plus.",
      ],
      film: [
        { title: 'Film givré', text: "Il brouille la vue dans les deux sens, jour et soir, et laisse passer une lumière douce." },
        { title: 'Bande givrée à hauteur des yeux', text: "Pour garder une partie de la vue et un maximum de lumière." },
      ],
      check: [
        "La hauteur de la fenêtre et ce qu'elle donne à voir.",
        "Si la vitre est texturée : la pellicule se pose sur une face lisse.",
        "Le temps de séchage prévu avant de pouvoir nettoyer la vitre.",
      ],
      faq: [
        {
          question: 'La pellicule résiste-t-elle à la vapeur de la douche ?',
          answer: "Oui, les pellicules architecturales sont faites pour les fenêtres de salle de bain. On évite seulement de nettoyer la vitre pendant le séchage.",
        },
        {
          question: 'Un film réfléchissant convient-il ?',
          answer: "Rarement seul : il protège le jour, mais pas le soir lumière allumée. Un givré est plus sûr pour une salle de bain.",
        },
      ],
    },
    en: {
      slug: 'bathroom',
      title: 'Window film for bathroom windows',
      short: 'A bathroom needs privacy that is constant, day and evening. Frosted film, full-pane or as a band, delivers it without losing the light.',
      intro:
        'The bathroom window is one of the most requested because it is where privacy matters most, and daylight is precious.',
      problems: [
        'A window facing the neighbour, the yard or the street.',
        'A blind closed permanently, depriving the room of light.',
        'A room used in the evening with the lights on, when reflective film no longer protects.',
      ],
      film: [
        { title: 'Frosted film', text: 'It blurs the view both ways, day and evening, and lets soft light through.' },
        { title: 'Frosted band at eye level', text: 'To keep part of the view and as much light as possible.' },
      ],
      check: [
        'The window height and what it lets people see.',
        'Whether the glass is textured: film goes on a smooth face.',
        'The curing time before the glass can be cleaned.',
      ],
      faq: [
        {
          question: 'Does the film stand up to shower steam?',
          answer: 'Yes, architectural films are made for bathroom windows. You only avoid cleaning the glass during curing.',
        },
        {
          question: 'Is a reflective film suitable?',
          answer: 'Rarely on its own: it protects in the daytime but not in the evening with the lights on. Frosted is safer for a bathroom.',
        },
      ],
    },
  },
  {
    key: 'porte-entree',
    group: 'residential',
    tags: ['intimite', 'decoratif', 'residentiel'],
    service: 'intimite',
    guides: ['porte-entree', 'porte-fenetre'],
    glossary: ['pellicule-givree', 'pellicule-decorative', 'verre-trempe'],
    products: ['frost', 'fortis-specialty'],
    fr: {
      slug: 'porte-entree-vitres-laterales',
      title: "Pellicule pour portes d'entrée et vitres latérales",
      short: "Une porte vitrée est lumineuse, mais elle laisse voir l'entrée. Un film givré ou décoratif ajoute de l'intimité et du style, sans perdre la lumière.",
      intro:
        "Portes d'entrée avec panneau vitré, vitres latérales, portes-fenêtres : ces surfaces de verre sont tout près de la rue ou de la cour, et de ceux qui s'approchent de la porte.",
      problems: [
        "On voit dans l'entrée depuis le perron ou la rue.",
        "Le soir, l'entrée éclairée est très visible.",
        "Une vitre près de la poignée que l'on aimerait plus résistante.",
      ],
      film: [
        { title: 'Film givré ou décoratif', text: "Bloque la vue de jour comme de soir en gardant la lumière, avec ou sans motif." },
        { title: 'Film de sécurité givré', text: "Combine intimité et meilleure tenue du verre en cas de bris." },
      ],
      check: [
        "Le type de verre (texturé, trempé) et l'accès aux deux faces.",
        "La hauteur à cacher selon l'emplacement de l'entrée.",
        "Le style recherché : uni, bandes ou motif.",
      ],
      faq: [
        {
          question: 'Peut-on poser une pellicule sur un verre texturé ?',
          answer: "Seulement sur une face lisse. Si les deux faces sont texturées, d'autres options sont à étudier sur place.",
        },
        {
          question: 'Est-ce que ça rend la porte plus difficile à forcer ?',
          answer: "Pas un film givré seul. Un film de sécurité aide à retenir le verre en cas de bris.",
        },
      ],
    },
    en: {
      slug: 'front-door-sidelights',
      title: 'Window film for front doors and sidelights',
      short: 'A glass door is bright, but it lets people see into the hallway. Frosted or decorative film adds privacy and style without losing the light.',
      intro:
        'Front doors with a glass panel, sidelights, patio doors: these glass surfaces are right next to the street or the yard, and to anyone approaching the door.',
      problems: [
        'People can see into the hallway from the porch or the street.',
        'In the evening, the lit hallway is very visible.',
        'A pane near the handle you would like to be stronger.',
      ],
      film: [
        { title: 'Frosted or decorative film', text: 'Blocks the view day and night while keeping the light, with or without a pattern.' },
        { title: 'Frosted security film', text: 'Combines privacy with better glass retention if it breaks.' },
      ],
      check: [
        'The type of glass (textured, tempered) and access to both faces.',
        'The height to hide, depending on where the entrance is.',
        'The style you want: plain, bands or pattern.',
      ],
      faq: [
        {
          question: 'Can film go on textured glass?',
          answer: 'Only on a smooth face. If both faces are textured, other options need to be looked at on site.',
        },
        {
          question: 'Does it make the door harder to force?',
          answer: 'Not frosted film on its own. A security film helps hold the glass together if it breaks.',
        },
      ],
    },
  },
  {
    key: 'bureau-domicile',
    group: 'residential',
    tags: ['eblouissement', 'chaleur', 'residentiel'],
    service: 'solaire',
    guides: ['bureau-domicile', 'reflets-ecran'],
    glossary: ['eblouissement', 'vlt', 'confort-thermique'],
    products: ['clarion', 'keramos'],
    fr: {
      slug: 'bureau-a-domicile',
      title: 'Pellicule pour bureau à domicile',
      short: "Reflets sur l'écran, chaleur de l'après-midi, stores baissés : une pellicule rend le bureau à domicile confortable sans le couper de la lumière du jour.",
      intro:
        "Le bureau à domicile est souvent aménagé dans la pièce disponible, pas dans la mieux orientée. On y passe pourtant des heures, devant un écran.",
      problems: [
        "Des reflets du soleil sur l'écran d'ordinateur.",
        "Une pièce qui chauffe en fin de journée.",
        "Des stores baissés toute la journée.",
      ],
      film: [
        { title: 'Film solaire anti-éblouissement', text: "Réduit la lumière et la chaleur excessives tout en gardant la vue." },
        { title: 'Film clair ou céramique', text: "Si la luminosité doit rester maximale et que la chaleur est le problème principal." },
      ],
      check: [
        "La position du poste de travail par rapport à la fenêtre.",
        "L'orientation et l'heure où le problème est le plus fort.",
        "Le niveau de luminosité souhaité dans la pièce.",
      ],
      faq: [
        {
          question: 'Est-ce utile pour les appels vidéo ?',
          answer: "Souvent oui : moins de contre-jour et moins de reflets améliorent l'image et le confort.",
        },
        {
          question: 'La pièce sera-t-elle plus sombre ?',
          answer: "Un peu, selon le film. On choisit le niveau en fonction de l'éblouissement à régler.",
        },
      ],
    },
    en: {
      slug: 'home-office',
      title: 'Window film for home offices',
      short: 'Screen glare, afternoon heat, blinds down: window film makes a home office comfortable without cutting it off from daylight.',
      intro:
        'The home office is often set up in whichever room is available, not the best-oriented one. Yet you spend hours there in front of a screen.',
      problems: [
        'Sun reflections on the computer screen.',
        'A room that heats up late in the day.',
        'Blinds down all day.',
      ],
      film: [
        { title: 'Anti-glare solar film', text: 'Reduces excess light and heat while keeping the view.' },
        { title: 'Clear or ceramic film', text: 'If brightness must stay at maximum and heat is the main problem.' },
      ],
      check: [
        'The position of the workstation relative to the window.',
        'The orientation and the time of day when the problem is strongest.',
        'The level of brightness you want in the room.',
      ],
      faq: [
        {
          question: 'Is it useful for video calls?',
          answer: 'Often yes: less backlight and fewer reflections improve the picture and your comfort.',
        },
        {
          question: 'Will the room be darker?',
          answer: 'A little, depending on the film. The level is chosen based on the glare to fix.',
        },
      ],
    },
  },
  {
    key: 'sous-sol',
    group: 'residential',
    tags: ['intimite', 'residentiel'],
    service: 'intimite',
    guides: ['sous-sol', 'locataire'],
    glossary: ['pellicule-givree', 'pellicule-intimite'],
    products: ['frost', 'nocturna'],
    fr: {
      slug: 'fenetres-de-sous-sol',
      title: 'Pellicule pour fenêtres de sous-sol',
      short: "Les fenêtres au ras du sol exposent la pièce à chaque passant. Un film givré garde la lumière et bloque la vue plongeante.",
      intro:
        "Au sous-sol, une chambre, un bureau ou un logement dépendent de petites fenêtres qui donnent sur l'allée ou le trottoir.",
      problems: [
        "Une vue plongeante sur la pièce depuis l'extérieur.",
        "De petites fenêtres qu'on hésite à couvrir pour ne pas perdre la lumière.",
        "Des pièces utilisées le soir, lumière allumée.",
      ],
      film: [
        { title: 'Film givré', text: "Garde la lumière et bloque la vue de jour comme de soir." },
        { title: "Film d'intimité sans effet miroir", text: "Pour garder un peu de vue vers l'extérieur tout en réduisant la visibilité." },
      ],
      check: [
        "Si la fenêtre sert d'issue de secours : la pellicule ne gêne pas l'ouverture.",
        "La profondeur du puits de lumière et ce qui est visible de l'extérieur.",
        "L'usage de la pièce, de jour seulement ou aussi le soir.",
      ],
      faq: [
        {
          question: 'La pellicule empêche-t-elle d’ouvrir la fenêtre ?',
          answer: "Non, elle se pose sur le verre et ne gêne pas le mécanisme.",
        },
        {
          question: 'Est-ce qu’on perd la lumière ?',
          answer: "Un peu, mais la lumière diffuse reste présente, contrairement à un rideau fermé.",
        },
      ],
    },
    en: {
      slug: 'basement-windows',
      title: 'Window film for basement windows',
      short: 'Ground-level windows expose the room to every passer-by. Frosted film keeps the light and blocks the downward view.',
      intro:
        'In the basement, a bedroom, office or apartment relies on small windows that face the driveway or sidewalk.',
      problems: [
        'A downward view into the room from outside.',
        'Small windows you hesitate to cover for fear of losing light.',
        'Rooms used in the evening with the lights on.',
      ],
      film: [
        { title: 'Frosted film', text: 'Keeps the light and blocks the view day and night.' },
        { title: 'Privacy film without a mirror effect', text: 'To keep a little view out while reducing visibility.' },
      ],
      check: [
        'Whether the window is an emergency exit: the film must not interfere with opening.',
        'The depth of the window well and what is visible from outside.',
        'How the room is used, in daytime only or in the evening too.',
      ],
      faq: [
        {
          question: 'Does the film stop the window from opening?',
          answer: 'No, it goes on the glass and does not affect the mechanism.',
        },
        {
          question: 'Do we lose the light?',
          answer: 'A little, but diffuse light remains, unlike with a closed curtain.',
        },
      ],
    },
  },
  {
    key: 'solarium',
    group: 'residential',
    tags: ['chaleur', 'uv', 'residentiel'],
    service: 'solaire',
    guides: ['solarium', 'puits-de-lumiere'],
    glossary: ['tser', 'uv', 'pellicule-solaire'],
    products: ['silver-reflective', 'bronze-reflective', 'keramos'],
    fr: {
      slug: 'solariums-et-verandas',
      title: 'Pellicule pour solariums et vérandas',
      short: "Un solarium vitré sur plusieurs côtés devient vite inutilisable l'été. Une pellicule solaire peut le rendre à nouveau agréable.",
      intro:
        "Un solarium ou une véranda reçoit le soleil sous plusieurs angles, parfois jusqu'au plafond. C'est la pièce la plus exposée de la maison.",
      problems: [
        "Une chaleur qui rend la pièce inutilisable entre midi et 17 h.",
        "Des coussins, tapis et plantes qui décolorent ou souffrent.",
        "Un éblouissement à certaines heures.",
      ],
      film: [
        { title: 'Film solaire à haut rejet de chaleur', text: "Pour une pièce aussi exposée, on privilégie souvent un film qui rejette beaucoup de chaleur." },
        { title: 'Traitement ciblé', text: "Selon l'orientation, traiter les vitres ouest et sud, ou le toit vitré, peut suffire." },
      ],
      check: [
        "Quelles faces reçoivent le plus de soleil.",
        "Si le toit est vitré, de quel verre il s'agit et comment y accéder.",
        "La compatibilité du film avec le type de vitrage.",
      ],
      faq: [
        {
          question: 'Peut-on poser une pellicule sur un toit vitré ?',
          answer: "Souvent oui, après vérification du verre et de l'accès sur place.",
        },
        {
          question: 'Le solarium sera-t-il frais ?',
          answer: "Il restera plus chaud que le reste de la maison en plein été ; l'objectif est de le rendre utilisable.",
        },
      ],
    },
    en: {
      slug: 'sunrooms',
      title: 'Window film for sunrooms',
      short: 'A sunroom glazed on several sides quickly becomes unusable in summer. Solar film can make it pleasant again.',
      intro:
        'A sunroom gets sun from several angles, sometimes right up to the ceiling. It is the most exposed room in the house.',
      problems: [
        'Heat that makes the room unusable between noon and 5 p.m.',
        'Cushions, rugs and plants that fade or suffer.',
        'Glare at certain hours.',
      ],
      film: [
        { title: 'High heat-rejection solar film', text: 'For such an exposed room, we often favour a film that rejects a lot of heat.' },
        { title: 'Targeted treatment', text: 'Depending on orientation, treating the west and south panes, or the glass roof, can be enough.' },
      ],
      check: [
        'Which sides get the most sun.',
        'If the roof is glazed, what glass it is and how to reach it.',
        'Film compatibility with the type of glass.',
      ],
      faq: [
        {
          question: 'Can film go on a glass roof?',
          answer: 'Often yes, after checking the glass and access on site.',
        },
        {
          question: 'Will the sunroom be cool?',
          answer: 'It will stay warmer than the rest of the house in midsummer; the goal is to make it usable.',
        },
      ],
    },
  },
  {
    key: 'fenetres-rue',
    group: 'residential',
    tags: ['intimite', 'chaleur', 'residentiel'],
    service: 'intimite',
    guides: ['coin-de-rue', 'intimite-le-soir', 'condo-vis-a-vis'],
    glossary: ['effet-miroir', 'pellicule-reflechissante', 'pellicule-intimite'],
    products: ['silver-reflective', 'nocturna', 'visio'],
    fr: {
      slug: 'fenetres-donnant-sur-la-rue',
      title: 'Pellicule pour fenêtres donnant sur la rue',
      short: "Quand les fenêtres donnent sur une rue passante, tout le monde voit à l'intérieur. Une pellicule d'intimité redonne de la discrétion le jour.",
      intro:
        "Maison de coin, rue passante, école ou piste cyclable à proximité : les grandes fenêtres deviennent une vitrine, et les rideaux restent fermés.",
      problems: [
        "Des passants qui voient directement dans le salon.",
        "Des rideaux fermés en permanence qui bloquent la lumière et la vue.",
        "Un soir où l'intérieur éclairé est très visible.",
      ],
      film: [
        { title: "Film réfléchissant ou d'intimité", text: "De jour, il réduit la vue de l'extérieur tout en gardant la vue vers la rue." },
        { title: 'Rideaux ou stores pour le soir', text: "L'effet s'inverse la nuit, lumière allumée : on les garde pour cette période." },
      ],
      check: [
        "Le moment de la journée où l'intimité compte le plus.",
        "L'aspect extérieur souhaité : miroir ou plus discret.",
        "Les règles d'apparence éventuelles du quartier ou de l'immeuble.",
      ],
      faq: [
        {
          question: 'Est-ce que je vois toujours dehors ?',
          answer: "Oui, de jour la vue vers l'extérieur reste dégagée avec un film réfléchissant ou d'intimité.",
        },
        {
          question: 'Et le soir ?',
          answer: "Le soir, lumière allumée, on peut voir à l'intérieur : il faut alors des rideaux ou des stores.",
        },
      ],
    },
    en: {
      slug: 'street-facing-windows',
      title: 'Window film for street-facing windows',
      short: 'When windows face a busy street, everyone can see inside. Privacy film restores daytime discretion.',
      intro:
        'Corner lot, busy street, a school or bike path nearby: large windows become a shop window, and the curtains stay closed.',
      problems: [
        'Passers-by seeing straight into the living room.',
        'Curtains permanently closed, blocking light and the view.',
        'An evening when the lit interior is very visible.',
      ],
      film: [
        { title: 'Reflective or privacy film', text: 'In daytime, it reduces the view from outside while keeping your view of the street.' },
        { title: 'Curtains or blinds for the evening', text: 'The effect reverses at night with the lights on: keep them for that period.' },
      ],
      check: [
        'The time of day when privacy matters most.',
        'The outside look you want: mirror or more discreet.',
        'Any appearance rules from the neighbourhood or building.',
      ],
      faq: [
        {
          question: 'Will I still see outside?',
          answer: 'Yes, in daytime the view out stays clear with a reflective or privacy film.',
        },
        {
          question: 'What about the evening?',
          answer: 'In the evening, with the lights on, people can see in: curtains or blinds are needed then.',
        },
      ],
    },
  },
];
