import after from './cityDetailsMore/after';
import moreA from './cityDetailsMore/more-a';
import moreB from './cityDetailsMore/more-b';
import visits from './cityDetailsMore/visits';
import extra1 from './cityDetailsMore/extra-1';
import extra2 from './cityDetailsMore/extra-2';
import extra3 from './cityDetailsMore/extra-3';
import extra4 from './cityDetailsMore/extra-4';
import montreal from './cityDetailsMore/montreal';
import repentigny from './cityDetailsMore/repentigny';
import saintEustache from './cityDetailsMore/saint-eustache';
import blainville from './cityDetailsMore/blainville';
import mirabel from './cityDetailsMore/mirabel';
import boisbriand from './cityDetailsMore/boisbriand';
import beaconsfield from './cityDetailsMore/beaconsfield';
import dollardDesOrmeaux from './cityDetailsMore/dollard-des-ormeaux';
import saintLazare from './cityDetailsMore/saint-lazare';
import ilePerrot from './cityDetailsMore/ile-perrot';
import pincourt from './cityDetailsMore/pincourt';
/**
 * Local content for the service-city pages: intro, local building types and one local question.
 * Keys: city slug, then the French service slug. Cities not listed here keep the standard page.
 * Each entry is [intro, buildings, question, answer], optionally followed by
 * [advice heading, advice, second question, second answer, heading, text, third question, third answer].
 * Longer entries live in cityDetailsMore/; their last four strings are in cityDetailsMore/extra-*.ts.
 */
type Entry = string[];
export type CityDetail = { fr: Entry; en: Entry };

