import type { Application } from './applicationTypes';

/** Commercial and institutional spaces. */
export const applicationsCommercial: Application[] = [
  {
    key: 'bureaux',
    group: 'commercial',
    tags: ['eblouissement', 'chaleur', 'commercial'],
    service: 'solaire',
    guides: ['eblouissement-bureaux', 'reflets-ecran', 'cloisons-bureau'],
    glossary: ['eblouissement', 'vlt', 'confort-thermique', 'orientation'],
    products: ['keramos', 'clarion', 'silver-reflective'],
    fr: {
      slug: 'bureaux-espaces-de-travail',
      title: 'Pellicule pour bureaux et espaces de travail',
      short: "Éblouissement sur les écrans, postes trop chauds, stores toujours baissés : une pellicule améliore le confort des employés sans travaux.",
      intro:
        "Dans un bureau, les postes sont alignés le long des fenêtres. Le soleil crée de l'éblouissement et une chaleur inégale, et les stores restent baissés côté soleil.",
      problems: [
        "Des reflets sur les écrans à certaines heures.",
        "Des postes de travail plus chauds que d'autres.",
        "Des stores fermés qui privent les employés de lumière et de vue.",
      ],
      film: [
        { title: 'Film solaire sur les façades exposées', text: "Réduit chaleur et éblouissement, pour laisser les stores ouverts plus souvent." },
        { title: 'Film neutre ou céramique', text: "Quand l'apparence de l'immeuble doit changer le moins possible." },
      ],
      check: [
        "Les façades et les postes les plus touchés, souvent à l'ouest et au sud.",
        "Les règles d'apparence de l'immeuble si vous êtes locataire.",
        "Les moments où l'installation dérangera le moins l'équipe.",
      ],
      faq: [
        {
          question: 'Peut-on installer sans déranger les employés ?',
          answer: "Oui, l'installation se planifie par zones et peut souvent se faire en dehors des heures de pointe.",
        },
        {
          question: 'Faut-il traiter tout l’immeuble ?',
          answer: "Non, on cible les façades et les postes qui posent problème.",
        },
      ],
    },
    en: {
      slug: 'offices-workspaces',
      title: 'Window film for offices and workspaces',
      short: 'Glare on screens, desks that run too hot, blinds always down: window film improves staff comfort without construction.',
      intro:
        'In an office, desks line the windows. The sun causes glare and uneven heat, and the blinds stay down on the sunny side.',
      problems: [
        'Reflections on screens at certain hours.',
        'Workstations hotter than others.',
        'Closed blinds that deprive staff of light and the view.',
      ],
      film: [
        { title: 'Solar film on exposed facades', text: 'Reduces heat and glare so the blinds can stay open more often.' },
        { title: 'Neutral or ceramic film', text: 'When the building’s appearance should change as little as possible.' },
      ],
      check: [
        'The facades and desks most affected, often west and south.',
        'The building’s appearance rules if you are a tenant.',
        'The times when installation will disturb the team least.',
      ],
      faq: [
        {
          question: 'Can it be installed without disturbing staff?',
          answer: 'Yes, installation is planned by zone and can often be done outside peak hours.',
        },
        {
          question: 'Do we need to treat the whole building?',
          answer: 'No, we target the facades and desks that cause problems.',
        },
      ],
    },
  },
  {
    key: 'cliniques',
    group: 'commercial',
    tags: ['intimite', 'chaleur', 'eblouissement', 'commercial'],
    service: 'intimite',
    guides: ['clinique-confidentialite', 'eblouissement-bureaux'],
    glossary: ['pellicule-reflechissante', 'effet-miroir', 'pellicule-givree'],
    products: ['silver-reflective', 'frost', 'visio'],
    fr: {
      slug: 'cliniques-medicales',
      title: 'Pellicule pour cliniques et cabinets professionnels',
      short: "Patients et écrans visibles de la rue, salles trop chaudes : une pellicule réduit l'exposition aux regards, avec des limites qu'il faut connaître.",
      intro:
        "Les cliniques s'installent souvent dans des locaux lumineux au rez-de-chaussée. Les salles de traitement et les postes de travail se retrouvent exposés à la rue.",
      problems: [
        "Des fauteuils, salles d'examen ou écrans visibles de l'extérieur.",
        "Des rideaux fermés toute la journée.",
        "Des salles trop chaudes et un éblouissement pour le personnel.",
      ],
      film: [
        { title: 'Film réfléchissant', text: "Réduit la vue de l'extérieur le jour, en gardant lumière et vue pour l'équipe. Réduit aussi chaleur et éblouissement." },
        { title: 'Film givré pour les zones sensibles', text: "Une intimité qui ne dépend pas de l'éclairage, pour les salles de traitement ou d'examen." },
      ],
      check: [
        "Les zones les plus sensibles à protéger des regards.",
        "Le moment où la clinique est ouverte, y compris le soir.",
        "La planification par salle pour ne pas interrompre les rendez-vous.",
      ],
      faq: [
        {
          question: 'Une pellicule garantit-elle la confidentialité ?',
          answer: "Non. Elle réduit l'exposition aux regards mais ne garantit à elle seule ni la confidentialité des renseignements ni la conformité réglementaire : elle s'ajoute aux autres mesures.",
        },
        {
          question: 'Et le soir ?',
          answer: "Avec un film réfléchissant, lumière allumée à l'intérieur, on peut voir dedans : il faut d'autres mesures pour le soir.",
        },
      ],
    },
    en: {
      slug: 'medical-clinics',
      title: 'Window film for clinics and professional offices',
      short: 'Patients and screens visible from the street, rooms too hot: window film reduces exposure to outside views, with limits you need to know.',
      intro:
        'Clinics often move into bright ground-floor premises. Treatment rooms and workstations end up exposed to the street.',
      problems: [
        'Chairs, exam rooms or screens visible from outside.',
        'Curtains closed all day.',
        'Rooms too hot and glare for staff.',
      ],
      film: [
        { title: 'Reflective film', text: 'Reduces the view from outside in daytime, keeping light and view for the team. Also cuts heat and glare.' },
        { title: 'Frosted film for sensitive areas', text: 'Privacy that does not depend on lighting, for treatment or exam rooms.' },
      ],
      check: [
        'The most sensitive areas to protect from view.',
        'When the clinic is open, including evenings.',
        'Planning room by room so appointments are not interrupted.',
      ],
      faq: [
        {
          question: 'Does film guarantee confidentiality?',
          answer: 'No. It reduces exposure to outside views but does not by itself guarantee the confidentiality of information or regulatory compliance: it adds to other measures.',
        },
        {
          question: 'What about evenings?',
          answer: 'With reflective film, with the lights on inside, people can see in: other measures are needed for the evening.',
        },
      ],
    },
  },
  {
    key: 'commerces',
    group: 'commercial',
    tags: ['securite', 'uv', 'decoratif', 'commercial'],
    service: 'securite',
    guides: ['vitrine-decoloree', 'vandalisme-vitrine', 'logo-vitrine'],
    glossary: ['anti-graffiti', 'pellicule-decorative', 'uv', 'systeme-ancrage'],
    products: ['fortis-graffiti', 'fortis', 'frost'],
    fr: {
      slug: 'commerces-vitrines',
      title: 'Pellicule pour commerces et vitrines',
      short: "Marchandise décolorée, vitrine égratignée, logo à afficher : les films de vitrine protègent le verre, la marchandise et l'image de marque.",
      intro:
        "Une vitrine doit être vue, tout en étant protégée du soleil, du vandalisme et parfois des regards. La bonne pellicule dépend de ce qui vous coûte le plus cher.",
      problems: [
        "Des produits décolorés par le soleil en vitrine.",
        "Des graffitis, égratignures et vitres brisées.",
        "Une porte ou une vitrine sans identité visuelle.",
      ],
      film: [
        { title: 'Film anti-UV clair', text: "Protège la marchandise en gardant la vitrine transparente." },
        { title: 'Film anti-graffiti ou de sécurité', text: "Encaisse le vandalisme à la place du verre, ou retient le verre en cas de bris." },
        { title: 'Film décoratif', text: "Logo découpé, bande de marque ou motifs, avec un peu d'intimité." },
      ],
      check: [
        "Ce qui doit rester visible depuis la rue.",
        "L'exposition au soleil et les produits sensibles.",
        "Le niveau de risque de vandalisme ou d'effraction du secteur.",
      ],
      faq: [
        {
          question: 'Les clients verront-ils la pellicule ?',
          answer: "Avec un film clair, la vitrine reste transparente ; la plupart des passants ne remarquent pas la pellicule.",
        },
        {
          question: 'Peut-on combiner plusieurs fonctions ?',
          answer: "Oui, par exemple un film de sécurité avec un fini givré, ou un lettrage sur une partie de la vitrine.",
        },
      ],
    },
    en: {
      slug: 'shops-storefronts',
      title: 'Window film for shops and storefronts',
      short: 'Faded merchandise, a scratched window, a logo to display: storefront films protect the glass, the merchandise and the brand.',
      intro:
        'A shop window has to be seen, while being protected from the sun, vandalism and sometimes prying eyes. The right film depends on what costs you the most.',
      problems: [
        'Products faded by the sun in the window.',
        'Graffiti, scratches and broken glass.',
        'A door or window with no visual identity.',
      ],
      film: [
        { title: 'Clear anti-UV film', text: 'Protects merchandise while keeping the window transparent.' },
        { title: 'Anti-graffiti or security film', text: 'Takes the vandalism instead of the glass, or holds the glass together if it breaks.' },
        { title: 'Decorative film', text: 'Cut logo, branded band or patterns, with a little privacy.' },
      ],
      check: [
        'What must stay visible from the street.',
        'Sun exposure and sensitive products.',
        'The level of vandalism or break-in risk in the area.',
      ],
      faq: [
        {
          question: 'Will customers see the film?',
          answer: 'With a clear film, the window stays transparent; most passers-by do not notice the film.',
        },
        {
          question: 'Can several functions be combined?',
          answer: 'Yes, for example a security film with a frosted finish, or lettering on part of the window.',
        },
      ],
    },
  },
  {
    key: 'salles-conference',
    group: 'commercial',
    tags: ['intimite', 'decoratif', 'commercial'],
    service: 'decorative',
    guides: ['salle-conference', 'cloisons-bureau'],
    glossary: ['pellicule-givree', 'pellicule-decorative'],
    products: ['frost', 'fortis-specialty'],
    fr: {
      slug: 'salles-de-conference',
      title: 'Pellicule pour salles de conférence vitrées',
      short: "Les salles de réunion vitrées sont lumineuses, mais tout le bureau voit qui est en réunion. Un film givré ou décoratif apporte de la discrétion.",
      intro:
        "Les cloisons de verre ont remplacé les murs dans beaucoup de bureaux. Pratique pour la lumière, moins pour une réunion confidentielle ou une entrevue.",
      problems: [
        "Participants, écrans et tableaux visibles depuis l'aire ouverte.",
        "Une salle qu'on voudrait plus discrète, sans la fermer.",
        "Des cloisons de verre clair sans caractère.",
      ],
      film: [
        { title: 'Bande givrée à hauteur des yeux', text: "Cache la zone assise et debout tout en laissant passer la lumière." },
        { title: 'Film décoratif ou logo', text: "Dégradés, motifs ou logo découpé : discrétion et image de marque." },
      ],
      check: [
        "Ce qui doit être caché : personnes assises, écran, tableau.",
        "La hauteur et le motif de la bande.",
        "Les exigences de l'immeuble sur l'apparence des cloisons.",
      ],
      faq: [
        {
          question: 'Peut-on intégrer notre logo ?',
          answer: "Oui, un logo ou un motif peut être découpé dans la pellicule givrée.",
        },
        {
          question: 'Est-ce que ça améliore l’insonorisation ?',
          answer: "Non, une pellicule agit sur la vue, pas sur le son.",
        },
      ],
    },
    en: {
      slug: 'meeting-rooms',
      title: 'Window film for glass meeting rooms',
      short: 'Glass meeting rooms are bright, but the whole office can see who is in a meeting. Frosted or decorative film adds discretion.',
      intro:
        'Glass partitions have replaced walls in many offices. Great for light, less so for a confidential meeting or an interview.',
      problems: [
        'Participants, screens and whiteboards visible from the open-plan area.',
        'A room you would like to be more discreet without closing it in.',
        'Clear glass partitions with no character.',
      ],
      film: [
        { title: 'Frosted band at eye level', text: 'Hides the seated and standing zone while letting light through.' },
        { title: 'Decorative film or logo', text: 'Gradients, patterns or a cut-out logo: discretion and branding.' },
      ],
      check: [
        'What must be hidden: seated people, screen, whiteboard.',
        'The band’s height and pattern.',
        'The building’s requirements on how partitions look.',
      ],
      faq: [
        {
          question: 'Can we add our logo?',
          answer: 'Yes, a logo or pattern can be cut into the frosted film.',
        },
        {
          question: 'Does it improve soundproofing?',
          answer: 'No, film acts on the view, not on sound.',
        },
      ],
    },
  },
  {
    key: 'immeubles-pro',
    group: 'commercial',
    tags: ['chaleur', 'eblouissement', 'commercial'],
    service: 'solaire',
    guides: ['eblouissement-bureaux', 'fenetres-low-e', 'bris-thermique'],
    glossary: ['tser', 'stress-thermique', 'double-vitrage', 'low-e'],
    products: ['keramos', 'silver-reflective', 'clarion'],
    fr: {
      slug: 'immeubles-professionnels',
      title: 'Pellicule pour immeubles professionnels',
      short: "Grandes façades vitrées, locataires exposés au soleil, apparence de l'immeuble à préserver : le film se choisit façade par façade.",
      intro:
        "Dans un immeuble professionnel, la gestion des fenêtres touche plusieurs locataires et une apparence d'ensemble. Le choix du film doit être cohérent d'une façade à l'autre.",
      problems: [
        "Des façades très exposées où les locataires se plaignent de chaleur et d'éblouissement.",
        "Une apparence extérieure uniforme à préserver.",
        "De grands vitrages sensibles au stress thermique.",
      ],
      film: [
        { title: 'Film neutre ou céramique', text: "Limite les changements d'apparence tout en réduisant chaleur et éblouissement." },
        { title: 'Film réfléchissant sur les façades critiques', text: "Pour les façades où le rejet de chaleur est prioritaire, si l'aspect miroir est accepté." },
      ],
      check: [
        "Le type et la taille des vitrages, et le risque de stress thermique.",
        "Les règles de l'immeuble et l'accord de la gestion.",
        "L'accès aux façades et la planification par zone.",
      ],
      faq: [
        {
          question: 'Faut-il uniformiser tout l’immeuble ?',
          answer: "Il est préférable de garder une apparence cohérente. Nous proposons des films dont l'aspect extérieur est homogène d'une façade à l'autre.",
        },
        {
          question: 'Qui décide du film ?',
          answer: "En général, la gestion de l'immeuble ou le propriétaire, en consultation avec les locataires concernés.",
        },
      ],
    },
    en: {
      slug: 'professional-buildings',
      title: 'Window film for professional buildings',
      short: 'Large glass facades, tenants exposed to the sun, a building appearance to preserve: the film is chosen facade by facade.',
      intro:
        'In a professional building, managing windows affects several tenants and an overall appearance. The film choice has to be consistent from one facade to the next.',
      problems: [
        'Very exposed facades where tenants complain about heat and glare.',
        'A uniform outside appearance to preserve.',
        'Large panes sensitive to thermal stress.',
      ],
      film: [
        { title: 'Neutral or ceramic film', text: 'Limits changes in appearance while reducing heat and glare.' },
        { title: 'Reflective film on critical facades', text: 'For facades where heat rejection is the priority, if the mirror look is accepted.' },
      ],
      check: [
        'The type and size of the glazing, and the risk of thermal stress.',
        'The building’s rules and management’s approval.',
        'Access to the facades and planning by zone.',
      ],
      faq: [
        {
          question: 'Do we have to make the whole building uniform?',
          answer: 'It is preferable to keep a consistent appearance. We propose films whose outside look is uniform from one facade to the next.',
        },
        {
          question: 'Who decides on the film?',
          answer: 'Usually building management or the owner, in consultation with the tenants concerned.',
        },
      ],
    },
  },
  {
    key: 'cloisons',
    group: 'commercial',
    tags: ['decoratif', 'intimite', 'commercial'],
    service: 'decorative',
    guides: ['cloisons-bureau', 'salle-conference', 'logo-vitrine'],
    glossary: ['pellicule-decorative', 'pellicule-givree', 'verre-plat'],
    products: ['frost', 'fortis-specialty'],
    fr: {
      slug: 'cloisons-de-verre',
      title: 'Pellicule pour cloisons de verre',
      short: "Des cloisons de verre clair, c'est lumineux mais froid et sans intimité. Un film givré ou décoratif modernise l'espace en une visite.",
      intro:
        "Bureaux fermés, cabinets, espaces collaboratifs : les cloisons vitrées sont partout, souvent sans personnalité ni intimité.",
      problems: [
        "On voit tout, partout, sans repère visuel.",
        "Des cloisons si transparentes qu'on risque de les heurter.",
        "Un manque d'identité visuelle dans l'espace.",
      ],
      film: [
        { title: 'Bandes givrées', text: "Donnent de l'intimité et rendent la cloison visible." },
        { title: 'Motifs, dégradés ou logo', text: "Image de marque et ambiance propre à chaque espace." },
        { title: 'Givré pleine hauteur', text: "Pour les bureaux fermés qui demandent une vraie discrétion." },
      ],
      check: [
        "L'usage de chaque pièce.",
        "Le niveau de discrétion souhaité.",
        "La préparation des fichiers pour les motifs détaillés.",
      ],
      faq: [
        {
          question: 'Peut-on changer de motif plus tard ?',
          answer: "Oui, la pellicule se retire et se remplace sans abîmer le verre.",
        },
        {
          question: 'Combien de temps dure l’installation ?',
          answer: "En général une visite pour un étage standard ; on le confirme selon la surface et les motifs.",
        },
      ],
    },
    en: {
      slug: 'glass-partitions',
      title: 'Window film for glass partitions',
      short: 'Clear glass partitions are bright but cold and offer no privacy. Frosted or decorative film updates the space in a single visit.',
      intro:
        'Closed offices, consulting rooms, collaboration spaces: glass partitions are everywhere, often with no personality or privacy.',
      problems: [
        'You see everything, everywhere, with no visual cue.',
        'Partitions so transparent that people may walk into them.',
        'A lack of visual identity in the space.',
      ],
      film: [
        { title: 'Frosted bands', text: 'Give privacy and make the partition visible.' },
        { title: 'Patterns, gradients or logo', text: 'Branding and a feel specific to each space.' },
        { title: 'Full-height frosted film', text: 'For closed offices that need real discretion.' },
      ],
      check: [
        'How each room is used.',
        'The level of discretion you want.',
        'File preparation for detailed patterns.',
      ],
      faq: [
        {
          question: 'Can we change the pattern later?',
          answer: 'Yes, the film can be removed and replaced without damaging the glass.',
        },
        {
          question: 'How long does installation take?',
          answer: 'Usually a single visit for a standard floor; we confirm it based on the area and patterns.',
        },
      ],
    },
  },
  {
    key: 'hotels-restos',
    group: 'commercial',
    tags: ['chaleur', 'eblouissement', 'intimite', 'commercial'],
    service: 'solaire',
    guides: ['eblouissement-bureaux', 'vitrine-decoloree', 'logo-vitrine'],
    glossary: ['eblouissement', 'confort-thermique', 'pellicule-reflechissante'],
    products: ['keramos', 'clarion', 'frost'],
    fr: {
      slug: 'hotels-restaurants',
      title: 'Pellicule pour hôtels et restaurants',
      short: "Terrasses vitrées, salles à manger ensoleillées, chambres exposées : le confort des clients passe par la chaleur, l'éblouissement et l'intimité.",
      intro:
        "Dans un restaurant ou un hôtel, une table au soleil ou une chambre surchauffée se remarque tout de suite. Les grandes vitres apportent le cachet, mais aussi les inconforts.",
      problems: [
        "Des tables au soleil trop chaudes ou éblouissantes à certaines heures.",
        "Des chambres ou salles exposées à la chaleur et aux regards.",
        "Du mobilier et des tissus qui décolorent.",
      ],
      film: [
        { title: 'Film clair ou céramique', text: "Réduit chaleur et éblouissement en gardant l'ambiance lumineuse." },
        { title: 'Film givré ou décoratif', text: "Pour l'intimité de certaines zones ou une identité visuelle sur les vitres." },
      ],
      check: [
        "Les zones à traiter selon l'ensoleillement aux heures de service.",
        "L'effet recherché sur l'ambiance et la vue.",
        "La planification pour ne pas interrompre le service.",
      ],
      faq: [
        {
          question: 'Peut-on installer hors des heures d’ouverture ?',
          answer: "Oui, l'installation se planifie souvent en dehors des heures de service.",
        },
        {
          question: 'La vue sur l’extérieur reste-t-elle dégagée ?',
          answer: "Oui, avec un film solaire clair ou céramique, la vue est préservée.",
        },
      ],
    },
    en: {
      slug: 'hotels-restaurants',
      title: 'Window film for hotels and restaurants',
      short: 'Glass terraces, sunny dining rooms, exposed guest rooms: guest comfort depends on heat, glare and privacy.',
      intro:
        'In a restaurant or hotel, a table in the sun or an overheated room is noticed right away. Large windows bring the charm, but also the discomforts.',
      problems: [
        'Tables in the sun that are too hot or dazzling at certain hours.',
        'Rooms exposed to heat and to view.',
        'Furniture and fabrics that fade.',
      ],
      film: [
        { title: 'Clear or ceramic film', text: 'Reduces heat and glare while keeping a bright atmosphere.' },
        { title: 'Frosted or decorative film', text: 'For privacy in some areas or a visual identity on the glass.' },
      ],
      check: [
        'The zones to treat based on sun during service hours.',
        'The effect you want on atmosphere and view.',
        'Planning so service is not interrupted.',
      ],
      faq: [
        {
          question: 'Can it be installed outside opening hours?',
          answer: 'Yes, installation is often planned outside service hours.',
        },
        {
          question: 'Does the view outside stay clear?',
          answer: 'Yes, with a clear or ceramic solar film, the view is preserved.',
        },
      ],
    },
  },
  {
    key: 'ecoles',
    group: 'commercial',
    tags: ['securite', 'chaleur', 'eblouissement', 'commercial'],
    service: 'securite',
    guides: ['enfants-eclats', 'porte-fenetre', 'eblouissement-bureaux'],
    glossary: ['pellicule-securite', 'verre-trempe', 'verre-feuillete', 'eblouissement'],
    products: ['fortis', 'clarion', 'keramos'],
    fr: {
      slug: 'ecoles-institutions',
      title: 'Pellicule pour écoles et institutions',
      short: "Classes ensoleillées, portes vitrées, vitrages exposés : sécurité du verre, confort et éblouissement se règlent avec des films adaptés.",
      intro:
        "Dans une école ou une institution, les vitrages touchent à la fois le confort des occupants, la sécurité des enfants et l'entretien des bâtiments.",
      problems: [
        "Des classes ensoleillées avec éblouissement sur les tableaux et les écrans.",
        "Des vitres basses et portes vitrées exposées aux chocs.",
        "Du verre exposé au vandalisme ou aux bris accidentels.",
      ],
      film: [
        { title: 'Film solaire anti-éblouissement', text: "Améliore le confort visuel et réduit la chaleur dans les classes exposées." },
        { title: 'Film de sécurité', text: "Retient les éclats de verre en cas de bris accidentel ou de vandalisme." },
      ],
      check: [
        "Les exigences du code du bâtiment en matière de verre de sécurité : une pellicule ne les remplace pas.",
        "Les vitres les plus exposées aux chocs.",
        "La planification pendant les congés ou les heures sans élèves.",
      ],
      faq: [
        {
          question: 'Une pellicule remplace-t-elle un verre de sécurité exigé par le code ?',
          answer: "Non. Là où un verre de sécurité est exigé, il faut respecter l'exigence ; la pellicule est un complément pour les autres vitres.",
        },
        {
          question: 'Peut-on installer pendant les vacances ?',
          answer: "Oui, c'est souvent la meilleure période pour limiter les dérangements.",
        },
      ],
    },
    en: {
      slug: 'schools-institutions',
      title: 'Window film for schools and institutions',
      short: 'Sunny classrooms, glass doors, exposed glazing: glass safety, comfort and glare are addressed with suitable films.',
      intro:
        'In a school or institution, glazing affects occupant comfort, children’s safety and building upkeep all at once.',
      problems: [
        'Sunny classrooms with glare on boards and screens.',
        'Low panes and glass doors exposed to impacts.',
        'Glass exposed to vandalism or accidental breakage.',
      ],
      film: [
        { title: 'Anti-glare solar film', text: 'Improves visual comfort and reduces heat in exposed classrooms.' },
        { title: 'Security film', text: 'Holds glass fragments together in case of accidental breakage or vandalism.' },
      ],
      check: [
        'The building code’s safety-glass requirements: film does not replace them.',
        'Which panes are most exposed to impacts.',
        'Planning during breaks or hours without students.',
      ],
      faq: [
        {
          question: 'Does film replace code-required safety glass?',
          answer: 'No. Where safety glass is required, the requirement must be met; film is a complement for other panes.',
        },
        {
          question: 'Can it be installed during the holidays?',
          answer: 'Yes, it is often the best period to limit disruption.',
        },
      ],
    },
  },
];
