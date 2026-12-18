import type { InfoContent } from './types';

const photo = (name: string, alt: string, width = 1600, height = 901) => ({ src: `/images/projet-pierrefonds-${name}.webp`, alt, width, height });

const projectFr = {
  heading: 'Un de nos projets à Pierrefonds',
  text: 'La cuisine et salle à manger rénovée de ce client était trop chaude pour être utilisée et faisait face aux voisins. Nous avons posé la pellicule Tekton Visio 25.',
  link: { href: '/projets/salle-a-manger-pierrefonds/', label: 'Voir le projet complet' },
  photos: [
    photo('portes-patio-exterieur', 'Arrière d’une maison à Pierrefonds avec deux portes-patio à cadres noirs, vu de l’extérieur'),
    photo('portes-patio-interieur', 'Vue sur la cour à travers les deux portes-patio, depuis l’intérieur de la maison'),
    photo('fenetre-haute', 'Fenêtre haute dont le verre reflète le ciel et la cour, vue de l’extérieur', 900, 1036),
  ],
};
const projectEn = {
  heading: 'One of our projects in Pierrefonds',
  text: 'This client’s renovated kitchen and dining room was too hot to use and faced the neighbours. We installed Tekton Visio 25 film.',
  link: { href: '/en/projects/pierrefonds-dining-room/', label: 'See the full project' },
  photos: [
    photo('portes-patio-exterieur', 'Back of a house in Pierrefonds with two black-framed patio doors, seen from outside'),
    photo('portes-patio-interieur', 'View of the yard through the two patio doors, from inside the house'),
    photo('fenetre-haute', 'Tall window whose glass reflects the sky and the yard, seen from outside', 900, 1036),
  ],
};

