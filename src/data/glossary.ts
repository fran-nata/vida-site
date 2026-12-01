/**
 * Lexique / Glossary. One entry = one FR page (/lexique/<slug>/) + one EN page (/en/glossary/<slug>/).
 *
 * Definitions are general and deliberately conservative: values that depend on a specific film
 * are described as such rather than given a number. Product data lives in products.ts.
 * `aliases` are the phrases auto-linked (first occurrence) inside blog articles.
 */
import type { TagKey } from './taxonomy';

export type ServiceKey = 'solaire' | 'intimite' | 'securite' | 'decorative' | 'teintees';

export interface GlossaryCopy {
  slug: string;
  term: string;
  short: string;
  body: string[];
  aliases: string[];
}

export interface GlossaryTerm {
  key: string;
  tags: TagKey[];
  related: string[];
  service?: ServiceKey;
  fr: GlossaryCopy;
  en: GlossaryCopy;
}

export const serviceLinks: Record<ServiceKey, { fr: { href: string; label: string }; en: { href: string; label: string } }> = {
  solaire: {
    fr: { href: '/services/pellicule-solaire/', label: 'Pellicule solaire' },
    en: { href: '/en/services/heat-control-window-film/', label: 'Heat control window film' },
  },
  intimite: {
    fr: { href: '/services/pellicule-intimite/', label: "Pellicule d'intimité" },
    en: { href: '/en/services/privacy-window-film/', label: 'Privacy window film' },
  },
  securite: {
    fr: { href: '/services/pellicule-securite/', label: 'Pellicule de sécurité' },
    en: { href: '/en/services/security-window-film/', label: 'Security window film' },
  },
  decorative: {
    fr: { href: '/services/pellicule-decorative/', label: 'Pellicule décorative' },
    en: { href: '/en/services/decorative-window-film/', label: 'Decorative window film' },
  },
  teintees: {
    fr: { href: '/vitres-teintees/', label: 'Vitres teintées résidentielles' },
    en: { href: '/en/house-window-tint/', label: 'House window tint' },
  },
};

