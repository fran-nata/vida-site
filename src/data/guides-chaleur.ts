import type { Guide } from './guideTypes';

/** Heat, glare and UV guides. */
export const guidesChaleur: Guide[] = [
  {
    key: 'chambre-surchauffe',
    tags: ['chaleur', 'residentiel'],
    glossary: ['orientation', 'tser', 'pellicule-solaire', 'confort-thermique'],
    service: 'solaire',
    products: ['clarion', 'keramos', 'silver-reflective'],
    fr: {
      slug: 'chambre-surchauffe-apres-midi',
      title: 'Ma chambre surchauffe l’après-midi : que faire ?',
      short: "Une chambre qui devient étouffante en fin de journée vient presque toujours d'une fenêtre orientée ouest ou sud. Voici pourquoi, et comment régler le problème sans changer la fenêtre.",
      intro:
        "Vous montez vous coucher et la chambre est encore chaude, même quand le reste de la maison est correct. C'est l'une des plaintes les plus fréquentes que nous entendons, surtout l'été.",
      why: [
        "Les fenêtres orientées ouest reçoivent le soleil le plus bas et le plus direct de la journée, en fin d'après-midi, au moment où la maison a déjà accumulé de la chaleur. Une fenêtre orientée sud reçoit du soleil plus longtemps.",
        "Le verre laisse entrer la chaleur du soleil, qui est absorbée par les murs, le lit et le plancher, puis relâchée pendant la soirée. Dans une chambre, souvent plus petite et parfois à l'étage, la température monte vite et redescend lentement.",
      ],
      options: [
        {
          title: 'Une pellicule solaire sur la fenêtre exposée',
          text: "Elle réduit la chaleur du soleil avant qu'elle n'entre, tout en gardant la vue et la lumière. Pour une chambre, un film clair ou céramique évite d'assombrir la pièce le jour ; un film réfléchissant rejette en général davantage de chaleur.",
        },
        {
          title: 'Des stores ou rideaux opaques',
          text: "Efficaces pour bloquer la lumière, mais la chaleur a déjà traversé le verre : elle reste en partie piégée entre la fenêtre et le tissu. Ils sont complémentaires d'une pellicule, surtout pour dormir dans le noir.",
        },
        {
          title: 'La climatisation',
          text: "Elle corrige la température, mais doit travailler davantage si le soleil continue d'entrer. Réduire la chaleur à la source allège sa charge.",
        },
      ],
      advice:
        "Dans la plupart des cas, la solution la plus simple est de traiter uniquement les fenêtres exposées à l'ouest ou au sud. On choisit le film selon que vous voulez garder la pièce claire ou maximiser le rejet de chaleur.",
      limits: [
        "Une pellicule réduit la chaleur qui entre par le verre ; elle ne règle pas une chambre mal isolée ou mal ventilée.",
        "Le résultat ressenti dépend de la taille de la fenêtre, de son orientation et du film choisi.",
      ],
      faq: [
        {
          question: 'La pellicule va-t-elle rendre ma chambre sombre ?',
          answer: "Pas forcément. Il existe des films très clairs qui rejettent une bonne partie de la chaleur. Si vous voulez aussi moins de lumière, un film plus foncé est possible.",
        },
        {
          question: 'Faut-il traiter toutes les fenêtres de la maison ?',
          answer: "Non. On commence généralement par les fenêtres orientées ouest et sud, qui reçoivent le plus de soleil direct.",
        },
      ],
    },
    en: {
      slug: 'bedroom-overheats-afternoon',
      title: 'My bedroom overheats in the afternoon: what can I do?',
      short: 'A bedroom that gets stuffy late in the day almost always comes down to a west- or south-facing window. Here is why, and how to fix it without replacing the window.',
      intro:
        'You go up to bed and the bedroom is still hot, even when the rest of the house is fine. It is one of the most common complaints we hear, especially in summer.',
      why: [
        'West-facing windows get the lowest, most direct sun of the day in the late afternoon, when the house has already built up heat. A south-facing window gets sun for longer.',
        'Glass lets in solar heat, which is absorbed by walls, the bed and the floor and then released through the evening. In a bedroom, often smaller and sometimes upstairs, the temperature rises fast and falls slowly.',
      ],
      options: [
        {
          title: 'Solar film on the exposed window',
          text: 'It cuts solar heat before it comes in while keeping the view and the light. For a bedroom, a clear or ceramic film avoids darkening the room in daytime; a reflective film generally rejects more heat.',
        },
        {
          title: 'Blackout blinds or curtains',
          text: 'Effective at blocking light, but the heat has already passed through the glass and stays partly trapped between the window and the fabric. They work well alongside film, especially for sleeping in the dark.',
        },
        {
          title: 'Air conditioning',
          text: 'It fixes the temperature, but has to work harder if the sun keeps coming in. Cutting heat at the source lightens its load.',
        },
      ],
      advice:
        'In most cases the simplest fix is to treat only the west- or south-facing windows. The film is chosen depending on whether you want to keep the room bright or maximise heat rejection.',
      limits: [
        'Film reduces the heat coming through the glass; it does not fix a poorly insulated or poorly ventilated bedroom.',
        'How much difference you feel depends on window size, orientation and the film chosen.',
      ],
      faq: [
        {
          question: 'Will the film make my bedroom dark?',
          answer: 'Not necessarily. Some very clear films reject a good share of the heat. If you also want less light, a darker film is an option.',
        },
        {
          question: 'Do I need to treat every window in the house?',
          answer: 'No. We usually start with the west- and south-facing windows, which get the most direct sun.',
        },
      ],
    },
  },
  {
    key: 'salon-sud',
    tags: ['chaleur', 'eblouissement', 'residentiel'],
    glossary: ['orientation', 'vlt', 'pellicule-solaire', 'decoloration'],
    service: 'solaire',
    products: ['clarion', 'keramos', 'bronze-reflective'],
    fr: {
      slug: 'salon-oriente-sud-trop-chaud',
      title: 'Salon orienté sud trop chaud l’été : comment garder la lumière sans la chaleur ?',
      short: "Les grandes fenêtres d'un salon orienté sud font entrer beaucoup de lumière… et de chaleur. Une pellicule permet de garder la luminosité tout en réduisant la surchauffe.",
      intro:
        "On choisit souvent un salon plein sud pour sa lumière. L'été, la même lumière transforme la pièce en serre, et l'on finit par fermer les stores en plein jour.",
      why: [
        "Une fenêtre orientée sud reçoit le soleil pendant la plus grande partie de la journée. Plus la surface vitrée est grande, plus la quantité de chaleur solaire qui entre est importante.",
        "Dans un salon, cette chaleur s'accompagne souvent d'éblouissement sur la télévision et de décoloration des planchers et des meubles placés près des fenêtres.",
      ],
      options: [
        {
          title: 'Une pellicule solaire claire ou céramique',
          text: "Elle vise surtout la chaleur et les UV en laissant passer beaucoup de lumière visible : la pièce reste lumineuse et l'apparence des fenêtres change peu.",
        },
        {
          title: 'Une pellicule plus teintée ou réfléchissante',
          text: "Elle rejette généralement plus de chaleur et réduit davantage l'éblouissement, au prix d'une pièce un peu plus sombre et d'un aspect différent de l'extérieur.",
        },
        {
          title: 'Des toiles solaires ou un auvent',
          text: "Ils bloquent le soleil avant la vitre, ce qui est très efficace contre la chaleur, mais modifient la vue et l'apparence de la maison et demandent de l'entretien.",
        },
      ],
      advice:
        "Pour un salon où l'on tient à la lumière naturelle, on part en général d'un film clair à haut rejet de chaleur, et on ne passe à un film plus foncé que si l'éblouissement reste un problème.",
      limits: [
        "L'hiver, une pellicule solaire réduit aussi un peu le gain de chaleur gratuit du soleil. Pour une pièce orientée sud, c'est un compromis à considérer.",
        "Aucune pellicule n'élimine complètement la décoloration ; elle la ralentit fortement.",
      ],
      faq: [
        {
          question: 'Est-ce que je vais perdre ma vue ?',
          answer: "Non. Les pellicules solaires sont conçues pour garder la vue vers l'extérieur ; les films clairs sont à peine visibles.",
        },
        {
          question: 'Est-ce que ça marche aussi sur un double vitrage ?',
          answer: "Oui, dans la grande majorité des cas. L'installateur vérifie le type de vitrage pour choisir un film compatible.",
        },
      ],
    },
    en: {
      slug: 'south-facing-living-room-too-hot',
      title: 'South-facing living room too hot in summer: how do I keep the light without the heat?',
      short: 'The big windows of a south-facing living room let in plenty of light… and heat. Window film keeps the brightness while reducing the overheating.',
      intro:
        'People often choose a south-facing living room for its light. In summer, that same light turns the room into a greenhouse, and the blinds end up closed in broad daylight.',
      why: [
        'A south-facing window gets sun for most of the day. The larger the glass area, the more solar heat comes in.',
        'In a living room, that heat often comes with glare on the TV and fading of floors and furniture near the windows.',
      ],
      options: [
        {
          title: 'Clear or ceramic solar film',
          text: 'It mainly targets heat and UV while letting plenty of visible light through: the room stays bright and the windows barely change in appearance.',
        },
        {
          title: 'A more tinted or reflective film',
          text: 'It generally rejects more heat and cuts more glare, at the cost of a slightly darker room and a different look from outside.',
        },
        {
          title: 'Exterior shades or an awning',
          text: 'They block the sun before it reaches the glass, which is very effective against heat, but they change the view and the look of the house and need upkeep.',
        },
      ],
      advice:
        'For a living room where daylight matters, we usually start with a clear film with high heat rejection, and only move to a darker film if glare is still a problem.',
      limits: [
        'In winter, solar film also slightly reduces free heat gain from the sun. For a south-facing room, that is a trade-off to consider.',
        'No film eliminates fading completely; it slows it down considerably.',
      ],
      faq: [
        {
          question: 'Will I lose my view?',
          answer: 'No. Solar films are designed to keep the view out; clear films are barely visible.',
        },
        {
          question: 'Does it work on double glazing too?',
          answer: 'Yes, in the vast majority of cases. The installer checks the glass type to choose a compatible film.',
        },
      ],
    },
  },
  {
    key: 'condo-vitre',
    tags: ['chaleur', 'eblouissement', 'residentiel'],
    glossary: ['tser', 'pellicule-reflechissante', 'stress-thermique', 'double-vitrage'],
    service: 'solaire',
    products: ['silver-reflective', 'keramos', 'clarion'],
    fr: {
      slug: 'condo-vitre-trop-chaud',
      title: 'Condo avec murs de fenêtres : comment réduire la chaleur ?',
      short: "Les condos récents ont souvent des murs entiers vitrés. Résultat : beaucoup de chaleur et d'éblouissement. Voici les options, et ce qu'il faut vérifier avec la copropriété.",
      intro:
        "Les grandes baies vitrées font le charme des condos modernes, mais elles exposent tout l'espace de vie au soleil. Sans ombre extérieure, la chaleur s'accumule vite, même avec la climatisation.",
      why: [
        "Un mur de fenêtres représente une très grande surface par laquelle la chaleur solaire entre. En hauteur, il n'y a souvent ni arbre ni bâtiment pour faire de l'ombre.",
        "Les condos ont aussi des pièces ouvertes : la chaleur entrée par la façade exposée se répand dans tout l'espace.",
      ],
      options: [
        {
          title: 'Une pellicule solaire intérieure',
          text: "C'est la solution la plus courante : posée de l'intérieur, elle ne touche pas à la façade. Les films céramiques ou clairs changent peu l'apparence ; les films réfléchissants rejettent souvent plus de chaleur.",
        },
        {
          title: 'Des toiles intérieures',
          text: "Elles coupent l'éblouissement et la vue, mais laissent une partie de la chaleur entrer derrière la toile.",
        },
      ],
      advice:
        "Dans un condo, on commence par vérifier deux choses : les règles de la copropriété sur l'apparence de la façade, et le type de vitrage, souvent un double vitrage avec revêtement Low-E. Le film est ensuite choisi en conséquence.",
      limits: [
        "Certaines copropriétés encadrent l'apparence extérieure des fenêtres : un film très réfléchissant peut nécessiter une autorisation.",
        "Sur de grands vitrages, le choix du film doit tenir compte du risque de stress thermique ; c'est vérifié avant la pose.",
      ],
      faq: [
        {
          question: 'Faut-il l’autorisation du syndicat de copropriété ?',
          answer: "Ça dépend de votre déclaration de copropriété. Si le film change l'apparence de la façade, il est prudent de vérifier avant l'installation.",
        },
        {
          question: 'La pellicule peut-elle être enlevée si je vends ?',
          answer: "Oui. Une pellicule peut être retirée par un professionnel sans abîmer le verre.",
        },
      ],
    },
    en: {
      slug: 'glass-walled-condo-too-hot',
      title: 'Condo with walls of windows: how do I reduce the heat?',
      short: 'Recent condos often have entire walls of glass. The result: lots of heat and glare. Here are the options, and what to check with the condo association.',
      intro:
        'Large windows are part of the appeal of modern condos, but they expose the whole living space to the sun. Without outside shade, heat builds up fast, even with air conditioning.',
      why: [
        'A wall of windows is a very large surface for solar heat to come through. High up, there is often no tree or building to provide shade.',
        'Condos also tend to have open layouts: heat that comes in through the exposed side spreads through the whole space.',
      ],
      options: [
        {
          title: 'Interior solar film',
          text: 'The most common solution: applied from inside, it does not touch the facade. Ceramic or clear films barely change the look; reflective films often reject more heat.',
        },
        {
          title: 'Interior shades',
          text: 'They cut glare and the view, but let part of the heat in behind the shade.',
        },
      ],
      advice:
        'In a condo we first check two things: the association’s rules on how the facade looks, and the type of glass, often double glazing with a Low-E coating. The film is then chosen accordingly.',
      limits: [
        'Some condo associations regulate how windows look from outside: a highly reflective film may need approval.',
        'On large panes, the film choice must account for the risk of thermal stress; it is checked before installation.',
      ],
      faq: [
        {
          question: 'Do I need the condo association’s approval?',
          answer: 'It depends on your declaration of co-ownership. If the film changes how the facade looks, it is wise to check before installation.',
        },
        {
          question: 'Can the film be removed if I sell?',
          answer: 'Yes. Film can be removed by a professional without damaging the glass.',
        },
      ],
    },
  },
  {
    key: 'solarium',
    tags: ['chaleur', 'uv', 'residentiel'],
    glossary: ['tser', 'uv', 'pellicule-solaire', 'confort-thermique'],
    service: 'solaire',
    products: ['silver-reflective', 'bronze-reflective', 'keramos'],
    fr: {
      slug: 'solarium-veranda-trop-chaud',
      title: 'Solarium ou véranda inutilisable l’été : peut-on y remédier ?',
      short: "Un solarium vitré sur plusieurs côtés devient vite trop chaud l'été. Une pellicule solaire peut le rendre à nouveau agréable, à condition de bien choisir le film.",
      intro:
        "Le solarium devait être la plus belle pièce de la maison. En juillet, c'est souvent celle où personne ne veut aller entre midi et 17 h.",
      why: [
        "Un solarium est vitré sur plusieurs côtés, et parfois au plafond. Il reçoit le soleil une bonne partie de la journée, sous plusieurs angles.",
        "Les UV y sont aussi très présents : les coussins, tapis et plantes décolorent ou souffrent plus vite qu'ailleurs.",
      ],
      options: [
        {
          title: 'Une pellicule solaire à haut rejet de chaleur',
          text: "Pour une pièce aussi exposée, on privilégie souvent un film qui rejette beaucoup de chaleur, quitte à réduire un peu la lumière.",
        },
        {
          title: 'Traiter seulement les faces les plus exposées',
          text: "Selon l'orientation, traiter les vitres ouest et sud, ou le toit vitré, peut suffire à rendre la pièce utilisable.",
        },
        {
          title: 'Des toiles ou une ventilation accrue',
          text: "Utiles en complément, surtout pour évacuer l'air chaud accumulé sous un toit vitré.",
        },
      ],
      advice:
        "On évalue d'abord quelles faces reçoivent le plus de soleil et si le toit est vitré. C'est souvent là que se joue la différence.",
      limits: [
        "Les toits vitrés et certains vitrages de solarium ont des exigences particulières ; tous les films ne s'y prêtent pas.",
        "Un solarium restera plus chaud que le reste de la maison en plein été ; l'objectif est de le rendre utilisable, pas de le transformer en pièce climatisée.",
      ],
      faq: [
        {
          question: 'Peut-on poser une pellicule sur un toit vitré ?',
          answer: "Souvent oui, mais le type de vitrage et l'accès doivent être vérifiés sur place avant de choisir le film.",
        },
        {
          question: 'Mes plantes vont-elles souffrir du manque de lumière ?',
          answer: "Avec un film clair, la différence est faible. Avec un film plus foncé, certaines plantes très gourmandes en lumière peuvent en être affectées.",
        },
      ],
    },
    en: {
      slug: 'sunroom-too-hot',
      title: 'Sunroom unusable in summer: can it be fixed?',
      short: 'A sunroom glazed on several sides quickly gets too hot in summer. Solar film can make it pleasant again, as long as the film is chosen well.',
      intro:
        'The sunroom was supposed to be the nicest room in the house. In July, it is often the one nobody wants to sit in between noon and 5 p.m.',
      why: [
        'A sunroom is glazed on several sides, sometimes on the roof too. It gets sun for much of the day, from several angles.',
        'UV exposure is high as well: cushions, rugs and plants fade or suffer faster than elsewhere.',
      ],
      options: [
        {
          title: 'High heat-rejection solar film',
          text: 'For such an exposed room, we often favour a film that rejects a lot of heat, even if it reduces the light a little.',
        },
        {
          title: 'Treating only the most exposed sides',
          text: 'Depending on orientation, treating the west and south panes, or the glass roof, can be enough to make the room usable.',
        },
        {
          title: 'Shades or more ventilation',
          text: 'Useful alongside film, especially to let out the hot air that builds up under a glass roof.',
        },
      ],
      advice:
        'We first assess which sides get the most sun and whether the roof is glazed. That is often where the difference is made.',
      limits: [
        'Glass roofs and some sunroom glazing have specific requirements; not every film is suitable.',
        'A sunroom will stay warmer than the rest of the house in midsummer; the goal is to make it usable, not to turn it into an air-conditioned room.',
      ],
      faq: [
        {
          question: 'Can film go on a glass roof?',
          answer: 'Often yes, but the type of glass and access must be checked on site before choosing the film.',
        },
        {
          question: 'Will my plants suffer from less light?',
          answer: 'With a clear film the difference is small. With a darker film, some very light-hungry plants can be affected.',
        },
      ],
    },
  },
  {
    key: 'bureau-domicile',
    tags: ['chaleur', 'eblouissement', 'residentiel'],
    glossary: ['eblouissement', 'vlt', 'confort-thermique', 'pellicule-solaire'],
    service: 'solaire',
    products: ['clarion', 'keramos'],
    fr: {
      slug: 'bureau-domicile-trop-chaud',
      title: 'Bureau à domicile trop chaud et éblouissant : comment travailler confortablement ?',
      short: "Chaleur, reflets sur l'écran, stores fermés toute la journée : le bureau à domicile mal orienté est un problème courant. Une pellicule règle souvent les deux d'un coup.",
      intro:
        "Depuis que beaucoup de gens travaillent de la maison, on nous parle souvent de ce bureau aménagé dans la pièce la plus ensoleillée, où il est difficile de rester concentré l'après-midi.",
      why: [
        "On travaille souvent face à une fenêtre ou dos à elle. Dans les deux cas, le soleil crée soit de l'éblouissement direct, soit des reflets sur l'écran.",
        "Un bureau est aussi une petite pièce remplie d'appareils qui dégagent de la chaleur : le soleil fait vite grimper la température.",
      ],
      options: [
        {
          title: "Une pellicule solaire anti-éblouissement",
          text: "Elle réduit à la fois la chaleur et la luminosité excessive, sans avoir à fermer les stores : on garde la vue et la lumière du jour.",
        },
        {
          title: "Réorganiser le poste de travail",
          text: "Placer l'écran perpendiculairement à la fenêtre limite les reflets. C'est gratuit, mais pas toujours possible selon la pièce.",
        },
      ],
      advice:
        "Pour un bureau à domicile, le bon film dépend surtout de l'éblouissement : plus il est fort, plus on choisit un film qui réduit la lumière visible.",
      limits: [
        "Une pellicule réduit l'éblouissement mais ne l'élimine pas totalement face à un soleil direct très bas.",
        "Si la pièce est mal ventilée, la chaleur des appareils reste un facteur.",
      ],
      faq: [
        {
          question: 'Est-ce que ça aide pour les appels vidéo ?',
          answer: "Oui, souvent : un contre-jour moins fort derrière vous ou moins de reflets devant vous améliore l'image et le confort.",
        },
        {
          question: 'La pièce sera-t-elle plus sombre ?',
          answer: "Un peu, selon le film. C'est justement ce qui réduit l'éblouissement ; on choisit le niveau selon vos besoins.",
        },
      ],
    },
    en: {
      slug: 'home-office-too-hot',
      title: 'Home office too hot and full of glare: how do I work comfortably?',
      short: 'Heat, screen glare, blinds closed all day: a poorly oriented home office is a common problem. Window film often fixes both at once.',
      intro:
        'Since many people started working from home, we often hear about the office set up in the sunniest room, where it is hard to stay focused in the afternoon.',
      why: [
        'People often work facing a window or with their back to it. Either way, the sun causes direct glare or reflections on the screen.',
        'An office is also a small room full of devices that give off heat: the sun quickly pushes the temperature up.',
      ],
      options: [
        {
          title: 'Anti-glare solar film',
          text: 'It reduces both heat and excess brightness without closing the blinds: you keep the view and the daylight.',
        },
        {
          title: 'Rearranging the workstation',
          text: 'Placing the screen at a right angle to the window limits reflections. It is free, but not always possible depending on the room.',
        },
      ],
      advice:
        'For a home office, the right film depends mostly on glare: the stronger it is, the more we choose a film that reduces visible light.',
      limits: [
        'Film reduces glare but does not completely eliminate it when facing very low direct sun.',
        'If the room is poorly ventilated, heat from devices is still a factor.',
      ],
      faq: [
        {
          question: 'Does it help with video calls?',
          answer: 'Often, yes: less backlight behind you or fewer reflections in front of you improves the picture and your comfort.',
        },
        {
          question: 'Will the room be darker?',
          answer: 'A little, depending on the film. That is exactly what reduces glare; the level is chosen to suit you.',
        },
      ],
    },
  },
  {
    key: 'puits-de-lumiere',
    tags: ['chaleur', 'uv', 'vitrage'],
    glossary: ['pellicule-solaire', 'stress-thermique', 'verre-feuillete', 'tser'],
    service: 'solaire',
    products: ['silver-reflective', 'keramos'],
    fr: {
      slug: 'puits-de-lumiere-chaleur',
      title: 'Puits de lumière qui chauffe la pièce : une pellicule peut-elle aider ?',
      short: "Un puits de lumière reçoit le soleil le plus direct de la journée. Une pellicule solaire peut réduire la chaleur et l'éblouissement, après vérification du type de verre.",
      intro:
        "Un puits de lumière apporte une lumière magnifique, mais en été il peut transformer une cuisine ou une salle de bain en four, avec une tache de soleil aveuglante.",
      why: [
        "Un puits de lumière est orienté vers le ciel : il reçoit le soleil de midi, le plus haut et le plus intense, celui que les fenêtres murales reçoivent beaucoup moins.",
        "L'air chaud monte et s'accumule dans le puits, ce qui augmente encore la chaleur ressentie sous l'ouverture.",
      ],
      options: [
        {
          title: 'Une pellicule solaire sur le vitrage intérieur',
          text: "Si le verre est accessible et compatible, une pellicule réduit la chaleur et diffuse moins de lumière aveuglante.",
        },
        {
          title: 'Un store de puits de lumière',
          text: "Il bloque la lumière quand on veut, mais la chaleur s'accumule entre le store et le verre.",
        },
      ],
      advice:
        "Les puits de lumière ont souvent un verre feuilleté ou un double vitrage spécifique. On vérifie d'abord le type de verre et l'accès avant de proposer un film.",
      limits: [
        "Certains puits de lumière sont en plastique (acrylique ou polycarbonate) : les pellicules pour verre ne sont alors pas adaptées.",
        "L'accès en hauteur peut demander un équipement particulier.",
      ],
      faq: [
        {
          question: 'Et si mon puits de lumière est en plastique ?',
          answer: "Les pellicules architecturales sont conçues pour le verre. Sur un dôme en acrylique ou en polycarbonate, d'autres solutions sont à envisager.",
        },
        {
          question: 'La lumière sera-t-elle encore belle ?',
          answer: "Oui, avec un film adapté : l'objectif est de réduire la chaleur et l'éblouissement, pas de supprimer la lumière.",
        },
      ],
    },
    en: {
      slug: 'skylight-heat',
      title: 'Skylight heating up the room: can window film help?',
      short: 'A skylight gets the most direct sun of the day. Solar film can reduce heat and glare, once the type of glass has been checked.',
      intro:
        'A skylight brings in beautiful light, but in summer it can turn a kitchen or bathroom into an oven, with a blinding patch of sun.',
      why: [
        'A skylight faces the sky: it gets the midday sun, the highest and most intense, which wall windows receive much less of.',
        'Hot air rises and collects in the skylight shaft, which adds to the heat you feel underneath.',
      ],
      options: [
        {
          title: 'Solar film on the interior glass',
          text: 'If the glass is reachable and compatible, film reduces the heat and lets in less blinding light.',
        },
        {
          title: 'A skylight blind',
          text: 'It blocks light when you want, but heat builds up between the blind and the glass.',
        },
      ],
      advice:
        'Skylights often use laminated glass or specific double glazing. We first check the glass type and access before recommending a film.',
      limits: [
        'Some skylights are plastic (acrylic or polycarbonate): films made for glass are not suitable.',
        'Working at height may require special equipment.',
      ],
      faq: [
        {
          question: 'What if my skylight is plastic?',
          answer: 'Architectural films are designed for glass. On an acrylic or polycarbonate dome, other solutions should be considered.',
        },
        {
          question: 'Will the light still look nice?',
          answer: 'Yes, with a suitable film: the goal is to reduce heat and glare, not to remove the light.',
        },
      ],
    },
  },
  {
    key: 'reflets-ecran',
    tags: ['eblouissement', 'residentiel', 'commercial'],
    glossary: ['eblouissement', 'vlt', 'reflexion', 'orientation'],
    service: 'solaire',
    products: ['clarion', 'bronze-reflective'],
    fr: {
      slug: 'reflets-ecran-tele-ordinateur',
      title: 'Reflets du soleil sur la télé ou l’écran d’ordinateur : comment s’en débarrasser ?',
      short: "Les reflets sur un écran viennent d'une fenêtre trop lumineuse dans la pièce. Réduire la lumière qui entre, sans fermer les stores, règle souvent le problème.",
      intro:
        "Impossible de regarder la télé en fin de journée, ou de lire son écran sans plisser les yeux : le soleil se reflète sur la surface brillante de l'écran.",
      why: [
        "Un écran reflète les sources de lumière qui lui font face. Quand une fenêtre très lumineuse se trouve en face ou sur le côté, son reflet couvre l'image.",
        "Le problème est pire avec un soleil bas, en matinée ou en fin d'après-midi, qui entre loin dans la pièce.",
      ],
      options: [
        {
          title: 'Une pellicule qui réduit la lumière visible',
          text: "En baissant la luminosité de la fenêtre, on réduit l'intensité du reflet sur l'écran, tout en gardant la vue.",
        },
        {
          title: "Déplacer l'écran ou incliner la télé",
          text: "Si c'est possible, orienter l'écran à angle droit avec la fenêtre est la solution la plus simple.",
        },
        {
          title: 'Des stores',
          text: "Ils coupent les reflets, mais aussi la vue et la lumière naturelle, souvent pour toute la journée.",
        },
      ],
      advice:
        "Quand on ne peut pas déplacer l'écran, on choisit un film avec une transmission lumineuse plus basse que pour un simple problème de chaleur.",
      limits: [
        "Une pellicule réduit les reflets mais ne les élimine pas complètement face à un soleil direct.",
        "Un film réfléchissant peut créer des reflets côté intérieur le soir ; on en tient compte dans le choix.",
      ],
      faq: [
        {
          question: 'Quel film choisir contre les reflets ?',
          answer: "Un film qui réduit davantage la lumière visible (une VLT plus basse). Le bon niveau dépend de l'orientation et de l'usage de la pièce.",
        },
        {
          question: 'Est-ce utile dans un bureau commercial ?',
          answer: "Oui, c'est l'une des demandes les plus fréquentes dans les bureaux avec plusieurs postes de travail face aux fenêtres.",
        },
      ],
    },
    en: {
      slug: 'screen-glare-tv-computer',
      title: 'Sun glare on the TV or computer screen: how do I get rid of it?',
      short: 'Screen glare comes from a window that is too bright in the room. Reducing the light that comes in, without closing the blinds, often fixes it.',
      intro:
        'You cannot watch TV in the late afternoon or read your screen without squinting: the sun reflects off the glossy surface of the screen.',
      why: [
        'A screen reflects the light sources in front of it. When a very bright window is opposite or beside it, its reflection covers the picture.',
        'It is worse with low morning or late-afternoon sun, which reaches deep into the room.',
      ],
      options: [
        {
          title: 'Film that reduces visible light',
          text: 'By lowering the brightness of the window, you reduce the reflection on the screen while keeping the view.',
        },
        {
          title: 'Moving the screen or tilting the TV',
          text: 'Where possible, placing the screen at a right angle to the window is the simplest fix.',
        },
        {
          title: 'Blinds',
          text: 'They stop the glare, but also the view and daylight, often for the whole day.',
        },
      ],
      advice:
        'When the screen cannot be moved, we choose a film with lower visible light transmission than for a simple heat problem.',
      limits: [
        'Film reduces glare but does not completely eliminate it when facing direct sun.',
        'A reflective film can create reflections on the inside at night; that is taken into account.',
      ],
      faq: [
        {
          question: 'Which film is best against glare?',
          answer: 'One that reduces visible light more (a lower VLT). The right level depends on orientation and how the room is used.',
        },
        {
          question: 'Is it useful in a commercial office?',
          answer: 'Yes, it is one of the most common requests in offices with several workstations facing windows.',
        },
      ],
    },
  },
  {
    key: 'eblouissement-bureaux',
    tags: ['eblouissement', 'chaleur', 'commercial'],
    glossary: ['eblouissement', 'vlt', 'confort-thermique', 'pellicule-ceramique'],
    service: 'solaire',
    products: ['keramos', 'clarion', 'silver-reflective'],
    project: 'clinique-dentaire',
    fr: {
      slug: 'eblouissement-bureaux-postes-de-travail',
      title: 'Éblouissement et chaleur dans les bureaux : comment améliorer le confort des employés ?',
      short: "Postes de travail face aux fenêtres, stores toujours fermés, coins de bureau trop chauds : une pellicule améliore le confort sans travaux, en gardant la lumière du jour.",
      intro:
        "Dans beaucoup de bureaux, les stores restent baissés toute la journée côté soleil, et certains postes sont jugés « trop chauds » ou « aveuglants » par ceux qui y travaillent.",
      why: [
        "Les bureaux ont souvent de grandes surfaces vitrées et des postes alignés le long des fenêtres. Le soleil crée de l'éblouissement sur les écrans et une chaleur inégale d'un poste à l'autre.",
        "Quand les stores restent fermés, on perd la lumière naturelle et la vue, et on allume davantage l'éclairage.",
      ],
      options: [
        {
          title: 'Une pellicule solaire sur les façades exposées',
          text: "Elle réduit la chaleur et l'éblouissement tout en laissant les stores ouverts plus souvent. Les films céramiques ou neutres changent peu l'apparence de l'immeuble.",
        },
        {
          title: 'Stores et réaménagement',
          text: "Utiles en complément, mais ils ne règlent pas la chaleur qui traverse le verre.",
        },
      ],
      advice:
        "On commence par cibler les façades et les postes les plus touchés, souvent à l'ouest ou au sud, plutôt que de traiter tout l'immeuble.",
      limits: [
        "Dans un immeuble locatif ou une tour, l'apparence extérieure peut être encadrée par le propriétaire ou la gestion de l'immeuble.",
        "Le confort ressenti dépend aussi de la ventilation et de la climatisation de l'immeuble.",
      ],
      faq: [
        {
          question: 'Peut-on installer sans déranger les employés ?',
          answer: "Oui, l'installation se planifie par zones et peut souvent se faire en dehors des heures de pointe.",
        },
        {
          question: 'Les employés le remarquent-ils vraiment ?',
          answer: "Dans notre projet de clinique dentaire, l'équipe a particulièrement apprécié la réduction de l'éblouissement, un avantage qu'elle n'attendait pas.",
        },
      ],
    },
    en: {
      slug: 'office-glare-workstations',
      title: 'Glare and heat in offices: how do I improve staff comfort?',
      short: 'Workstations facing windows, blinds always closed, desks that run too hot: window film improves comfort without renovation, while keeping daylight.',
      intro:
        'In many offices, the blinds stay down all day on the sunny side, and some desks are described as "too hot" or "blinding" by the people who work there.',
      why: [
        'Offices often have large glass areas and desks lined up along the windows. The sun causes glare on screens and uneven heat from one desk to the next.',
        'When the blinds stay closed, you lose daylight and the view, and switch on more lighting.',
      ],
      options: [
        {
          title: 'Solar film on the exposed facades',
          text: 'It reduces heat and glare so the blinds can stay open more often. Ceramic or neutral films barely change how the building looks.',
        },
        {
          title: 'Blinds and rearranging',
          text: 'Useful alongside film, but they do not fix the heat coming through the glass.',
        },
      ],
      advice:
        'We start by targeting the facades and desks most affected, often west or south, rather than treating the whole building.',
      limits: [
        'In a leased building or tower, the exterior appearance may be regulated by the landlord or building management.',
        'How comfortable it feels also depends on the building’s ventilation and air conditioning.',
      ],
      faq: [
        {
          question: 'Can it be installed without disturbing staff?',
          answer: 'Yes, installation is planned zone by zone and can often be done outside peak hours.',
        },
        {
          question: 'Do employees really notice?',
          answer: 'In our dental clinic project, the team particularly appreciated the reduced glare, a benefit they had not expected.',
        },
      ],
    },
  },
  {
    key: 'plancher-decolore',
    tags: ['uv', 'residentiel'],
    glossary: ['uv', 'decoloration', 'pellicule-solaire', 'orientation'],
    service: 'solaire',
    products: ['clarion', 'keramos'],
    fr: {
      slug: 'plancher-bois-decolore-fenetres',
      title: 'Mon plancher de bois décolore près des fenêtres : comment le protéger ?',
      short: "Un plancher qui pâlit ou jaunit près des fenêtres est le signe d'une exposition aux UV et au soleil. Une pellicule bloque la quasi-totalité des UV sans changer l'apparence de la vitre.",
      intro:
        "On s'en rend compte en déplaçant un tapis ou un meuble : le bois est plus foncé, ou plus clair, là où il était protégé. Le reste du plancher a changé de couleur à cause du soleil.",
      why: [
        "Les rayons UV, ainsi que la lumière visible et la chaleur, modifient progressivement la couleur du bois et des finis. Le verre clair ordinaire laisse passer une bonne partie des UV-A.",
        "Les fenêtres orientées sud et ouest, et les grandes baies vitrées, sont les plus concernées.",
      ],
      options: [
        {
          title: 'Une pellicule anti-UV claire',
          text: "La plupart des pellicules architecturales bloquent la quasi-totalité des UV. Un film clair protège le plancher sans assombrir la pièce.",
        },
        {
          title: 'Tapis et rotation des meubles',
          text: "Ils répartissent l'usure, mais ne protègent pas le reste du plancher exposé.",
        },
      ],
      advice:
        "Pour protéger les finis intérieurs, un film clair suffit souvent : on n'a pas besoin d'un film foncé pour bloquer les UV.",
      limits: [
        "Une pellicule ralentit fortement la décoloration, mais ne l'arrête pas complètement : la lumière visible et la chaleur y contribuent aussi.",
        "Elle ne répare pas une décoloration déjà présente.",
      ],
      faq: [
        {
          question: 'Faut-il un film foncé pour protéger des UV ?',
          answer: "Non. Le blocage des UV ne dépend pas de la teinte : des films très clairs bloquent la quasi-totalité des UV.",
        },
        {
          question: 'Est-ce que ça protège aussi les meubles et les tissus ?',
          answer: "Oui, de la même façon : tout ce qui est exposé au soleil près des fenêtres en profite.",
        },
      ],
    },
    en: {
      slug: 'hardwood-floor-fading',
      title: 'My hardwood floor is fading near the windows: how do I protect it?',
      short: 'A floor that lightens or yellows near windows is a sign of UV and sun exposure. Film blocks nearly all UV without changing how the glass looks.',
      intro:
        'You notice it when you move a rug or a piece of furniture: the wood is darker, or lighter, where it was covered. The rest of the floor has changed colour because of the sun.',
      why: [
        'UV rays, along with visible light and heat, gradually change the colour of wood and finishes. Ordinary clear glass lets a good share of UV-A through.',
        'South- and west-facing windows and large picture windows are the most affected.',
      ],
      options: [
        {
          title: 'Clear anti-UV film',
          text: 'Most architectural films block nearly all UV. A clear film protects the floor without darkening the room.',
        },
        {
          title: 'Rugs and moving furniture around',
          text: 'They spread the wear, but do not protect the rest of the exposed floor.',
        },
      ],
      advice:
        'To protect interior finishes, a clear film is often enough: you do not need a dark film to block UV.',
      limits: [
        'Film slows fading considerably, but does not stop it completely: visible light and heat also contribute.',
        'It does not repair fading that has already happened.',
      ],
      faq: [
        {
          question: 'Do I need a dark film to block UV?',
          answer: 'No. UV blocking does not depend on the shade: very clear films block nearly all UV.',
        },
        {
          question: 'Does it protect furniture and fabrics too?',
          answer: 'Yes, in the same way: everything exposed to the sun near the windows benefits.',
        },
      ],
    },
  },
  {
    key: 'oeuvres-art',
    tags: ['uv', 'residentiel', 'commercial'],
    glossary: ['uv', 'decoloration', 'vlt'],
    service: 'solaire',
    products: ['clarion', 'keramos'],
    fr: {
      slug: 'oeuvres-art-photos-tissus-decolores',
      title: 'Œuvres d’art, photos et tissus qui pâlissent au soleil : comment les préserver ?',
      short: "Les tableaux, photos encadrées, rideaux et tissus d'ameublement pâlissent sous l'effet des UV. Une pellicule anti-UV ralentit fortement le processus.",
      intro:
        "Une photo de famille qui vire au bleu, un tableau dont les couleurs s'effacent, des rideaux décolorés d'un seul côté : le soleil fait son œuvre lentement mais sûrement.",
      why: [
        "Les pigments, les encres et les teintures sont sensibles aux UV et à la lumière intense. L'exposition s'accumule année après année.",
        "Le verre d'un cadre ordinaire protège peu ; une pièce lumineuse expose aussi les objets qui ne sont pas directement au soleil.",
      ],
      options: [
        {
          title: 'Une pellicule anti-UV sur les fenêtres',
          text: "Elle protège tout ce qui se trouve dans la pièce, sans avoir à déplacer les œuvres ni à fermer les rideaux.",
        },
        {
          title: 'Du verre anti-UV dans les cadres',
          text: "Utile pour une œuvre précieuse en particulier, en complément d'une protection des fenêtres.",
        },
      ],
      advice:
        "Pour une collection ou des pièces de valeur, on combine souvent une pellicule anti-UV sur les fenêtres et une exposition raisonnée : éviter le soleil direct sur les œuvres les plus fragiles.",
      limits: [
        "Aucune pellicule n'élimine toute décoloration : la lumière visible y contribue aussi.",
        "Pour des œuvres de musée ou de grande valeur, l'avis d'un restaurateur ou d'un conservateur reste recommandé.",
      ],
      faq: [
        {
          question: 'Est-ce adapté à une galerie ou un commerce ?',
          answer: "Oui, c'est une demande courante pour les galeries, boutiques et bureaux qui exposent des œuvres ou de la marchandise.",
        },
        {
          question: 'La couleur de la lumière va-t-elle changer ?',
          answer: "Avec un film clair, la différence est minime. Certains films teintés peuvent légèrement modifier la couleur de la lumière.",
        },
      ],
    },
    en: {
      slug: 'art-photos-fabric-fading',
      title: 'Art, photos and fabrics fading in the sun: how do I preserve them?',
      short: 'Paintings, framed photos, curtains and upholstery fade under UV. Anti-UV film slows the process considerably.',
      intro:
        'A family photo turning blue, a painting losing its colours, curtains faded on one side only: the sun does its work slowly but surely.',
      why: [
        'Pigments, inks and dyes are sensitive to UV and intense light. Exposure adds up year after year.',
        'Ordinary frame glass offers little protection; a bright room also exposes objects that are not in direct sun.',
      ],
      options: [
        {
          title: 'Anti-UV film on the windows',
          text: 'It protects everything in the room without moving the artwork or closing the curtains.',
        },
        {
          title: 'UV-filtering frame glass',
          text: 'Useful for one particularly precious piece, in addition to protecting the windows.',
        },
      ],
      advice:
        'For a collection or valuable pieces, we often combine anti-UV film on the windows with sensible display: keep direct sun off the most fragile works.',
      limits: [
        'No film eliminates all fading: visible light also contributes.',
        'For museum-grade or high-value works, a conservator’s advice is still recommended.',
      ],
      faq: [
        {
          question: 'Is it suitable for a gallery or shop?',
          answer: 'Yes, it is a common request for galleries, shops and offices that display artwork or merchandise.',
        },
        {
          question: 'Will the colour of the light change?',
          answer: 'With a clear film the difference is minimal. Some tinted films can slightly change the colour of the light.',
        },
      ],
    },
  },
  {
    key: 'vitrine-decoloree',
    tags: ['uv', 'chaleur', 'commercial'],
    glossary: ['uv', 'decoloration', 'pellicule-solaire', 'reflexion'],
    service: 'solaire',
    products: ['clarion', 'keramos'],
    fr: {
      slug: 'vitrine-marchandise-decoloree',
      title: 'Marchandise décolorée en vitrine : comment protéger ses produits ?',
      short: "Emballages ternis, vêtements pâlis, produits invendables : le soleil en vitrine coûte cher. Une pellicule anti-UV claire protège la marchandise sans cacher l'étalage.",
      intro:
        "Une vitrine doit être vue, donc on ne veut ni la cacher ni l'assombrir. Mais au soleil, les produits exposés perdent leurs couleurs, parfois en quelques semaines.",
      why: [
        "Une vitrine orientée sud ou ouest reçoit beaucoup de soleil direct, souvent sur les mêmes produits pendant des semaines.",
        "Les emballages imprimés, les textiles et certains plastiques sont particulièrement sensibles aux UV.",
      ],
      options: [
        {
          title: 'Une pellicule anti-UV claire',
          text: "Elle bloque la quasi-totalité des UV en gardant la vitrine transparente : les passants voient toujours l'étalage.",
        },
        {
          title: "Une pellicule solaire si la chaleur est aussi un problème",
          text: "Elle réduit en plus la chaleur dans le magasin, utile pour les commerces à grande vitrine.",
        },
      ],
      advice:
        "Pour une vitrine, on privilégie un film très clair et peu réfléchissant pour que l'étalage reste bien visible de la rue.",
      limits: [
        "La pellicule ralentit fortement la décoloration, mais une rotation régulière des produits exposés reste une bonne pratique.",
        "Un film réfléchissant rendrait la vitrine moins visible le jour : à éviter si l'étalage est la priorité.",
      ],
      faq: [
        {
          question: 'Les clients verront-ils la différence ?',
          answer: "Avec un film clair, la vitrine reste transparente ; la plupart des passants ne remarquent pas la pellicule.",
        },
        {
          question: 'Peut-on combiner avec un logo ou du lettrage ?',
          answer: "Oui, une pellicule décorative ou un lettrage peuvent être ajoutés sur une partie de la vitrine.",
        },
      ],
    },
    en: {
      slug: 'storefront-merchandise-fading',
      title: 'Merchandise fading in the shop window: how do I protect my products?',
      short: 'Faded packaging, washed-out clothing, unsellable products: sun in the shop window is costly. Clear anti-UV film protects merchandise without hiding the display.',
      intro:
        'A shop window has to be seen, so you do not want to hide it or darken it. But in the sun, displayed products lose their colours, sometimes within weeks.',
      why: [
        'A south- or west-facing shop window gets a lot of direct sun, often on the same products for weeks.',
        'Printed packaging, textiles and some plastics are particularly sensitive to UV.',
      ],
      options: [
        {
          title: 'Clear anti-UV film',
          text: 'It blocks nearly all UV while keeping the window transparent: passers-by still see the display.',
        },
        {
          title: 'Solar film if heat is also an issue',
          text: 'It also reduces heat inside the store, useful for shops with large windows.',
        },
      ],
      advice:
        'For a shop window, we favour a very clear, low-reflective film so the display stays easy to see from the street.',
      limits: [
        'Film slows fading considerably, but rotating the displayed products regularly is still good practice.',
        'A reflective film would make the window harder to see in daytime: avoid it if the display is the priority.',
      ],
      faq: [
        {
          question: 'Will customers notice?',
          answer: 'With a clear film, the window stays transparent; most passers-by do not notice the film.',
        },
        {
          question: 'Can it be combined with a logo or lettering?',
          answer: 'Yes, decorative film or lettering can be added on part of the window.',
        },
      ],
    },
  },
];