export const pierrefondsFr: InfoContent = {
  lang: 'fr', path: '/locations/pierrefonds/', alternatePath: '/en/locations/pierrefonds/',
  title: 'Pellicule pour fenêtres à Pierrefonds-Roxboro',
  description: 'Pellicule solaire, intimité, sécurité et décorative à Pierrefonds-Roxboro : split-levels, bungalows, condos et portes-patio. Estimation gratuite.',
  crumb: 'Pierrefonds-Roxboro', parent: { label: 'Régions', href: '/locations/' },
  h1: 'Pellicule pour fenêtres à Pierrefonds-Roxboro',
  serviceType: 'Installation de pellicule pour fenêtres', city: 'Pierrefonds-Roxboro',
  intro: [
    "Vida Vitres est établie à Pierrefonds. Quand vous nous appelez d'ici, nous venons en voisins : nous regardons vos fenêtres sur place, nous les mesurons et nous vous disons franchement ce qu'une pellicule peut régler, et ce qu'elle ne réglera pas.",
    "Pierrefonds-Roxboro est surtout résidentiel. L'arrondissement longe la rivière des Prairies et mêle des rues de maisons unifamiliales, des duplex et des immeubles en copropriété. Les demandes concernent souvent les mêmes endroits : la grande fenêtre du salon, la porte-patio, la salle de bain et les fenêtres du sous-sol.",
  ],
  sections: [
    { heading: 'Nos services à Pierrefonds', bullets: [
      '<a href="/services/pellicule-solaire/pierrefonds/">Pellicule solaire à Pierrefonds</a>',
      '<a href="/services/pellicule-intimite/pierrefonds/">Pellicule d’intimité à Pierrefonds</a>',
      '<a href="/services/pellicule-securite/pierrefonds/">Pellicule de sécurité à Pierrefonds</a>',
      '<a href="/services/pellicule-decorative/pierrefonds/">Pellicule décorative à Pierrefonds</a>',
    ] },
    { heading: 'Les habitations du secteur et leurs fenêtres', paragraphs: [
      "Le <strong>split-level</strong> (maison à paliers) est très présent dans les quartiers bâtis dans la deuxième moitié du 20e siècle. Ses paliers décalés donnent souvent un salon surélevé avec une large fenêtre en façade, et une salle familiale à demi enterrée dont les fenêtres sont à la hauteur du trottoir ou du terrain.",
      "Le <strong>bungalow</strong> réunit les pièces principales au même niveau. Les chambres et la salle de bain donnent directement sur la rue ou sur la cour du voisin, et le sous-sol aménagé dépend de petites fenêtres basses pour sa lumière.",
      "Les <strong>condos et immeubles en copropriété</strong> ont de grandes portes vitrées vers le balcon et moins d'options extérieures : la déclaration de copropriété peut limiter les auvents ou les volets, alors qu'une pellicule posée à l'intérieur change peu l'apparence du bâtiment. Vérifiez tout de même les règles de votre syndicat avant la pose.",
      "Enfin, beaucoup de propriétés ont une <strong>grande porte-patio</strong> ou un <strong>solarium</strong> à l'arrière. Ce sont souvent les pièces les plus agréables au printemps et les plus difficiles à occuper en juillet.",
    ] },
    { heading: 'Les problèmes les plus courants', paragraphs: [
      "<strong>Le soleil de l'ouest.</strong> En été, le soleil descend lentement du côté ouest et entre presque à l'horizontale en fin de journée. Les stores le bloquent, mais ils coupent aussi la vue et la lumière. Une <a href=\"/services/pellicule-solaire/\">pellicule solaire</a> réfléchit ou absorbe une partie de cette chaleur avant qu'elle n'envahisse la pièce, et réduit l'éblouissement sur les écrans.",
      "<strong>L'intimité côté rue.</strong> Une fenêtre de salon surélevée ou une porte d'entrée avec panneaux vitrés laisse voir beaucoup de la maison. Selon la pièce, une <a href=\"/services/pellicule-intimite/\">pellicule d'intimité</a> réfléchissante protège le jour en gardant la vue, et une pellicule givrée protège jour et soir en diffusant la lumière.",
      "<strong>Les fenêtres de sous-sol.</strong> Au ras du sol, elles sont faciles à regarder et vulnérables. Le givré règle l'intimité sans trop assombrir une pièce qui manque déjà de lumière. La <a href=\"/services/pellicule-securite/\">pellicule de sécurité</a> retient les fragments si le verre est frappé, ce qui ralentit une entrée forcée. Elle ne remplace ni une serrure, ni un système d'alarme, ni le verre exigé par le code.",
      "<strong>La décoloration.</strong> Les planchers de bois, les divans et les tapis près des grandes fenêtres pâlissent avec le temps. La plupart de nos pellicules solaires bloquent la grande majorité des rayons UV, l'une des causes de cette usure, avec la lumière visible et la chaleur.",
    ] },
    { heading: 'Quelle pellicule pour quelle pièce', bullets: [
      '<strong>Salon ouest ou sud-ouest :</strong> pellicule solaire, choisie selon la clarté que vous voulez conserver.',
      '<strong>Porte-patio :</strong> solaire contre la chaleur, ou sécurité si le verre est votre préoccupation. Certains produits combinent les deux.',
      "<strong>Salle de bain :</strong> givrée, parce qu'elle protège même le soir avec la lumière allumée.",
      '<strong>Sous-sol :</strong> givrée ou de sécurité.',
      '<strong>Solarium :</strong> solaire, après vérification du type de vitrage pour éviter un stress thermique.',
      '<strong>Portes intérieures et bureau à domicile :</strong> <a href="/services/pellicule-decorative/">pellicule décorative</a> pour séparer sans fermer.',
    ] },
    { heading: 'Comment se passe une visite', paragraphs: [
      "Nous commençons par regarder le vitrage : simple, double, scellé, avec ou sans enduit à faible émissivité. Cette vérification compte, car certaines pellicules foncées ne conviennent pas à certains vitrages. Nous notons l'orientation, les heures où la pièce pose problème et ce que vous voulez préserver, puis nous vous remettons un devis écrit. La pose se fait généralement de l'intérieur, sans travaux de construction.",
      "Nous installons aussi dans les villes voisines : <a href=\"/locations/pointe-claire/\">Pointe-Claire</a>, <a href=\"/locations/kirkland/\">Kirkland</a>, <a href=\"/locations/dollard-des-ormeaux/\">Dollard-des-Ormeaux</a> et <a href=\"/locations/beaconsfield/\">Beaconsfield</a>, ainsi qu'à Dorval. Voyez aussi notre page <a href=\"/locations/ouest-de-lile/\">Ouest-de-l'Île</a>.",
    ] },
  ],
  project: projectFr,
  faqs: [
    { question: 'Vous déplacez-vous gratuitement à Pierrefonds-Roxboro ?', answer: "Oui. L'évaluation à domicile est gratuite et sans engagement. Nous mesurons vos fenêtres, vérifions le type de vitrage et discutons de ce qui vous dérange : chaleur, regards, décoloration ou sécurité. Vous recevez ensuite un devis écrit avant toute installation, et vous décidez à votre rythme si vous voulez aller de l'avant." },
    { question: 'La pellicule va-t-elle assombrir mon salon ?', answer: "Pas nécessairement. Il existe des pellicules solaires très claires et d'autres plus teintées ou réfléchissantes. Plus le film est foncé ou miroir, plus il coupe la lumière et souvent l'éblouissement. Nous comparons des échantillons sur votre propre fenêtre pour que vous jugiez la différence avant de choisir." },
    { question: 'Peut-on poser une pellicule sur une porte-patio à double vitrage ?', answer: "Souvent oui, mais il faut le vérifier. Certaines pellicules absorbent beaucoup de chaleur et peuvent créer un stress thermique dans un vitrage scellé. Nous identifions le type de verre lors de la visite, puis nous recommandons un film compatible. Demandez aussi au fabricant de vos fenêtres si sa garantie impose des conditions." },
  ],
};

