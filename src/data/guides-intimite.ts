import type { Guide } from './guideTypes';

/** Privacy guides. */
export const guidesIntimite: Guide[] = [
  {
    key: 'salle-de-bain',
    tags: ['intimite', 'residentiel'],
    glossary: ['pellicule-givree', 'effet-miroir', 'pellicule-intimite'],
    service: 'intimite',
    products: ['frost', 'nocturna'],
    fr: {
      slug: 'voisins-voient-salle-de-bain',
      title: 'Les voisins voient dans ma salle de bain : quelle solution garde la lumière ?',
      short: "Pour une salle de bain, il faut une intimité qui fonctionne le jour comme le soir. Un film givré est généralement la solution la plus sûre, sans perdre la lumière naturelle.",
      intro:
        "Une fenêtre de salle de bain trop exposée, c'est le store fermé en permanence ou l'inconfort de savoir qu'on peut vous voir. Pourtant, on aimerait garder la lumière du jour.",
      why: [
        "Les salles de bain ont souvent des fenêtres face à la maison voisine, à la cour ou à la rue, parfois à hauteur des yeux.",
        "C'est aussi une pièce qu'on utilise le soir, lumière allumée : c'est précisément le moment où un film réfléchissant n'offre plus d'intimité.",
      ],
      options: [
        {
          title: 'Un film givré (dépoli)',
          text: "Il brouille la vue dans les deux sens et laisse passer une lumière douce. Son intimité ne dépend pas de l'éclairage : il fonctionne aussi le soir.",
        },
        {
          title: 'Une bande givrée à hauteur des yeux',
          text: "On ne couvre que la zone sensible pour garder une partie de la vue et un maximum de lumière, par exemple le bas de la fenêtre.",
        },
        {
          title: 'Un film réfléchissant',
          text: "À éviter seul dans une salle de bain : il protège le jour, mais pas le soir quand la lumière est allumée à l'intérieur.",
        },
      ],
      advice:
        "Pour une salle de bain, nous recommandons presque toujours un fini givré, en pleine fenêtre ou en bande, parce que l'intimité doit être constante.",
      limits: [
        "Un film givré cache aussi la vue vers l'extérieur ; si la fenêtre donne sur une belle vue, une bande partielle est un bon compromis.",
        "Dans une salle de bain, l'humidité est normale pour la pellicule une fois posée, mais il faut respecter le temps de séchage après l'installation.",
      ],
      faq: [
        {
          question: 'La pellicule résiste-t-elle à l’humidité de la douche ?',
          answer: "Oui, les pellicules architecturales sont faites pour les fenêtres de salle de bain. On évite seulement de les nettoyer pendant le temps de séchage.",
        },
        {
          question: 'Peut-on voir des silhouettes à travers un film givré ?',
          answer: "Selon le film et la distance, on peut deviner des formes floues et de la lumière, sans détails.",
        },
      ],
    },
    en: {
      slug: 'neighbours-see-into-bathroom',
      title: 'The neighbours can see into my bathroom: which solution keeps the light?',
      short: 'A bathroom needs privacy that works day and night. Frosted film is usually the safest solution, without losing daylight.',
      intro:
        'An overexposed bathroom window means a blind that stays closed or the discomfort of knowing you can be seen. Yet you would like to keep the daylight.',
      why: [
        'Bathrooms often have windows facing the house next door, the yard or the street, sometimes at eye level.',
        'It is also a room used in the evening with the lights on: exactly when reflective film no longer gives privacy.',
      ],
      options: [
        {
          title: 'Frosted (etched) film',
          text: 'It blurs the view both ways and lets soft light through. Its privacy does not depend on lighting: it works in the evening too.',
        },
        {
          title: 'A frosted band at eye level',
          text: 'Only the sensitive area is covered, keeping part of the view and as much light as possible, for example the lower part of the window.',
        },
        {
          title: 'Reflective film',
          text: 'Best avoided on its own in a bathroom: it protects you in daytime, but not in the evening when the lights are on inside.',
        },
      ],
      advice:
        'For a bathroom we almost always recommend a frosted finish, full or as a band, because privacy has to be constant.',
      limits: [
        'Frosted film also hides the view out; if the window has a nice view, a partial band is a good compromise.',
        'Humidity is fine for the film once installed, but the curing time after installation must be respected.',
      ],
      faq: [
        {
          question: 'Does the film stand up to shower humidity?',
          answer: 'Yes, architectural films are made for bathroom windows. You only avoid cleaning them during the curing period.',
        },
        {
          question: 'Can you see silhouettes through frosted film?',
          answer: 'Depending on the film and distance, you may make out blurry shapes and light, but no detail.',
        },
      ],
    },
  },
  {
    key: 'porte-entree',
    tags: ['intimite', 'decoratif', 'residentiel'],
    glossary: ['pellicule-givree', 'pellicule-decorative', 'verre-trempe'],
    service: 'intimite',
    products: ['frost', 'fortis-specialty'],
    fr: {
      slug: 'porte-entree-vitree-intimite',
      title: 'Porte d’entrée vitrée : comment empêcher de voir à l’intérieur ?',
      short: "Une porte d'entrée vitrée laisse voir le hall et l'intérieur de la maison. Un film givré ou décoratif préserve l'intimité et la lumière, avec une touche de style.",
      intro:
        "Les portes d'entrée avec vitres latérales ou panneau vitré sont lumineuses et élégantes, mais elles offrent aussi une vue directe sur l'intérieur à quiconque s'approche de la porte.",
      why: [
        "On se trouve tout près de la vitre quand on sonne : même un vitrage légèrement texturé laisse souvent voir ce qui se passe dans l'entrée.",
        "Le soir, l'entrée éclairée est très visible de la rue.",
      ],
      options: [
        {
          title: 'Un film givré uni',
          text: "Simple et discret, il bloque la vue de jour comme de soir et garde la lumière dans l'entrée.",
        },
        {
          title: 'Un film décoratif à motifs',
          text: "Bandes, dégradés ou motifs : on combine intimité et style, en harmonie avec la façade.",
        },
        {
          title: 'Un film de sécurité givré',
          text: "Pour combiner intimité et meilleure tenue du verre en cas de bris, certains films de sécurité existent avec un fini décoratif.",
        },
      ],
      advice:
        "Pour une porte d'entrée, un fini givré est le plus courant. Si la vitre est proche de la poignée, on peut envisager un film de sécurité givré.",
      limits: [
        "Un film givré ne rend pas la porte plus difficile à forcer ; seul un film de sécurité aide à retenir le verre en cas de bris.",
        "Certaines vitres de porte sont texturées ou en relief : la pellicule doit être posée sur une face lisse.",
      ],
      faq: [
        {
          question: 'Peut-on poser une pellicule sur une vitre de porte texturée ?',
          answer: "Seulement sur une face lisse. Si les deux faces sont texturées, d'autres options sont à étudier sur place.",
        },
        {
          question: 'Est-ce que ça laisse passer la lumière ?',
          answer: "Oui, un film givré diffuse la lumière : l'entrée reste claire.",
        },
      ],
    },
    en: {
      slug: 'glass-front-door-privacy',
      title: 'Glass front door: how do I stop people seeing inside?',
      short: 'A glass front door gives a view of the hallway and the inside of the house. Frosted or decorative film keeps privacy and light, with a touch of style.',
      intro:
        'Front doors with sidelights or a glass panel are bright and elegant, but they also give anyone approaching the door a direct view inside.',
      why: [
        'People stand right next to the glass when they ring: even slightly textured glass often shows what is happening in the hallway.',
        'In the evening, a lit hallway is very visible from the street.',
      ],
      options: [
        {
          title: 'Plain frosted film',
          text: 'Simple and discreet, it blocks the view day and night and keeps the light in the hallway.',
        },
        {
          title: 'Patterned decorative film',
          text: 'Bands, gradients or patterns: privacy and style together, in keeping with the facade.',
        },
        {
          title: 'Frosted security film',
          text: 'To combine privacy with better glass retention if it breaks, some security films come with a decorative finish.',
        },
      ],
      advice:
        'For a front door, a frosted finish is the most common choice. If the glass is close to the handle, a frosted security film is worth considering.',
      limits: [
        'Frosted film does not make the door harder to force; only security film helps hold the glass together if it breaks.',
        'Some door glass is textured or patterned: the film must go on a smooth face.',
      ],
      faq: [
        {
          question: 'Can film go on textured door glass?',
          answer: 'Only on a smooth face. If both faces are textured, other options need to be looked at on site.',
        },
        {
          question: 'Does it still let light in?',
          answer: 'Yes, frosted film diffuses light: the hallway stays bright.',
        },
      ],
    },
  },
  {
    key: 'coin-de-rue',
    tags: ['intimite', 'chaleur', 'residentiel'],
    glossary: ['pellicule-reflechissante', 'effet-miroir', 'pellicule-intimite'],
    service: 'intimite',
    products: ['silver-reflective', 'visio'],
    project: 'maison-coin-de-rue',
    fr: {
      slug: 'maison-coin-de-rue-intimite',
      title: 'Maison sur une rue passante ou un coin de rue : comment retrouver de l’intimité ?',
      short: "Piétons, cyclistes, voitures : sur une rue passante, tout le monde voit à l'intérieur. Une pellicule réfléchissante redonne de l'intimité le jour sans fermer les rideaux.",
      intro:
        "Quand la maison est au coin d'une rue, près d'une école ou d'une piste cyclable, les grandes fenêtres deviennent une vitrine. Beaucoup finissent par garder les rideaux fermés.",
      why: [
        "Le passage est constant, sous plusieurs angles, et souvent à quelques mètres des fenêtres du salon.",
        "Les grandes fenêtres modernes, très claires, laissent voir loin dans la maison en plein jour.",
      ],
      options: [
        {
          title: 'Une pellicule réfléchissante',
          text: "De jour, la vitre renvoie la rue et le ciel : on ne voit plus à l'intérieur, alors que vous gardez la vue vers l'extérieur. Elle réduit aussi la chaleur.",
        },
        {
          title: 'Des rideaux pour le soir',
          text: "Le soir, quand l'intérieur est éclairé, l'effet s'inverse : on garde des rideaux ou des stores pour la nuit.",
        },
      ],
      advice:
        "C'est exactement la situation de notre projet de maison de coin de rue : un film réfléchissant a permis aux propriétaires de garder leurs rideaux ouverts le jour.",
      limits: [
        "L'intimité d'un film réfléchissant dépend de l'éclairage : elle ne fonctionne pas le soir lumière allumée.",
        "L'aspect miroir de la façade change l'apparence de la maison ; à valider avant la pose.",
      ],
      faq: [
        {
          question: 'Est-ce que je vais encore voir dehors ?',
          answer: "Oui, de jour la vue vers l'extérieur reste dégagée ; c'est ce qui distingue un film réfléchissant d'un film givré.",
        },
        {
          question: 'Et le soir ?',
          answer: "Le soir, lumière allumée, on peut voir à l'intérieur. Il faut alors des rideaux ou des stores.",
        },
      ],
    },
    en: {
      slug: 'busy-street-corner-home-privacy',
      title: 'House on a busy street or corner lot: how do I get my privacy back?',
      short: 'Pedestrians, cyclists, cars: on a busy street, everyone can see inside. Reflective film restores daytime privacy without closing the curtains.',
      intro:
        'When a house sits on a street corner, near a school or a bike path, the big windows become a shop window. Many people end up keeping the curtains closed.',
      why: [
        'Traffic is constant, from several angles, and often just a few metres from the living-room windows.',
        'Large, very clear modern windows let people see deep into the house in daylight.',
      ],
      options: [
        {
          title: 'Reflective film',
          text: 'In daytime the glass mirrors the street and the sky: people can no longer see in, while you keep the view out. It also reduces heat.',
        },
        {
          title: 'Curtains for the evening',
          text: 'In the evening, when the inside is lit, the effect reverses: keep curtains or blinds for the night.',
        },
      ],
      advice:
        'This is exactly the situation in our corner-lot home project: reflective film let the owners keep their curtains open in the daytime.',
      limits: [
        'The privacy of a reflective film depends on lighting: it does not work in the evening with the lights on.',
        'The mirror look changes how the house appears; confirm it before installation.',
      ],
      faq: [
        {
          question: 'Will I still see outside?',
          answer: 'Yes, in daytime the view out stays clear; that is what sets reflective film apart from frosted film.',
        },
        {
          question: 'What about the evening?',
          answer: 'In the evening, with the lights on, people can see in. Curtains or blinds are needed then.',
        },
      ],
    },
  },
  {
    key: 'sous-sol',
    tags: ['intimite', 'residentiel'],
    glossary: ['pellicule-givree', 'pellicule-intimite', 'effet-miroir'],
    service: 'intimite',
    products: ['frost', 'nocturna'],
    fr: {
      slug: 'fenetres-sous-sol-trottoir',
      title: 'Fenêtres de sous-sol au niveau du trottoir : comment éviter les regards ?',
      short: "Au sous-sol, les fenêtres sont souvent à hauteur des pieds des passants et donnent une vue plongeante sur la pièce. Un film givré règle le problème en gardant la lumière.",
      intro:
        "Bureau, chambre d'amis, salle de jeu ou logement au sous-sol : les petites fenêtres au ras du sol sont précieuses pour la lumière, mais elles exposent la pièce à chaque passant.",
      why: [
        "Les fenêtres de sous-sol sont au niveau du sol, souvent près d'une allée ou d'un trottoir : on y voit d'en haut, en plongée.",
        "Ce sont de petites ouvertures : les fermer avec un rideau prive la pièce du peu de lumière naturelle qu'elle reçoit.",
      ],
      options: [
        {
          title: 'Un film givré',
          text: "Il garde la lumière et bloque la vue de jour comme de soir, ce qui convient bien aux chambres et logements.",
        },
        {
          title: 'Un film d’intimité sans effet miroir',
          text: "Pour garder une certaine vue vers l'extérieur tout en réduisant la visibilité depuis la rue, certains films d'intimité offrent un compromis.",
        },
      ],
      advice:
        "Pour une chambre ou un logement au sous-sol, on privilégie un fini givré, parce que la pièce est aussi utilisée le soir.",
      limits: [
        "Un film givré réduit la vue vers l'extérieur.",
        "Les fenêtres de sous-sol servent parfois d'issue de secours : la pellicule ne doit pas nuire à leur ouverture.",
      ],
      faq: [
        {
          question: 'La pellicule empêche-t-elle d’ouvrir la fenêtre ?',
          answer: "Non, elle est posée sur le verre et ne gêne pas le mécanisme d'ouverture.",
        },
        {
          question: 'Est-ce que la pièce sera plus sombre ?',
          answer: "Un peu, selon le film, mais la lumière diffuse reste présente, contrairement à un rideau fermé.",
        },
      ],
    },
    en: {
      slug: 'basement-windows-sidewalk',
      title: 'Basement windows at sidewalk level: how do I stop people looking in?',
      short: 'In the basement, windows are often at passers-by’s feet and give a downward view into the room. Frosted film fixes it while keeping the light.',
      intro:
        'Office, guest room, playroom or basement apartment: small ground-level windows are precious for light, but they expose the room to every passer-by.',
      why: [
        'Basement windows sit at ground level, often next to a driveway or sidewalk: people look down into them.',
        'They are small openings: covering them with a curtain takes away what little daylight the room gets.',
      ],
      options: [
        {
          title: 'Frosted film',
          text: 'It keeps the light and blocks the view day and night, which suits bedrooms and apartments well.',
        },
        {
          title: 'Privacy film without a mirror effect',
          text: 'To keep some view out while reducing visibility from the street, some privacy films offer a compromise.',
        },
      ],
      advice:
        'For a basement bedroom or apartment, we favour a frosted finish, because the room is also used in the evening.',
      limits: [
        'Frosted film reduces the view out.',
        'Basement windows sometimes serve as emergency exits: the film must not interfere with opening them.',
      ],
      faq: [
        {
          question: 'Does the film stop the window from opening?',
          answer: 'No, it goes on the glass and does not affect the opening mechanism.',
        },
        {
          question: 'Will the room be darker?',
          answer: 'A little, depending on the film, but diffuse light remains, unlike with a closed curtain.',
        },
      ],
    },
  },
  {
    key: 'condo-vis-a-vis',
    tags: ['intimite', 'residentiel'],
    glossary: ['pellicule-reflechissante', 'effet-miroir', 'reflexion'],
    service: 'intimite',
    products: ['visio', 'nocturna', 'silver-reflective'],
    fr: {
      slug: 'condo-vis-a-vis-immeuble',
      title: 'Condo en vis-à-vis avec un autre immeuble : quelles options d’intimité ?',
      short: "Face à un autre immeuble, on voit chez le voisin et il voit chez nous. Selon que vous voulez garder la vue ou non, la solution n'est pas la même.",
      intro:
        "En ville, beaucoup de condos donnent directement sur les fenêtres d'un immeuble voisin, parfois à quelques mètres. On garde les stores mi-clos en permanence.",
      why: [
        "Le vis-à-vis est souvent à la même hauteur, et les deux logements sont éclairés le soir, ce qui rend la vue réciproque.",
        "Les grandes fenêtres des condos récents accentuent l'effet.",
      ],
      options: [
        {
          title: 'Un film réfléchissant',
          text: "Efficace le jour quand il fait plus clair dehors, avec une vue extérieure préservée. Moins utile le soir.",
        },
        {
          title: 'Un film d’intimité à faible réflexion',
          text: "Certains films réduisent la visibilité sans créer un effet miroir prononcé, ce qui peut convenir aux règles d'apparence d'un immeuble.",
        },
        {
          title: 'Un film givré partiel',
          text: "Une bande givrée sur la zone en vis-à-vis direct, en gardant la vue sur le reste de la fenêtre.",
        },
      ],
      advice:
        "En vis-à-vis rapproché, l'intimité du soir compte souvent autant que celle du jour : on combine souvent un film pour le jour et des stores pour le soir, ou on choisit un film givré partiel.",
      limits: [
        "Aucun film transparent ne garantit l'intimité le soir lorsque votre logement est éclairé.",
        "Les règles de la copropriété peuvent encadrer l'apparence des fenêtres.",
      ],
      faq: [
        {
          question: 'Existe-t-il un film qui marche jour et nuit sans perdre la vue ?',
          answer: "Non : pour une intimité constante, il faut un film qui brouille la vue, comme un givré. Les films transparents dépendent de l'éclairage.",
        },
        {
          question: 'Le voisin verra-t-il un miroir ?',
          answer: "Avec un film réfléchissant, oui, de jour. Les films à faible réflexion ont un aspect plus discret.",
        },
      ],
    },
    en: {
      slug: 'condo-facing-another-building',
      title: 'Condo facing another building: what are my privacy options?',
      short: 'Facing another building, you see into the neighbours’ place and they see into yours. Depending on whether you want to keep the view, the solution differs.',
      intro:
        'In the city, many condos look straight into the windows of the building next door, sometimes a few metres away. The blinds stay half-closed all the time.',
      why: [
        'The facing units are often at the same height, and both are lit in the evening, which makes the view go both ways.',
        'The large windows of recent condos make it more pronounced.',
      ],
      options: [
        {
          title: 'Reflective film',
          text: 'Effective in daytime when it is brighter outside, with the view out preserved. Less useful in the evening.',
        },
        {
          title: 'Low-reflection privacy film',
          text: 'Some films reduce visibility without a strong mirror effect, which may suit a building’s appearance rules.',
        },
        {
          title: 'Partial frosted film',
          text: 'A frosted band over the area facing the neighbours directly, keeping the view through the rest of the window.',
        },
      ],
      advice:
        'With close neighbours, evening privacy often matters as much as daytime privacy: we often combine a film for the day with blinds for the evening, or use a partial frosted film.',
      limits: [
        'No transparent film guarantees privacy in the evening when your unit is lit.',
        'Condo rules may regulate how the windows look.',
      ],
      faq: [
        {
          question: 'Is there a film that works day and night without losing the view?',
          answer: 'No: for constant privacy you need a film that blurs the view, like frosted film. Transparent films depend on lighting.',
        },
        {
          question: 'Will the neighbours see a mirror?',
          answer: 'With a reflective film, yes, in daytime. Low-reflection films look more discreet.',
        },
      ],
    },
  },
  {
    key: 'intimite-le-soir',
    tags: ['intimite'],
    glossary: ['effet-miroir', 'pellicule-reflechissante', 'pellicule-givree', 'reflexion'],
    service: 'intimite',
    products: ['frost', 'silver-reflective'],
    fr: {
      slug: 'pellicule-reflechissante-intimite-le-soir',
      title: 'Pourquoi ma pellicule réfléchissante ne donne pas d’intimité le soir ?',
      short: "Un film réfléchissant agit comme un miroir sans tain : il protège du côté le plus sombre. Le soir, lumière allumée, c'est l'intérieur qui devient visible. Voici quoi faire.",
      intro:
        "Le jour, personne ne voit chez vous. Le soir, vous allumez et vous apercevez que les passants voient très bien à l'intérieur. Ce n'est pas un défaut : c'est la physique du film.",
      why: [
        "Un film réfléchissant renvoie une partie de la lumière et en laisse passer une autre. On voit surtout la lumière du côté le plus éclairé.",
        "Le jour, l'extérieur est plus lumineux : les passants voient leur reflet. Le soir, l'intérieur éclairé est plus lumineux : c'est vous qui voyez votre reflet, et les passants voient dedans.",
      ],
      options: [
        {
          title: 'Garder des rideaux ou des stores pour le soir',
          text: "La solution la plus simple : le film pour le jour, les rideaux pour la nuit.",
        },
        {
          title: 'Un film givré là où l’intimité doit être constante',
          text: "Salle de bain, chambre, entrée : un givré fonctionne jour et nuit, au prix de la vue.",
        },
        {
          title: 'Réduire l’éclairage près des fenêtres',
          text: "Un éclairage plus faible ou indirect près des fenêtres diminue l'effet, sans le supprimer.",
        },
      ],
      advice:
        "Avant de choisir un film d'intimité, il faut savoir à quel moment vous en avez besoin. Pour le jour, un film réfléchissant ; pour toute la journée, un givré.",
      limits: [
        "Aucun film transparent n'offre d'intimité le soir quand l'intérieur est éclairé.",
      ],
      faq: [
        {
          question: 'Un film plus foncé règlerait-il le problème ?',
          answer: "Pas vraiment : il réduit la visibilité, mais le principe reste le même. Le côté le plus éclairé reste visible.",
        },
        {
          question: 'Pourquoi l’installateur ne me l’a-t-il pas dit ?',
          answer: "Un installateur sérieux devrait toujours l'expliquer. Chez Vida Vitres, c'est l'une des premières choses dont on parle.",
        },
      ],
    },
    en: {
      slug: 'reflective-film-no-privacy-at-night',
      title: 'Why doesn’t my reflective film give me privacy at night?',
      short: 'Reflective film works like a one-way mirror: it protects the darker side. In the evening with the lights on, the inside becomes visible. Here is what to do.',
      intro:
        'In the daytime nobody can see in. In the evening you switch the lights on and realise passers-by can see inside very clearly. It is not a defect: it is how the film works.',
      why: [
        'Reflective film bounces some light back and lets some through. You mainly see light from the brighter side.',
        'In daytime the outside is brighter: passers-by see their reflection. In the evening the lit interior is brighter: you see your own reflection, and passers-by see in.',
      ],
      options: [
        {
          title: 'Keep curtains or blinds for the evening',
          text: 'The simplest solution: film for the day, curtains for the night.',
        },
        {
          title: 'Frosted film where privacy must be constant',
          text: 'Bathroom, bedroom, entrance: frosted film works day and night, at the cost of the view.',
        },
        {
          title: 'Dimmer lighting near the windows',
          text: 'Lower or indirect lighting near the windows reduces the effect, without removing it.',
        },
      ],
      advice:
        'Before choosing a privacy film, know when you need privacy. For daytime, reflective film; around the clock, frosted film.',
      limits: ['No transparent film gives privacy in the evening when the inside is lit.'],
      faq: [
        {
          question: 'Would a darker film fix it?',
          answer: 'Not really: it reduces visibility, but the principle is the same. The brighter side stays visible.',
        },
        {
          question: 'Why didn’t the installer tell me?',
          answer: 'A good installer should always explain it. At Vida Vitres, it is one of the first things we talk about.',
        },
      ],
    },
  },
  {
    key: 'clinique-confidentialite',
    tags: ['intimite', 'commercial'],
    glossary: ['pellicule-reflechissante', 'effet-miroir', 'pellicule-givree'],
    service: 'intimite',
    products: ['silver-reflective', 'frost', 'visio'],
    project: 'clinique-dentaire',
    fr: {
      slug: 'clinique-bureau-patients-visibles',
      title: 'Clinique ou bureau professionnel : patients et écrans visibles de la rue, que faire ?',
      short: "Fauteuils de traitement, salles d'examen ou écrans visibles de l'extérieur : une pellicule réduit l'exposition aux regards, avec des limites qu'il faut connaître.",
      intro:
        "Les cliniques et bureaux professionnels s'installent souvent dans des locaux lumineux au rez-de-chaussée. Les patients et les postes de travail se retrouvent alors exposés à la rue.",
      why: [
        "Les locaux commerciaux récents ont de grandes surfaces vitrées, souvent à hauteur de trottoir.",
        "On garde alors les rideaux fermés toute la journée, au détriment de la lumière et du confort de l'équipe.",
      ],
      options: [
        {
          title: 'Un film réfléchissant',
          text: "Il réduit la vue de l'extérieur le jour, en gardant la vue et la lumière pour l'équipe. Il réduit aussi la chaleur et l'éblouissement.",
        },
        {
          title: 'Un film givré sur les zones sensibles',
          text: "Pour les salles de traitement ou d'examen, un givré offre une intimité qui ne dépend pas de l'éclairage.",
        },
        {
          title: 'Un film décoratif avec le logo',
          text: "Sur la porte ou une bande de vitrine, il combine discrétion et image de marque.",
        },
      ],
      advice:
        "C'est la situation de notre projet de clinique dentaire : un film réfléchissant a permis d'ouvrir les rideaux le jour. Pour les zones les plus sensibles, un givré peut compléter.",
      limits: [
        "Une pellicule ne garantit pas, à elle seule, la confidentialité des renseignements des patients ni la conformité à la réglementation : elle s'ajoute aux autres mesures.",
        "Un film réfléchissant n'offre pas d'intimité le soir lorsque l'intérieur est éclairé.",
      ],
      faq: [
        {
          question: 'Les écrans seront-ils encore visibles de dehors ?',
          answer: "Le jour, un film réfléchissant réduit fortement la visibilité. Le soir, il faut d'autres mesures, comme orienter les écrans ou fermer les stores.",
        },
        {
          question: 'Peut-on installer sans fermer la clinique ?',
          answer: "Oui, l'installation se planifie salle par salle, souvent en dehors des heures de rendez-vous.",
        },
      ],
    },
    en: {
      slug: 'clinic-office-patients-visible',
      title: 'Clinic or professional office: patients and screens visible from the street, what can I do?',
      short: 'Treatment chairs, exam rooms or screens visible from outside: window film reduces exposure to outside views, with limits you need to know.',
      intro:
        'Clinics and professional offices often move into bright ground-floor premises. Patients and workstations end up exposed to the street.',
      why: [
        'Recent commercial premises have large glass areas, often at sidewalk level.',
        'Curtains then stay closed all day, at the expense of daylight and staff comfort.',
      ],
      options: [
        {
          title: 'Reflective film',
          text: 'It reduces the view from outside in daytime while keeping the view and light for the team. It also cuts heat and glare.',
        },
        {
          title: 'Frosted film on sensitive areas',
          text: 'For treatment or exam rooms, frosted film offers privacy that does not depend on lighting.',
        },
        {
          title: 'Decorative film with your logo',
          text: 'On the door or a band of the window, it combines discretion and branding.',
        },
      ],
      advice:
        'This is the situation in our dental clinic project: reflective film let the clinic open its curtains during the day. Frosted film can complement it for the most sensitive areas.',
      limits: [
        'Film alone does not guarantee the confidentiality of patient information or regulatory compliance: it adds to the clinic’s other measures.',
        'Reflective film gives no privacy in the evening when the inside is lit.',
      ],
      faq: [
        {
          question: 'Will screens still be visible from outside?',
          answer: 'In daytime, reflective film greatly reduces visibility. In the evening, other measures are needed, such as angling screens or closing blinds.',
        },
        {
          question: 'Can it be installed without closing the clinic?',
          answer: 'Yes, installation is planned room by room, often outside appointment hours.',
        },
      ],
    },
  },
  {
    key: 'salle-conference',
    tags: ['intimite', 'decoratif', 'commercial'],
    glossary: ['pellicule-givree', 'pellicule-decorative', 'verre-plat'],
    service: 'decorative',
    products: ['frost', 'fortis-specialty'],
    fr: {
      slug: 'salle-conference-vitree-discretion',
      title: 'Salle de conférence vitrée : comment préserver la discrétion des réunions ?',
      short: "Les salles de réunion vitrées sont lumineuses, mais tout le bureau voit qui est en réunion. Un film givré ou décoratif apporte de la discrétion sans perdre la lumière.",
      intro:
        "Les cloisons vitrées ont remplacé les murs dans beaucoup de bureaux. Pratique pour la lumière, moins pour une réunion confidentielle ou une entrevue.",
      why: [
        "Une cloison vitrée claire laisse voir les participants, les écrans et les tableaux blancs depuis l'aire ouverte.",
        "Le besoin de discrétion n'est pas le même toute la journée : entrevues, réunions avec des clients, appels vidéo.",
      ],
      options: [
        {
          title: 'Une bande givrée à hauteur des yeux',
          text: "La solution la plus courante : on cache la zone assise et debout, tout en laissant passer la lumière au-dessus et en dessous.",
        },
        {
          title: 'Un film décoratif ou à motifs',
          text: "Dégradés, motifs ou logo découpé : discrétion et image de marque en même temps.",
        },
        {
          title: 'Un givré pleine hauteur',
          text: "Pour les salles qui demandent une discrétion maximale, comme les bureaux de ressources humaines.",
        },
      ],
      advice:
        "On commence par définir ce qui doit être caché (les personnes assises, l'écran, le tableau), puis on choisit la hauteur et le motif de la bande.",
      limits: [
        "Une pellicule visuelle ne réduit pas le son : elle n'améliore pas l'insonorisation de la salle.",
      ],
      faq: [
        {
          question: 'Peut-on intégrer notre logo ?',
          answer: "Oui, un logo ou un motif peut être découpé dans la pellicule givrée.",
        },
        {
          question: 'Est-ce que ça s’enlève si on réaménage ?',
          answer: "Oui, la pellicule peut être retirée sans abîmer la cloison.",
        },
      ],
    },
    en: {
      slug: 'glass-conference-room-discretion',
      title: 'Glass conference room: how do I keep meetings discreet?',
      short: 'Glass meeting rooms are bright, but the whole office can see who is in a meeting. Frosted or decorative film adds discretion without losing the light.',
      intro:
        'Glass partitions have replaced walls in many offices. Great for light, less so for a confidential meeting or an interview.',
      why: [
        'A clear glass partition shows the participants, screens and whiteboards from the open-plan area.',
        'The need for discretion varies through the day: interviews, client meetings, video calls.',
      ],
      options: [
        {
          title: 'A frosted band at eye level',
          text: 'The most common solution: it hides the seated and standing zone while letting light through above and below.',
        },
        {
          title: 'Decorative or patterned film',
          text: 'Gradients, patterns or a cut-out logo: discretion and branding at the same time.',
        },
        {
          title: 'Full-height frosted film',
          text: 'For rooms that need maximum discretion, such as HR offices.',
        },
      ],
      advice:
        'We start by defining what needs to be hidden (seated people, the screen, the whiteboard), then choose the band height and pattern.',
      limits: ['Visual film does not reduce sound: it does not improve the room’s soundproofing.'],
      faq: [
        {
          question: 'Can we add our logo?',
          answer: 'Yes, a logo or pattern can be cut into the frosted film.',
        },
        {
          question: 'Can it be removed if we reorganise?',
          answer: 'Yes, the film can be removed without damaging the partition.',
        },
      ],
    },
  },
];
