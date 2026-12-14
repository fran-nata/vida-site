/**
 * Hand-written SEO titles (without the brand; the brand is added when it fits in 60 characters).
 * They put the searched phrase first and stay short enough not to be cut in results.
 * The visible H1 on each page is unchanged. Keys match guides.ts / myths.ts / comparisons.ts keys
 * and blog post ids.
 */
type Pair = { fr: string; en: string };

export const guideSeoTitles: Record<string, Pair> = {
  'chambre-surchauffe': { fr: "Chambre trop chaude l'après-midi : solutions", en: 'Bedroom too hot in the afternoon: what to do' },
  'salon-sud': { fr: 'Salon orienté sud trop chaud : que faire ?', en: 'South-facing living room too hot: solutions' },
  'condo-vitre': { fr: 'Condo vitré trop chaud : réduire la chaleur', en: 'Glass-walled condo too hot: reduce the heat' },
  solarium: { fr: "Solarium trop chaud l'été ? La bonne pellicule solaire", en: 'Sunroom Too Hot in Summer? Best Solar Window Film Fix' },
  'bureau-domicile': { fr: 'Bureau à domicile trop chaud ou éblouissant', en: 'Home office too hot and glary: solutions' },
  'puits-de-lumiere': { fr: 'Puits de lumière trop chaud : pellicule ?', en: 'Skylight too hot: can window film help?' },
  'reflets-ecran': { fr: 'Reflets sur écran et télé : pellicule solaire', en: 'Sun glare on TV or screen: how to fix it' },
  'eblouissement-bureaux': { fr: 'Éblouissement au bureau : pellicule solaire', en: 'Office glare and heat: window film for staff' },
  'plancher-decolore': { fr: 'Plancher qui décolore : pellicule anti-UV', en: 'Hardwood floor fading: protect with window film' },
  'oeuvres-art': { fr: "Œuvres d'art et tissus qui pâlissent : protéger", en: 'Protect art and fabrics from sun fading' },
  'vitrine-decoloree': { fr: 'Marchandise décolorée en vitrine : protéger', en: 'Shop window fading: protect your products' },
  'salle-de-bain': { fr: 'Salle de bain visible des voisins : solution', en: 'Neighbours see into your bathroom? Solutions' },
  'porte-entree': { fr: "Porte d'entrée vitrée : pellicule d'intimité", en: 'Glass front door privacy: window film' },
  'coin-de-rue': { fr: "Maison sur rue passante : retrouver l'intimité", en: 'Corner-lot home privacy: window film solutions' },
  'sous-sol': { fr: 'Fenêtres de sous-sol : éviter les regards', en: 'Basement windows at sidewalk level: privacy' },
  'condo-vis-a-vis': { fr: "Condo en vis-à-vis : options d'intimité", en: 'Condo facing another building: privacy options' },
  'intimite-le-soir': { fr: 'Pellicule réfléchissante : intimité le soir ?', en: 'Reflective film: why no privacy at night?' },
  'clinique-confidentialite': { fr: 'Clinique : pellicule contre les regards', en: 'Clinic windows: stop patients being seen' },
  'salle-conference': { fr: 'Salle de conférence vitrée : discrétion', en: 'Glass meeting room: keep meetings discreet' },
  'porte-fenetre': { fr: 'Porte-fenêtre du rez-de-chaussée : sécurité', en: 'Patio door security: ground-floor window film' },
  'vandalisme-vitrine': { fr: 'Vitrine : protéger du vandalisme et graffitis', en: 'Storefront vandalism and graffiti: protection' },
  'enfants-eclats': { fr: 'Fenêtres basses et enfants : limiter les éclats', en: 'Low windows and kids: limit glass shards' },
  'cloisons-bureau': { fr: 'Cloisons de bureau vitrées : intimité et style', en: 'Office glass partitions: privacy and style' },
  'logo-vitrine': { fr: 'Logo sur vitrine ou porte : pellicule décorative', en: 'Logo on a shop window or door: film options' },
  'fenetres-low-e': { fr: 'Pellicule sur fenêtres Low-E neuves : possible ?', en: 'Window film on new Low-E windows: allowed?' },
  'bris-thermique': { fr: 'Pellicule et double vitrage : risque de bris ?', en: 'Can window film crack double glazing?' },
  'bulles-apres-pose': { fr: 'Bulles après pose de pellicule : normal ?', en: 'Bubbles after window film installation: normal?' },
  'pellicule-ou-remplacer': { fr: 'Pellicule ou remplacement des fenêtres ?', en: 'Window film or new windows: which to choose?' },
  locataire: { fr: 'Locataire : installer une pellicule de fenêtre', en: 'Renters: can you install window film?' },
};