export const pierrefondsEn: InfoContent = {
  lang: 'en', path: '/en/locations/pierrefonds/', alternatePath: '/locations/pierrefonds/',
  title: 'Window Film in Pierrefonds-Roxboro | Vida Vitres',
  description: 'Solar, privacy, security and decorative window film in Pierrefonds-Roxboro for split-levels, bungalows, condos and patio doors. Free estimate.',
  crumb: 'Pierrefonds-Roxboro', parent: { label: 'Areas', href: '/en/locations/' },
  h1: 'Window film in Pierrefonds-Roxboro',
  serviceType: 'Window film installation', city: 'Pierrefonds-Roxboro',
  intro: [
    'Vida Vitres is based in Pierrefonds. When you call from here, you are calling neighbours: we look at your windows in person, measure them, and tell you plainly what film can fix and what it cannot.',
    'Pierrefonds-Roxboro is mostly residential. The borough runs along the Rivière des Prairies and mixes streets of single-family homes with duplexes and condo buildings. Requests tend to come back to the same spots: the big living room window, the patio door, the bathroom and the basement windows.',
  ],
  sections: [
    { heading: 'Our services in Pierrefonds', bullets: [
      '<a href="/en/services/heat-control-window-film/pierrefonds/">Heat control film in Pierrefonds</a>',
      '<a href="/en/services/privacy-window-film/pierrefonds/">Privacy film in Pierrefonds</a>',
      '<a href="/en/services/security-window-film/pierrefonds/">Security film in Pierrefonds</a>',
      '<a href="/en/services/decorative-window-film/pierrefonds/">Decorative film in Pierrefonds</a>',
    ] },
    { heading: 'Homes in the area and their windows', paragraphs: [
      'The <strong>split-level</strong> is common in neighbourhoods built in the second half of the 20th century. Its staggered floors often give a raised living room with a wide front window, and a half-buried family room whose windows sit at sidewalk or ground height.',
      "The <strong>bungalow</strong> keeps the main rooms on one floor. Bedrooms and the bathroom look straight onto the street or a neighbour's yard, and a finished basement relies on small, low windows for daylight.",
      "<strong>Condos</strong> have large glass doors to the balcony and fewer outdoor options: the declaration of co-ownership may limit awnings or shutters, while film applied indoors changes the look of the building very little. Check your syndicate's rules before installation all the same.",
      'Many properties also have a <strong>large patio door</strong> or a <strong>sunroom</strong> at the back. These are often the nicest rooms in spring and the hardest to use in July.',
    ] },
    { heading: 'The most common problems', paragraphs: [
      '<strong>West sun.</strong> In summer the sun sinks slowly in the west and comes in almost level late in the day. Blinds stop it, but they also take away the view and the light. <a href="/en/services/heat-control-window-film/">Heat control film</a> reflects or absorbs part of that heat before it fills the room, and cuts glare on screens.',
      '<strong>Privacy from the street.</strong> A raised living room window or an entrance with glass side panels shows a lot of the house. Depending on the room, a reflective <a href="/en/services/privacy-window-film/">privacy film</a> protects by day while keeping your view, and frosted film protects day and night by diffusing light.',
      '<strong>Basement windows.</strong> At ground level they are easy to look into and exposed. Frosted film solves privacy without taking much light from a room that is already short of it. <a href="/en/services/security-window-film/">Security film</a> holds the fragments together if the glass is struck, which slows a forced entry. It does not replace a lock, an alarm system or glazing required by the building code.',
      '<strong>Fading.</strong> Hardwood floors, sofas and rugs near large windows lose colour over time. Most of our solar films block the large majority of UV rays, one cause of that wear along with visible light and heat.',
    ] },
    { heading: 'Which film for which room', bullets: [
      '<strong>West or southwest living room:</strong> solar film, chosen for how clear you want it to stay.',
      '<strong>Patio door:</strong> solar against heat, or security if the glass itself worries you. Some products do both.',
      '<strong>Bathroom:</strong> frosted, because it protects even at night with the light on.',
      '<strong>Basement:</strong> frosted or security.',
      '<strong>Sunroom:</strong> solar, after checking the glazing to avoid thermal stress.',
      '<strong>Interior doors and home office:</strong> <a href="/en/services/decorative-window-film/">decorative film</a> to separate without closing off.',
    ] },
    { heading: 'What happens during a visit', paragraphs: [
      'We start with the glass: single, double, sealed unit, with or without a low-emissivity coating. This check matters, because some darker films do not suit some glazing. We note which way the window faces, when the room becomes a problem and what you want to keep, then give you a written quote. Installation is usually done from inside, with no construction work.',
      'We also install in the neighbouring cities: <a href="/en/locations/pointe-claire/">Pointe-Claire</a>, <a href="/en/locations/kirkland/">Kirkland</a>, <a href="/en/locations/dollard-des-ormeaux/">Dollard-des-Ormeaux</a> and <a href="/en/locations/beaconsfield/">Beaconsfield</a>, as well as Dorval. See also our <a href="/en/locations/west-island/">West Island</a> page.',
    ] },
  ],
  project: projectEn,
  faqs: [
    { question: 'Do you come to Pierrefonds-Roxboro for free?', answer: 'Yes. The in-home assessment is free and comes with no obligation. We measure your windows, check the type of glass and talk through what bothers you, whether it is heat, people looking in, fading or security. You then receive a written quote before any installation and decide in your own time whether to go ahead.' },
    { question: 'Will the film make my living room darker?', answer: 'Not necessarily. Some solar films are very clear and others are more tinted or reflective. The darker or more mirrored the film, the more light it removes, and often the more glare. We compare samples on your own window so you can judge the difference with your eyes before choosing anything.' },
    { question: 'Can film go on a double-glazed patio door?', answer: 'Often yes, but it has to be checked. Some films absorb a lot of heat and can cause thermal stress in a sealed unit. We identify the glass during the visit and recommend a compatible film. It is also worth asking your window manufacturer whether their warranty sets conditions on applying film.' },
  ],
};

