import type { Guide } from './guideTypes';

/** Security, decorative, glass-type and installation guides. */
export const guidesVitrage: Guide[] = [
  {
    key: 'porte-fenetre',
    tags: ['securite', 'residentiel'],
    glossary: ['pellicule-securite', 'systeme-ancrage', 'epaisseur', 'verre-trempe'],
    service: 'securite',
    products: ['fortis', 'fortis-specialty'],
    fr: {
      slug: 'porte-fenetre-rez-de-chaussee-securite',
      title: 'Porte-fenêtre au rez-de-chaussée : comment la rendre plus résistante ?',
      short: "Une porte-fenêtre au rez-de-chaussée est souvent le point faible d'une maison. Une pellicule de sécurité ralentit une tentative d'entrée et retient les éclats de verre.",
      intro:
        "Porte patio, porte-fenêtre donnant sur la cour : une grande surface vitrée au niveau du sol, souvent à l'abri des regards. C'est un point d'entrée qui inquiète beaucoup de propriétaires.",
      why: [
        "Le verre est souvent la partie la plus fragile d'une ouverture : une fois brisé, il laisse un passage.",
        "Les portes-fenêtres arrière sont moins visibles de la rue, ce qui laisse plus de temps à une tentative d'effraction.",
      ],
      options: [
        {
          title: 'Une pellicule de sécurité',
          text: "Elle retient les fragments du verre brisé et oblige à frapper plusieurs fois pour ouvrir un passage, ce qui fait du bruit et prend du temps.",
        },
        {
          title: "Un système d'ancrage",
          text: "Il relie la pellicule au cadre pour que la vitre entière résiste mieux à la poussée ; recommandé quand la résistance à l'intrusion est la priorité.",
        },
        {
          title: 'Serrures, barres et alarme',
          text: "La pellicule complète ces mesures ; elle ne les remplace pas.",
        },
      ],
      advice:
        "Pour une porte-fenêtre, on vise un film de sécurité d'épaisseur adaptée, et un ancrage si le niveau de protection recherché le justifie.",
      limits: [
        "Une pellicule de sécurité ne rend pas le verre incassable et ne remplace pas un système d'alarme.",
        "Elle ne renforce pas le cadre ni la serrure : une porte mal sécurisée reste vulnérable par ailleurs.",
      ],
      faq: [
        {
          question: 'La pellicule de sécurité se voit-elle ?',
          answer: "Les films de sécurité clairs sont très discrets ; il existe aussi des versions teintées ou givrées.",
        },
        {
          question: 'Est-ce que ça protège aussi des accidents ?',
          answer: "Oui, en retenant les éclats, elle réduit le risque de coupure si la vitre se brise accidentellement.",
        },
      ],
    },
    en: {
      slug: 'ground-floor-patio-door-security',
      title: 'Ground-floor patio door: how do I make it stronger?',
      short: 'A ground-floor patio door is often a home’s weak point. Security film slows a break-in attempt and holds glass fragments together.',
      intro:
        'Patio door, French door onto the yard: a large glass surface at ground level, often out of sight. It is an entry point that worries many homeowners.',
      why: [
        'The glass is often the weakest part of an opening: once broken, it leaves a way in.',
        'Back patio doors are less visible from the street, which gives a break-in attempt more time.',
      ],
      options: [
        {
          title: 'Security film',
          text: 'It holds broken glass fragments together and forces repeated blows to open a gap, which makes noise and takes time.',
        },
        {
          title: 'An attachment system',
          text: 'It ties the film to the frame so the whole pane resists pushing better; recommended when intrusion resistance is the priority.',
        },
        {
          title: 'Locks, bars and an alarm',
          text: 'Film complements these measures; it does not replace them.',
        },
      ],
      advice:
        'For a patio door, we aim for a security film of suitable thickness, plus an attachment system if the level of protection you want justifies it.',
      limits: [
        'Security film does not make glass unbreakable and does not replace an alarm system.',
        'It does not strengthen the frame or the lock: a poorly secured door is still vulnerable elsewhere.',
      ],
      faq: [
        {
          question: 'Can you see security film?',
          answer: 'Clear security films are very discreet; tinted or frosted versions also exist.',
        },
        {
          question: 'Does it protect against accidents too?',
          answer: 'Yes, by holding fragments together it reduces the risk of cuts if the glass breaks accidentally.',
        },
      ],
    },
  },
  {
    key: 'vandalisme-vitrine',
    tags: ['securite', 'commercial'],
    glossary: ['anti-graffiti', 'pellicule-securite', 'systeme-ancrage', 'verre-feuillete'],
    service: 'securite',
    products: ['fortis-graffiti', 'fortis'],
    fr: {
      slug: 'vitrine-commerce-vandalisme-graffiti',
      title: 'Vitrine de commerce : comment la protéger du vandalisme et des graffitis ?',
      short: "Égratignures, graffitis, vitres brisées : remplacer une vitrine coûte cher. Les pellicules anti-graffiti et de sécurité protègent le verre et se remplacent à moindre coût.",
      intro:
        "Pour un commerçant, une vitrine égratignée ou couverte de graffitis, c'est une mauvaise image et une facture de remplacement. Et une vitrine brisée la nuit, c'est une entrée ouverte.",
      why: [
        "Les vitrines en bordure de trottoir sont exposées au vandalisme, surtout dans les secteurs passants ou peu surveillés la nuit.",
        "Les égratignures volontaires dans le verre ne se nettoient pas : il faut souvent remplacer la vitre.",
      ],
      options: [
        {
          title: 'Une pellicule anti-graffiti',
          text: "Film transparent sacrificiel : il encaisse marqueurs, peinture et égratignures, puis on le remplace au lieu de la vitre.",
        },
        {
          title: 'Une pellicule de sécurité',
          text: "Elle retient le verre en cas de bris et ralentit une tentative d'entrée par la vitrine.",
        },
        {
          title: 'Un système d’ancrage',
          text: "Pour les vitrines où la résistance à l'intrusion compte, il relie la pellicule de sécurité au cadre.",
        },
      ],
      advice:
        "Si le problème principal est le graffiti et les égratignures, un film anti-graffiti suffit. Si ce sont les bris et les intrusions, on part sur une pellicule de sécurité, éventuellement ancrée.",
      limits: [
        "Un film anti-graffiti est sacrificiel : il faut le remplacer une fois abîmé.",
        "Une pellicule ne remplace ni l'assurance ni un système d'alarme.",
      ],
      faq: [
        {
          question: 'Les films anti-graffiti se voient-ils ?',
          answer: "Non, ils sont transparents ; la vitrine garde son apparence.",
        },
        {
          question: 'Combien de temps dure un film anti-graffiti ?',
          answer: "Ça dépend surtout du vandalisme subi : on le remplace quand il est abîmé, ce qui coûte en général bien moins cher qu'une vitre.",
        },
      ],
    },
    en: {
      slug: 'storefront-vandalism-graffiti',
      title: 'Shop window: how do I protect it from vandalism and graffiti?',
      short: 'Scratches, graffiti, broken glass: replacing a shop window is expensive. Anti-graffiti and security films protect the glass and are cheaper to replace.',
      intro:
        'For a shop owner, a scratched or graffitied window means a poor image and a replacement bill. And a window broken at night is an open door.',
      why: [
        'Storefronts along the sidewalk are exposed to vandalism, especially in busy areas or areas with little supervision at night.',
        'Deliberate scratches in glass cannot be cleaned off: the pane often has to be replaced.',
      ],
      options: [
        {
          title: 'Anti-graffiti film',
          text: 'A clear sacrificial film: it takes the markers, paint and scratches, and you replace the film instead of the glass.',
        },
        {
          title: 'Security film',
          text: 'It holds the glass together if it breaks and slows an attempt to get in through the window.',
        },
        {
          title: 'An attachment system',
          text: 'For storefronts where intrusion resistance matters, it ties the security film to the frame.',
        },
      ],
      advice:
        'If the main issue is graffiti and scratching, anti-graffiti film is enough. If it is breakage and break-ins, we start with security film, anchored if needed.',
      limits: [
        'Anti-graffiti film is sacrificial: it has to be replaced once damaged.',
        'Film replaces neither insurance nor an alarm system.',
      ],
      faq: [
        {
          question: 'Can you see anti-graffiti film?',
          answer: 'No, it is transparent; the window keeps its appearance.',
        },
        {
          question: 'How long does anti-graffiti film last?',
          answer: 'Mostly it depends on how much vandalism it takes: it is replaced when damaged, which generally costs much less than glass.',
        },
      ],
    },
  },
  {
    key: 'enfants-eclats',
    tags: ['securite', 'residentiel', 'vitrage'],
    glossary: ['pellicule-securite', 'verre-trempe', 'verre-feuillete'],
    service: 'securite',
    products: ['fortis'],
    fr: {
      slug: 'enfants-fenetres-basses-eclats-verre',
      title: 'Enfants et fenêtres basses : comment limiter les éclats en cas de bris ?',
      short: "Ballon, chute, jeu : une vitre basse brisée peut projeter des éclats coupants. Une pellicule de sécurité les retient, sans remplacer les exigences de verre de sécurité.",
      intro:
        "Avec de jeunes enfants, les fenêtres basses, les portes vitrées et les cloisons de verre attirent l'attention. On se demande ce qui arriverait si la vitre cassait.",
      why: [
        "Un verre ordinaire (recuit) se brise en grands éclats tranchants qui peuvent tomber ou être projetés.",
        "Les vitres proches du sol, dans les salles de jeu ou près des escaliers, sont les plus exposées aux chocs.",
      ],
      options: [
        {
          title: 'Une pellicule de sécurité',
          text: "Posée sur la vitre, elle retient les fragments ensemble si le verre casse, ce qui réduit le risque de coupure.",
        },
        {
          title: 'Remplacer par du verre trempé ou feuilleté',
          text: "Dans certains emplacements, le code exige un verre de sécurité. Si ce n'est pas le cas de vos vitres actuelles, le remplacement peut être la bonne solution.",
        },
      ],
      advice:
        "Pour une vitre existante en verre ordinaire, une pellicule de sécurité est un moyen simple de réduire le risque d'éclats. On vérifie d'abord de quel verre il s'agit.",
      limits: [
        "Une pellicule ne transforme pas une vitre en verre de sécurité au sens du code du bâtiment : là où un verre de sécurité est exigé, il faut le respecter.",
        "Elle n'empêche pas la vitre de casser ; elle retient les fragments.",
      ],
      faq: [
        {
          question: 'Comment savoir si ma vitre est en verre trempé ?',
          answer: "Le verre trempé porte souvent une petite marque gravée dans un coin. En cas de doute, nous pouvons vérifier sur place.",
        },
        {
          question: 'La pellicule change-t-elle l’apparence ?',
          answer: "Les films de sécurité clairs sont très discrets et laissent passer la lumière.",
        },
      ],
    },
    en: {
      slug: 'children-low-windows-glass-shards',
      title: 'Children and low windows: how do I limit glass shards if a pane breaks?',
      short: 'A ball, a fall, a game: a broken low pane can throw sharp shards. Security film holds them together, without replacing safety-glass requirements.',
      intro:
        'With young children, low windows, glass doors and glass partitions catch your attention. You wonder what would happen if the glass broke.',
      why: [
        'Ordinary (annealed) glass breaks into large sharp shards that can fall or fly.',
        'Panes close to the floor, in playrooms or near stairs, are the most exposed to impacts.',
      ],
      options: [
        {
          title: 'Security film',
          text: 'Applied to the glass, it holds fragments together if it breaks, which reduces the risk of cuts.',
        },
        {
          title: 'Replacing with tempered or laminated glass',
          text: 'In some locations the building code requires safety glass. If your current panes are not, replacement may be the right solution.',
        },
      ],
      advice:
        'For existing ordinary glass, security film is a simple way to reduce the risk of shards. We first check what kind of glass it is.',
      limits: [
        'Film does not turn a pane into safety glass under the building code: where safety glass is required, that requirement must be met.',
        'It does not stop the glass from breaking; it holds the fragments.',
      ],
      faq: [
        {
          question: 'How do I know if my glass is tempered?',
          answer: 'Tempered glass often has a small etched mark in one corner. If in doubt, we can check on site.',
        },
        {
          question: 'Does the film change how it looks?',
          answer: 'Clear security films are very discreet and let the light through.',
        },
      ],
    },
  },
  {
    key: 'cloisons-bureau',
    tags: ['decoratif', 'intimite', 'commercial'],
    glossary: ['pellicule-decorative', 'pellicule-givree', 'verre-plat'],
    service: 'decorative',
    products: ['frost', 'fortis-specialty'],
    fr: {
      slug: 'cloisons-bureau-vitrees-sans-cachet',
      title: 'Cloisons de bureau vitrées : comment leur donner du cachet et un peu d’intimité ?',
      short: "Des cloisons de verre clair, c'est lumineux mais froid et sans intimité. Un film givré ou décoratif modernise l'espace en une visite, sans rénovation.",
      intro:
        "Bureaux fermés, salles de réunion, cabinets : les cloisons vitrées sont partout. Sans traitement, elles manquent souvent de personnalité et d'intimité.",
      why: [
        "Le verre clair ne sépare pas visuellement les espaces : on voit tout, partout.",
        "Sans repère visuel, une grande cloison vitrée peut aussi passer inaperçue, et on risque de la heurter.",
      ],
      options: [
        {
          title: 'Bandes givrées',
          text: "Une ou plusieurs bandes à hauteur des yeux donnent de l'intimité et rendent la cloison visible.",
        },
        {
          title: 'Motifs, dégradés ou logo',
          text: "Ils apportent l'image de marque et une ambiance propre à chaque espace.",
        },
        {
          title: 'Givré pleine hauteur',
          text: "Pour les bureaux fermés qui demandent une vraie discrétion.",
        },
      ],
      advice:
        "On part de l'usage de chaque pièce : un bureau de direction n'a pas les mêmes besoins qu'un espace de collaboration.",
      limits: [
        "La pellicule n'améliore pas l'insonorisation.",
        "Les motifs très détaillés demandent une préparation de fichiers ; on prévoit ce délai dans le projet.",
      ],
      faq: [
        {
          question: 'Peut-on changer de motif plus tard ?',
          answer: "Oui, la pellicule se retire et se remplace sans abîmer le verre.",
        },
        {
          question: 'Combien de temps dure l’installation ?',
          answer: "En général une visite pour un étage de bureaux standard ; on confirme selon la surface et les motifs.",
        },
      ],
    },
    en: {
      slug: 'office-glass-partitions-character',
      title: 'Office glass partitions: how do I add character and some privacy?',
      short: 'Clear glass partitions are bright but cold and offer no privacy. Frosted or decorative film updates the space in a single visit, without renovation.',
      intro:
        'Closed offices, meeting rooms, consulting rooms: glass partitions are everywhere. Left untreated, they often lack personality and privacy.',
      why: [
        'Clear glass does not visually separate spaces: you see everything, everywhere.',
        'Without a visual cue, a large glass partition can also go unnoticed, and people may walk into it.',
      ],
      options: [
        {
          title: 'Frosted bands',
          text: 'One or more bands at eye level add privacy and make the partition visible.',
        },
        {
          title: 'Patterns, gradients or a logo',
          text: 'They bring in branding and give each space its own feel.',
        },
        {
          title: 'Full-height frosted film',
          text: 'For closed offices that need real discretion.',
        },
      ],
      advice:
        'We start from how each room is used: an executive office does not have the same needs as a collaboration space.',
      limits: [
        'Film does not improve soundproofing.',
        'Highly detailed patterns need file preparation; we plan that time into the project.',
      ],
      faq: [
        {
          question: 'Can we change the pattern later?',
          answer: 'Yes, the film can be removed and replaced without damaging the glass.',
        },
        {
          question: 'How long does installation take?',
          answer: 'Usually a single visit for a standard office floor; we confirm based on the area and the patterns.',
        },
      ],
    },
  },
  {
    key: 'logo-vitrine',
    tags: ['decoratif', 'commercial'],
    glossary: ['pellicule-decorative', 'pellicule-givree', 'retrait'],
    service: 'decorative',
    products: ['frost'],
    fr: {
      slug: 'logo-vitrine-porte-commerce',
      title: 'Afficher son logo sur une vitrine ou une porte : quelles options ?',
      short: "Logo givré découpé, bande de marque, motifs : une pellicule décorative affiche votre identité sur le verre, avec un rendu sobre et professionnel.",
      intro:
        "La porte d'entrée et la vitrine sont souvent le premier contact d'un client avec votre commerce. Un logo sur le verre affirme votre présence, avec plus de finesse qu'une affiche.",
      why: [
        "Le verre clair est une surface visible mais neutre : sans signalisation, rien ne distingue votre entrée de celle du voisin.",
        "Les affiches et autocollants vieillissent vite et donnent un aspect moins soigné.",
      ],
      options: [
        {
          title: 'Logo découpé dans un film givré',
          text: "Effet de verre sablé, sobre et élégant, qui reste lisible de jour comme de soir.",
        },
        {
          title: 'Bande de marque',
          text: "Une bande givrée avec le nom ou le logo, qui ajoute aussi de l'intimité et rend la vitre plus visible.",
        },
        {
          title: 'Motifs personnalisés',
          text: "Formes, dégradés ou motifs inspirés de votre identité visuelle.",
        },
      ],
      advice:
        "Pour un rendu durable et professionnel, on part d'un fichier vectoriel du logo et on choisit l'emplacement selon la hauteur de vue des passants.",
      limits: [
        "Les très petits détails d'un logo peuvent être difficiles à découper ; une version simplifiée est parfois nécessaire.",
        "Un logo givré n'apporte pas de couleur : pour un rendu en couleur, il faut d'autres types de films.",
      ],
      faq: [
        {
          question: 'Que se passe-t-il si on change de logo ?',
          answer: "La pellicule se retire et on en pose une nouvelle, sans abîmer la vitre.",
        },
        {
          question: 'Faut-il un fichier particulier ?',
          answer: "Idéalement un fichier vectoriel (AI, SVG ou PDF vectoriel) du logo.",
        },
      ],
    },
    en: {
      slug: 'logo-storefront-door',
      title: 'Putting your logo on a shop window or door: what are the options?',
      short: 'A cut frosted logo, a branded band, patterns: decorative film displays your identity on the glass with a clean, professional look.',
      intro:
        'The front door and the shop window are often a customer’s first contact with your business. A logo on the glass makes your presence felt, more subtly than a poster.',
      why: [
        'Clear glass is a visible but neutral surface: without signage, nothing sets your entrance apart from the neighbour’s.',
        'Posters and stickers age quickly and look less polished.',
      ],
      options: [
        {
          title: 'Logo cut from frosted film',
          text: 'A sandblasted-glass effect, understated and elegant, readable day and night.',
        },
        {
          title: 'A branded band',
          text: 'A frosted band with the name or logo, which also adds privacy and makes the glass more visible.',
        },
        {
          title: 'Custom patterns',
          text: 'Shapes, gradients or patterns inspired by your visual identity.',
        },
      ],
      advice:
        'For a durable, professional result, we start from a vector file of the logo and choose the placement based on passers-by’s eye level.',
      limits: [
        'Very fine logo details can be hard to cut; a simplified version is sometimes needed.',
        'A frosted logo has no colour: other types of film are needed for colour.',
      ],
      faq: [
        {
          question: 'What if we change our logo?',
          answer: 'The film is removed and a new one applied, without damaging the glass.',
        },
        {
          question: 'Do you need a particular file?',
          answer: 'Ideally a vector file of the logo (AI, SVG or vector PDF).',
        },
      ],
    },
  },
  {
    key: 'fenetres-low-e',
    tags: ['vitrage', 'chaleur'],
    glossary: ['low-e', 'double-vitrage', 'stress-thermique', 'pellicule-solaire'],
    service: 'solaire',
    products: ['clarion', 'keramos'],
    fr: {
      slug: 'fenetres-neuves-low-e-pellicule',
      title: 'J’ai des fenêtres neuves Low-E : puis-je quand même poser une pellicule ?',
      short: "Oui, dans la plupart des cas. Mais le choix du film doit tenir compte du revêtement Low-E et du double vitrage. Voici ce qu'il faut savoir avant.",
      intro:
        "Vous venez d'investir dans des fenêtres neuves, et pourtant certaines pièces restent trop chaudes ou trop exposées. Peut-on ajouter une pellicule sans risque ?",
      why: [
        "Un verre Low-E limite surtout les échanges de chaleur par rayonnement pour mieux isoler. Selon le revêtement, il laisse encore entrer une part plus ou moins grande de la chaleur du soleil.",
        "Une fenêtre neuve n'empêche donc pas forcément la surchauffe d'une pièce orientée ouest, ni le manque d'intimité.",
      ],
      options: [
        {
          title: 'Un film compatible avec le vitrage',
          text: "On choisit un film adapté au type de verre, à la position du revêtement Low-E et à la taille de la vitre, selon les recommandations du fabricant.",
        },
        {
          title: 'Un film très clair',
          text: "Pour limiter la chaleur absorbée par la vitre, un film clair ou céramique est souvent privilégié sur ce type de fenêtre.",
        },
      ],
      advice:
        "Avant la pose, on identifie le vitrage (double ou triple, Low-E, gaz) et on vérifie la compatibilité du film. C'est une étape normale de l'évaluation.",
      limits: [
        "Certains films très absorbants ne conviennent pas à tous les vitrages Low-E en raison du risque de stress thermique.",
        "Vérifiez les conditions de la garantie de vos fenêtres avant d'y appliquer un film.",
      ],
      faq: [
        {
          question: 'La pellicule annule-t-elle la garantie de mes fenêtres ?',
          answer: "Ça dépend du fabricant des fenêtres. Il est prudent de vérifier les conditions de leur garantie avant l'installation.",
        },
        {
          question: 'Comment savoir si mon verre est Low-E ?',
          answer: "C'est souvent indiqué sur l'étiquette ou la facture des fenêtres ; nous pouvons aussi le vérifier lors de l'évaluation.",
        },
      ],
    },
    en: {
      slug: 'new-low-e-windows-film',
      title: 'I have new Low-E windows: can I still add window film?',
      short: 'Yes, in most cases. But the film choice must account for the Low-E coating and the double glazing. Here is what to know first.',
      intro:
        'You have just invested in new windows, yet some rooms are still too hot or too exposed. Can you add film safely?',
      why: [
        'Low-E glass mainly limits radiant heat transfer to insulate better. Depending on the coating, it still lets in a larger or smaller share of the sun’s heat.',
        'New windows therefore do not necessarily stop a west-facing room from overheating, or fix a lack of privacy.',
      ],
      options: [
        {
          title: 'A film compatible with the glass',
          text: 'The film is chosen to suit the type of glass, the position of the Low-E coating and the pane size, following the manufacturer’s guidance.',
        },
        {
          title: 'A very clear film',
          text: 'To limit the heat absorbed by the glass, a clear or ceramic film is often preferred on this type of window.',
        },
      ],
      advice:
        'Before installation we identify the glazing (double or triple, Low-E, gas fill) and check film compatibility. It is a normal step in the assessment.',
      limits: [
        'Some highly absorbent films are not suitable for every Low-E glazing because of the risk of thermal stress.',
        'Check your window warranty terms before applying film.',
      ],
      faq: [
        {
          question: 'Will film void my window warranty?',
          answer: 'It depends on the window manufacturer. It is wise to check their warranty terms before installation.',
        },
        {
          question: 'How do I know if my glass is Low-E?',
          answer: 'It is often shown on the window label or invoice; we can also check during the assessment.',
        },
      ],
    },
  },
  {
    key: 'bris-thermique',
    tags: ['vitrage', 'installation'],
    glossary: ['stress-thermique', 'double-vitrage', 'low-e'],
    service: 'solaire',
    fr: {
      slug: 'double-vitrage-risque-bris-thermique',
      title: 'Une pellicule peut-elle faire casser mon double vitrage ?',
      short: "Le risque existe surtout avec certains films très absorbants sur certains vitrages. Un bon choix de film et une évaluation sérieuse permettent de l'éviter.",
      intro:
        "C'est une question légitime qu'on nous pose souvent : on a entendu dire qu'une pellicule pouvait fissurer une vitre. Voici ce qu'il en est vraiment.",
      why: [
        "Une vitre peut fissurer quand une partie chauffe beaucoup plus qu'une autre (le stress thermique), par exemple entre une zone au soleil et le bord pris dans le cadre.",
        "Un film qui absorbe beaucoup de chaleur augmente la température du verre. Sur certains vitrages, de grande taille, teintés ou déjà fragilisés, cela peut accroître le risque.",
      ],
      options: [
        {
          title: 'Choisir un film adapté au vitrage',
          text: "Les fabricants de films publient des recommandations selon le type et la taille du verre. Un film clair ou réfléchissant absorbe en général moins de chaleur qu'un film foncé absorbant.",
        },
        {
          title: "Évaluer la situation avant la pose",
          text: "Orientation, ombrages partiels, taille et type de vitrage, état des bords : ce sont les éléments vérifiés lors de l'évaluation.",
        },
      ],
      advice:
        "Avec une évaluation sur place et un film choisi selon les recommandations du fabricant, le risque est maîtrisé. C'est précisément pour ça que nous évaluons le vitrage avant de proposer un film.",
      limits: [
        "Aucune installation ne réduit le risque à zéro sur un verre déjà endommagé (éclat sur un bord, fissure).",
      ],
      faq: [
        {
          question: 'Quels vitrages sont les plus sensibles ?',
          answer: "Les grandes vitres, les verres déjà teintés et ceux avec des bords abîmés demandent le plus de prudence.",
        },
        {
          question: 'Que se passe-t-il si une vitre a déjà un éclat ?',
          answer: "On le signale avant la pose : un verre endommagé peut fissurer avec ou sans film, et le choix du film en tient compte.",
        },
      ],
    },
    en: {
      slug: 'can-film-break-double-glazing',
      title: 'Can window film crack my double glazing?',
      short: 'The risk exists mostly with some highly absorbent films on some glass. A good film choice and a serious assessment avoid it.',
      intro:
        'It is a fair question we hear often: people have heard that film can crack a window. Here is what is really going on.',
      why: [
        'Glass can crack when one part gets much hotter than another (thermal stress), for example between a sunlit area and the edge held in the frame.',
        'A film that absorbs a lot of heat raises the temperature of the glass. On some glass, large, tinted or already weakened, that can increase the risk.',
      ],
      options: [
        {
          title: 'Choosing a film suited to the glass',
          text: 'Film manufacturers publish guidance by glass type and size. A clear or reflective film generally absorbs less heat than a dark absorbent one.',
        },
        {
          title: 'Assessing the situation before installation',
          text: 'Orientation, partial shading, pane size and type, edge condition: these are what the assessment checks.',
        },
      ],
      advice:
        'With an on-site assessment and a film chosen to the manufacturer’s guidance, the risk is under control. That is exactly why we assess the glass before recommending a film.',
      limits: ['No installation brings the risk to zero on glass that is already damaged (an edge chip, a crack).'],
      faq: [
        {
          question: 'Which glass is most sensitive?',
          answer: 'Large panes, already-tinted glass and glass with damaged edges call for the most caution.',
        },
        {
          question: 'What if a pane already has a chip?',
          answer: 'We point it out before installation: damaged glass can crack with or without film, and the film choice takes it into account.',
        },
      ],
    },
  },
  {
    key: 'bulles-apres-pose',
    tags: ['installation'],
    glossary: ['temps-de-sechage', 'adhesif', 'entretien', 'pose-interieure'],
    service: 'solaire',
    fr: {
      slug: 'bulles-voile-apres-pose-pellicule',
      title: 'Bulles d’eau ou voile après la pose de la pellicule : est-ce normal ?',
      short: "Oui, un léger voile et de petites bulles d'eau sont normaux pendant le temps de séchage. Voici combien de temps ça dure et quand s'inquiéter.",
      intro:
        "Le lendemain de l'installation, la vitre paraît légèrement trouble et on remarque de petites poches d'eau. Avant de vous inquiéter, voici ce qui se passe.",
      why: [
        "La pellicule est posée avec une solution d'eau qui permet de la positionner. La plus grande partie est chassée à la raclette, mais un peu reste entre le film et le verre.",
        "Cette eau s'évapore lentement à travers la pellicule. Pendant ce temps, on peut voir un voile ou de petites bulles.",
      ],
      options: [
        {
          title: 'Patienter',
          text: "Les poches d'eau disparaissent d'elles-mêmes. La durée varie selon le film, la saison et l'ensoleillement de la fenêtre.",
        },
        {
          title: 'Ne pas toucher ni nettoyer',
          text: "Évitez de presser les bulles, de les percer ou de nettoyer la face où se trouve le film pendant cette période.",
        },
      ],
      advice:
        "Si une bulle persiste longtemps après le séchage normal, ou s'il s'agit d'une bulle d'air ou d'une poussière bien visible, contactez votre installateur.",
      limits: [
        "Le séchage est plus long l'hiver et sur les fenêtres peu ensoleillées.",
      ],
      faq: [
        {
          question: 'Comment distinguer une bulle d’eau d’une bulle d’air ?',
          answer: "Une bulle d'eau est plate et diminue avec le temps. Une bulle d'air ou une poussière reste nette et ne change pas.",
        },
        {
          question: 'Quand pourrai-je nettoyer mes vitres ?',
          answer: "Votre installateur vous indique le délai ; en attendant, ne nettoyez pas la face où se trouve le film.",
        },
      ],
    },
    en: {
      slug: 'bubbles-haze-after-installation',
      title: 'Water bubbles or haze after window film installation: is it normal?',
      short: 'Yes, a slight haze and small water pockets are normal during curing. Here is how long it lasts and when to be concerned.',
      intro:
        'The day after installation, the glass looks slightly cloudy and you notice small pockets of water. Before you worry, here is what is happening.',
      why: [
        'Film is applied with a water solution that lets it be positioned. Most of it is squeegeed out, but a little stays between the film and the glass.',
        'That water slowly evaporates through the film. Meanwhile you may see haze or small bubbles.',
      ],
      options: [
        {
          title: 'Be patient',
          text: 'Water pockets disappear on their own. How long it takes depends on the film, the season and how much sun the window gets.',
        },
        {
          title: 'Do not touch or clean',
          text: 'Avoid pressing or popping the bubbles, or cleaning the filmed side, during this period.',
        },
      ],
      advice:
        'If a bubble persists well after normal curing, or if it is an air bubble or clearly visible dust, contact your installer.',
      limits: ['Curing takes longer in winter and on windows that get little sun.'],
      faq: [
        {
          question: 'How do I tell a water bubble from an air bubble?',
          answer: 'A water bubble is flat and shrinks over time. An air bubble or a speck of dust stays sharp and does not change.',
        },
        {
          question: 'When can I clean my windows?',
          answer: 'Your installer will tell you; until then, do not clean the filmed side.',
        },
      ],
    },
  },
  {
    key: 'pellicule-ou-remplacer',
    tags: ['vitrage', 'chaleur', 'residentiel'],
    glossary: ['pellicule-solaire', 'double-vitrage', 'low-e', 'retrait'],
    service: 'solaire',
    products: ['clarion', 'keramos'],
    fr: {
      slug: 'pellicule-ou-remplacer-fenetres',
      title: 'Pellicule ou remplacement des fenêtres : que choisir ?',
      short: "Si vos fenêtres sont en bon état et que le problème est la chaleur, l'éblouissement ou l'intimité, une pellicule suffit souvent. Si elles sont abîmées ou mal isolées, le remplacement s'impose.",
      intro:
        "Face à une pièce trop chaude ou trop exposée, on pense souvent à changer les fenêtres. C'est parfois la bonne réponse, parfois un investissement plus lourd que nécessaire.",
      why: [
        "Une pellicule agit sur ce qui traverse le verre : chaleur du soleil, UV, lumière, vue. Elle ne change ni le cadre, ni l'étanchéité, ni l'isolation de base de la fenêtre.",
        "Le remplacement améliore l'isolation, l'étanchéité et le fonctionnement, mais coûte plus cher et demande des travaux.",
      ],
      options: [
        {
          title: 'Une pellicule',
          text: "Bon choix si les fenêtres sont récentes ou en bon état et que le problème est la chaleur solaire, l'éblouissement, les UV ou l'intimité. Installation en une visite, sans travaux.",
        },
        {
          title: 'Le remplacement',
          text: "Nécessaire si les fenêtres sont pourries, mal scellées (buée entre les vitres), ne ferment plus bien, ou si l'objectif principal est l'isolation l'hiver.",
        },
      ],
      advice:
        "Si une fenêtre montre de la buée entre les vitres, des courants d'air ou un cadre abîmé, nous vous le dirons : dans ce cas, une pellicule ne réglera pas le problème.",
      limits: [
        "Une pellicule n'améliore pas l'étanchéité ni ne répare un thermos défectueux.",
      ],
      faq: [
        {
          question: 'Peut-on poser une pellicule sur des fenêtres qu’on remplacera plus tard ?',
          answer: "Oui, mais si le remplacement est prévu à court terme, il vaut souvent mieux attendre et poser la pellicule sur les nouvelles fenêtres.",
        },
        {
          question: 'Une pellicule aide-t-elle aussi l’hiver ?',
          answer: "Son rôle principal est de contrôler le soleil. Pour l'isolation hivernale, l'état et la qualité des fenêtres comptent davantage.",
        },
      ],
    },
    en: {
      slug: 'window-film-or-replace-windows',
      title: 'Window film or new windows: which should I choose?',
      short: 'If your windows are in good shape and the problem is heat, glare or privacy, film is often enough. If they are damaged or poorly insulated, replacement is the answer.',
      intro:
        'Faced with a room that is too hot or too exposed, people often think of replacing the windows. Sometimes that is right; sometimes it is a bigger investment than needed.',
      why: [
        'Film acts on what passes through the glass: solar heat, UV, light, the view. It does not change the frame, the seal or the window’s basic insulation.',
        'Replacement improves insulation, sealing and operation, but costs more and involves construction work.',
      ],
      options: [
        {
          title: 'Window film',
          text: 'A good choice if the windows are recent or in good condition and the problem is solar heat, glare, UV or privacy. Installed in one visit, no construction.',
        },
        {
          title: 'Replacement',
          text: 'Needed if the windows are rotten, the seal has failed (fog between the panes), they no longer close properly, or the main goal is winter insulation.',
        },
      ],
      advice:
        'If a window shows fog between the panes, drafts or a damaged frame, we will tell you: in that case film will not fix the problem.',
      limits: ['Film does not improve sealing or repair a failed sealed unit.'],
      faq: [
        {
          question: 'Can film go on windows I will replace later?',
          answer: 'Yes, but if replacement is planned soon, it is often better to wait and apply film to the new windows.',
        },
        {
          question: 'Does film help in winter too?',
          answer: 'Its main role is controlling the sun. For winter insulation, the condition and quality of the windows matter more.',
        },
      ],
    },
  },
  {
    key: 'locataire',
    tags: ['installation', 'residentiel'],
    glossary: ['retrait', 'adhesif', 'pellicule-intimite'],
    service: 'intimite',
    products: ['frost', 'clarion'],
    fr: {
      slug: 'locataire-installer-pellicule',
      title: 'Je suis locataire : puis-je installer une pellicule sur mes fenêtres ?',
      short: "Souvent oui, avec l'accord du propriétaire. La pellicule est une solution réversible : elle peut être retirée à la fin du bail sans abîmer le verre.",
      intro:
        "Appartement trop chaud, vis-à-vis gênant, salle de bain exposée : les locataires vivent les mêmes problèmes que les propriétaires, mais ne peuvent pas changer les fenêtres.",
      why: [
        "En location, on ne peut généralement pas faire de modifications permanentes au logement.",
        "Une pellicule est posée sur le verre et peut être retirée par un professionnel, ce qui en fait une option réversible.",
      ],
      options: [
        {
          title: "Obtenir l'accord du propriétaire",
          text: "C'est la première étape : un accord écrit précisant que la pellicule pourra rester ou être retirée à la fin du bail évite les malentendus.",
        },
        {
          title: 'Choisir un film discret',
          text: "Un film clair (contre la chaleur et les UV) ou givré (pour l'intimité) change peu l'apparence et facilite l'accord.",
        },
      ],
      advice:
        "Parlez-en au propriétaire avant l'installation. Certains l'acceptent volontiers, surtout si le film améliore le confort sans changer l'apparence de l'immeuble.",
      limits: [
        "Le retrait doit être fait correctement pour ne pas laisser de résidus ; un professionnel est recommandé.",
        "Les règles de l'immeuble ou de la copropriété peuvent s'appliquer.",
      ],
      faq: [
        {
          question: 'Qui paie le retrait à la fin du bail ?',
          answer: "C'est à convenir avec le propriétaire ; le plus simple est de le préciser dans l'accord écrit.",
        },
        {
          question: 'Le retrait abîme-t-il le verre ?',
          answer: "Non, s'il est bien fait : le film se décolle et les résidus d'adhésif se nettoient.",
        },
      ],
    },
    en: {
      slug: 'renter-install-window-film',
      title: 'I rent: can I put film on my windows?',
      short: 'Often yes, with the landlord’s approval. Window film is reversible: it can be removed at the end of the lease without damaging the glass.',
      intro:
        'An apartment that is too hot, close neighbours, an exposed bathroom: renters face the same problems as owners, but cannot replace the windows.',
      why: [
        'When renting, you generally cannot make permanent changes to the unit.',
        'Film goes on the glass and can be removed by a professional, which makes it a reversible option.',
      ],
      options: [
        {
          title: 'Get the landlord’s approval',
          text: 'That is the first step: a written agreement stating whether the film can stay or will be removed at the end of the lease avoids misunderstandings.',
        },
        {
          title: 'Choose a discreet film',
          text: 'A clear film (against heat and UV) or frosted film (for privacy) barely changes the look and makes approval easier.',
        },
      ],
      advice:
        'Talk to your landlord before installation. Some readily agree, especially when the film improves comfort without changing how the building looks.',
      limits: [
        'Removal must be done properly to avoid leaving residue; a professional is recommended.',
        'Building or condo rules may apply.',
      ],
      faq: [
        {
          question: 'Who pays for removal at the end of the lease?',
          answer: 'That is up to you and the landlord; the simplest is to put it in the written agreement.',
        },
        {
          question: 'Does removal damage the glass?',
          answer: 'No, if done properly: the film peels off and adhesive residue is cleaned away.',
        },
      ],
    },
  },
];