export const mythSeoTitles: Record<string, Pair> = {
  'maison-sombre': { fr: 'Une pellicule rend-elle la maison sombre ?', en: 'Does window film make a house dark?' },
  'casse-les-vitres': { fr: 'Une pellicule peut-elle casser les vitres ?', en: 'Can window film make windows crack?' },
  'se-decolle': { fr: 'Pellicule de fenêtre : se décolle-t-elle ?', en: 'Does window film peel or turn yellow?' },
  'annule-garantie': { fr: 'Pellicule : annule-t-elle la garantie ?', en: 'Does window film void your window warranty?' },
  'changer-fenetres': { fr: 'Changer les fenêtres ou poser une pellicule ?', en: 'Replace windows or add film? True or false' },
  'miroir-jour-nuit': { fr: 'Film réfléchissant : intimité jour et nuit ?', en: 'Reflective film privacy at night: true or false' },
  'fonce-bloque-plus': { fr: 'Film foncé : bloque-t-il plus de chaleur ?', en: 'Does dark film block more heat and UV?' },
  incassable: { fr: 'Pellicule de sécurité : verre incassable ?', en: 'Is security film glass unbreakable?' },
  irreversible: { fr: 'Peut-on retirer une pellicule de fenêtre ?', en: 'Can window film be removed?' },
  'inutile-hiver': { fr: "Pellicule solaire : perd-on le soleil d'hiver ?", en: 'Does solar film cost you winter sun heat?' },
  'toutes-pareilles': { fr: 'Les pellicules pour fenêtres se valent-elles ?', en: 'Are all window films the same?' },
  'low-e-suffit': { fr: 'Fenêtres Low-E : pellicule inutile ?', en: 'Low-E windows: is window film pointless?' },
  'bulles-defaut': { fr: 'Bulles après la pose : mauvaise installation ?', en: 'Bubbles after window film: bad installation?' },
  'seulement-chaleur': { fr: "À quoi sert une pellicule de fenêtre ?", en: 'What is window film used for? Not just heat' },
};

export const comparisonSeoTitles: Record<string, Pair> = {
  'reflechissante-ceramique': { fr: 'Pellicule réfléchissante ou céramique ?', en: 'Reflective or ceramic window film?' },
  'givre-reflechissant': { fr: 'Film givré ou réfléchissant : intimité', en: 'Frosted or reflective film for privacy' },
  'film-vs-toiles-exterieures': { fr: 'Pellicule ou toiles solaires extérieures ?', en: 'Window film or exterior solar shades?' },
  'film-vs-verre-teinte': { fr: 'Pellicule ou verre teinté en usine ?', en: 'Window tint film or factory-tinted glass' },
  'securite-vs-verre-securite': { fr: 'Pellicule de sécurité ou verre trempé ?', en: 'Security film or tempered/laminated glass' },
  'pose-interieure-exterieure': { fr: 'Pose intérieure ou extérieure de pellicule ?', en: 'Interior or exterior window film install' },
  'film-vs-low-e': { fr: 'Pellicule solaire ou verre Low-E ?', en: 'Solar window film or Low-E glass?' },
  'clair-vs-fonce': { fr: 'Film clair ou foncé : comment choisir ?', en: 'Clear or dark window film: how to choose' },
  'nocturna-visio': { fr: 'Tekton Nocturna ou Visio : intimité', en: 'Tekton Nocturna or Visio privacy film' },
  'clarion-keramos': { fr: 'Tekton Clarion ou Keramos : film solaire', en: 'Tekton Clarion or Keramos solar film' },
  'silver-bronze': { fr: 'Tekton Silver ou Bronze Reflective', en: 'Tekton Silver or Bronze Reflective film' },
  'frost-fortis-specialty': { fr: 'Tekton Frost ou Fortis Specialty', en: 'Tekton Frost or Fortis Specialty film' },
};

