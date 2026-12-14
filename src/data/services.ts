export interface FAQ {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  icon: string;
  hue: number;
  heroTitle: string;
  heroDescription: string;
  cardDescription: string;
  photoCaption: string;
  photo?: string;
  heroPhoto?: string;
  heroPhotoCaption?: string;
  benefits: { title: string; description: string }[];
  tags: string;
  useCases?: string[];
  useCasesIntro?: string;
  faqs: FAQ[];
  metaTitle: string;
  metaDescription: string;
}

export const services: Service[] = [
  {
    slug: 'pellicule-solaire',
    name: 'Pellicule Solaire',
    shortName: 'solaire',
    tagline: "Confort & efficacité énergétique",
    icon: '☀️',
    hue: 230,
    heroTitle: 'Pellicule solaire pour fenêtres à Montréal',
    heroDescription:
      "Si votre salon orienté ouest devient invivable à 16h en été, c'est pas normal de vivre avec ça année après année. La pellicule solaire bloque jusqu'à 99% des UV et coupe la chaleur avant qu'elle n'entre — sans assombrir la pièce ni changer une seule fenêtre.",
    metaTitle: 'Pellicule Solaire pour Fenêtres | Réduction de Chaleur & UV | Vida Vitres',
    metaDescription:
      "Installation de pellicule solaire pour fenêtres résidentielles et commerciales. Bloque jusqu'à 99% des UV, réduit la chaleur et l'éblouissement. Estimation gratuite à Montréal.",
    cardDescription:
      "La pellicule solaire réduit la chaleur, l'éblouissement et bloque jusqu'à 99% des rayons UV nuisibles, tout en laissant entrer la lumière naturelle.",
    photoCaption: 'Salon avec fenêtres panoramiques et pellicule solaire, vue sur Montréal au coucher du soleil',
    photo: '/images/fenetres-panoramiques-condo-montreal-pellicule-solaire.webp',
    heroPhoto: '/images/installation-pellicule-solaire-vue-montreal.jpg',
    heroPhotoCaption: 'Installation de pellicule solaire sur grande fenêtre avec vue sur Montréal',
    benefits: [
      { title: 'Réduction de chaleur', description: "Jusqu'à 80% de rejet de chaleur solaire, pour un intérieur plus frais en été." },
      { title: 'Protection UV', description: "Bloque jusqu'à 99% des rayons UV, protégeant planchers, meubles et tissus contre la décoloration." },
      { title: "Réduction d'éblouissement", description: 'Regardez vos écrans et profitez de vos pièces sans plisser les yeux.' },
      { title: "Économies d'énergie", description: "Moins de charge sur la climatisation, des factures d'énergie allégées." },
    ],
    tags: 'Maisons · Condos · Bureaux · Commerces',
    useCases: ['Maisons unifamiliales', 'Condominiums', 'Vérandas & solariums', 'Bureaux & commerces', 'Cliniques médicales', 'Immeubles professionnels'],
    useCasesIntro:
      "On le voit sur presque chaque appel : une pièce orientée sud ou ouest que la famille a fini par abandonner l'après-midi, ou un bureau où personne ne veut s'asseoir près de la fenêtre. La pellicule s'applique sur la plupart des vitrages, simples ou doubles, et redonne l'usage de ces espaces — souvent le jour même de l'installation.",
    faqs: [
      { question: 'La pellicule solaire assombrit-elle la pièce ?', answer: 'Non, pas dans la plupart des cas. Nos pellicules solaires courantes laissent passer une bonne part de la lumière visible, souvent 60 à 70 %, tout en réduisant la chaleur et les UV. Les films plus foncés ou réfléchissants en coupent davantage. Nous comparons des échantillons sur votre fenêtre avant votre choix.' },
      { question: "Combien coûte l'installation de pellicule solaire ?", answer: "Le coût dépend surtout de la surface vitrée, du film choisi, de l'accès aux fenêtres et de leur nombre. Nous mesurons sur place et vous remettons un devis écrit, gratuit et sans engagement. Ainsi, vous connaissez le prix exact de votre projet avant de prendre la moindre décision." },
      { question: 'Quelle est la durée de vie de la pellicule solaire ?', answer: "Nos pellicules Tekton Performance Films sont conçues pour durer de nombreuses années sans jaunir ni se décoller. La durée réelle dépend du produit, de l'exposition au soleil, du type de vitrage et de l'entretien. La garantie du fabricant applicable à votre film est précisée avec votre devis." },
    ],
  },
  {
    slug: 'pellicule-intimite',
    name: "Pellicule d'Intimité",
    shortName: 'intimité',
    tagline: 'Discrétion & confort',
    icon: '🌫️',
    hue: 280,
    heroTitle: "Pellicule d'Intimité pour fenêtres à Montréal",
    heroDescription:
      "Une salle de bain sans rideau, une porte d'entrée vitrée qui donne en plein sur le trottoir, un rez-de-jardin où on hésite à laisser la lumière allumée le soir — la pellicule d'intimité règle ça sans bloquer la lumière du jour ni transformer votre maison en bunker.",
    metaTitle: "Pellicule d'Intimité pour Fenêtres | Discrétion & confort | Vida Vitres",
    metaDescription:
      "Installation de pellicule d'intimité pour fenêtres résidentielles et commerciales à Montréal. Crée des espaces privés sans sacrifier la lumière naturelle — idéale pour salles de bain, portes d'entrée et fenêtres donnant sur la rue. Estimation gratuite.",
    cardDescription:
      "La pellicule d'intimité crée des espaces privés sans sacrifier la lumière naturelle — idéale pour salles de bain, portes d'entrée et fenêtres donnant sur la rue.",
    photoCaption: "Façade commerciale avec pellicule d'intimité réfléchissante à Montréal",
    photo: '/images/pellicule-intimite-fenetre-reflechissante-immeuble-montreal.jpg',
    heroPhoto: '/images/pellicule-intimite-fenetre-reflechissante-immeuble-montreal.jpg',
    heroPhotoCaption: "Immeuble commercial avec pellicule d'intimité réfléchissante à Montréal",
    benefits: [
      { title: 'Intimité totale', description: "Empêche la vue depuis l'extérieur, de jour comme le soir." },
      { title: 'Lumière préservée', description: 'Un fini dépoli qui garde vos pièces lumineuses.' },
      { title: 'Moins de rideaux', description: 'Réduit le besoin de stores ou de rideaux fermés.' },
      { title: "Résistance à l'humidité", description: 'Parfaite pour les salles de bain et sous-sols.' },
    ],
    tags: 'Salles de bain · Portes d\'entrée · Bureaux à domicile',
    faqs: [
      { question: 'La pellicule d\'intimité bloque-t-elle toute la lumière ?', answer: "Non. Un film givré diffuse la lumière naturelle tout en empêchant la vue directe, et un film réfléchissant limite la vue le jour en gardant votre vue vers l'extérieur. La pièce reste claire dans les deux cas, avec une légère différence selon le produit choisi, que nous montrons sur place." },
      { question: 'Peut-on voir à travers le soir, lumière allumée ?', answer: "Avec un film givré, non : on devine au plus une silhouette floue. Avec un film réfléchissant, oui : le soir, lumière allumée, l'effet miroir s'inverse et l'intérieur devient visible. Pour une salle de bain ou une chambre, choisissez le givré, ou ajoutez un store ou un rideau pour la soirée." },
      { question: "S'installe-t-elle sur les portes vitrées ?", answer: "Oui, c'est une application très courante sur les portes d'entrée, les vitres latérales, les portes-patio et les portes intérieures. La pellicule est coupée à la dimension de chaque panneau et posée sur la face intérieure. Un verre lisse est nécessaire; certains carreaux très texturés ne permettent pas une bonne adhérence." },
    ],
  },
  {
    slug: 'pellicule-securite',
    name: 'Pellicule de Sécurité',
    shortName: 'sécurité',
    tagline: 'Protection & tranquillité d’esprit',
    icon: '🛡️',
    hue: 20,
    heroTitle: 'Pellicule de Sécurité pour fenêtres à Montréal',
    heroDescription:
      "Remplacer toutes vos fenêtres par du verre trempé pour dormir tranquille, c'est ni réaliste ni nécessaire. La pellicule de sécurité renforce le verre que vous avez déjà — elle tient les fragments ensemble lors d'un choc et ralentit pas mal une tentative d'entrée par la force.",
    metaTitle: 'Pellicule de Sécurité pour Fenêtres | Protection & tranquillité d’esprit | Vida Vitres',
    metaDescription:
      "Installation de pellicule de sécurité pour fenêtres résidentielles et commerciales à Montréal. Renforce le vitrage existant contre les chocs, le bris et les tentatives d'effraction, sans remplacer vos fenêtres. Estimation gratuite.",
    cardDescription:
      "La pellicule de sécurité renforce le vitrage existant contre les chocs, le bris et les tentatives d'effraction, sans remplacer vos fenêtres.",
    photoCaption: 'Vitrage fissuré par un impact mais maintenu en place par la pellicule de sécurité, Montréal',
    photo: '/images/pellicule-securite-vitre-fissuree-maintenue-montreal.jpg',
    heroPhoto: '/images/pellicule-securite-vitre-fissuree-maintenue-montreal.jpg',
    heroPhotoCaption: 'Vitre commerciale fissurée par un impact mais retenue en place grâce à la pellicule de sécurité',
    benefits: [
      { title: 'Résistance aux chocs', description: "Maintient les fragments de verre en place lors d'un bris." },
      { title: "Dissuasion d'effraction", description: "Ralentit l'accès, un frein efficace contre l'intrusion." },
      { title: 'Protection des occupants', description: 'Réduit les risques de blessure par éclats de verre.' },
      { title: 'Compatible partout', description: "S'applique sur portes, fenêtres et cloisons vitrées." },
    ],
    tags: 'Maisons · Commerces · Immeubles',
    faqs: [
      { question: 'La pellicule de sécurité remplace-t-elle le verre trempé ?', answer: "Non. Elle ne remplace pas le verre trempé ou feuilleté là où le code l'exige. Elle renforce le verre existant en retenant les fragments lors d'un impact, ce qui limite les éclats et ralentit une intrusion, à moindre coût qu'un remplacement complet du vitrage. Nous vérifions le verre en place avant la pose." },
      { question: 'Est-ce visible une fois installée ?', answer: "Très peu. Une pellicule de sécurité transparente est presque invisible sur du verre clair une fois le séchage terminé. On peut remarquer son bord de près, près du cadre. Il existe aussi des versions teintées qui ajoutent un contrôle solaire, mais celles-ci changent l'apparence de la vitre." },
      { question: 'Convient-elle aux commerces ?', answer: "Oui, elle est très utilisée sur les vitrines, les portes d'entrée et les cloisons commerciales. Elle retient le verre après un choc, ce qui protège clients et employés des éclats et évite une ouverture immédiate. Elle complète les systèmes d'alarme et les serrures, sans les remplacer ni rendre la vitre incassable." },
    ],
  },
  {
    slug: 'pellicule-decorative',
    name: 'Pellicule Décorative',
    shortName: 'décorative',
    tagline: 'Esthétique & branding',
    icon: '✨',
    hue: 150,
    heroTitle: 'Pellicule Décorative pour fenêtres à Montréal',
    heroDescription:
      "Une cloison de bureau en verre clair qui manque de caractère, une salle de conférence trop exposée, une porte d'entrée qu'on aimerait moderniser sans tout défaire — un fini givré sur mesure change le look d'un espace en une seule visite, à une fraction du coût d'une rénovation.",
    metaTitle: 'Pellicule Décorative pour Fenêtres | Esthétique & branding | Vida Vitres',
    metaDescription:
      'Installation de pellicule décorative pour fenêtres résidentielles et commerciales à Montréal. Modernise vos surfaces vitrées avec des finitions givrées élégantes, personnalisables pour bureaux et commerces. Estimation gratuite.',
    cardDescription:
      'La pellicule décorative modernise vos surfaces vitrées avec des finitions givrées élégantes, personnalisables pour bureaux et commerces.',
    photoCaption: 'Cloison de bureau avec pellicule décorative givrée en bande, Montréal',
    photo: '/images/pellicule-decorative-cloison-bureau-givree-montreal.jpg',
    heroPhoto: '/images/pellicule-decorative-cloison-bureau-givree-montreal.jpg',
    heroPhotoCaption: 'Cloison de bureau vitrée avec bande de pellicule décorative givrée à Montréal',
    benefits: [
      { title: 'Finitions sur mesure', description: 'Motifs givrés, bandes ou logos selon vos besoins.' },
      { title: 'Image de marque', description: 'Intégrez votre logo directement sur le verre.' },
      { title: 'Cloisons de bureau', description: 'Idéale pour délimiter des espaces sans les fermer.' },
      { title: 'Usage polyvalent', description: 'Résidentiel comme commercial.' },
    ],
    tags: 'Bureaux · Cliniques · Commerces · Salles de conf.',
    faqs: [
      { question: 'Peut-on ajouter un logo personnalisé ?', answer: 'Oui. Votre logo, des bandes ou un motif sont découpés sur mesure dans une pellicule givrée, puis posés sur la porte, la vitrine ou la cloison. Envoyez-nous le fichier du logo et les dimensions approximatives : nous confirmons la faisabilité et la taille avec vous avant la découpe.' },
      { question: 'Cette pellicule convient-elle aux résidences ?', answer: "Oui, elle est très populaire à la maison : salle de bain, porte d'entrée, vitres latérales, fenêtres de sous-sol et portes françaises. Elle donne un aspect de verre givré sans remplacer la vitre, laisse entrer la lumière et peut être retirée plus tard si votre décor change." },
      { question: 'Est-elle facile à entretenir ?', answer: "Oui. Un chiffon doux, de l'eau et un savon doux suffisent. Évitez les grattoirs, les poudres abrasives et les éponges rugueuses, qui peuvent rayer le film. Attendez la fin du séchage avant le premier nettoyage; nous vous indiquons le délai après la pose, car il varie selon la saison." },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