export const westIslandFr: InfoContent = {
  lang: 'fr', path: '/locations/ouest-de-lile/', alternatePath: '/en/locations/west-island/',
  title: "Pellicule pour fenêtres dans l'Ouest-de-l'Île",
  description: "Pellicule pour fenêtres dans l'Ouest-de-l'Île : chaleur, intimité, sécurité et décor pour maisons, condos, bureaux et commerces. Estimation gratuite.",
  crumb: "Ouest-de-l'Île", parent: { label: 'Régions', href: '/locations/' },
  h1: "Pellicule pour fenêtres dans l'Ouest-de-l'Île",
  serviceType: 'Installation de pellicule pour fenêtres',
  intro: [
    "De Pierrefonds, où nous sommes établis, à Beaconsfield, nous couvrons l'Ouest-de-l'Île. Le secteur est bordé par le lac Saint-Louis au sud et par la rivière des Prairies et le lac des Deux Montagnes au nord : les grandes fenêtres tournées vers l'eau ou vers la cour y font partie du plaisir d'habiter, et aussi des tracas d'été.",
    "Cette page présente ce que nous regardons dans la région, du split-level familial au local commercial, et vous mène vers les pages de chaque ville.",
  ],
  placeholders: ["photos de projets dans l'Ouest-de-l'Île", 'un exemple de projet local réel (ville, problème, pellicule posée, résultat)'],
  sections: [
    { heading: "Des maisons très différentes d'une rue à l'autre", paragraphs: [
      "L'Ouest-de-l'Île regroupe des <strong>bungalows</strong> et des <strong>split-levels</strong> sur des terrains arborés, des maisons à deux étages plus récentes, des maisons de ville et des <strong>immeubles en copropriété</strong>, en plus de maisons anciennes près des cœurs de village. Le vitrage varie autant que les maisons : fenêtres d'origine dans l'une, unités scellées neuves dans la suivante. C'est pourquoi nous vérifions le verre avant de recommander un film.",
      "Les <strong>portes-patio larges</strong>, les portes françaises et les <strong>solariums</strong> sont fréquents à l'arrière des maisons. Ils apportent beaucoup de lumière et, orientés au sud ou à l'ouest, beaucoup de chaleur.",
    ] },
    { heading: 'Ce qui revient le plus souvent', paragraphs: [
      "<strong>La chaleur en fin de journée.</strong> Un salon ou une cuisine face à l'ouest reçoit le soleil au moment où la maison est déjà chaude. Une <a href=\"/services/pellicule-solaire/\">pellicule solaire</a> réduit la part de chaleur qui traverse le verre. Près de l'eau, la réflexion sur la surface du lac peut aussi accentuer l'éblouissement.",
      "<strong>L'intimité.</strong> Les arbres protègent en été, beaucoup moins en novembre. Sur les façades donnant sur la rue ou entre maisons de ville, une <a href=\"/services/pellicule-intimite/\">pellicule d'intimité</a> givrée ou réfléchissante remplace souvent des rideaux toujours fermés.",
      "<strong>La sécurité au rez-de-chaussée et au sous-sol.</strong> Une <a href=\"/services/pellicule-securite/\">pellicule de sécurité</a> retient le verre brisé en place et complète les serrures et le système d'alarme sans les remplacer. Elle est aussi utilisée sur les vitrines.",
      "<strong>Les bureaux et les commerces.</strong> Cliniques, bureaux professionnels et boutiques le long des grandes artères ajoutent des bandes givrées aux cloisons, des logos découpés ou un contrôle solaire près des postes de travail. Voyez la <a href=\"/services/pellicule-decorative/\">pellicule décorative</a> et notre page <a href=\"/services/pellicule-commerciale/\">pellicule commerciale</a>.",
    ] },
    { heading: "Choisir selon l'orientation", bullets: [
      '<strong>Ouest et sud-ouest :</strong> la priorité pour le contrôle solaire, surtout en juillet et en août.',
      "<strong>Sud :</strong> utile si la pièce surchauffe ou si les planchers pâlissent. En hiver, un film solaire réduit aussi une partie du gain de chaleur gratuit : c'est à peser.",
      "<strong>Est :</strong> surtout l'éblouissement du matin, dans une cuisine ou un bureau à domicile.",
      "<strong>Nord :</strong> la chaleur directe est faible; on y pose plutôt un film d'intimité, de sécurité ou décoratif.",
    ] },
    { heading: 'Condos, sous-sols et solariums', paragraphs: [
      "En <strong>copropriété</strong>, l'apparence du bâtiment est souvent encadrée. Avant de choisir un film réfléchissant, vérifiez la déclaration de copropriété ou demandez l'accord du syndicat. Un film clair posé à l'intérieur change peu la façade et peut faciliter cette approbation; nous pouvons fournir des échantillons à présenter.",
      "Les <strong>sous-sols aménagés</strong> servent de salle familiale, de bureau ou de chambre. Les fenêtres au ras du terrain gagnent à être givrées pour l'intimité, ou renforcées pour la sécurité, sans sacrifier la clarté. Si la pièce sert de chambre, la fenêtre doit demeurer facile à ouvrir en cas d'urgence : la pellicule ne doit jamais gêner son mécanisme.",
      "Les <strong>solariums</strong> demandent plus de prudence. Ils sont vitrés sur plusieurs côtés et parfois au plafond, avec des verres qui ne supportent pas tous un film absorbant. Nous identifions chaque vitrage avant de proposer une solution, et nous vous disons clairement si la pellicule seule ne suffira pas à rendre la pièce confortable.",
    ] },
    { heading: "Nos villes dans l'Ouest-de-l'Île", paragraphs: [
      "Choisissez votre ville : <a href=\"/locations/pierrefonds/\">Pierrefonds-Roxboro</a>, <a href=\"/locations/pointe-claire/\">Pointe-Claire</a>, <a href=\"/locations/kirkland/\">Kirkland</a>, <a href=\"/locations/dollard-des-ormeaux/\">Dollard-des-Ormeaux</a> et <a href=\"/locations/beaconsfield/\">Beaconsfield</a>. Nous nous déplaçons aussi à Dorval et dans les environs.",
      "La visite est gratuite. Nous mesurons, nous identifions le vitrage, nous comparons des échantillons sur vos fenêtres et nous vous remettons un devis écrit. La pose se fait généralement de l'intérieur, sans travaux.",
    ] },
  ],
  project: projectFr,
  faqs: [
    { question: "Quelles villes de l'Ouest-de-l'Île desservez-vous ?", answer: "Nous desservons notamment Pierrefonds-Roxboro, Pointe-Claire, Kirkland, Dollard-des-Ormeaux, Beaconsfield et Dorval. Si votre adresse se trouve ailleurs dans l'Ouest-de-l'Île, communiquez avec nous : nous confirmons rapidement si nous pouvons nous déplacer. L'évaluation à domicile et le devis écrit sont gratuits et sans engagement." },
    { question: 'La pellicule est-elle utile en hiver ?', answer: "Elle sert surtout l'été, mais elle agit toute l'année sur les rayons UV, l'intimité et la tenue du verre en cas de bris. Un film solaire réduit aussi une partie de la chaleur que le soleil d'hiver apporte. Sur une façade sud très ensoleillée, nous comparons les deux effets avec vous avant de recommander." },
    { question: "Combien de temps prend l'installation ?", answer: "La plupart des projets résidentiels se font en une seule journée, parfois en quelques heures pour deux ou trois fenêtres. La durée dépend du nombre de vitres, de leur taille et de l'accès. La pellicule demande ensuite un temps de séchage pendant lequel de légères traces ou de petites poches d'eau peuvent rester visibles." },
  ],
};