export const glossary: GlossaryTerm[] = [
  {
    key: 'vlt',
    tags: ['chaleur', 'eblouissement'],
    related: ['reflexion', 'tser', 'eblouissement', 'pellicule-solaire'],
    service: 'solaire',
    fr: {
      slug: 'transmission-lumineuse-vlt',
      term: 'Transmission lumineuse (VLT)',
      short: "Le pourcentage de lumière visible qui traverse la fenêtre une fois la pellicule posée.",
      body: [
        "La transmission lumineuse, souvent notée VLT (de l'anglais Visible Light Transmission), indique quelle part de la lumière visible passe à travers le vitrage équipé d'une pellicule. Plus le chiffre est élevé, plus la pièce reste claire ; plus il est bas, plus la vitre paraît foncée.",
        "C'est la donnée à regarder en premier pour savoir si une pièce va « s'assombrir ». Une pellicule à VLT élevé garde la luminosité presque intacte, tandis qu'une pellicule à VLT bas réduit davantage l'éblouissement et, souvent, offre plus d'intimité le jour.",
        "La VLT ne dit rien à elle seule sur la chaleur : un film très clair peut rejeter beaucoup de chaleur, et un film foncé peu. Pour la chaleur, on regarde plutôt le rejet d'énergie solaire totale (TSER) ou le coefficient de gain solaire.",
      ],
      aliases: ['transmission lumineuse', 'VLT'],
    },
    en: {
      slug: 'visible-light-transmission-vlt',
      term: 'Visible light transmission (VLT)',
      short: 'The percentage of visible light that passes through the window once the film is installed.',
      body: [
        'Visible light transmission (VLT) tells you how much visible light passes through glass fitted with a film. The higher the number, the brighter the room stays; the lower it is, the darker the glass looks.',
        'It is the first figure to check if you want to know whether a room will "get darker". A high-VLT film keeps the room almost as bright as before, while a low-VLT film cuts more glare and often gives more daytime privacy.',
        'VLT alone says nothing about heat: a very clear film can reject a lot of heat and a dark one very little. For heat, look at total solar energy rejected (TSER) or the solar heat gain coefficient instead.',
      ],
      aliases: ['visible light transmission', 'VLT'],
    },
  },
  {
    key: 'reflexion',
    tags: ['intimite', 'eblouissement'],
    related: ['vlt', 'pellicule-reflechissante', 'effet-miroir'],
    fr: {
      slug: 'reflexion-lumineuse',
      term: 'Réflexion lumineuse',
      short: 'La part de la lumière visible renvoyée par la vitre, qui donne aux films réfléchissants leur effet miroir.',
      body: [
        "La réflexion lumineuse indique quelle part de la lumière visible est renvoyée par la surface de la vitre au lieu de la traverser. On la donne souvent séparément pour le côté extérieur et le côté intérieur.",
        "Une réflexion extérieure élevée donne l'effet miroir qui rend difficile de voir à l'intérieur le jour. Une réflexion intérieure élevée peut, le soir, renvoyer l'image de la pièce éclairée vers ses occupants.",
        "Les films céramiques ou neutres ont une réflexion faible et changent peu l'apparence de la façade ; les films réfléchissants misent au contraire sur cette réflexion.",
      ],
      aliases: ['réflexion lumineuse'],
    },
    en: {
      slug: 'visible-light-reflectance',
      term: 'Visible light reflectance',
      short: 'The share of visible light the glass sends back, which gives reflective films their mirror look.',
      body: [
        'Visible light reflectance is the share of visible light bounced back by the glass surface instead of passing through it. It is often given separately for the outside and the inside.',
        'High exterior reflectance creates the mirror effect that makes it hard to see in during the day. High interior reflectance can, at night, mirror the lit room back to the people inside.',
        'Ceramic and neutral films have low reflectance and barely change how the building looks; reflective films rely on it.',
      ],
      aliases: ['visible light reflectance'],
    },
  },
  {
    key: 'tser',
    tags: ['chaleur'],
    related: ['shgc', 'infrarouge', 'pellicule-solaire', 'confort-thermique'],
    service: 'solaire',
    fr: {
      slug: 'rejet-energie-solaire-totale-tser',
      term: "Rejet d'énergie solaire totale (TSER)",
      short: "Le pourcentage de l'énergie du soleil qui est bloquée avant d'entrer dans la pièce.",
      body: [
        "Le TSER (Total Solar Energy Rejected) mesure la part de l'énergie solaire totale — lumière visible, infrarouge et UV — qui n'entre pas dans la pièce. Plus il est élevé, moins la vitre laisse passer de chaleur venant du soleil.",
        "C'est l'indicateur le plus direct pour comparer des pellicules solaires quand le problème est une pièce qui surchauffe. Deux films de même teinte peuvent avoir des TSER très différents selon leur technologie.",
        "Les valeurs publiées par les fabricants dépendent du type de vitrage sur lequel le film est posé : la même pellicule n'obtient pas exactement le même résultat sur un simple vitrage et sur un double vitrage.",
      ],
      aliases: ['TSER', 'énergie solaire totale rejetée', "rejet d'énergie solaire"],
    },
    en: {
      slug: 'total-solar-energy-rejected-tser',
      term: 'Total solar energy rejected (TSER)',
      short: "The percentage of the sun's energy that is blocked before it enters the room.",
      body: [
        "TSER (total solar energy rejected) measures how much of the sun's total energy — visible light, infrared and UV — does not get into the room. The higher it is, the less solar heat comes through the glass.",
        'It is the most direct figure for comparing solar films when the problem is a room that overheats. Two films with the same shade can have very different TSER values depending on their technology.',
        'Published values depend on the glass the film is tested on: the same film does not perform exactly the same on single glazing and on double glazing.',
      ],
      aliases: ['TSER', 'total solar energy rejected'],
    },
  },
  {
    key: 'shgc',
    tags: ['chaleur', 'vitrage'],
    related: ['tser', 'double-vitrage', 'low-e'],
    fr: {
      slug: 'coefficient-gain-solaire-shgc',
      term: 'Coefficient de gain solaire (SHGC)',
      short: 'La fraction de la chaleur du soleil qui entre réellement par la fenêtre, de 0 à 1.',
      body: [
        "Le coefficient de gain solaire (SHGC, pour Solar Heat Gain Coefficient) exprime, sur une échelle de 0 à 1, quelle fraction de la chaleur solaire traverse la fenêtre. Plus il est bas, moins le soleil réchauffe la pièce.",
        "On le retrouve souvent sur les fiches techniques des fenêtres neuves. Il est en quelque sorte l'inverse du TSER : un SHGC bas va de pair avec un rejet d'énergie élevé.",
        "Au Québec, un gain solaire est parfois bienvenu l'hiver. Le bon choix dépend donc de l'orientation des fenêtres et de ce qui vous dérange le plus : la surchauffe l'été ou la perte de chaleur gratuite l'hiver.",
      ],
      aliases: ['coefficient de gain solaire', 'SHGC'],
    },
    en: {
      slug: 'solar-heat-gain-coefficient-shgc',
      term: 'Solar heat gain coefficient (SHGC)',
      short: "The fraction of the sun's heat that actually gets through the window, from 0 to 1.",
      body: [
        "The solar heat gain coefficient (SHGC) expresses, on a scale of 0 to 1, how much of the sun's heat passes through a window. The lower it is, the less the sun warms the room.",
        'It often appears on spec sheets for new windows. It is roughly the opposite of TSER: a low SHGC goes hand in hand with high solar energy rejection.',
        'In Quebec, some solar gain is welcome in winter. The right choice depends on which way the windows face and what bothers you more: summer overheating or losing free winter warmth.',
      ],
      aliases: ['solar heat gain coefficient', 'SHGC'],
    },
  },
  {
    key: 'uv',
    tags: ['uv'],
    related: ['decoloration', 'pellicule-solaire', 'infrarouge'],
    service: 'solaire',
    fr: {
      slug: 'rayons-uv',
      term: 'Rayons UV',
      short: 'Les rayons ultraviolets du soleil, invisibles, qui font pâlir les matériaux et que la plupart des pellicules bloquent.',
      body: [
        "Les rayons ultraviolets (UV) sont une partie invisible de la lumière du soleil. Le verre clair ordinaire en arrête une partie, mais en laisse passer une bonne quantité, surtout les UV-A.",
        "Ce sont eux qui contribuent le plus à la décoloration des planchers, des meubles, des tissus et des œuvres placés près des fenêtres.",
        "La plupart des pellicules architecturales bloquent la quasi-totalité des UV, y compris des films très clairs qui changent peu l'apparence de la fenêtre. Le chiffre exact varie selon le produit : consultez la fiche du film.",
      ],
      aliases: ['rayons UV', 'ultraviolets'],
    },
    en: {
      slug: 'uv-rays',
      term: 'UV rays',
      short: "The sun's invisible ultraviolet rays, which fade materials and which most window films block.",
      body: [
        "Ultraviolet (UV) rays are an invisible part of sunlight. Ordinary clear glass stops some of them but lets a good amount through, mostly UV-A.",
        'They are the main contributor to the fading of floors, furniture, fabrics and artwork placed near windows.',
        "Most architectural films block nearly all UV, including very clear films that barely change the window's look. The exact figure depends on the product: check the film's spec sheet.",
      ],
      aliases: ['UV rays', 'ultraviolet'],
    },
  },
  {
    key: 'infrarouge',
    tags: ['chaleur'],
    related: ['tser', 'pellicule-ceramique', 'low-e'],
    fr: {
      slug: 'infrarouge',
      term: 'Infrarouge',
      short: "La partie invisible du rayonnement solaire que l'on ressent surtout comme de la chaleur.",
      body: [
        "Le rayonnement infrarouge est une partie invisible de la lumière du soleil. On ne le voit pas, mais on le ressent comme de la chaleur sur la peau ou dans une pièce exposée.",
        "Une grande part de l'énergie solaire qui chauffe une pièce arrive sous forme d'infrarouge. C'est pourquoi certains films, comme les films céramiques, peuvent rester très clairs tout en rejetant beaucoup de chaleur : ils ciblent surtout l'infrarouge plutôt que la lumière visible.",
        "Pour comparer des films sur ce point, le rejet d'énergie solaire totale (TSER) reste l'indicateur le plus complet.",
      ],
      aliases: ['infrarouge', 'infrarouges'],
    },
    en: {
      slug: 'infrared',
      term: 'Infrared',
      short: 'The invisible part of solar radiation that you mostly feel as heat.',
      body: [
        'Infrared radiation is an invisible part of sunlight. You cannot see it, but you feel it as heat on your skin or in a sun-exposed room.',
        'A large share of the solar energy that heats a room arrives as infrared. That is why some films, such as ceramic films, can stay very clear while rejecting a lot of heat: they mainly target infrared rather than visible light.',
        'To compare films on this point, total solar energy rejected (TSER) remains the most complete figure.',
      ],
      aliases: ['infrared'],
    },
  },
  {
    key: 'eblouissement',
    tags: ['eblouissement'],
    related: ['vlt', 'orientation', 'pellicule-solaire'],
    service: 'solaire',
    fr: {
      slug: 'eblouissement',
      term: 'Éblouissement',
      short: "La gêne visuelle causée par une lumière trop forte, comme le soleil sur un écran ou un poste de travail.",
      body: [
        "L'éblouissement, c'est quand une source de lumière trop vive par rapport au reste de la pièce gêne la vue : reflets sur l'écran d'ordinateur ou la télé, soleil bas de fin de journée face au bureau.",
        "Une pellicule réduit l'éblouissement en diminuant la quantité de lumière visible qui entre (sa VLT). On garde la vue sur l'extérieur, sans avoir à fermer les stores toute la journée.",
        "Le bon niveau dépend de l'usage : un bureau avec plusieurs écrans tolère une pellicule plus foncée qu'un salon où l'on veut garder un maximum de lumière naturelle.",
      ],
      aliases: ['éblouissement'],
    },
    en: {
      slug: 'glare',
      term: 'Glare',
      short: 'Visual discomfort caused by light that is too bright, like sun on a screen or a workstation.',
      body: [
        'Glare happens when a light source is much brighter than the rest of the room and gets in the way: reflections on a computer screen or TV, low late-day sun right in front of a desk.',
        'Window film reduces glare by cutting the amount of visible light coming in (its VLT). You keep the view outside without keeping the blinds closed all day.',
        'The right level depends on the use: an office with several screens can take a darker film than a living room where you want as much daylight as possible.',
      ],
      aliases: ['glare'],
    },
  },
  {
    key: 'pellicule-solaire',
    tags: ['chaleur', 'uv', 'eblouissement', 'residentiel', 'commercial'],
    related: ['tser', 'vlt', 'pellicule-ceramique', 'pellicule-reflechissante'],
    service: 'solaire',
    fr: {
      slug: 'pellicule-solaire',
      term: 'Pellicule solaire',
      short: "Un film posé sur le vitrage existant pour réduire la chaleur, l'éblouissement et les UV qui entrent par la fenêtre.",
      body: [
        "Une pellicule solaire est un film mince appliqué sur une vitre existante pour contrôler ce que le soleil fait entrer dans la pièce : la chaleur, l'éblouissement et les rayons UV.",
        "Il en existe de nombreuses variantes, des films presque invisibles aux films réfléchissants ou teintés. Le choix se fait selon le problème à régler, l'orientation des fenêtres, le type de vitrage et l'apparence souhaitée.",
        "Elle s'installe sans remplacer les fenêtres, en général en une visite, et peut être retirée plus tard par un professionnel.",
      ],
      aliases: ['pellicule solaire'],
    },
    en: {
      slug: 'solar-window-film',
      term: 'Solar window film',
      short: 'A film applied to existing glass to reduce the heat, glare and UV coming in through the window.',
      body: [
        'Solar window film is a thin film applied to existing glass to control what the sun lets into the room: heat, glare and UV rays.',
        'There are many variants, from nearly invisible films to reflective or tinted ones. The choice depends on the problem to solve, which way the windows face, the type of glass and the look you want.',
        'It is installed without replacing the windows, usually in a single visit, and can be removed later by a professional.',
      ],
      aliases: ['solar window film', 'solar film'],
    },
  },
  {
    key: 'pellicule-intimite',
    tags: ['intimite', 'residentiel', 'commercial'],
    related: ['effet-miroir', 'pellicule-givree', 'pellicule-reflechissante'],
    service: 'intimite',
    fr: {
      slug: 'pellicule-intimite',
      term: "Pellicule d'intimité",
      short: "Un film qui limite la vue de l'extérieur vers l'intérieur, sans boucher la fenêtre.",
      body: [
        "Une pellicule d'intimité réduit ce que les passants ou les voisins peuvent voir de l'intérieur, tout en laissant passer la lumière. Elle remplace souvent des rideaux ou des stores gardés fermés toute la journée.",
        "Il en existe deux grandes familles. Les films givrés ou dépolis diffusent la lumière et cachent la vue dans les deux sens, de jour comme de soir. Les films réfléchissants gardent la vue vers l'extérieur et créent un effet miroir de jour, mais cet effet dépend de l'éclairage.",
        "Le bon choix dépend de la pièce : une salle de bain demande souvent une intimité de jour comme de soir, alors qu'un salon face à la rue peut privilégier la vue extérieure.",
      ],
      aliases: ["pellicule d'intimité"],
    },
    en: {
      slug: 'privacy-window-film',
      term: 'Privacy window film',
      short: 'A film that limits the view from outside into the room without blocking the window.',
      body: [
        "Privacy film reduces what passers-by or neighbours can see inside while still letting light in. It often replaces curtains or blinds kept closed all day.",
        'There are two main families. Frosted or etched films diffuse light and hide the view both ways, day and night. Reflective films keep the view out and create a daytime mirror effect, but that effect depends on lighting.',
        'The right choice depends on the room: a bathroom usually needs privacy day and night, while a living room facing the street may put the outside view first.',
      ],
      aliases: ['privacy window film', 'privacy film'],
    },
  },
  {
    key: 'pellicule-securite',
    tags: ['securite', 'commercial', 'residentiel'],
    related: ['epaisseur', 'systeme-ancrage', 'verre-feuillete', 'verre-trempe'],
    service: 'securite',
    fr: {
      slug: 'pellicule-securite',
      term: 'Pellicule de sécurité',
      short: "Un film épais et résistant qui retient les éclats de verre en cas de bris.",
      body: [
        "Une pellicule de sécurité est un film plus épais que les films solaires, conçu pour garder les morceaux de verre ensemble quand la vitre casse, qu'il s'agisse d'un accident, d'un impact ou d'une tentative d'entrée.",
        "Elle ne rend pas la vitre incassable. Elle ralentit une intrusion, limite les éclats projetés et aide à garder l'ouverture fermée le temps de réparer.",
        "Son efficacité dépend de son épaisseur, du vitrage et de la façon dont elle est retenue dans le cadre. Un système d'ancrage en périphérie améliore la tenue de l'ensemble.",
      ],
      aliases: ['pellicule de sécurité'],
    },
    en: {
      slug: 'security-window-film',
      term: 'Security window film',
      short: 'A thick, strong film that holds glass fragments together when the pane breaks.',
      body: [
        'Security film is thicker than solar film and is designed to hold glass fragments together when the pane breaks, whether from an accident, an impact or a break-in attempt.',
        'It does not make glass unbreakable. It slows down an intrusion, limits flying shards and helps keep the opening closed until it can be repaired.',
        'How well it works depends on its thickness, the glass and how it is held in the frame. A perimeter attachment system improves how the whole assembly holds.',
      ],
      aliases: ['security window film', 'security film'],
    },
  },
  {
    key: 'pellicule-decorative',
    tags: ['decoratif', 'commercial'],
    related: ['pellicule-givree', 'pellicule-intimite', 'verre-plat'],
    service: 'decorative',
    fr: {
      slug: 'pellicule-decorative',
      term: 'Pellicule décorative',
      short: "Un film givré, à motifs ou découpé, qui change l'apparence d'une vitre ou d'une cloison.",
      body: [
        "Une pellicule décorative modifie l'apparence d'une surface vitrée : fini givré, bandes, motifs, dégradés ou logo découpé. On l'utilise beaucoup sur les cloisons de bureaux, les portes vitrées et les vitrines.",
        "Elle apporte en même temps une intimité légère, en cachant la vue à hauteur des yeux tout en laissant passer la lumière.",
        "Comme les autres pellicules, elle se pose sur le verre existant, sans rénovation, et se retire si l'image de marque ou l'aménagement change.",
      ],
      aliases: ['pellicule décorative'],
    },
    en: {
      slug: 'decorative-window-film',
      term: 'Decorative window film',
      short: 'A frosted, patterned or cut film that changes how a window or glass partition looks.',
      body: [
        'Decorative film changes the look of a glass surface: frosted finish, bands, patterns, gradients or a cut-out logo. It is widely used on office partitions, glass doors and storefronts.',
        'It also adds light privacy by hiding the view at eye level while letting light through.',
        'Like other films, it goes on existing glass without renovation and can be removed if the branding or layout changes.',
      ],
      aliases: ['decorative window film', 'decorative film'],
    },
  },
  {
    key: 'pellicule-reflechissante',
    tags: ['intimite', 'chaleur'],
    related: ['effet-miroir', 'reflexion', 'pellicule-intimite'],
    service: 'intimite',
    fr: {
      slug: 'pellicule-reflechissante',
      term: 'Pellicule réfléchissante',
      short: "Un film à effet miroir qui renvoie une partie de la lumière et de la chaleur du soleil.",
      body: [
        "Une pellicule réfléchissante comporte une fine couche métallisée qui renvoie une partie de la lumière et de la chaleur du soleil. De l'extérieur, la vitre prend un aspect miroir, argenté ou bronze selon le film.",
        "Elle combine souvent deux avantages : moins de chaleur solaire et plus d'intimité le jour. De l'intérieur, la vue vers l'extérieur reste dégagée.",
        "Son effet d'intimité dépend toutefois de l'éclairage : le soir, quand l'intérieur est plus éclairé que l'extérieur, on peut voir dedans.",
      ],
      aliases: ['pellicule réfléchissante', 'film réfléchissant'],
    },
    en: {
      slug: 'reflective-window-film',
      term: 'Reflective window film',
      short: "A mirror-effect film that bounces back part of the sun's light and heat.",
      body: [
        "Reflective film has a thin metallised layer that sends back part of the sun's light and heat. From outside, the glass takes on a mirror look, silver or bronze depending on the film.",
        'It often combines two benefits: less solar heat and more daytime privacy. From inside, the view out stays clear.',
        'Its privacy effect depends on lighting, though: in the evening, when the inside is brighter than the outside, people can see in.',
      ],
      aliases: ['reflective window film', 'reflective film'],
    },
  },
  {
    key: 'pellicule-ceramique',
    tags: ['chaleur'],
    related: ['infrarouge', 'tser', 'vlt'],
    service: 'solaire',
    fr: {
      slug: 'pellicule-ceramique',
      term: 'Pellicule céramique',
      short: "Un film solaire à base de particules céramiques, qui rejette de la chaleur tout en restant clair et peu réfléchissant.",
      body: [
        "Une pellicule céramique utilise de fines particules céramiques plutôt qu'une couche métallique. Elle vise surtout l'infrarouge, la partie de la lumière qui chauffe, tout en laissant passer beaucoup de lumière visible.",
        "Résultat : une vitre qui change peu d'apparence, sans effet miroir marqué, mais qui laisse entrer moins de chaleur. C'est une option prisée quand on ne veut pas modifier l'allure de la façade.",
        "Elle n'offre en revanche pas l'intimité de jour d'un film réfléchissant, justement parce qu'elle réfléchit peu.",
      ],
      aliases: ['pellicule céramique', 'film céramique'],
    },
    en: {
      slug: 'ceramic-window-film',
      term: 'Ceramic window film',
      short: 'A solar film made with ceramic particles that rejects heat while staying clear and low-reflective.',
      body: [
        'Ceramic film uses fine ceramic particles rather than a metal layer. It mainly targets infrared, the part of sunlight that heats, while letting plenty of visible light through.',
        'The result is glass that barely changes in appearance, with no strong mirror effect, but lets in less heat. It is a popular option when you do not want to change how the building looks.',
        'On the other hand, it does not give the daytime privacy of a reflective film, precisely because it reflects little.',
      ],
      aliases: ['ceramic window film', 'ceramic film'],
    },
  },
  {
    key: 'pellicule-givree',
    tags: ['intimite', 'decoratif'],
    related: ['pellicule-decorative', 'pellicule-intimite', 'effet-miroir'],
    service: 'decorative',
    fr: {
      slug: 'pellicule-givree',
      term: 'Pellicule givrée (dépolie)',
      short: "Un film translucide qui imite le verre sablé : la lumière passe, la vue est brouillée.",
      body: [
        "Une pellicule givrée, aussi appelée dépolie, imite l'aspect du verre sablé. Elle laisse passer une lumière douce mais brouille la vue à travers la vitre.",
        "Contrairement à un film réfléchissant, son intimité ne dépend pas de l'éclairage : elle fonctionne le jour comme le soir, ce qui en fait un choix courant pour les salles de bain, les portes d'entrée et les cloisons.",
        "Elle peut couvrir toute la vitre ou seulement une bande à hauteur des yeux, pour garder de la lumière et une vue partielle.",
      ],
      aliases: ['pellicule givrée', 'fini givré', 'film givré'],
    },
    en: {
      slug: 'frosted-window-film',
      term: 'Frosted (etched) window film',
      short: 'A translucent film that mimics sandblasted glass: light comes through, the view is blurred.',
      body: [
        'Frosted film, also called etched film, mimics the look of sandblasted glass. It lets soft light through but blurs the view.',
        'Unlike reflective film, its privacy does not depend on lighting: it works day and night, which makes it a common choice for bathrooms, front doors and partitions.',
        'It can cover the whole pane or just a band at eye level, to keep some light and a partial view.',
      ],
      aliases: ['frosted window film', 'frosted film'],
    },
  },
  {
    key: 'effet-miroir',
    tags: ['intimite'],
    related: ['pellicule-reflechissante', 'reflexion', 'pellicule-givree'],
    service: 'intimite',
    fr: {
      slug: 'effet-miroir-jour-nuit',
      term: 'Effet miroir (jour et nuit)',
      short: "L'intimité d'un film réfléchissant fonctionne quand il fait plus clair dehors que dedans, pas l'inverse.",
      body: [
        "Un film réfléchissant agit comme un miroir sans tain : on voit surtout de la lumière renvoyée du côté le plus éclairé. Le jour, l'extérieur est plus lumineux, donc les passants voient leur reflet plutôt que l'intérieur.",
        "Le soir, la situation s'inverse. Quand les lumières sont allumées à l'intérieur et qu'il fait noir dehors, on peut voir dedans, et ce sont les occupants qui voient leur propre reflet dans la vitre.",
        "Pour une intimité de soir, il faut donc garder des rideaux ou des stores, ou choisir un film givré là où l'intimité doit être constante.",
      ],
      aliases: ['effet miroir', 'miroir sans tain'],
    },
    en: {
      slug: 'daytime-mirror-effect',
      term: 'Mirror effect (day and night)',
      short: "A reflective film's privacy works when it is brighter outside than inside, not the other way around.",
      body: [
        'Reflective film works like a one-way mirror: you mostly see light bounced back from the brighter side. In daytime the outside is brighter, so passers-by see their reflection rather than the inside.',
        'In the evening it reverses. When the lights are on inside and it is dark outside, people can see in, and the occupants see their own reflection in the glass.',
        'For evening privacy you still need curtains or blinds, or a frosted film where privacy has to be constant.',
      ],
      aliases: ['mirror effect', 'one-way mirror'],
    },
  },
  {
    key: 'pose-interieure',
    tags: ['installation'],
    related: ['pose-exterieure', 'temps-de-sechage', 'adhesif'],
    fr: {
      slug: 'pose-interieure',
      term: 'Pose intérieure',
      short: "La méthode la plus courante : la pellicule est appliquée sur la face intérieure du vitrage.",
      body: [
        "Dans la grande majorité des cas, la pellicule est posée sur la face intérieure de la vitre, côté pièce. Elle y est protégée des intempéries, de la saleté et des nettoyages extérieurs.",
        "La pose se fait avec une solution de pose qui permet de positionner le film, puis l'eau est chassée à la raclette. Un temps de séchage suit, pendant lequel le film peut paraître légèrement voilé.",
        "Certains vitrages ou situations demandent plutôt une pose extérieure ; c'est l'évaluation sur place qui le détermine.",
      ],
      aliases: ['pose intérieure'],
    },
    en: {
      slug: 'interior-installation',
      term: 'Interior installation',
      short: 'The most common method: the film is applied to the inside face of the glass.',
      body: [
        'In most cases the film is applied to the inside face of the glass, on the room side. There it is protected from the weather, dirt and outdoor cleaning.',
        'It is installed with a mounting solution that lets the film be positioned, then the water is squeegeed out. A curing period follows, during which the film can look slightly hazy.',
        'Some glass or situations call for an exterior installation instead; the on-site assessment decides.',
      ],
      aliases: ['interior installation'],
    },
  },
  {
    key: 'pose-exterieure',
    tags: ['installation'],
    related: ['pose-interieure', 'couche-anti-rayures', 'stress-thermique'],
    fr: {
      slug: 'pose-exterieure',
      term: 'Pose extérieure',
      short: "La pellicule est appliquée sur la face extérieure du vitrage, avec un film conçu pour résister aux intempéries.",
      body: [
        "Une pose extérieure applique la pellicule sur la face extérieure de la vitre. On l'utilise quand l'intérieur est difficile d'accès ou quand le type de vitrage rend une pose intérieure moins appropriée.",
        "Elle demande des films spécialement conçus pour l'extérieur, plus résistants aux UV, à la pluie et aux variations de température.",
        "Exposée aux éléments, une pellicule extérieure a généralement une durée de vie plus courte qu'une pose intérieure, selon le film et l'exposition.",
      ],
      aliases: ['pose extérieure'],
    },
    en: {
      slug: 'exterior-installation',
      term: 'Exterior installation',
      short: 'The film goes on the outside face of the glass, using a film designed to withstand the weather.',
      body: [
        'An exterior installation applies the film to the outside face of the glass. It is used when the inside is hard to reach or when the type of glass makes an interior installation less suitable.',
        'It requires films designed specifically for outdoor use, more resistant to UV, rain and temperature swings.',
        'Exposed to the elements, an exterior film generally has a shorter life than an interior one, depending on the film and the exposure.',
      ],
      aliases: ['exterior installation'],
    },
  },
  {
    key: 'temps-de-sechage',
    tags: ['installation'],
    related: ['pose-interieure', 'adhesif', 'entretien'],
    fr: {
      slug: 'temps-de-sechage',
      term: 'Temps de séchage',
      short: "La période après la pose pendant laquelle l'eau restante s'évapore et la pellicule devient parfaitement claire.",
      body: [
        "Après la pose, un peu d'eau de la solution de pose reste entre le film et le verre. Pendant le temps de séchage, elle s'évapore à travers la pellicule.",
        "Il est normal de voir pendant cette période un léger voile ou de petites bulles d'eau. Elles disparaissent d'elles-mêmes ; il ne faut pas les percer ni les presser.",
        "La durée varie selon le film, la saison, l'ensoleillement et l'orientation de la fenêtre. Votre installateur vous indique quand vous pourrez nettoyer la vitre.",
      ],
      aliases: ['temps de séchage'],
    },
    en: {
      slug: 'curing-time',
      term: 'Curing time',
      short: 'The period after installation during which leftover water evaporates and the film becomes perfectly clear.',
      body: [
        'After installation, a little of the mounting solution stays between the film and the glass. During curing, it evaporates through the film.',
        'It is normal to see a slight haze or small water pockets during this period. They disappear on their own; do not pop or press them.',
        'How long it takes depends on the film, the season, sun exposure and which way the window faces. Your installer will tell you when you can clean the glass.',
      ],
      aliases: ['curing time'],
    },
  },
  {
    key: 'verre-trempe',
    tags: ['vitrage', 'securite'],
    related: ['verre-feuillete', 'pellicule-securite', 'double-vitrage'],
    fr: {
      slug: 'verre-trempe',
      term: 'Verre trempé',
      short: "Un verre traité à la chaleur, plus résistant, qui se brise en petits morceaux plutôt qu'en grands éclats.",
      body: [
        "Le verre trempé subit un traitement thermique qui le rend plus résistant aux chocs que le verre ordinaire. Quand il casse, il éclate en petits fragments arrondis, moins dangereux que de grands éclats coupants.",
        "On le trouve souvent dans les portes vitrées, les portes-fenêtres et certaines fenêtres près du sol.",
        "Le verre trempé reste cassable. Une pellicule de sécurité peut y être ajoutée pour garder les fragments en place après un bris plutôt que de les laisser tomber.",
      ],
      aliases: ['verre trempé'],
    },
    en: {
      slug: 'tempered-glass',
      term: 'Tempered glass',
      short: 'Heat-treated glass that is stronger and breaks into small pieces rather than large shards.',
      body: [
        'Tempered glass goes through a heat treatment that makes it more impact-resistant than ordinary glass. When it breaks, it shatters into small rounded fragments, less dangerous than large sharp shards.',
        'It is often found in glass doors, patio doors and some windows close to the floor.',
        'Tempered glass can still break. Security film can be added to hold the fragments in place after breakage instead of letting them fall.',
      ],
      aliases: ['tempered glass'],
    },
  },
  {
    key: 'verre-feuillete',
    tags: ['vitrage', 'securite'],
    related: ['verre-trempe', 'pellicule-securite'],
    fr: {
      slug: 'verre-feuillete',
      term: 'Verre feuilleté',
      short: "Deux feuilles de verre collées par un intercalaire plastique, qui reste en place même une fois cassé.",
      body: [
        "Le verre feuilleté est composé de deux feuilles de verre ou plus, liées par un intercalaire plastique. Quand il casse, les morceaux restent collés à cet intercalaire, comme un pare-brise de voiture.",
        "Il est courant dans les vitrines, les garde-corps et les endroits où la sécurité des personnes est importante.",
        "Une pellicule de sécurité posée sur un verre ordinaire vise un effet comparable, sans remplacer le vitrage : retenir les fragments après un bris.",
      ],
      aliases: ['verre feuilleté'],
    },
    en: {
      slug: 'laminated-glass',
      term: 'Laminated glass',
      short: 'Two sheets of glass bonded by a plastic interlayer, which stays in place even once broken.',
      body: [
        'Laminated glass is made of two or more sheets of glass bonded by a plastic interlayer. When it breaks, the pieces stay stuck to that interlayer, like a car windshield.',
        'It is common in storefronts, glass railings and places where people safety matters.',
        'Security film applied to ordinary glass aims for a comparable effect without replacing the glass: holding fragments together after a break.',
      ],
      aliases: ['laminated glass'],
    },
  },
  {
    key: 'double-vitrage',
    tags: ['vitrage'],
    related: ['low-e', 'stress-thermique', 'shgc'],
    fr: {
      slug: 'double-vitrage-thermos',
      term: 'Double vitrage (thermos)',
      short: "Deux vitres séparées par un espace scellé, la norme dans la plupart des fenêtres résidentielles au Québec.",
      body: [
        "Le double vitrage, qu'on appelle souvent « thermos » au Québec, est formé de deux vitres séparées par un espace d'air ou de gaz isolant, le tout scellé en usine. Il isole bien mieux qu'une vitre simple.",
        "La pellicule se pose généralement sur la face intérieure de la vitre intérieure. Elle ne touche pas à l'espace scellé.",
        "Avant de poser certains films, surtout les plus foncés ou les plus absorbants, l'installateur vérifie la compatibilité avec le vitrage pour éviter le stress thermique.",
      ],
      aliases: ['double vitrage', 'thermos'],
    },
    en: {
      slug: 'double-glazing',
      term: 'Double glazing (sealed unit)',
      short: 'Two panes separated by a sealed space, the standard in most residential windows in Quebec.',
      body: [
        'Double glazing, often called a "thermos" in Quebec, is two panes separated by a space of air or insulating gas, factory-sealed. It insulates far better than single glazing.',
        'Window film is usually applied to the inside face of the inner pane. It does not touch the sealed space.',
        'Before installing some films, especially the darkest or most absorbent ones, the installer checks compatibility with the glass to avoid thermal stress.',
      ],
      aliases: ['double glazing', 'double-pane'],
    },
  },
  {
    key: 'low-e',
    tags: ['vitrage', 'chaleur'],
    related: ['double-vitrage', 'infrarouge', 'stress-thermique'],
    fr: {
      slug: 'verre-low-e',
      term: 'Verre Low-E (faible émissivité)',
      short: "Un verre recouvert d'une couche invisible qui limite les échanges de chaleur par rayonnement.",
      body: [
        "Le verre Low-E, pour « faible émissivité », porte une couche métallique microscopique et invisible. Elle limite le passage de la chaleur par rayonnement, ce qui améliore l'isolation de la fenêtre.",
        "Beaucoup de fenêtres récentes au Québec ont au moins une vitre Low-E. Selon le type de revêtement, elles laissent déjà entrer plus ou moins de chaleur solaire.",
        "Ajouter une pellicule sur un verre Low-E est possible, mais le choix du film doit tenir compte de ce revêtement et du risque de stress thermique. C'est un point vérifié lors de l'évaluation.",
      ],
      aliases: ['Low-E', 'faible émissivité'],
    },
    en: {
      slug: 'low-e-glass',
      term: 'Low-E (low-emissivity) glass',
      short: 'Glass with an invisible coating that limits radiant heat transfer.',
      body: [
        'Low-E (low-emissivity) glass carries a microscopic, invisible metal coating. It limits heat transfer by radiation, which improves the window’s insulation.',
        'Many recent windows in Quebec have at least one Low-E pane. Depending on the coating, they already let in more or less solar heat.',
        'Adding film to Low-E glass is possible, but the film must be chosen with that coating and the risk of thermal stress in mind. It is checked during the assessment.',
      ],
      aliases: ['Low-E', 'low-emissivity'],
    },
  },
  {
    key: 'stress-thermique',
    tags: ['vitrage', 'installation'],
    related: ['double-vitrage', 'low-e', 'pellicule-solaire'],
    fr: {
      slug: 'stress-thermique',
      term: 'Stress thermique',
      short: "Un écart de température dans une même vitre qui peut, dans certains cas, la faire fissurer.",
      body: [
        "Le stress thermique survient quand une partie d'une vitre chauffe beaucoup plus qu'une autre, par exemple une zone en plein soleil à côté d'une zone ombragée ou couverte par le cadre. Cet écart crée des tensions dans le verre.",
        "Un film très absorbant augmente la chaleur captée par la vitre. Sur certains vitrages, de grande taille ou déjà sensibles, cela peut accroître le risque de fissure.",
        "C'est pourquoi on choisit le film en fonction du type de verre, de sa taille, de son orientation et des recommandations du fabricant. Un installateur sérieux vérifie ce point avant la pose.",
      ],
      aliases: ['stress thermique', 'choc thermique'],
    },
    en: {
      slug: 'thermal-stress',
      term: 'Thermal stress',
      short: 'A temperature difference within the same pane that can, in some cases, make it crack.',
      body: [
        'Thermal stress happens when one part of a pane gets much hotter than another, for example a sunlit area next to a shaded area or one covered by the frame. That difference creates tension in the glass.',
        'A highly absorbent film increases the heat the glass takes in. On some glass, large or already sensitive, that can increase the risk of cracking.',
        "That is why the film is chosen based on the type of glass, its size, its orientation and the manufacturer's guidance. A serious installer checks this before installing.",
      ],
      aliases: ['thermal stress'],
    },
  },
  {
    key: 'epaisseur',
    tags: ['securite'],
    related: ['pellicule-securite', 'systeme-ancrage', 'anti-graffiti'],
    service: 'securite',
    fr: {
      slug: 'epaisseur-pellicule-mils',
      term: 'Épaisseur de la pellicule (mils)',
      short: "L'épaisseur d'un film, souvent exprimée en mils (millièmes de pouce), surtout importante pour les films de sécurité.",
      body: [
        "L'épaisseur d'une pellicule est souvent donnée en mils, c'est-à-dire en millièmes de pouce (1 mil équivaut à environ 25 microns).",
        "Pour les films solaires, l'épaisseur compte peu : ce sont les propriétés optiques qui font la différence. Pour les films de sécurité, en revanche, un film plus épais résiste généralement mieux à l'impact et retient mieux les fragments.",
        "L'épaisseur n'est pas tout : la qualité du film, le vitrage et la façon dont la pellicule est fixée au cadre jouent aussi un grand rôle.",
      ],
      aliases: ['mils', 'épaisseur de la pellicule'],
    },
    en: {
      slug: 'film-thickness-mils',
      term: 'Film thickness (mils)',
      short: "A film's thickness, often given in mils (thousandths of an inch), mainly important for security films.",
      body: [
        "A film's thickness is often given in mils, meaning thousandths of an inch (1 mil is about 25 microns).",
        'For solar films, thickness matters little: optical properties make the difference. For security films, on the other hand, a thicker film generally resists impact better and holds fragments better.',
        'Thickness is not everything: film quality, the glass and how the film is attached to the frame also play a big role.',
      ],
      aliases: ['mils', 'film thickness'],
    },
  },
  {
    key: 'adhesif',
    tags: ['installation'],
    related: ['pose-interieure', 'temps-de-sechage', 'retrait'],
    fr: {
      slug: 'adhesif-pellicule',
      term: 'Adhésif de la pellicule',
      short: "La couche qui fixe le film au verre, conçue pour rester claire et durable.",
      body: [
        "Une pellicule pour fenêtre est recouverte d'un adhésif transparent, protégé par une doublure qu'on retire au moment de la pose.",
        "Pendant l'installation, une solution de pose permet de glisser et d'ajuster le film avant que l'adhésif prenne. Une fois l'eau chassée et le séchage terminé, l'adhésion devient complète.",
        "Un adhésif de qualité reste clair avec le temps et permet un retrait propre par un professionnel, sans abîmer le verre.",
      ],
      aliases: ['adhésif'],
    },
    en: {
      slug: 'film-adhesive',
      term: 'Film adhesive',
      short: 'The layer that bonds the film to the glass, designed to stay clear and durable.',
      body: [
        'Window film is coated with a clear adhesive, protected by a liner that is peeled off at installation.',
        'During installation, a mounting solution lets the film slide and be adjusted before the adhesive grabs. Once the water is squeegeed out and curing is complete, the bond is full.',
        'A quality adhesive stays clear over time and allows clean removal by a professional without damaging the glass.',
      ],
      aliases: ['film adhesive'],
    },
  },
  {
    key: 'couche-anti-rayures',
    tags: ['installation'],
    related: ['entretien', 'pose-exterieure'],
    fr: {
      slug: 'couche-anti-rayures',
      term: 'Couche anti-rayures',
      short: "Le revêtement dur qui protège la surface de la pellicule lors du nettoyage et de l'usage normal.",
      body: [
        "La plupart des pellicules architecturales ont une couche de surface durcie, dite anti-rayures, qui protège le film lors du nettoyage et de l'usage quotidien.",
        "Elle résiste bien à un entretien normal avec un chiffon doux, mais n'est pas invulnérable : les objets coupants, les grattoirs et les produits abrasifs peuvent l'abîmer.",
        "C'est l'une des raisons pour lesquelles il faut attendre la fin du séchage et suivre les recommandations d'entretien après la pose.",
      ],
      aliases: ['anti-rayures'],
    },
    en: {
      slug: 'scratch-resistant-coating',
      term: 'Scratch-resistant coating',
      short: "The hard coating that protects the film's surface during cleaning and normal use.",
      body: [
        'Most architectural films have a hardened top layer, called a scratch-resistant coating, that protects the film during cleaning and everyday use.',
        'It handles normal cleaning with a soft cloth well, but it is not invulnerable: sharp objects, scrapers and abrasive products can damage it.',
        'That is one reason to wait until curing is complete and to follow the care instructions after installation.',
      ],
      aliases: ['scratch-resistant coating'],
    },
  },
  {
    key: 'decoloration',
    tags: ['uv', 'residentiel'],
    related: ['uv', 'pellicule-solaire', 'orientation'],
    service: 'solaire',
    fr: {
      slug: 'decoloration-meubles-planchers',
      term: 'Décoloration (meubles et planchers)',
      short: "La perte de couleur des matériaux exposés au soleil près des fenêtres.",
      body: [
        "La décoloration, c'est la perte progressive de couleur des planchers de bois, des tapis, des meubles, des tissus ou des œuvres placés près d'une fenêtre ensoleillée.",
        "Les rayons UV en sont la principale cause, mais la lumière visible et la chaleur y contribuent aussi. Une pellicule qui bloque les UV ralentit donc fortement la décoloration, sans pouvoir l'éliminer complètement.",
        "Les fenêtres orientées sud et ouest, et les grandes baies vitrées, sont les plus concernées.",
      ],
      aliases: ['décoloration'],
    },
    en: {
      slug: 'fading',
      term: 'Fading (furniture and floors)',
      short: 'The loss of colour in materials exposed to the sun near windows.',
      body: [
        'Fading is the gradual loss of colour in hardwood floors, rugs, furniture, fabrics or artwork placed near a sunny window.',
        'UV rays are the main cause, but visible light and heat also contribute. A UV-blocking film therefore slows fading considerably, without being able to stop it completely.',
        'South- and west-facing windows and large picture windows are the most affected.',
      ],
      aliases: ['fading'],
    },
  },
  {
    key: 'confort-thermique',
    tags: ['chaleur', 'residentiel', 'commercial'],
    related: ['tser', 'orientation', 'pellicule-solaire'],
    service: 'solaire',
    fr: {
      slug: 'confort-thermique',
      term: 'Confort thermique',
      short: "La sensation d'être bien dans une pièce, ni trop chaude ni trop froide, y compris près des fenêtres.",
      body: [
        "Le confort thermique, c'est se sentir bien dans une pièce. Près d'une grande fenêtre ensoleillée, la chaleur du soleil peut rendre un coin de pièce inconfortable même si le thermostat indique une bonne température.",
        "Une pellicule solaire réduit cette chaleur reçue directement et aide à garder des températures plus égales entre les pièces exposées et les autres.",
        "Le résultat ressenti dépend de l'orientation, de la taille des fenêtres, du film choisi et de la ventilation de la maison ou du bureau.",
      ],
      aliases: ['confort thermique'],
    },
    en: {
      slug: 'thermal-comfort',
      term: 'Thermal comfort',
      short: 'Feeling good in a room, neither too hot nor too cold, including near the windows.',
      body: [
        'Thermal comfort is about feeling good in a room. Near a large sunny window, solar heat can make part of a room uncomfortable even when the thermostat shows a good temperature.',
        'Solar film reduces that direct heat and helps keep temperatures more even between sun-exposed rooms and the rest.',
        "How much difference you feel depends on orientation, window size, the film chosen and the building's ventilation.",
      ],
      aliases: ['thermal comfort'],
    },
  },
  {
    key: 'orientation',
    tags: ['chaleur', 'eblouissement', 'residentiel'],
    related: ['confort-thermique', 'eblouissement', 'decoloration'],
    service: 'solaire',
    fr: {
      slug: 'orientation-des-fenetres',
      term: 'Orientation des fenêtres',
      short: "La direction vers laquelle donne une fenêtre, qui détermine combien de soleil direct elle reçoit.",
      body: [
        "Au Québec, les fenêtres orientées sud reçoivent le plus de soleil sur la journée, et celles orientées ouest reçoivent un soleil bas et chaud en fin d'après-midi, souvent la cause d'éblouissement et de surchauffe.",
        "Les fenêtres orientées est captent le soleil du matin, et celles orientées nord reçoivent peu de soleil direct.",
        "L'orientation est l'un des premiers éléments regardés lors d'une évaluation : elle guide le choix d'un film et indique quelles fenêtres en ont vraiment besoin.",
      ],
      aliases: ['orientation des fenêtres', 'orientées sud', 'orientées ouest'],
    },
    en: {
      slug: 'window-orientation',
      term: 'Window orientation',
      short: 'The direction a window faces, which determines how much direct sun it gets.',
      body: [
        'In Quebec, south-facing windows get the most sun over the day, and west-facing windows get low, hot late-afternoon sun, often the cause of glare and overheating.',
        'East-facing windows catch the morning sun, and north-facing windows get little direct sun.',
        'Orientation is one of the first things looked at in an assessment: it guides the film choice and shows which windows really need it.',
      ],
      aliases: ['window orientation', 'south-facing', 'west-facing'],
    },
  },
  {
    key: 'verre-plat',
    tags: ['vitrage', 'installation'],
    related: ['double-vitrage', 'pose-interieure', 'vitres-teintees'],
    fr: {
      slug: 'vitrage-architectural-verre-plat',
      term: 'Vitrage architectural (verre plat)',
      short: "Le verre plat des fenêtres de maisons, de condos et de bâtiments commerciaux, par opposition au verre courbé des voitures.",
      body: [
        "Le vitrage architectural désigne le verre plat des bâtiments : fenêtres, portes-fenêtres, vitrines, cloisons et puits de lumière.",
        "Les pellicules architecturales sont conçues pour ce type de verre. Elles diffèrent des films automobiles, prévus pour le verre courbé des voitures et pour d'autres exigences.",
        "Vida Vitres travaille exclusivement sur le verre plat, résidentiel et commercial.",
      ],
      aliases: ['vitrage architectural', 'verre plat'],
    },
    en: {
      slug: 'architectural-flat-glass',
      term: 'Architectural (flat) glass',
      short: 'The flat glass in homes, condos and commercial buildings, as opposed to the curved glass of cars.',
      body: [
        'Architectural glass means the flat glass of buildings: windows, patio doors, storefronts, partitions and skylights.',
        'Architectural films are designed for this type of glass. They differ from automotive films, which are made for curved car glass and other requirements.',
        'Vida Vitres works exclusively on flat glass, residential and commercial.',
      ],
      aliases: ['architectural glass', 'flat glass'],
    },
  },
  {
    key: 'anti-graffiti',
    tags: ['securite', 'commercial'],
    related: ['pellicule-securite', 'epaisseur', 'couche-anti-rayures'],
    service: 'securite',
    fr: {
      slug: 'pellicule-anti-graffiti',
      term: 'Pellicule anti-graffiti',
      short: "Un film transparent sacrificiel qui protège le verre des graffitis et des égratignures volontaires.",
      body: [
        "Une pellicule anti-graffiti est un film transparent posé sur le verre pour encaisser le vandalisme à sa place : marqueurs, peinture en aérosol, égratignures volontaires.",
        "Quand elle est abîmée, on remplace la pellicule plutôt que la vitre, ce qui coûte généralement beaucoup moins cher.",
        "On la retrouve surtout sur les vitrines, les abribus, les ascenseurs vitrés et les commerces exposés au passage.",
      ],
      aliases: ['anti-graffiti'],
    },
    en: {
      slug: 'anti-graffiti-film',
      term: 'Anti-graffiti film',
      short: 'A clear sacrificial film that protects glass from graffiti and deliberate scratches.',
      body: [
        'Anti-graffiti film is a clear film applied to glass to take the vandalism instead of the glass: markers, spray paint, deliberate scratching.',
        'When it is damaged, you replace the film rather than the glass, which usually costs much less.',
        'It is mostly used on storefronts, bus shelters, glass elevators and shops with heavy foot traffic.',
      ],
      aliases: ['anti-graffiti'],
    },
  },
  {
    key: 'systeme-ancrage',
    tags: ['securite'],
    related: ['pellicule-securite', 'epaisseur', 'verre-feuillete'],
    service: 'securite',
    fr: {
      slug: 'systeme-ancrage-pellicule-securite',
      term: "Système d'ancrage (pellicule de sécurité)",
      short: "Une fixation en périphérie qui relie la pellicule de sécurité au cadre de la fenêtre.",
      body: [
        "Une pellicule de sécurité posée seule retient les éclats, mais la vitre entière peut encore sortir du cadre sous un impact important. Un système d'ancrage relie le film au cadre, en périphérie de la vitre.",
        "Selon le système, l'ancrage se fait avec un silicone structural ou avec des profilés mécaniques fixés au cadre.",
        "Il s'ajoute surtout pour les projets où la résistance à l'intrusion ou aux impacts est une priorité, comme certaines vitrines et entrées commerciales.",
      ],
      aliases: ["système d'ancrage"],
    },
    en: {
      slug: 'security-film-attachment-system',
      term: 'Attachment system (security film)',
      short: 'A perimeter attachment that ties the security film to the window frame.',
      body: [
        'Security film on its own holds fragments together, but the whole pane can still be pushed out of the frame by a strong impact. An attachment system ties the film to the frame around the edges of the glass.',
        'Depending on the system, it uses a structural silicone or mechanical profiles fastened to the frame.',
        'It is mainly added for projects where resistance to intrusion or impact is a priority, such as some storefronts and commercial entrances.',
      ],
      aliases: ['attachment system'],
    },
  },
  {
    key: 'entretien',
    tags: ['installation'],
    related: ['couche-anti-rayures', 'temps-de-sechage', 'retrait'],
    fr: {
      slug: 'entretien-pellicule',
      term: 'Entretien de la pellicule',
      short: "Nettoyer une vitre avec pellicule : doucement, sans abrasif, et seulement après le séchage.",
      body: [
        "Une fois le séchage terminé, une vitre avec pellicule se nettoie comme une vitre ordinaire, mais en douceur : un chiffon doux ou une raclette en caoutchouc et un nettoyant doux.",
        "Évitez les grattoirs, les lames, les tampons abrasifs et les produits agressifs, qui peuvent rayer la surface du film. Suivez aussi les recommandations du fabricant de la pellicule.",
        "Les premières semaines après la pose, mieux vaut ne pas nettoyer du tout la face où se trouve le film ; votre installateur vous indique à partir de quand c'est possible.",
      ],
      aliases: ['entretien de la pellicule', 'nettoyer la pellicule'],
    },
    en: {
      slug: 'window-film-care',
      term: 'Window film care',
      short: 'Cleaning glass with film: gently, without abrasives, and only after curing.',
      body: [
        'Once curing is complete, glass with film is cleaned like ordinary glass, but gently: a soft cloth or rubber squeegee and a mild cleaner.',
        "Avoid scrapers, blades, abrasive pads and harsh products, which can scratch the film's surface. Also follow the film manufacturer's recommendations.",
        'In the first weeks after installation, it is best not to clean the filmed side at all; your installer will tell you when it is safe.',
      ],
      aliases: ['window film care', 'cleaning window film'],
    },
  },
  {
    key: 'retrait',
    tags: ['installation'],
    related: ['adhesif', 'entretien', 'pose-interieure'],
    fr: {
      slug: 'retrait-pellicule',
      term: 'Retrait de la pellicule',
      short: "Une pellicule peut être enlevée plus tard par un professionnel, sans endommager le verre.",
      body: [
        "Une pellicule pour fenêtre n'est pas permanente au sens où elle ne peut pas être enlevée : elle peut être retirée, par exemple pour la remplacer, changer de film ou rafraîchir une image de marque.",
        "Le retrait consiste à décoller le film puis à nettoyer les résidus d'adhésif. Fait correctement, il ne laisse pas de trace sur le verre.",
        "Sur les vitrages sensibles ou à revêtement, il est préférable de confier le retrait à un professionnel plutôt que d'utiliser des lames ou des produits forts.",
      ],
      aliases: ['retrait de la pellicule', 'retirer la pellicule'],
    },
    en: {
      slug: 'window-film-removal',
      term: 'Window film removal',
      short: 'Window film can be removed later by a professional without damaging the glass.',
      body: [
        'Window film is not permanent in the sense of being impossible to remove: it can be taken off, for example to replace it, switch films or refresh branding.',
        'Removal means peeling off the film and then cleaning away adhesive residue. Done properly, it leaves no mark on the glass.',
        'On sensitive or coated glass, it is better to have a professional remove it rather than using blades or harsh products.',
      ],
      aliases: ['window film removal', 'remove window film'],
    },
  },
  {
    key: 'vitres-teintees',
    tags: ['residentiel', 'chaleur', 'intimite'],
    related: ['pellicule-solaire', 'vlt', 'verre-plat'],
    service: 'teintees',
    fr: {
      slug: 'vitres-teintees',
      term: 'Vitres teintées',
      short: "Des vitres assombries, soit en usine dans la masse du verre, soit après coup avec une pellicule.",
      body: [
        "On parle de vitres teintées pour des vitres plus foncées que le verre clair. La teinte peut être intégrée au verre lors de sa fabrication, ou ajoutée après coup avec une pellicule.",
        "Pour une maison existante, la pellicule est la façon la plus simple d'obtenir des vitres teintées : pas de remplacement de fenêtres, et un large choix de teintes, de niveaux d'intimité et de rejet de chaleur.",
        "Le mot « teinté » ne dit rien sur la performance : une teinte foncée ne rejette pas forcément plus de chaleur qu'un film clair de haute technologie. Regardez la VLT et le TSER.",
      ],
      aliases: ['vitres teintées'],
    },
    en: {
      slug: 'window-tint',
      term: 'Window tint',
      short: 'Darkened windows, either tinted in the glass at the factory or after the fact with a film.',
      body: [
        'Window tint means glass that is darker than clear glass. The tint can be built into the glass during manufacturing or added afterwards with a film.',
        'For an existing home, film is the simplest way to get tinted windows: no window replacement, and a wide choice of shades, privacy levels and heat rejection.',
        'The word "tint" says nothing about performance: a dark tint does not necessarily reject more heat than a clear high-tech film. Look at VLT and TSER.',
      ],
      aliases: ['window tint', 'house window tint'],
    },
  },
];

export const glossaryByKey = (key: string): GlossaryTerm | undefined => glossary.find((g) => g.key === key);
export const glossaryHref = (g: GlossaryTerm, lang: 'fr' | 'en'): string =>
  lang === 'en' ? `/en/glossary/${g.en.slug}/` : `/lexique/${g.fr.slug}/`;
