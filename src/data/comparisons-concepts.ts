import type { Comparison } from './comparisonTypes';

/** Concept comparisons (film types, film vs alternatives, install methods). */
export const comparisonsConcepts: Comparison[] = [
  {
    key: 'reflechissante-ceramique',
    tags: ['chaleur', 'intimite', 'residentiel', 'commercial'],
    service: 'solaire',
    glossary: ['pellicule-reflechissante', 'pellicule-ceramique', 'reflexion', 'infrarouge'],
    products: ['silver-reflective', 'bronze-reflective', 'keramos'],
    guides: ['salon-sud', 'condo-vitre'],
    fr: {
      slug: 'pellicule-reflechissante-ou-ceramique',
      title: 'Pellicule réfléchissante ou céramique : laquelle choisir ?',
      short: "Les deux réduisent la chaleur du soleil, mais pas de la même façon ni avec le même rendu : l'une joue sur l'effet miroir, l'autre sur la discrétion.",
      intro:
        "Quand on veut réduire la chaleur d'une fenêtre, on tombe vite sur ces deux familles. Elles répondent au même besoin, mais changent l'apparence de la fenêtre de façon très différente.",
      aLabel: 'Réfléchissante',
      bLabel: 'Céramique',
      rows: [
        { criterion: 'Principe', a: "Une fine couche métallisée renvoie une partie de la lumière et de la chaleur.", b: "Des particules céramiques ciblent surtout l'infrarouge, la partie qui chauffe." },
        { criterion: 'Apparence de l’extérieur', a: "Aspect miroir (argenté ou bronze) bien visible.", b: "Très discrète : la vitre change peu d'apparence." },
        { criterion: 'Intimité de jour', a: "Bonne, grâce à l'effet miroir quand il fait plus clair dehors.", b: "Limitée : elle réfléchit peu la lumière." },
        { criterion: 'Intimité le soir', a: "Non : lumière allumée, on peut voir à l'intérieur.", b: "Non plus." },
        { criterion: 'Luminosité de la pièce', a: "Souvent plus basse.", b: "Peut rester élevée selon le film." },
        { criterion: 'Règles d’apparence (copropriété, immeuble)', a: "Peut nécessiter une autorisation.", b: "Passe plus facilement." },
      ],
      chooseA: [
        "Vous voulez un rejet de chaleur poussé ET de l'intimité de jour.",
        "L'aspect miroir de la façade n'est pas un problème.",
        "La fenêtre donne sur la rue ou un vis-à-vis.",
      ],
      chooseB: [
        "Vous voulez réduire la chaleur sans changer l'apparence de la fenêtre.",
        "Des règles d'apparence encadrent vos fenêtres.",
        "L'intimité n'est pas votre priorité.",
      ],
      verdict:
        "Si l'intimité de jour compte autant que la chaleur, un film réfléchissant est souvent le plus polyvalent. Si l'apparence est la priorité, le céramique est le plus discret. Le choix dépend aussi du vitrage, que nous vérifions sur place.",
      faq: [
        {
          question: 'Lequel rejette le plus de chaleur ?',
          answer: "Ça dépend des films précis comparés : on regarde le rejet d'énergie solaire totale (TSER) de chaque produit plutôt que la famille.",
        },
        {
          question: 'Les films céramiques sont-ils plus chers ?',
          answer: "Les prix varient selon le film, la surface et le vitrage : nous donnons une estimation gratuite après évaluation.",
        },
      ],
    },
    en: {
      slug: 'reflective-or-ceramic-window-film',
      title: 'Reflective or ceramic window film: which should I choose?',
      short: 'Both reduce solar heat, but not in the same way or with the same look: one relies on the mirror effect, the other on discretion.',
      intro:
        'When you want to reduce a window’s heat, you quickly run into these two families. They meet the same need, but change how the window looks very differently.',
      aLabel: 'Reflective',
      bLabel: 'Ceramic',
      rows: [
        { criterion: 'How it works', a: 'A thin metallised layer sends back part of the light and heat.', b: 'Ceramic particles mainly target infrared, the part that heats.' },
        { criterion: 'Look from outside', a: 'Clearly visible mirror look (silver or bronze).', b: 'Very discreet: the glass barely changes in appearance.' },
        { criterion: 'Daytime privacy', a: 'Good, thanks to the mirror effect when it is brighter outside.', b: 'Limited: it reflects little light.' },
        { criterion: 'Evening privacy', a: 'No: with the lights on, people can see in.', b: 'No either.' },
        { criterion: 'Room brightness', a: 'Often lower.', b: 'Can stay high depending on the film.' },
        { criterion: 'Appearance rules (condo, building)', a: 'May need approval.', b: 'Passes more easily.' },
      ],
      chooseA: [
        'You want strong heat rejection AND daytime privacy.',
        'The mirror look of the facade is not a problem.',
        'The window faces the street or neighbours.',
      ],
      chooseB: [
        'You want to reduce heat without changing how the window looks.',
        'Appearance rules regulate your windows.',
        'Privacy is not your priority.',
      ],
      verdict:
        'If daytime privacy matters as much as heat, reflective film is often the most versatile. If appearance is the priority, ceramic is the most discreet. The choice also depends on the glass, which we check on site.',
      faq: [
        {
          question: 'Which rejects more heat?',
          answer: 'It depends on the specific films being compared: we look at each product’s total solar energy rejected (TSER) rather than the family.',
        },
        {
          question: 'Are ceramic films more expensive?',
          answer: 'Prices vary with the film, the area and the glass: we give a free estimate after the assessment.',
        },
      ],
    },
  },
  {
    key: 'givre-reflechissant',
    tags: ['intimite', 'residentiel', 'commercial'],
    service: 'intimite',
    glossary: ['pellicule-givree', 'pellicule-reflechissante', 'effet-miroir'],
    products: ['frost', 'silver-reflective', 'nocturna'],
    guides: ['salle-de-bain', 'intimite-le-soir', 'coin-de-rue'],
    fr: {
      slug: 'film-givre-ou-reflechissant-intimite',
      title: 'Film givré ou réfléchissant : lequel pour l’intimité ?',
      short: "Le givré cache la vue jour et soir, au prix de la vue. Le réfléchissant garde la vue, mais seulement de jour. Voici comment choisir.",
      intro:
        "Pour l'intimité, deux approches très différentes : brouiller la vue, ou créer un effet miroir. Le bon choix dépend de la pièce et du moment où vous voulez être à l'abri des regards.",
      aLabel: 'Givré',
      bLabel: 'Réfléchissant',
      rows: [
        { criterion: 'Intimité le jour', a: "Oui.", b: "Oui, quand il fait plus clair dehors que dedans." },
        { criterion: 'Intimité le soir, lumière allumée', a: "Oui : elle ne dépend pas de l'éclairage.", b: "Non : l'effet s'inverse, on voit à l'intérieur." },
        { criterion: 'Vue vers l’extérieur', a: "Brouillée.", b: "Dégagée." },
        { criterion: 'Lumière naturelle', a: "Diffuse, douce.", b: "Selon le film, souvent plus basse." },
        { criterion: 'Chaleur du soleil', a: "Peu d'effet en général.", b: "Réduction notable." },
        { criterion: 'Usages typiques', a: "Salle de bain, entrée, cloisons.", b: "Salon sur rue, bureaux, façades exposées." },
      ],
      chooseA: [
        "L'intimité doit être constante, jour et soir.",
        "La vue vers l'extérieur n'est pas importante (salle de bain, porte).",
        "Vous voulez un look de verre gravé.",
      ],
      chooseB: [
        "Vous voulez garder la vue et ne vous protéger que le jour.",
        "La chaleur du soleil est aussi un problème.",
        "Vous gardez des rideaux pour le soir.",
      ],
      verdict:
        "Pour une salle de bain ou une chambre, nous recommandons le givré. Pour un salon sur rue où l'on tient à la vue, le réfléchissant, avec des rideaux le soir. On combine souvent les deux dans une même maison.",
      faq: [
        {
          question: 'Existe-t-il un film qui protège le soir sans perdre la vue ?',
          answer: "Non : un film transparent dépend de l'éclairage. Pour une intimité constante, il faut un film qui brouille la vue.",
        },
        {
          question: 'Peut-on mélanger les deux dans la même maison ?',
          answer: "Oui, c'est courant : givré pour la salle de bain, réfléchissant ou d'intimité pour le salon.",
        },
      ],
    },
    en: {
      slug: 'frosted-or-reflective-film-privacy',
      title: 'Frosted or reflective film: which for privacy?',
      short: 'Frosted film hides the view day and night, at the cost of the view. Reflective film keeps the view, but only in daytime. Here is how to choose.',
      intro:
        'For privacy there are two very different approaches: blur the view, or create a mirror effect. The right choice depends on the room and when you want to be out of sight.',
      aLabel: 'Frosted',
      bLabel: 'Reflective',
      rows: [
        { criterion: 'Daytime privacy', a: 'Yes.', b: 'Yes, when it is brighter outside than inside.' },
        { criterion: 'Evening privacy, lights on', a: 'Yes: it does not depend on lighting.', b: 'No: the effect reverses, people can see in.' },
        { criterion: 'View outside', a: 'Blurred.', b: 'Clear.' },
        { criterion: 'Natural light', a: 'Diffuse, soft.', b: 'Depending on the film, often lower.' },
        { criterion: 'Solar heat', a: 'Little effect in general.', b: 'Noticeable reduction.' },
        { criterion: 'Typical uses', a: 'Bathroom, entrance, partitions.', b: 'Street-facing living room, offices, exposed facades.' },
      ],
      chooseA: [
        'Privacy must be constant, day and evening.',
        'The view out is not important (bathroom, door).',
        'You want an etched-glass look.',
      ],
      chooseB: [
        'You want to keep the view and only be protected in daytime.',
        'Solar heat is also a problem.',
        'You keep curtains for the evening.',
      ],
      verdict:
        'For a bathroom or bedroom we recommend frosted. For a street-facing living room where the view matters, reflective, with curtains in the evening. Both are often combined in the same house.',
      faq: [
        {
          question: 'Is there a film that protects in the evening without losing the view?',
          answer: 'No: a transparent film depends on lighting. For constant privacy you need a film that blurs the view.',
        },
        {
          question: 'Can both be mixed in the same house?',
          answer: 'Yes, it is common: frosted for the bathroom, reflective or privacy film for the living room.',
        },
      ],
    },
  },
  {
    key: 'film-vs-toiles-exterieures',
    tags: ['chaleur', 'eblouissement', 'residentiel'],
    service: 'solaire',
    glossary: ['pellicule-solaire', 'tser', 'confort-thermique'],
    products: ['keramos', 'clarion'],
    guides: ['salon-sud', 'solarium'],
    fr: {
      slug: 'pellicule-ou-toiles-solaires-exterieures',
      title: 'Pellicule ou toiles solaires extérieures : que choisir contre la chaleur ?',
      short: "Les toiles et auvents bloquent le soleil avant la vitre ; la pellicule agit sur le verre lui-même. Voici leurs forces et leurs limites.",
      intro:
        "Pour empêcher le soleil de chauffer une pièce, on peut le bloquer avant la fenêtre ou réduire ce qui la traverse. Les deux approches se complètent parfois.",
      aLabel: 'Pellicule',
      bLabel: 'Toiles / auvent',
      rows: [
        { criterion: 'Où agit-elle', a: "Sur le verre, de l'intérieur.", b: "À l'extérieur, avant la vitre." },
        { criterion: 'Vue', a: "Préservée.", b: "Réduite ou modifiée quand la toile est baissée." },
        { criterion: 'Apparence de la maison', a: "Change peu ou modérément selon le film.", b: "Visible, modifie l'allure de la façade." },
        { criterion: 'Entretien', a: "Très faible.", b: "Plus élevé (tissu, mécanisme, intempéries)." },
        { criterion: 'Installation', a: "Une visite, sans travaux.", b: "Fixation à la façade, parfois permis." },
        { criterion: 'Utilisation', a: "Toujours en place.", b: "On la lève et la baisse selon le besoin." },
      ],
      chooseA: [
        "Vous voulez une solution permanente, sans manipulation.",
        "Vous ne voulez pas modifier la façade.",
        "Vous tenez à garder la vue en tout temps.",
      ],
      chooseB: [
        "Vous voulez bloquer le soleil seulement quand il le faut.",
        "La façade s'y prête et vous acceptez l'entretien.",
        "Vous voulez agir avant que la chaleur touche le verre.",
      ],
      verdict:
        "Pour la plupart des maisons et condos, la pellicule est plus simple et plus discrète. Les toiles extérieures sont très efficaces sur les terrasses et façades où elles s'intègrent bien. Les deux peuvent se combiner.",
      faq: [
        {
          question: 'Peut-on combiner les deux ?',
          answer: "Oui : la pellicule réduit la chaleur en permanence, et la toile apporte un bloc supplémentaire aux heures critiques.",
        },
        {
          question: 'Laquelle est plus efficace contre la chaleur ?',
          answer: "Une toile extérieure baissée bloque le soleil avant le verre, ce qui est très efficace. La pellicule agit en continu sans manipulation.",
        },
      ],
    },
    en: {
      slug: 'window-film-or-exterior-solar-shades',
      title: 'Window film or exterior solar shades: which is better against heat?',
      short: 'Exterior shades and awnings block the sun before the glass; film works on the glass itself. Here are their strengths and limits.',
      intro:
        'To stop the sun heating a room, you can block it before the window or reduce what passes through it. The two approaches sometimes complement each other.',
      aLabel: 'Film',
      bLabel: 'Exterior shades / awning',
      rows: [
        { criterion: 'Where it works', a: 'On the glass, from inside.', b: 'Outside, before the glass.' },
        { criterion: 'View', a: 'Preserved.', b: 'Reduced or altered when the shade is down.' },
        { criterion: 'Look of the house', a: 'Changes little to moderately depending on the film.', b: 'Visible, changes the look of the facade.' },
        { criterion: 'Upkeep', a: 'Very low.', b: 'Higher (fabric, mechanism, weather).' },
        { criterion: 'Installation', a: 'One visit, no construction.', b: 'Fixing to the facade, sometimes a permit.' },
        { criterion: 'Use', a: 'Always in place.', b: 'Raised and lowered as needed.' },
      ],
      chooseA: [
        'You want a permanent solution with no handling.',
        'You do not want to alter the facade.',
        'You want to keep the view at all times.',
      ],
      chooseB: [
        'You want to block the sun only when needed.',
        'The facade suits it and you accept the upkeep.',
        'You want to act before heat reaches the glass.',
      ],
      verdict:
        'For most houses and condos, film is simpler and more discreet. Exterior shades are very effective on terraces and facades where they blend in. The two can be combined.',
      faq: [
        {
          question: 'Can the two be combined?',
          answer: 'Yes: film reduces heat all the time, and the shade adds a further block at critical hours.',
        },
        {
          question: 'Which is more effective against heat?',
          answer: 'A lowered exterior shade blocks the sun before the glass, which is very effective. Film works continuously without handling.',
        },
      ],
    },
  },
  {
    key: 'film-vs-verre-teinte',
    tags: ['residentiel', 'chaleur', 'vitrage'],
    service: 'teintees',
    glossary: ['vitres-teintees', 'vlt', 'pellicule-solaire', 'verre-plat'],
    products: ['clarion', 'keramos'],
    guides: ['pellicule-ou-remplacer'],
    fr: {
      slug: 'pellicule-ou-verre-teinte-en-usine',
      title: 'Pellicule de vitres teintées ou verre teinté en usine : quelle différence ?',
      short: "Le verre teinté à l'usine est intégré à la fenêtre ; la pellicule s'ajoute à un verre existant. Voici ce qui change pour une maison.",
      intro:
        "Pour obtenir des vitres teintées, on peut choisir des fenêtres dont le verre est déjà teinté, ou ajouter une pellicule à des fenêtres existantes. Les résultats et les contraintes diffèrent.",
      aLabel: 'Pellicule',
      bLabel: 'Verre teinté en usine',
      rows: [
        { criterion: 'Mise en œuvre', a: "S'ajoute au verre existant, en une visite.", b: "Se choisit au moment de commander ou remplacer les fenêtres." },
        { criterion: 'Travaux', a: "Aucun.", b: "Remplacement des vitres ou des fenêtres." },
        { criterion: 'Choix de teinte et de performance', a: "Large : clair, céramique, réfléchissant, givré…", b: "Limité aux options du fabricant." },
        { criterion: 'Réversibilité', a: "La pellicule peut être retirée.", b: "Permanent." },
        { criterion: 'Fenêtres existantes', a: "Compatible dans la plupart des cas.", b: "Non applicable sans remplacement." },
      ],
      chooseA: [
        "Vos fenêtres sont en bon état et vous voulez les améliorer.",
        "Vous voulez une solution réversible ou ciblée par fenêtre.",
        "Vous voulez choisir précisément la teinte et la performance.",
      ],
      chooseB: [
        "Vous remplacez de toute façon vos fenêtres.",
        "Vous voulez une teinte uniforme intégrée dès l'origine.",
      ],
      verdict:
        "Pour une maison existante, la pellicule est presque toujours l'option la plus simple. Le verre teinté en usine se justifie surtout lors d'un remplacement complet des fenêtres.",
      faq: [
        {
          question: 'Une vitre teintée rejette-t-elle plus de chaleur ?',
          answer: "Pas forcément : la teinte ne dit rien de la performance. Il faut regarder la transmission lumineuse et le rejet d'énergie solaire.",
        },
        {
          question: 'Peut-on ajouter une pellicule sur du verre déjà teinté ?',
          answer: "C'est possible dans certains cas, mais le verre teinté absorbe déjà de la chaleur : on vérifie la compatibilité pour éviter le stress thermique.",
        },
      ],
    },
    en: {
      slug: 'window-tint-film-or-factory-tinted-glass',
      title: 'Window tint film or factory-tinted glass: what is the difference?',
      short: 'Factory-tinted glass is built into the window; film is added to existing glass. Here is what changes for a home.',
      intro:
        'To get tinted windows, you can choose windows whose glass is already tinted, or add film to existing windows. The results and constraints differ.',
      aLabel: 'Film',
      bLabel: 'Factory-tinted glass',
      rows: [
        { criterion: 'How it is done', a: 'Added to existing glass, in one visit.', b: 'Chosen when ordering or replacing windows.' },
        { criterion: 'Construction', a: 'None.', b: 'Replacing panes or windows.' },
        { criterion: 'Choice of shade and performance', a: 'Wide: clear, ceramic, reflective, frosted…', b: 'Limited to the manufacturer’s options.' },
        { criterion: 'Reversibility', a: 'Film can be removed.', b: 'Permanent.' },
        { criterion: 'Existing windows', a: 'Compatible in most cases.', b: 'Not applicable without replacement.' },
      ],
      chooseA: [
        'Your windows are in good shape and you want to improve them.',
        'You want a reversible solution or one targeted by window.',
        'You want to choose the shade and performance precisely.',
      ],
      chooseB: [
        'You are replacing your windows anyway.',
        'You want a uniform tint built in from the start.',
      ],
      verdict:
        'For an existing home, film is almost always the simplest option. Factory-tinted glass mostly makes sense during a full window replacement.',
      faq: [
        {
          question: 'Does tinted glass reject more heat?',
          answer: 'Not necessarily: tint says nothing about performance. Look at visible light transmission and solar energy rejection.',
        },
        {
          question: 'Can film go on already-tinted glass?',
          answer: 'It is possible in some cases, but tinted glass already absorbs heat: we check compatibility to avoid thermal stress.',
        },
      ],
    },
  },
  {
    key: 'securite-vs-verre-securite',
    tags: ['securite', 'vitrage'],
    service: 'securite',
    glossary: ['pellicule-securite', 'verre-trempe', 'verre-feuillete', 'systeme-ancrage'],
    products: ['fortis', 'fortis-specialty'],
    guides: ['porte-fenetre', 'enfants-eclats'],
    fr: {
      slug: 'pellicule-de-securite-ou-verre-trempe-feuillete',
      title: 'Pellicule de sécurité ou verre trempé / feuilleté : lequel choisir ?',
      short: "Le verre de sécurité remplace la vitre ; la pellicule s'ajoute à une vitre existante. Les deux retiennent le verre, mais pas dans les mêmes situations.",
      intro:
        "Pour sécuriser un vitrage, on pense au remplacement par un verre trempé ou feuilleté. Une pellicule de sécurité est une alternative sur du verre existant, avec des limites claires.",
      aLabel: 'Pellicule de sécurité',
      bLabel: 'Verre trempé / feuilleté',
      rows: [
        { criterion: 'Approche', a: "S'ajoute à la vitre existante.", b: "Remplace la vitre." },
        { criterion: 'En cas de bris', a: "Retient les fragments ensemble.", b: "Le trempé éclate en petits morceaux ; le feuilleté reste collé à l'intercalaire." },
        { criterion: 'Travaux', a: "Aucun, une visite.", b: "Remplacement des vitres." },
        { criterion: 'Exigences du code', a: "Ne remplace pas un verre de sécurité exigé.", b: "Peut répondre aux exigences du code lorsqu'applicable." },
        { criterion: 'Coût', a: "Généralement moins élevé qu'un remplacement.", b: "Plus élevé (remplacement)." },
      ],
      chooseA: [
        "Vos vitres existantes sont en bon état et vous voulez limiter les éclats.",
        "Vous voulez ralentir une tentative d'entrée sans remplacer les vitres.",
        "Un remplacement n'est pas justifié ou pas possible.",
      ],
      chooseB: [
        "Le code du bâtiment exige un verre de sécurité à cet endroit.",
        "Vous remplacez de toute façon la vitre.",
        "Vous voulez une solution intégrée à l'origine.",
      ],
      verdict:
        "Là où un verre de sécurité est exigé, il faut le respecter. Ailleurs, une pellicule de sécurité, éventuellement ancrée au cadre, est un moyen simple d'améliorer le comportement du verre en cas de bris.",
      faq: [
        {
          question: 'Une pellicule rend-elle un verre « de sécurité » ?',
          answer: "Pas au sens du code du bâtiment. Elle retient les fragments, mais ne remplace pas un verre de sécurité exigé.",
        },
        {
          question: 'Peut-on combiner pellicule et verre trempé ?',
          answer: "Oui, une pellicule peut être posée sur un verre trempé pour retenir les fragments après bris.",
        },
      ],
    },
    en: {
      slug: 'security-film-or-tempered-laminated-glass',
      title: 'Security film or tempered / laminated glass: which should I choose?',
      short: 'Safety glass replaces the pane; film is added to an existing pane. Both hold the glass, but not in the same situations.',
      intro:
        'To make glazing safer, people think of replacing it with tempered or laminated glass. Security film is an alternative on existing glass, with clear limits.',
      aLabel: 'Security film',
      bLabel: 'Tempered / laminated glass',
      rows: [
        { criterion: 'Approach', a: 'Added to the existing pane.', b: 'Replaces the pane.' },
        { criterion: 'If it breaks', a: 'Holds fragments together.', b: 'Tempered shatters into small pieces; laminated stays stuck to the interlayer.' },
        { criterion: 'Construction', a: 'None, one visit.', b: 'Replacing the panes.' },
        { criterion: 'Code requirements', a: 'Does not replace required safety glass.', b: 'Can meet code requirements where applicable.' },
        { criterion: 'Cost', a: 'Generally lower than replacement.', b: 'Higher (replacement).' },
      ],
      chooseA: [
        'Your existing panes are in good condition and you want to limit shards.',
        'You want to slow a break-in attempt without replacing the glass.',
        'Replacement is not justified or not possible.',
      ],
      chooseB: [
        'The building code requires safety glass at that location.',
        'You are replacing the pane anyway.',
        'You want an integrated solution from the start.',
      ],
      verdict:
        'Where safety glass is required, it must be met. Elsewhere, security film, possibly anchored to the frame, is a simple way to improve how glass behaves when it breaks.',
      faq: [
        {
          question: 'Does film turn glass into "safety glass"?',
          answer: 'Not under the building code. It holds fragments together, but does not replace required safety glass.',
        },
        {
          question: 'Can film and tempered glass be combined?',
          answer: 'Yes, film can be applied to tempered glass to hold the fragments after breakage.',
        },
      ],
    },
  },
  {
    key: 'pose-interieure-exterieure',
    tags: ['installation', 'vitrage'],
    service: 'solaire',
    glossary: ['pose-interieure', 'pose-exterieure', 'couche-anti-rayures', 'verre-plat'],
    products: [],
    guides: ['bulles-apres-pose', 'locataire'],
    fr: {
      slug: 'pose-interieure-ou-exterieure-pellicule',
      title: 'Pose intérieure ou extérieure d’une pellicule : laquelle est la meilleure ?',
      short: "Dans la grande majorité des cas, la pellicule se pose à l'intérieur. La pose extérieure existe, pour des situations précises.",
      intro:
        "Une pellicule peut être appliquée sur la face intérieure ou extérieure du verre. Le choix dépend du vitrage, de l'accessibilité et du film.",
      aLabel: 'Pose intérieure',
      bLabel: 'Pose extérieure',
      rows: [
        { criterion: 'Fréquence', a: "La plus courante.", b: "Plus rare, selon la situation." },
        { criterion: 'Exposition aux intempéries', a: "Protégée.", b: "Exposée à la pluie, aux UV et au gel." },
        { criterion: 'Durée de vie', a: "Généralement plus longue.", b: "Généralement plus courte, selon le film." },
        { criterion: 'Films utilisables', a: "Large choix.", b: "Films conçus pour l'extérieur." },
        { criterion: 'Accès', a: "Depuis la pièce.", b: "Depuis l'extérieur (hauteur, échafaudage)." },
      ],
      chooseA: [
        "Dans presque tous les cas : maisons, condos, bureaux.",
        "Vous voulez une pellicule protégée des intempéries.",
      ],
      chooseB: [
        "L'intérieur est inaccessible ou difficile d'accès.",
        "Le type de vitrage rend une pose intérieure moins appropriée.",
        "Il existe une raison technique précise, identifiée à l'évaluation.",
      ],
      verdict:
        "On privilégie la pose intérieure quand c'est possible : elle est protégée et dure généralement plus longtemps. La pose extérieure se décide au cas par cas lors de l'évaluation.",
      faq: [
        {
          question: 'Pourquoi l’intérieur dure-t-il plus longtemps ?',
          answer: "Parce que la pellicule n'est pas exposée à la pluie, aux variations de température extérieures et aux nettoyages de façade.",
        },
        {
          question: 'Comment sait-on quelle pose choisir ?',
          answer: "L'évaluation sur place : type de vitrage, accessibilité et film choisi.",
        },
      ],
    },
    en: {
      slug: 'interior-or-exterior-window-film-installation',
      title: 'Interior or exterior window film installation: which is best?',
      short: 'In the vast majority of cases, film goes on the inside. Exterior installation exists, for specific situations.',
      intro:
        'Film can be applied to the inside or outside face of the glass. The choice depends on the glass, accessibility and the film.',
      aLabel: 'Interior installation',
      bLabel: 'Exterior installation',
      rows: [
        { criterion: 'How common', a: 'The most common.', b: 'Rarer, depending on the situation.' },
        { criterion: 'Exposure to weather', a: 'Protected.', b: 'Exposed to rain, UV and frost.' },
        { criterion: 'Lifespan', a: 'Generally longer.', b: 'Generally shorter, depending on the film.' },
        { criterion: 'Films that can be used', a: 'Wide choice.', b: 'Films designed for outdoor use.' },
        { criterion: 'Access', a: 'From the room.', b: 'From outside (height, scaffolding).' },
      ],
      chooseA: [
        'In almost every case: homes, condos, offices.',
        'You want film protected from the weather.',
      ],
      chooseB: [
        'The inside is unreachable or hard to access.',
        'The type of glass makes interior installation less suitable.',
        'There is a specific technical reason identified at the assessment.',
      ],
      verdict:
        'We favour interior installation when possible: it is protected and generally lasts longer. Exterior installation is decided case by case during the assessment.',
      faq: [
        {
          question: 'Why does the inside last longer?',
          answer: 'Because the film is not exposed to rain, outdoor temperature swings or facade cleaning.',
        },
        {
          question: 'How do you know which to choose?',
          answer: 'The on-site assessment: type of glass, accessibility and the chosen film.',
        },
      ],
    },
  },
  {
    key: 'film-vs-low-e',
    tags: ['vitrage', 'chaleur'],
    service: 'solaire',
    glossary: ['low-e', 'shgc', 'tser', 'double-vitrage'],
    products: ['clarion', 'keramos'],
    guides: ['fenetres-low-e', 'bris-thermique'],
    fr: {
      slug: 'pellicule-solaire-ou-verre-low-e',
      title: 'Pellicule solaire ou verre Low-E : sont-ils concurrents ?',
      short: "Le Low-E améliore l'isolation de la fenêtre ; la pellicule contrôle ce que le soleil fait entrer. Ils ne règlent pas le même problème, et peuvent se compléter.",
      intro:
        "Beaucoup de fenêtres récentes ont déjà un revêtement Low-E, et pourtant certaines pièces surchauffent ou manquent d'intimité. C'est que les deux technologies ne visent pas la même chose.",
      aLabel: 'Pellicule solaire',
      bLabel: 'Verre Low-E',
      rows: [
        { criterion: 'Rôle principal', a: "Contrôler la chaleur du soleil, l'éblouissement, les UV, parfois l'intimité.", b: "Limiter les échanges de chaleur par rayonnement, pour mieux isoler." },
        { criterion: 'Se choisit', a: "Après coup, sur des fenêtres existantes.", b: "À la fabrication de la fenêtre." },
        { criterion: 'Intimité', a: "Possible selon le film.", b: "Non." },
        { criterion: 'Éblouissement', a: "Réduit selon le film.", b: "Peu d'effet." },
        { criterion: 'Réversible', a: "Oui.", b: "Non." },
      ],
      chooseA: [
        "Une pièce surchauffe ou éblouit malgré des fenêtres récentes.",
        "Vous voulez de l'intimité ou protéger du soleil sans remplacer les fenêtres.",
      ],
      chooseB: [
        "Vous remplacez vos fenêtres et visez surtout l'isolation.",
        "Vous voulez limiter les pertes de chaleur en hiver.",
      ],
      verdict:
        "Ce ne sont pas des concurrents : le Low-E isole, la pellicule contrôle le soleil. Sur un verre Low-E, on peut poser une pellicule, à condition de choisir un film compatible, ce que nous vérifions avant la pose.",
      faq: [
        {
          question: 'Peut-on poser une pellicule sur du verre Low-E ?',
          answer: "Dans la plupart des cas, oui, en choisissant un film compatible avec le type de vitrage.",
        },
        {
          question: 'La pellicule annule-t-elle l’effet Low-E ?',
          answer: "Non, elle agit à un autre niveau. On tient toutefois compte du revêtement pour éviter le stress thermique.",
        },
      ],
    },
    en: {
      slug: 'solar-film-or-low-e-glass',
      title: 'Solar window film or Low-E glass: are they competitors?',
      short: 'Low-E improves a window’s insulation; film controls what the sun lets in. They do not solve the same problem, and can complement each other.',
      intro:
        'Many recent windows already have a Low-E coating, yet some rooms still overheat or lack privacy. That is because the two technologies do not target the same thing.',
      aLabel: 'Solar film',
      bLabel: 'Low-E glass',
      rows: [
        { criterion: 'Main role', a: 'Control solar heat, glare, UV, sometimes privacy.', b: 'Limit radiant heat transfer, to insulate better.' },
        { criterion: 'Chosen', a: 'Afterwards, on existing windows.', b: 'When the window is made.' },
        { criterion: 'Privacy', a: 'Possible depending on the film.', b: 'No.' },
        { criterion: 'Glare', a: 'Reduced depending on the film.', b: 'Little effect.' },
        { criterion: 'Reversible', a: 'Yes.', b: 'No.' },
      ],
      chooseA: [
        'A room overheats or glares despite recent windows.',
        'You want privacy or sun protection without replacing windows.',
      ],
      chooseB: [
        'You are replacing your windows and mainly aim for insulation.',
        'You want to limit heat loss in winter.',
      ],
      verdict:
        'They are not competitors: Low-E insulates, film controls the sun. Film can go on Low-E glass, as long as a compatible film is chosen, which we check before installation.',
      faq: [
        {
          question: 'Can film go on Low-E glass?',
          answer: 'In most cases, yes, by choosing a film compatible with the type of glass.',
        },
        {
          question: 'Does film cancel the Low-E effect?',
          answer: 'No, it works at a different level. We do take the coating into account to avoid thermal stress.',
        },
      ],
    },
  },
  {
    key: 'clair-vs-fonce',
    tags: ['chaleur', 'eblouissement'],
    service: 'solaire',
    glossary: ['vlt', 'tser', 'eblouissement', 'pellicule-ceramique'],
    products: ['clarion', 'keramos', 'visio'],
    guides: ['salon-sud', 'reflets-ecran'],
    fr: {
      slug: 'film-clair-ou-fonce',
      title: 'Film clair ou film foncé : comment choisir ?',
      short: "Un film plus foncé réduit davantage la lumière, mais ce n'est pas lui qui rejette forcément le plus de chaleur. Voici comment s'y retrouver.",
      intro:
        "On a tendance à croire qu'un film foncé protège mieux de la chaleur. En réalité, la teinte et la performance sont deux choses différentes, et le choix dépend de ce que vous voulez régler.",
      aLabel: 'Film clair',
      bLabel: 'Film foncé',
      rows: [
        { criterion: 'Luminosité de la pièce', a: "Presque inchangée.", b: "Nettement plus basse." },
        { criterion: 'Éblouissement', a: "Réduit modestement.", b: "Réduit davantage." },
        { criterion: 'Chaleur', a: "Peut être bien réduite avec un film performant (ex. céramique).", b: "Souvent bien réduite, mais la teinte seule ne le garantit pas." },
        { criterion: 'Intimité de jour', a: "Limitée.", b: "Meilleure." },
        { criterion: 'Apparence de la vitre', a: "Discrète.", b: "Visiblement teintée." },
      ],
      chooseA: [
        "Vous tenez à la lumière naturelle et à l'apparence des fenêtres.",
        "Vos fenêtres donnent sur une belle vue.",
        "La chaleur et les UV sont vos principaux problèmes.",
      ],
      chooseB: [
        "L'éblouissement est fort (écrans, soleil bas).",
        "Vous voulez plus d'intimité de jour.",
        "Une pièce plus sombre est acceptable.",
      ],
      verdict:
        "Commencez par ce qui vous dérange : si c'est la chaleur, un film clair performant peut suffire ; si c'est l'éblouissement ou l'intimité, un film plus foncé sera plus efficace. Regardez la VLT et le TSER, pas seulement la teinte.",
      faq: [
        {
          question: 'Un film foncé bloque-t-il plus d’UV ?',
          answer: "Non : la plupart des films architecturaux bloquent la quasi-totalité des UV, quelle que soit leur teinte.",
        },
        {
          question: 'Quelle VLT choisir ?',
          answer: "Ça dépend de la pièce : plus la VLT est basse, plus la pièce est sombre et l'éblouissement réduit. On ajuste selon l'usage.",
        },
      ],
    },
    en: {
      slug: 'clear-or-dark-window-film',
      title: 'Clear or dark window film: how do I choose?',
      short: 'A darker film cuts more light, but it does not necessarily reject the most heat. Here is how to find your way.',
      intro:
        'There is a tendency to think a dark film protects better from heat. In reality, shade and performance are two different things, and the choice depends on what you want to fix.',
      aLabel: 'Clear film',
      bLabel: 'Dark film',
      rows: [
        { criterion: 'Room brightness', a: 'Almost unchanged.', b: 'Noticeably lower.' },
        { criterion: 'Glare', a: 'Reduced modestly.', b: 'Reduced more.' },
        { criterion: 'Heat', a: 'Can be well reduced with a high-performance film (e.g. ceramic).', b: 'Often well reduced, but shade alone does not guarantee it.' },
        { criterion: 'Daytime privacy', a: 'Limited.', b: 'Better.' },
        { criterion: 'Look of the glass', a: 'Discreet.', b: 'Visibly tinted.' },
      ],
      chooseA: [
        'You value natural light and the look of the windows.',
        'Your windows face a great view.',
        'Heat and UV are your main problems.',
      ],
      chooseB: [
        'Glare is strong (screens, low sun).',
        'You want more daytime privacy.',
        'A darker room is acceptable.',
      ],
      verdict:
        'Start with what bothers you: if it is heat, a high-performance clear film may be enough; if it is glare or privacy, a darker film will be more effective. Look at VLT and TSER, not just the shade.',
      faq: [
        {
          question: 'Does a dark film block more UV?',
          answer: 'No: most architectural films block nearly all UV, whatever their shade.',
        },
        {
          question: 'Which VLT should I choose?',
          answer: 'It depends on the room: the lower the VLT, the darker the room and the lower the glare. We adjust to the use.',
        },
      ],
    },
  },
];