/** Blog titles, keyed by post id (file name without .md). Posts not listed use their own title. */
export const blogSeoTitles: Record<string, string> = {
  // French
  '5-signes-pellicule-solaire': "5 signes qu'il faut une pellicule solaire",
  '7-erreurs-courantes-en-choisissant-une-pellicule-pour-fenetres': '7 erreurs à éviter : choisir une pellicule',
  '8-questions-a-poser-a-un-installateur-de-pellicule': '8 questions à poser à un installateur',
  'checklist-avant-de-poser-une-pellicule-sur-vos-fenetres': 'Checklist avant de poser une pellicule',
  'comment-choisir-sa-pellicule-pour-fenetres-5-questions': 'Choisir sa pellicule de fenêtre : 5 questions',
  'cout-installation-pellicule-solaire-quebec': "Coût d'une pellicule solaire au Québec",
  'fenetres-neuves-quand-poser-une-pellicule': 'Fenêtres neuves : quand poser une pellicule',
  'journee-dinstallation-ce-qui-se-passe-chez-vous': 'Installation de pellicule : le déroulement',
  'lire-la-fiche-technique-dune-pellicule-pour-fenetres': 'Fiche technique de pellicule : VLT, TSER, UV',
  'nettoyer-ses-vitres-avec-pellicule-guide-pratique': 'Nettoyer des vitres avec pellicule : guide',
  'orientation-des-fenetres-nord-sud-est-ouest-et-pellicule': 'Orientation des fenêtres et pellicule solaire',
  'pellicule-anti-uv-proteger-meubles': 'Pellicule anti-UV : protéger vos planchers',
  'pellicule-decorative-givree-bureau': 'Pellicule décorative givrée pour bureau',
  'pellicule-fenetres-climatisation-ce-quil-faut-savoir': 'Pellicule de fenêtre et climatisation',
  'pellicule-intimite-salle-de-bain-guide': "Pellicule intimité salle de bain : givrée ou miroir ?",
  'pellicule-pour-fenetres-et-hiver-quebecois': 'Pellicule pour fenêtres et hiver québécois',
  'pellicule-securite-renforcer-fenetres': 'Pellicule de sécurité : renforcer ses fenêtres',
  'pellicule-solaire-vs-rideaux': 'Pellicule solaire ou rideaux : contre la chaleur',
  'planifier-une-installation-de-pellicule-dans-un-immeuble-commercial': 'Pellicule en immeuble commercial : planifier',
  'preparer-sa-maison-pour-lete-pellicule-fenetres': "Chaleur d'été par les fenêtres : se préparer",
  'preparer-son-estimation-pellicule-fenetres': 'Préparer son estimation de pellicule',
  // English
  '3m-vs-tekton-window-film-differences': '3M vs Tekton window film: differences',
  'bathroom-privacy-window-film-guide': 'Bathroom Privacy Window Film: Frosted vs. One-Way Guide',
  'checklist-before-applying-window-film': 'Window film checklist: 10 things to check',
  'frosted-decorative-film-modernize-office': 'Frosted decorative film for your office',
  'house-window-tint-vs-curtains': 'House window tint vs curtains for heat',
  'how-to-choose-window-film-5-questions': 'How to choose window film: 5 questions',
  'how-to-read-a-window-film-spec-sheet': 'Window film spec sheet: VLT, TSER, UV',
  'installation-day-what-happens-at-your-place': 'Window film installation day: step by step',
  'new-windows-when-to-apply-window-film': 'New windows: when to apply window film',
  'planning-a-window-film-installation-in-a-commercial-building': 'Commercial window film: planning installation',
  'prepare-your-home-for-summer-window-film': 'Prepare your home for summer: window film',
  'security-window-film-reinforce-windows': 'Security window film: reinforce your windows',
  'uv-window-film-protect-furniture': 'UV window film: protect furniture and floors',
  'window-orientation-north-south-east-west-and-film': 'Window orientation and window film',
};

/** Hand-written meta descriptions for guides that need one. Others use the guide's summary. */
export const guideSeoDescriptions: Record<string, Pair> = {
  solarium: {
    fr: "Solarium étouffant l'été ? Quelle pellicule solaire convient à une pièce vitrée, ses limites et ce que nous vérifions d'abord. Estimation gratuite.",
    en: 'Sunroom unbearable in summer? Which solar window film suits a glass room, what it can and cannot do, and what we check first. Free estimate.',
  },
};