export const westIslandEn: InfoContent = {
  lang: 'en', path: '/en/locations/west-island/', alternatePath: '/locations/ouest-de-lile/',
  title: 'West Island Window Film Installation | Vida Vitres',
  description: 'Window film across the West Island: heat, privacy, security and decor for homes, condos, offices and storefronts. Free on-site estimate.',
  crumb: 'West Island', parent: { label: 'Areas', href: '/en/locations/' },
  h1: 'Window film across the West Island',
  serviceType: 'Window film installation',
  intro: [
    'From Pierrefonds, where we are based, to Beaconsfield, we cover the West Island. The area is bounded by Lac Saint-Louis to the south and by the Rivière des Prairies and Lac des Deux Montagnes to the north, so large windows facing the water or the yard are part of the pleasure of living here, and part of the summer trouble.',
    'This page covers what we look at in the area, from the family split-level to the commercial unit, and leads you to the page for your city.',
  ],
  placeholders: ["photos de projets dans l'Ouest-de-l'Île", 'un exemple de projet local réel (ville, problème, pellicule posée, résultat)'],
  sections: [
    { heading: 'Very different homes from one street to the next', paragraphs: [
      'The West Island combines <strong>bungalows</strong> and <strong>split-levels</strong> on treed lots, newer two-storey houses, townhouses and <strong>condo buildings</strong>, plus older homes near the village centres. The glazing varies as much as the houses: original windows in one, new sealed units next door. That is why we check the glass before recommending a film.',
      '<strong>Wide patio doors</strong>, French doors and <strong>sunrooms</strong> are common at the back. They bring a lot of light and, facing south or west, a lot of heat.',
    ] },
    { heading: 'What comes up most often', paragraphs: [
      '<strong>Late-day heat.</strong> A west-facing living room or kitchen gets the sun when the house is already warm. <a href="/en/services/heat-control-window-film/">Heat control film</a> reduces the share of heat that passes through the glass. Near the water, reflection off the lake can add to glare as well.',
      '<strong>Privacy.</strong> Trees screen you in summer, much less in November. On street-facing walls, or between townhouses, a frosted or reflective <a href="/en/services/privacy-window-film/">privacy film</a> often replaces curtains that are always closed.',
      '<strong>Ground floor and basement security.</strong> <a href="/en/services/security-window-film/">Security film</a> holds broken glass in place and complements locks and alarms without replacing them. It is also used on storefronts.',
      '<strong>Offices and shops.</strong> Clinics, professional offices and stores along the main roads add frosted bands to partitions, cut logos, or solar control near desks. See <a href="/en/services/decorative-window-film/">decorative film</a> and our <a href="/en/services/commercial-window-film/">commercial window film</a> page.',
    ] },
    { heading: 'Choosing by orientation', bullets: [
      '<strong>West and southwest:</strong> the priority for solar control, especially in July and August.',
      '<strong>South:</strong> worthwhile if the room overheats or floors are fading. In winter, solar film also removes part of the free heat gain, which is worth weighing.',
      '<strong>East:</strong> mostly morning glare in a kitchen or home office.',
      '<strong>North:</strong> little direct heat; this is where privacy, security or decorative film makes more sense.',
    ] },
    { heading: 'Condos, basements and sunrooms', paragraphs: [
      'In a <strong>condo</strong>, the look of the building is often regulated. Before choosing a reflective film, check the declaration of co-ownership or ask your syndicate. A clear film applied indoors changes the facade very little and can make that approval easier; we can provide samples to present.',
      '<strong>Finished basements</strong> serve as family room, office or bedroom. Windows at ground level benefit from frosting for privacy, or reinforcement for security, without giving up brightness. If the room is a bedroom, the window must stay easy to open in an emergency: film should never interfere with its mechanism.',
      '<strong>Sunrooms</strong> call for more care. They are glazed on several sides and sometimes overhead, with glass that does not always tolerate an absorbing film. We identify each pane before proposing a solution, and we tell you plainly if film alone will not make the room comfortable.',
    ] },
    { heading: 'Our West Island cities', paragraphs: [
      'Pick your city: <a href="/en/locations/pierrefonds/">Pierrefonds-Roxboro</a>, <a href="/en/locations/pointe-claire/">Pointe-Claire</a>, <a href="/en/locations/kirkland/">Kirkland</a>, <a href="/en/locations/dollard-des-ormeaux/">Dollard-des-Ormeaux</a> and <a href="/en/locations/beaconsfield/">Beaconsfield</a>. We also travel to Dorval and the surrounding area.',
      'The visit is free. We measure, identify the glazing, compare samples on your own windows and give you a written quote. Installation is usually done from inside, with no construction.',
    ] },
  ],
  project: projectEn,
  faqs: [
    { question: 'Which West Island cities do you serve?', answer: 'We serve Pierrefonds-Roxboro, Pointe-Claire, Kirkland, Dollard-des-Ormeaux, Beaconsfield and Dorval, among others. If your address is elsewhere on the West Island, get in touch and we will quickly confirm whether we can come. The in-home assessment and the written quote are free and carry no obligation.' },
    { question: 'Is window film useful in winter?', answer: 'It matters most in summer, but it works all year on UV rays, privacy and holding glass together if it breaks. Solar film also reduces some of the warmth that winter sun provides. On a very sunny south wall, we go over both effects with you before making any recommendation.' },
    { question: 'How long does installation take?', answer: 'Most residential projects are completed in a single day, sometimes in a few hours for two or three windows. It depends on the number of panes, their size and access. The film then needs drying time, during which slight haze or small water pockets can remain visible before they disappear.' },
  ],
};