export const cityDetails: Record<string, Record<string, CityDetail>> = {
  'montreal': montreal,
  'repentigny': repentigny,
  'saint-eustache': saintEustache,
  'blainville': blainville,
  'mirabel': mirabel,
  'boisbriand': boisbriand,
  'beaconsfield': beaconsfield,
  'dollard-des-ormeaux': dollardDesOrmeaux,
  'saint-lazare': saintLazare,
  'ile-perrot': ilePerrot,
  'pincourt': pincourt,
  pierrefonds: {
    'pellicule-solaire': {
      fr: [
        "À Pierrefonds, les pièces arrière sont à surveiller : une cuisine ou une salle à manger avec de grandes portes-patio qui peut devenir trop chaude quand le soleil tourne de ce côté. Chez un de nos clients, la pièce venait d’être rénovée et la chaleur empêchait de l’utiliser.",
        "Des bungalows, des maisons à paliers et des cottages avec cour, des agrandissements vitrés à l’arrière, ainsi que des maisons en rangée et des condos près des grands boulevards.",
        "Quelle pellicule solaire pour une porte-patio à Pierrefonds ?",
        "Cela dépend de l’orientation et de la lumière que vous voulez garder. Une pellicule claire change peu l’apparence; une pellicule réfléchissante rejette plus de chaleur. Chez un client de Pierrefonds, nous avons posé la Tekton Visio 25, qui ajoute aussi de l’intimité le jour. Comparez des échantillons sur votre vitre avant de choisir.",
      ],
      en: [
        "In Pierrefonds, rooms at the back are the ones to watch: a kitchen or dining room with large patio doors can get too hot once the sun comes around. For one of our clients, the room had just been renovated and the heat kept them from using it.",
        "Bungalows, split-levels and two-storey homes with yards, glazed rear extensions, and townhouses and condos near the main boulevards.",
        "Which solar film suits a patio door in Pierrefonds?",
        "It depends on the orientation and how much light you want to keep. A clear film changes the look very little; a reflective film rejects more heat. For one Pierrefonds client we installed Tekton Visio 25, which also adds daytime privacy. Compare samples on your own glass before choosing.",
      ],
    },
    'pellicule-intimite': {
      fr: [
        "Une situation courante en banlieue, y compris à Pierrefonds : de grandes fenêtres ou des portes-patio à l’arrière, et les voisins juste en face. Les stores règlent le problème, mais ils cachent aussi la cour et coupent la lumière.",
        "Des maisons unifamiliales aux cours voisines, des jumelés dont les fenêtres latérales donnent sur la maison d’à côté, et des salles de bain ou des chambres au rez-de-chaussée.",
        "Verrez-vous encore dehors avec une pellicule d’intimité ?",
        "Oui avec une pellicule réfléchissante : le jour, on voit dehors et il est difficile de voir dedans. Le soir, lumière allumée, l’effet s’inverse et un rideau reste utile. Pour une intimité constante, comme dans une salle de bain, un film givré est plus indiqué, mais il cache aussi la vue.",
      ],
      en: [
        "A common suburban situation, Pierrefonds included: large windows or patio doors at the back, with the neighbours right across. Blinds solve it, but they also hide the yard and cut the light.",
        "Detached homes with neighbouring yards, semi-detached homes whose side windows face the house next door, and ground-floor bathrooms or bedrooms.",
        "Will you still see out through privacy film?",
        "Yes with a reflective film: during the day you see out and it is hard to see in. In the evening, with lights on, the effect reverses and a curtain is still useful. For constant privacy, as in a bathroom, a frosted film is a better fit, but it hides the view too.",
      ],
    },
    'pellicule-securite': {
      fr: [
        "À Pierrefonds, les vitrages à penser en premier pour la sécurité sont les portes-patio qui donnent sur la cour, les fenêtres basses du sous-sol et les vitres près de la serrure de la porte d’entrée.",
        "Des bungalows et des maisons à paliers avec fenêtres de sous-sol près du sol, des portes-patio coulissantes et des entrées avec panneaux vitrés.",
        "La pellicule de sécurité empêche-t-elle une effraction ?",
        "Non, et personne ne devrait le promettre. Elle retient les morceaux de verre ensemble, ce qui rend l’entrée par la vitre plus longue et plus bruyante, et réduit les éclats en cas de bris accidentel. Elle complète les serrures et un système d’alarme, sans les remplacer.",
      ],
      en: [
        "In Pierrefonds, the glass to think about first for security is patio doors onto the yard, low basement windows and the panes near the front-door lock.",
        "Bungalows and split-levels with basement windows close to the ground, sliding patio doors and entrances with glass side panels.",
        "Does security film stop a break-in?",
        "No, and nobody should promise that. It holds the broken glass together, which makes getting in through the window slower and noisier, and limits flying shards in an accidental break. It adds to locks and an alarm system; it does not replace them.",
      ],
    },
    'pellicule-decorative': {
      fr: [
        "À Pierrefonds, la pellicule décorative permet de préserver l’intimité sans perdre la lumière : panneaux à côté de la porte d’entrée, fenêtre de salle de bain, porte vitrée d’un bureau à la maison.",
        "Des maisons avec entrée vitrée, des salles de bain avec fenêtre, des sous-sols aménagés avec portes ou divisions en verre, et des commerces de proximité sur les grands boulevards.",
        "Peut-on retirer la pellicule décorative plus tard ?",
        "Oui. Elle se retire sans remplacer le verre, ce qui permet de changer de motif ou de revenir au verre clair. C’est un avantage par rapport au verre givré d’usine, qui est définitif. Le retrait doit être fait avec soin pour ne pas rayer la vitre.",
      ],
      en: [
        "In Pierrefonds, decorative film can keep privacy without losing light: side panels by the front door, a bathroom window, the glass door of a home office.",
        "Homes with glazed entrances, bathrooms with windows, finished basements with glass doors or dividers, and local shops along the main boulevards.",
        "Can decorative film be removed later?",
        "Yes. It comes off without replacing the glass, so you can change the pattern or go back to clear. That is an advantage over factory frosted glass, which is permanent. Removal needs care so the pane is not scratched.",
      ],
    },
  },
  laval: {
    'pellicule-solaire': {
      fr: [
        "À Laval, la surchauffe se vit surtout dans les grandes pièces arrière des maisons de banlieue et dans les condos vitrés près des stations de métro. Le soleil de fin de journée traverse une fenêtre panoramique ou une porte-patio et la climatisation peine à suivre.",
        "De Chomedey à Sainte-Rose, en passant par Vimont et Fabreville, on trouve des bungalows et des cottages avec porte-patio, ainsi que des tours résidentielles récentes autour de Montmorency et du Centropolis. Les unités scellées sont courantes : le choix du film doit en tenir compte.",
        'Un condo en hauteur près du métro Montmorency peut-il recevoir une pellicule solaire ?',
        "Oui, dans la plupart des cas, à condition de vérifier deux choses : la compatibilité du film avec l'unité scellée et les règles de votre copropriété sur l'apparence des façades. La pose se fait de l'intérieur. Nous montrons des échantillons peu réfléchissants lorsque le syndicat demande que l'aspect extérieur change le moins possible.",
      ],
      en: [
        'In Laval, overheating is felt mostly in the large back rooms of suburban houses and in glass-fronted condos near the metro stations. Late sun comes through a picture window or patio door and the air conditioning struggles to keep up.',
        'From Chomedey to Sainte-Rose, through Vimont and Fabreville, you find bungalows and two-storey homes with patio doors, plus newer residential towers around Montmorency and Centropolis. Sealed units are common, and the choice of film has to account for them.',
        'Can a high-rise condo near Montmorency metro get solar film?',
        'Yes, in most cases, once two things are checked: that the film is compatible with the sealed unit, and what your co-ownership rules say about the look of the facade. Installation is done from inside. We show low-reflective samples when the syndicate wants the outside appearance to change as little as possible.',
      ],
    },
    'pellicule-intimite': {
      fr: [
        "Dans les secteurs de Laval où les maisons et les immeubles se font face de près, on finit par vivre stores fermés. Une pellicule d'intimité redonne la lumière à la salle de bain, au salon ou à la chambre sans exposer l'intérieur.",
        "Les maisons en rangée et les jumelés des quartiers récents, les duplex de Laval-des-Rapides et les condos autour du métro Cartier ont souvent des fenêtres à hauteur de vue du voisin ou du trottoir.",
        'Quelle pellicule choisir pour une porte d’entrée vitrée sur une rue passante de Laval ?',
        "Pour une porte d'entrée, le givré est généralement le meilleur choix : il brouille la vue de jour comme de soir, lumière allumée, tout en laissant entrer la clarté. Une pellicule miroir protège le jour seulement. Si vous voulez garder un coup d'œil sur la rue, on peut laisser une bande claire à la hauteur souhaitée.",
      ],
      en: [
        'In the parts of Laval where houses and buildings face each other closely, people end up living with the blinds shut. Privacy film gives the light back to a bathroom, living room or bedroom without exposing the inside.',
        'Townhouses and semi-detached homes in newer areas, duplexes in Laval-des-Rapides and condos around Cartier metro often have windows at eye level with a neighbour or the sidewalk.',
        'Which film suits a glazed front door on a busy Laval street?',
        'For a front door, frosted film is usually the best choice: it blurs the view by day and at night with the light on, while still letting daylight in. A mirrored film protects only during the day. If you want to keep an eye on the street, a clear band can be left at the height you like.',
      ],
    },
    'pellicule-securite': {
      fr: [
        "Une porte-patio à l'arrière ou une vitrine le long d'un boulevard sont les points qu'on nous demande le plus de renforcer. La pellicule de sécurité retient le verre en place quand il est frappé, ce qui ralentit une entrée et limite les éclats.",
        "Laval combine des maisons avec grandes portes-patio sur cour, des plex avec logements au rez-de-chaussée et de longues artères commerciales comme les boulevards Saint-Martin, Curé-Labelle et des Laurentides.",
        'La pellicule de sécurité convient-elle à une vitrine commerciale à Laval ?',
        "Oui. Elle s'applique sur la vitrine existante et retient les fragments après un impact, ce qui évite une ouverture béante immédiate. Elle ne rend pas le verre incassable et ne remplace pas le verre trempé ou feuilleté là où le code l'exige. Nous vérifions le vitrage et le cadre avant de recommander une épaisseur.",
      ],
      en: [
        'A back patio door or a storefront on a boulevard are the spots we are asked to reinforce most. Security film holds the glass in place when it is struck, which slows entry and limits flying shards.',
        'Laval combines houses with large rear patio doors, plexes with ground-floor units and long commercial strips such as Saint-Martin, Curé-Labelle and des Laurentides boulevards.',
        'Is security film suitable for a storefront in Laval?',
        'Yes. It goes on the existing storefront and holds the fragments after an impact, so there is no immediate gaping hole. It does not make glass unbreakable and does not replace tempered or laminated glazing where the code requires it. We check the glass and the frame before recommending a thickness.',
      ],
    },
    'pellicule-decorative': {
      fr: [
        "Bureaux, cliniques et commerces de Laval utilisent le givré pour délimiter sans construire de mur. À la maison, il sert surtout à la salle de bain, à la porte d'entrée et aux fenêtres de sous-sol.",
        "Les locaux des parcs d'affaires le long de l'autoroute 15, les cliniques de quartier et les maisons à entrée vitrée sont les endroits typiques pour des bandes, des logos découpés ou un givré complet.",
        'Peut-on ajouter notre logo à une cloison vitrée dans un bureau de Laval ?',
        "Oui. Le logo, des bandes ou un motif sont découpés sur mesure dans une pellicule givrée, puis posés sur la cloison existante, sans travaux de construction. Envoyez-nous le fichier du logo et les dimensions approximatives : nous confirmons la faisabilité et la taille avant la découpe, puis la pose se planifie selon vos heures.",
      ],
      en: [
        'Offices, clinics and shops in Laval use frosted film to divide space without building walls. At home it is mostly for bathrooms, front doors and basement windows.',
        'Units in the business parks along Autoroute 15, neighbourhood clinics and homes with glazed entrances are typical places for bands, cut logos or full frosting.',
        'Can our logo go on a glass partition in a Laval office?',
        'Yes. The logo, bands or a pattern are cut to size from frosted film and applied to the existing partition, with no construction. Send us the logo file and approximate dimensions: we confirm feasibility and size before cutting, then schedule installation around your business hours.',
      ],
    },
  },
  longueuil: {
    'pellicule-solaire': {
      fr: [
        "Sur la Rive-Sud, les façades tournées vers le fleuve et Montréal regardent vers l'ouest : la vue est belle, mais le soleil de fin de journée y entre de plein fouet. Une pellicule solaire réduit la chaleur et l'éblouissement sans cacher la vue.",
        "Longueuil réunit les tours à condos près du métro, les maisons anciennes du Vieux-Longueuil et les bungalows de Saint-Hubert et de Greenfield Park, avec des vitrages d'âges très différents.",
        'La pellicule solaire va-t-elle cacher la vue sur Montréal depuis mon condo ?',
        "Non, si on choisit le bon film. Les pellicules claires ou faiblement teintées conservent la vue et une bonne partie de la lumière; les plus réfléchissantes coupent davantage de chaleur, mais changent plus l'apparence. Nous posons des échantillons côte à côte sur votre fenêtre, à l'heure où le soleil vous dérange si possible.",
      ],
      en: [
        'On the South Shore, walls facing the river and Montreal look west: the view is lovely, but the late sun comes straight in. Solar film reduces heat and glare without hiding the view.',
        'Longueuil brings together condo towers near the metro, older houses in Vieux-Longueuil and bungalows in Saint-Hubert and Greenfield Park, with glazing of very different ages.',
        'Will solar film hide my condo view of Montreal?',
        'Not if the right film is chosen. Clear or lightly tinted films keep the view and a good share of the light; more reflective ones cut more heat but change the look more. We place samples side by side on your window, ideally at the time of day when the sun bothers you.',
      ],
    },
    'pellicule-intimite': {
      fr: [
        "Entre tours voisines près du métro et maisons rapprochées dans les quartiers établis, le vis-à-vis est la raison principale de nos conversations sur l'intimité à Longueuil.",
        "Les condos en hauteur, les plex du Vieux-Longueuil et les bungalows aux fenêtres de sous-sol basses n'ont pas les mêmes besoins : vue à préserver pour les uns, givré complet pour les autres.",
        'Comment avoir de l’intimité dans un condo à Longueuil sans perdre la vue ?',
        "Une pellicule réfléchissante permet de voir dehors tout en limitant la vue vers l'intérieur, mais seulement quand il fait plus clair dehors que dedans. Le soir, lumière allumée, l'effet s'inverse et un store reste nécessaire. Pour une intimité permanente, le givré convient mieux, parfois sur la moitié inférieure de la fenêtre.",
      ],
      en: [
        'Between neighbouring towers near the metro and close-set houses in established areas, facing windows are the main reason people ask about privacy in Longueuil.',
        'High-rise condos, Vieux-Longueuil plexes and bungalows with low basement windows have different needs: a view to keep for some, full frosting for others.',
        'How can I get privacy in a Longueuil condo without losing the view?',
        'Reflective film lets you see out while limiting the view in, but only while it is brighter outside than inside. In the evening with lights on, the effect reverses and a blind is still needed. For privacy around the clock, frosted film works better, sometimes on the lower half of the window only.',
      ],
    },
    'pellicule-securite': {
      fr: [
        "Les vitres de rez-de-chaussée et de sous-sol sont les plus exposées. La pellicule de sécurité ne bloque pas un intrus à elle seule, mais elle transforme un bris rapide en un effort long et bruyant.",
        "Longueuil compte des plex avec logements au niveau de la rue, des bungalows à sous-sol aménagé et des commerces de proximité sur des rues comme Saint-Charles et le chemin de Chambly.",
        'Faut-il poser la pellicule de sécurité sur toutes les fenêtres d’un bungalow ?',
        "Pas forcément. On commence par les vitres accessibles : porte-patio, porte d'entrée vitrée, fenêtres de sous-sol et celles cachées de la rue. Les fenêtres à l'étage sont rarement prioritaires. Cette approche réduit le coût et place la protection là où elle sert; vous pouvez compléter plus tard si vous le souhaitez.",
      ],
      en: [
        'Ground-floor and basement glass is the most exposed. Security film will not stop an intruder by itself, but it turns a quick break into a long and noisy effort.',
        'Longueuil has plexes with street-level units, bungalows with finished basements and neighbourhood shops on streets such as Saint-Charles and Chemin de Chambly.',
        'Should every window of a bungalow get security film?',
        'Not necessarily. Start with the reachable glass: patio door, glazed front door, basement windows and the ones hidden from the street. Upstairs windows are rarely a priority. This keeps the cost down and puts protection where it counts, and you can add more later if you wish.',
      ],
    },
    'pellicule-decorative': {
      fr: [
        "Le givré décoratif règle deux choses à la fois : il habille une vitre nue et coupe la vue là où un rideau serait encombrant.",
        "Dans les immeubles de bureaux près du métro Longueuil, les cliniques et les maisons du Vieux-Longueuil avec vitres d'entrée, on le pose en bandes, en motifs ou en plein.",
        'La pellicule décorative peut-elle imiter un verre givré sur une porte ancienne ?',
        "Oui, un film givré donne un aspect proche du verre dépoli sans remplacer le carreau, ce qui préserve une porte d'origine. Il s'applique sur une surface lisse; un verre texturé ou fortement ondulé peut empêcher une bonne adhérence. Nous le vérifions sur place avant de vous proposer un fini et un motif.",
      ],
      en: [
        'Decorative frosting solves two things at once: it dresses a bare pane and blocks the view where a curtain would be in the way.',
        'In office buildings near Longueuil metro, clinics and Vieux-Longueuil homes with glazed entrances, it is applied as bands, patterns or full coverage.',
        'Can decorative film mimic frosted glass on an older door?',
        'Yes, frosted film looks close to etched glass without replacing the pane, which preserves an original door. It needs a smooth surface; textured or strongly wavy glass may prevent good adhesion. We check this on site before suggesting a finish and a pattern.',
      ],
    },
  },
  'vaudreuil-dorion': {
    'pellicule-solaire': {
      fr: [
        "Les maisons récentes de Vaudreuil-Dorion ont souvent de larges fenêtres à l'arrière, sur des terrains où les arbres sont encore jeunes. Sans ombre, les pièces orientées sud et ouest montent vite en température.",
        "Entre le noyau ancien de Dorion, les quartiers neufs près de la gare de Vaudreuil et les rives du lac des Deux Montagnes, on passe de fenêtres d'origine à des unités scellées performantes, parfois avec enduit à faible émissivité.",
        'Peut-on poser une pellicule solaire sur les fenêtres Low-E d’une maison neuve ?',
        "Souvent, mais pas n'importe laquelle. Certains films absorbants ajoutent trop de chaleur dans une unité scellée à enduit Low-E. Nous identifions le vitrage et choisissons un film compatible; consultez aussi la garantie du fabricant des fenêtres avant la pose, surtout si la maison est encore neuve.",
      ],
      en: [
        'Newer homes in Vaudreuil-Dorion often have wide rear windows on lots where the trees are still young. With no shade, south and west rooms heat up quickly.',
        "Between Dorion's older core, the new neighbourhoods near Vaudreuil station and the shores of Lac des Deux Montagnes, glazing goes from original windows to high-performance sealed units, sometimes with a low-emissivity coating.",
        'Can solar film go on the Low-E windows of a new house?',
        'Often, but not just any film. Some absorbing films add too much heat inside a Low-E sealed unit. We identify the glazing and choose a compatible film; check the window manufacturer’s warranty before installation too, especially if the house is still new.',
      ],
    },
    'pellicule-intimite': {
      fr: [
        "Dans les nouveaux lotissements, les maisons sont rapprochées et les écrans de verdure n'ont pas eu le temps de pousser. La salle de bain, la porte d'entrée et les pièces sur le côté sont les plus visibles.",
        "Cottages à fenêtres latérales, maisons de ville et condos récents près de la gare : les fenêtres se font souvent face à quelques mètres.",
        'Que faire quand la fenêtre de ma salle de bain fait face à celle du voisin ?',
        "Un film givré est la solution la plus sûre : il protège de jour comme de soir et laisse entrer la lumière. Il résiste à l'humidité d'une salle de bain lorsqu'il est bien posé. Vous pouvez givrer toute la vitre ou seulement la partie basse pour garder une vue du ciel.",
      ],
      en: [
        'In new developments, houses are close together and hedges and trees have not had time to grow. Bathrooms, front doors and side rooms are the most visible.',
        'Two-storey homes with side windows, townhouses and recent condos near the station: windows often face each other a few metres apart.',
        'What can I do when my bathroom window faces the neighbour’s?',
        'Frosted film is the safest answer: it protects by day and by night while letting light in. It stands up to bathroom humidity when properly installed. You can frost the whole pane or only the lower part to keep a view of the sky.',
      ],
    },
    'pellicule-securite': {
      fr: [
        "Une maison neuve avec une grande porte-patio sur une cour peu clôturée offre un accès discret. La pellicule de sécurité retarde l'entrée et garde les éclats en place.",
        "Vaudreuil-Dorion compte beaucoup de constructions récentes avec portes-patio larges, ainsi que des commerces le long des boulevards Harwood et de la Cité-des-Jeunes.",
        'La porte-patio d’une maison neuve a-t-elle besoin d’une pellicule de sécurité ?',
        "Elle peut en profiter même si elle est neuve : le verre trempé, fréquent sur les portes-patio, se brise en petits morceaux qui libèrent l'ouverture. Une pellicule retient ces fragments en place et complique le passage. Elle complète la serrure, la barre de sécurité et l'alarme sans les remplacer.",
      ],
      en: [
        'A new house with a large patio door onto a lightly fenced yard offers a discreet way in. Security film delays entry and keeps the shards in place.',
        'Vaudreuil-Dorion has many recent homes with wide patio doors, as well as businesses along Harwood and Cité-des-Jeunes boulevards.',
        'Does a new home’s patio door need security film?',
        'It can benefit even when new: tempered glass, common on patio doors, breaks into small pieces that leave the opening free. Film holds those fragments in place and makes passing through harder. It complements the lock, security bar and alarm without replacing them.',
      ],
    },
    'pellicule-decorative': {
      fr: [
        "Dans une maison neuve ou un local fraîchement livré, le givré apporte une touche personnelle sans rénovation.",
        "Panneaux latéraux d'entrée dans les quartiers résidentiels, portes de douche extérieure à la pièce, cloisons de cliniques et de bureaux sur les artères commerciales : la pose se fait sur le verre en place.",
        'Peut-on givrer les panneaux vitrés de chaque côté de ma porte d’entrée ?',
        "Oui, c'est une application simple. Les panneaux latéraux sont mesurés, puis recouverts d'un givré uni ou à motif, avec au besoin votre numéro d'adresse découpé. La lumière continue d'entrer et la vue directe sur le hall disparaît. Le film peut être retiré plus tard si vous changez de style.",
      ],
      en: [
        'In a new house or a freshly delivered unit, frosted film adds a personal touch without renovating.',
        'Entrance sidelights in residential areas, glass interior doors, clinic and office partitions on the commercial strips: film goes on the glass already there.',
        'Can the glass panels beside my front door be frosted?',
        'Yes, it is a simple application. The sidelights are measured, then covered in plain or patterned frost, with your street number cut out if you like. Light still comes in and the direct view into the hall disappears. The film can be removed later if you change style.',
      ],
    },
  },
  terrebonne: {
    'pellicule-solaire': {
      fr: [
        "À Terrebonne, les quartiers familiaux de Lachenaie et de La Plaine ont beaucoup de grandes fenêtres arrière et de portes-patio. L'après-midi, la cuisine et le salon deviennent les pièces les plus chaudes de la maison.",
        "On y trouve des bungalows, des cottages récents et des maisons de ville, en plus des bâtiments patrimoniaux du Vieux-Terrebonne, où l'apparence extérieure compte particulièrement.",
        'Peut-on réduire la chaleur d’un bâtiment du Vieux-Terrebonne sans changer son apparence ?',
        "Oui, avec un film peu réfléchissant posé à l'intérieur, qui change peu l'aspect de la façade. Dans un secteur patrimonial, vérifiez tout de même les règles municipales avant toute intervention visible. Pour les carreaux anciens, nous examinons aussi l'état du verre et du mastic avant de recommander une pose.",
      ],
      en: [
        'In Terrebonne, the family neighbourhoods of Lachenaie and La Plaine have many large rear windows and patio doors. In the afternoon, kitchen and living room become the hottest rooms in the house.',
        'There are bungalows, recent two-storey homes and townhouses, as well as heritage buildings in Vieux-Terrebonne, where exterior appearance matters a great deal.',
        'Can heat be reduced in a Vieux-Terrebonne building without changing its look?',
        'Yes, with a low-reflective film applied indoors, which changes the facade very little. In a heritage area, still check municipal rules before any visible change. On older panes we also examine the condition of the glass and putty before recommending installation.',
      ],
    },
    'pellicule-intimite': {
      fr: [
        "Les cours arrière mitoyennes et les maisons de coin de Terrebonne laissent souvent voir beaucoup depuis la rue ou le terrain voisin.",
        "Maisons de coin dans les développements récents, maisons de ville de Lachenaie et logements au-dessus des commerces du centre ancien ont des fenêtres très exposées aux regards.",
        'Ma maison est sur un coin de rue à Terrebonne : quelle pellicule choisir ?',
        "Pour les fenêtres du salon, une pellicule réfléchissante protège le jour et conserve la vue, avec des stores pour le soir. Pour la salle de bain et l'entrée, le givré protège en tout temps. On combine souvent les deux selon la pièce, après avoir regardé les angles de vue depuis le trottoir.",
      ],
      en: [
        'Back-to-back yards and corner lots in Terrebonne often leave a lot visible from the street or the next property.',
        'Corner houses in newer developments, Lachenaie townhouses and apartments above shops in the old centre have windows very exposed to view.',
        'My house is on a Terrebonne corner lot: which film should I choose?',
        'For living room windows, reflective film protects by day and keeps your view, with blinds for the evening. For the bathroom and entrance, frosted film protects at all times. The two are often combined room by room, after looking at the sight lines from the sidewalk.',
      ],
    },
    'pellicule-securite': {
      fr: [
        "La pellicule de sécurité intéresse autant les familles avec de grandes portes-patio que les commerçants avec une vitrine sur rue.",
        "Les portes-patio des maisons familiales, les fenêtres de sous-sol et les vitrines du Vieux-Terrebonne et des secteurs commerciaux de Lachenaie sont les surfaces visées.",
        'La pellicule de sécurité protège-t-elle les enfants près d’une grande fenêtre basse ?',
        "Elle limite les éclats : si la vitre casse, les morceaux restent en grande partie collés au film au lieu de tomber. Elle ne rend pas la fenêtre incassable et ne remplace pas le verre de sécurité que le code peut exiger près du sol ou d'une porte. Nous identifions le vitrage lors de la visite.",
      ],
      en: [
        'Security film interests families with large patio doors as much as shop owners with a street-facing window.',
        'Family-home patio doors, basement windows and storefronts in Vieux-Terrebonne and the Lachenaie commercial areas are the usual surfaces.',
        'Does security film protect children near a large low window?',
        'It limits flying shards: if the pane breaks, most pieces stay bonded to the film instead of falling. It does not make the window unbreakable and does not replace the safety glazing the code may require near floors or doors. We identify the glass during the visit.',
      ],
    },
    'pellicule-decorative': {
      fr: [
        "Commerces du centre ancien, cliniques et maisons récentes de Terrebonne utilisent le givré pour l'intimité autant que pour le style.",
        "Vitrines et portes de boutiques, cloisons de bureaux et fenêtres de sous-sol à la hauteur du terrain se prêtent bien aux bandes et aux motifs.",
        'Peut-on afficher les heures d’ouverture avec une pellicule décorative ?',
        "Oui. Le nom, le logo et les heures peuvent être découpés dans un film givré appliqué sur la porte ou la vitrine. C'est discret, lisible et retirable lorsque l'information change. Envoyez-nous le texte exact et le logo : nous confirmons la mise en page avec vous avant la découpe et la pose.",
      ],
      en: [
        'Old-centre shops, clinics and newer homes in Terrebonne use frosted film for style as much as privacy.',
        'Shop windows and doors, office partitions and basement windows at ground height lend themselves to bands and patterns.',
        'Can opening hours be shown with decorative film?',
        'Yes. Name, logo and hours can be cut from frosted film applied to the door or shop window. It is discreet, readable and removable when the information changes. Send us the exact text and logo: we confirm the layout with you before cutting and installing.',
      ],
    },
  },
  'pointe-claire': {
    'pellicule-solaire': {
      fr: [
        "À Pointe-Claire, la proximité du lac Saint-Louis ajoute de la réflexion à la lumière d'après-midi pour les maisons tournées vers l'eau. À l'intérieur des terres, ce sont les grandes fenêtres des salons qui chauffent.",
        "Le village de Pointe-Claire réunit des maisons anciennes; les quartiers voisins comptent beaucoup de bungalows et de split-levels d'après-guerre. Au nord, près de la Transcanadienne et du boulevard Hymus, des bureaux aux larges bandes vitrées reçoivent le soleil toute la journée.",
        'La pellicule solaire convient-elle à un split-level des années 1960 à Pointe-Claire ?',
        "Oui dans la majorité des cas, mais cela dépend des fenêtres actuelles. Plusieurs maisons de cette époque ont été refaites avec des unités scellées, d'autres conservent du vitrage d'origine. Nous vérifions chaque type, car le film compatible n'est pas le même, puis nous comparons la clarté sur la grande fenêtre du salon.",
      ],
      en: [
        'In Pointe-Claire, the closeness of Lac Saint-Louis adds reflection to afternoon light for homes facing the water. Further inland, it is the big living room windows that heat up.',
        'Pointe-Claire Village has older houses; the neighbouring areas have many post-war bungalows and split-levels. To the north, near the Trans-Canada and Hymus Boulevard, offices with wide bands of glass take the sun all day.',
        'Does solar film suit a 1960s split-level in Pointe-Claire?',
        'Yes in most cases, but it depends on the current windows. Many homes of that period have been refitted with sealed units, others keep original glazing. We check each type, because the compatible film differs, then compare clarity on the large living room window.',
      ],
    },
    'pellicule-intimite': {
      fr: [
        "Près du village et du bord de l'eau, les passants sont nombreux à la belle saison. Une pellicule d'intimité permet de garder les fenêtres dégagées.",
        "Maisons à quelques pas du trottoir dans le village, split-levels aux salons surélevés et bureaux de plain-pied près des zones commerciales n'exposent pas leurs occupants de la même façon.",
        'Comment protéger une façade près du trottoir au village de Pointe-Claire ?',
        "Sur les fenêtres basses, un givré appliqué sur la partie inférieure coupe la vue des passants tout en gardant le ciel et la lumière en haut. Il change peu la lecture de la façade comparé à des rideaux fermés. Pour un secteur à caractère patrimonial, vérifiez les règles municipales avant de poser.",
      ],
      en: [
        'Near the village and the waterfront there are plenty of passers-by in the warm season. Privacy film lets you keep your windows uncovered.',
        'Village houses a few steps from the sidewalk, split-levels with raised living rooms and single-storey offices near commercial areas expose their occupants in different ways.',
        'How can I protect a front window close to the sidewalk in Pointe-Claire Village?',
        'On low windows, frost on the lower section blocks the view of passers-by while keeping sky and light above. It changes the facade far less than closed curtains. In an area with heritage character, check municipal rules before installing.',
      ],
    },
    'pellicule-securite': {
      fr: [
        "Commerces, bureaux et maisons de Pointe-Claire ont des vitrages accessibles qu'une pellicule peut renforcer sans changer les cadres.",
        "Portes-patio de bungalows, fenêtres basses de salles familiales à demi enterrées et entrées vitrées des locaux près du boulevard Saint-Jean et d'Hymus.",
        'Faut-il renforcer les fenêtres d’une salle familiale à demi enterrée ?',
        "C'est souvent une bonne priorité : ces fenêtres sont au ras du sol et parfois cachées par des arbustes. La pellicule de sécurité retient le verre si on le frappe, ce qui ralentit l'entrée et fait du bruit. Gardez aussi la fenêtre conforme aux exigences d'évacuation si la pièce sert de chambre.",
      ],
      en: [
        'Shops, offices and homes in Pointe-Claire have reachable glazing that film can reinforce without changing the frames.',
        'Bungalow patio doors, low windows of half-buried family rooms and glazed entrances of units near Saint-Jean Boulevard and Hymus.',
        'Should the windows of a half-buried family room be reinforced?',
        'It is often a good priority: these windows sit at ground level and may be hidden by shrubs. Security film holds the glass if struck, which slows entry and makes noise. Keep the window compliant with escape requirements if the room is used as a bedroom.',
      ],
    },
    'pellicule-decorative': {
      fr: [
        "Le givré est prisé dans les bureaux de Pointe-Claire pour isoler une salle de réunion sans perdre la lumière, et à la maison pour les portes vitrées.",
        "Immeubles de bureaux et locaux d'affaires du nord de la ville, cliniques, commerces du village et portes intérieures vitrées des maisons.",
        'Quelle pellicule décorative pour une salle de réunion dans un bureau de Pointe-Claire ?',
        "Une bande givrée à la hauteur des yeux assis et debout offre de la discrétion tout en laissant la lumière circuler. Un givré complet convient aux entretiens confidentiels. Aucune pellicule n'insonorise la pièce : elle règle la vue seulement. Nous pouvons intégrer un logo ou des motifs découpés sur mesure.",
      ],
      en: [
        'Frosted film is popular in Pointe-Claire offices to screen a meeting room without losing light, and at home for glazed doors.',
        'Office buildings and business units in the north of the city, clinics, village shops and glazed interior doors in homes.',
        'Which decorative film suits a meeting room in a Pointe-Claire office?',
        'A frosted band at seated and standing eye height gives discretion while letting light travel. Full frosting suits confidential conversations. No film soundproofs a room: it only deals with sight. We can include a logo or custom cut patterns.',
      ],
    },
  },
  kirkland: {
    'pellicule-solaire': {
      fr: [
        "Kirkland est surtout faite de grandes maisons unifamiliales avec de généreuses fenêtres sur la cour. Quand la cour donne à l'ouest ou au sud, le rez-de-chaussée accumule la chaleur en fin de journée.",
        "Des cottages et des maisons à demi-étages bâtis depuis les années 1970, souvent avec porte-patio, fenêtres en baie et solarium, plus des bureaux dans le secteur d'affaires près de l'autoroute 40.",
        'Peut-on traiter une grande fenêtre en baie à Kirkland sans l’assombrir ?',
        "Oui. Les pellicules solaires claires rejettent une partie de la chaleur en modifiant peu la lumière; les versions plus foncées ou réfléchissantes en rejettent davantage. Sur une baie, les trois vitres n'ont pas toutes la même exposition : on peut ne traiter que celles qui reçoivent le soleil, après comparaison d'échantillons.",
      ],
      en: [
        'Kirkland is mostly large single-family homes with generous windows onto the yard. When that yard faces west or south, the ground floor builds up heat late in the day.',
        'Two-storey and split-level homes built since the 1970s, often with patio doors, bay windows and sunrooms, plus offices in the business area near Highway 40.',
        'Can a large bay window in Kirkland be treated without darkening it?',
        'Yes. Clear solar films reject part of the heat while changing the light little; darker or reflective versions reject more. On a bay, the three panes do not get the same exposure: we can treat only the ones that catch the sun, after comparing samples.',
      ],
    },
    'pellicule-intimite': {
      fr: [
        "Dans les rues résidentielles de Kirkland, les arbres donnent de l'intimité en été, beaucoup moins l'hiver. Les fenêtres latérales et les entrées restent visibles toute l'année.",
        "Maisons avec vitres latérales à l'entrée, salles de bain à l'étage face au voisin et bureaux à domicile donnant sur la rue.",
        'Comment garder la lumière dans un bureau à domicile à Kirkland tout en cachant l’écran ?',
        "Une pellicule réfléchissante limite la vue depuis la rue pendant le jour et réduit souvent l'éblouissement, deux avantages devant un écran. Si vous travaillez le soir avec la lumière allumée, ajoutez un store ou choisissez un givré sur la partie basse, qui masque l'écran à toute heure.",
      ],
      en: [
        "On Kirkland's residential streets, trees give privacy in summer and much less in winter. Side windows and entrances stay visible all year.",
        'Homes with sidelights at the entrance, upstairs bathrooms facing a neighbour and home offices looking onto the street.',
        'How can I keep light in a Kirkland home office while hiding the screen?',
        'Reflective film limits the view from the street during the day and often reduces glare, two gains in front of a screen. If you work in the evening with the light on, add a blind or choose frost on the lower section, which hides the screen at any hour.',
      ],
    },
    'pellicule-securite': {
      fr: [
        "Les grandes portes-patio des maisons de Kirkland, à l'abri des regards de la rue, méritent une attention particulière.",
        "Maisons unifamiliales à porte-patio double et fenêtres de sous-sol, ainsi que des vitrages de locaux d'affaires près de la Transcanadienne.",
        'Quelle est la fenêtre à protéger en premier dans une maison de Kirkland ?',
        "Généralement la porte-patio arrière : grande, accessible et invisible de la rue. Viennent ensuite les vitres près d'une serrure, puis les fenêtres de sous-sol. La pellicule retient le verre et fait perdre du temps à un intrus; elle fonctionne mieux avec de bonnes serrures, un éclairage extérieur et une alarme.",
      ],
      en: [
        'The large patio doors of Kirkland homes, screened from the street, deserve particular attention.',
        'Single-family houses with double patio doors and basement windows, as well as glazing in business units near the Trans-Canada.',
        'Which window should be protected first in a Kirkland home?',
        'Usually the back patio door: large, reachable and out of sight of the street. Next come panes near a lock, then basement windows. Film holds the glass and costs an intruder time; it works best with good locks, outdoor lighting and an alarm.',
      ],
    },
    'pellicule-decorative': {
      fr: [
        "À Kirkland, le givré sert surtout à habiller une entrée, une salle de bain ou un bureau à domicile sans perdre la clarté.",
        "Portes françaises entre le salon et le bureau, panneaux latéraux d'entrée, fenêtres de salle de bain et cloisons des bureaux du secteur d'affaires.",
        'Les portes françaises d’un bureau à domicile peuvent-elles être givrées ?',
        "Oui. Chaque carreau est coupé et posé individuellement, en givré complet ou avec une bande claire. On obtient de la discrétion pour les appels vidéo sans fermer la lumière. Le temps de pose dépend surtout du nombre de petits carreaux, ce que nous comptons lors de la visite pour établir le devis.",
      ],
      en: [
        'In Kirkland, frosted film is mostly used to dress an entrance, bathroom or home office without losing brightness.',
        'French doors between living room and office, entrance sidelights, bathroom windows and partitions in business-area offices.',
        'Can the French doors of a home office be frosted?',
        'Yes. Each pane is cut and applied individually, fully frosted or with a clear band. You get discretion for video calls without closing off the light. Installation time depends mainly on the number of small panes, which we count during the visit to prepare the quote.',
      ],
    },
  },
};

for (const extra of [extra1, extra2, extra3, extra4]) {
  for (const [city, services] of Object.entries(extra)) {
    for (const [service, more] of Object.entries(services)) {
      cityDetails[city][service].fr.push(...more.fr);
      cityDetails[city][service].en.push(...more.en);
    }
  }
}

for (const [city, visit] of Object.entries(visits)) {
  for (const detail of Object.values(cityDetails[city])) {
    detail.fr.push(...visit.fr);
    detail.en.push(...visit.en);
  }
}

for (const [city, { visit, ...services }] of Object.entries({ ...moreA, ...moreB })) {
  for (const [service, m] of Object.entries(services)) {
    for (const lang of ['fr', 'en'] as const) {
      const [heading, advice, q2, a2, q3, a3] = m[lang];
      cityDetails[city][service][lang].push(heading, advice, q2, a2, '', '', q3, a3, ...visit[lang], ...after[city as keyof typeof after][lang]);
    }
  }
}
