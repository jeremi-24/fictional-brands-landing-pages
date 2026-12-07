// Everything the page says and shows. First what the three languages share: brand, links, pictures,
// prices and demo numbers. Then one block of words per language, all shaped like `fr`.
// Logos, quotes, figures, prices, people and vehicles are invented examples.
// Colours are in src/styles/app.css; the tab title, link preview and font are in index.html.

export const BRAND = 'Rode';
/** where every "contact sales" and "request a demo" button goes */
export const CONTACT = 'mailto:bonjour@example.com';
/** the author's links, in the footer */
export const AUTHOR = {
  linkedin: 'https://www.linkedin.com/in/j%C3%A9r%C3%A9mie-ekou%C3%A9-a95873308/',
  github: 'https://github.com/jeremi-24',
  source: 'https://github.com/jeremi-24/fictional-brands-landing-pages/tree/main/landing-pages/rode',
};

/** the logo strip under the first screen */
export const PARTNERS = ['Nordel', 'Kargolab', 'Altaroute', 'Bellmer', 'Ostrane', 'Vektor'];

/** files of public/photos. The first one carries the vehicle cards: width and height are those of the file */
export const PHOTOS = {
  hero: { file: 'flotte.webp', width: 1408, height: 768 },
  closing: 'flotte.webp',
  fleets: ['camions.webp', 'utilitaires.webp', 'supervision.webp'],
  steps: ['etape-1.webp', 'etape-2.webp', 'etape-3.webp', 'etape-4.webp'],
};

/* the cards over the opening picture. x, y: their top left corner, in percent of the free part of the picture.
 * Small screens only show the last card.
 */
export const HERO_CARDS = [
  { x: 57, y: 5, id: 'RD-052', status: 'alert', fuel: 41 },
  { x: 79, y: 34, id: 'RD-431', status: 'arrived', fuel: 63 },
  { x: 53, y: 56, id: 'RD-204', status: 'depot', fuel: 82 },
] as const;

/** the vehicles that can be searched in the tracking demo; progress: share of the trip done, 0 to 1 */
export const VEHICLES = [
  { id: 'RD-204', kind: 'truck', status: 'moving', speed: 54, distance: 38, stops: 3, progress: 0.55 },
  { id: 'RD-117', kind: 'van', status: 'arrived', speed: 0, distance: 21, stops: 1, progress: 1 },
  { id: 'RD-388', kind: 'motorbike', status: 'stopped', speed: 0, distance: 12, stops: 6, progress: 0.45 },
] as const;

/** the vehicles listed in the features table and in the monthly report */
export const FLEET = [
  { id: 'RD-204', status: 'moving', speed: 54, km: 612, hours: 31, stops: 42 },
  { id: 'RD-117', status: 'arrived', speed: 0, km: 388, hours: 19, stops: 57 },
  { id: 'RD-388', status: 'stopped', speed: 0, km: 204, hours: 14, stops: 66 },
  { id: 'RD-052', status: 'moving', speed: 61, km: 744, hours: 36, stops: 28 },
] as const;

/** one per plan: per vehicle and per month, null for "on quote". A year costs ten months (src/logic.ts) */
export const PRICES = [0, 6, null];
export const CURRENCY = 'EUR';
/** which plan gets the dark card */
export const FEATURED_PLAN = 1;

const fr = {
  meta: { title: 'Rode : suivi GPS de véhicules' },
  locale: 'fr-FR',
  quoteMarks: ['« ', ' »'],
  names: { 'RD-204': 'Camion 12', 'RD-117': 'Fourgon 3', 'RD-388': 'Moto 7', 'RD-052': 'Camion 4', 'RD-431': 'Camion 9' },
  statuses: { moving: 'En route', arrived: 'Arrivé', stopped: 'À l’arrêt', depot: 'Au dépôt', alert: 'Alerte' },
  hours: (n: number) => `${n} h`,
  nav: {
    links: [
      { label: 'Plateforme', href: '#suivi' },
      { label: 'Flottes', href: '#flottes' },
      { label: 'Fonctions', href: '#fonctions' },
      { label: 'Déploiement', href: '#fonctionnement' },
      { label: 'Tarifs', href: '#tarifs' },
      { label: 'Clients', href: '#avis' },
    ],
    demo: 'Voir la démo',
    sales: 'Contacter les ventes',
    menu: 'Menu principal',
    mobileMenu: 'Menu mobile',
    open: 'Ouvrir le menu',
    close: 'Fermer le menu',
    language: 'Langue',
  },
  hero: {
    title: 'Pilotez toute votre flotte depuis un seul poste.',
    text: 'Position, trajets, arrêts et alertes de vos camions, utilitaires et motos, réunis dans une même console.',
    primary: 'Demander une démo',
    secondary: 'Voir le suivi en direct',
    points: ['Installation sur votre propre serveur', 'Accès par API', 'Un interlocuteur dédié'],
    alt: 'Dépôt vu du ciel, camions et utilitaires garés en rangs',
    cardsLabel: 'Exemples de véhicules suivis',
    fuel: 'Carburant',
    rows: {
      'RD-052': [['Moteur allumé', '20 min'], ['Conducteur', 'L. Perrin']],
      'RD-431': [['Arrivée', '6 h 48'], ['Conducteur', 'A. Diallo']],
      'RD-204': [['Départ', '7 h 30'], ['Destination', 'Quai 4, port']],
    },
  },
  tracking: {
    label: 'Suivi en direct',
    title: 'Sachez où se trouve chaque véhicule.',
    text: 'Saisissez son numéro pour voir sa position, sa vitesse et son trajet du jour.',
    input: 'Numéro du véhicule',
    placeholder: (id: string) => `Numéro, ex. ${id}`,
    button: 'Localiser',
    examples: 'Exemples :',
    notFound: (id: string) => `Aucun véhicule avec ce numéro. Essayez ${id}.`,
    tabs: ['Trajet en cours', 'Résumé du jour'],
    fields: { speed: 'Vitesse', eta: 'Arrivée', to: 'Destination', from: 'Départ', zone: 'Zone', status: 'Statut', distance: 'Distance', driveTime: 'Conduite', stops: 'Arrêts', leftFrom: 'Parti de' },
    mapLabel: (name: string) => `Position de ${name} sur son trajet`,
    trips: {
      'RD-204': { eta: '14 h 35', driveTime: '2 h 10', zone: 'Secteur nord', from: 'Entrepôt central', to: 'Quai 4, port' },
      'RD-117': { eta: '11 h 02', driveTime: '48 min', zone: 'Centre', from: 'Gare de fret', to: 'Marché couvert' },
      'RD-388': { eta: 'en pause', driveTime: '1 h 05', zone: 'Rive est', from: 'Agence', to: 'Rue des Tilleuls' },
    },
  },
  map: { label: 'Plan de ville avec le trajet d’un véhicule', streets: ['Rue des Tilleuls', 'Avenue du Port', 'Parc', 'Gare'], stops: ['Arrêt 12 min', 'Arrêt 25 min'] },
  fleets: {
    label: 'Gestion de flotte',
    title: 'De la route au poste de supervision.',
    cards: [
      { alt: 'Camions alignés sur le parc d’un transporteur', title: 'Transport routier', text: 'Longues distances : trajets, arrêts et heures de conduite.' },
      { alt: 'Utilitaires de livraison garés devant un entrepôt', title: 'Livraison urbaine', text: 'Tournées en ville : positions, zones et heures d’arrivée.' },
      { alt: 'Responsable d’exploitation devant ses écrans', title: 'Exploitation', text: 'Au bureau : une vue de toute la flotte et ses alertes.' },
    ],
  },
  features: {
    label: 'Fonctions',
    title: 'Ce qu’une équipe d’exploitation suit chaque jour.',
    live: { title: 'Suivi en direct', text: 'La position et la vitesse de chaque véhicule, mises à jour en continu.' },
    alerts: {
      title: 'Alertes',
      text: 'Excès de vitesse, arrêt prolongé, boîtier débranché : vous êtes prévenu aussitôt.',
      example: { title: 'Excès de vitesse', text: 'Camion 12 roule à 104 km/h', time: '1 min' },
    },
    zones: { title: 'Zones', text: 'Dessinez un périmètre et soyez prévenu à chaque entrée et sortie.', example: 'Moto 7 a quitté la zone' },
    reports: { title: 'Rapports', text: 'Kilomètres, temps de conduite et arrêts, véhicule par véhicule.', days: ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'] },
  },
  supervision: {
    label: 'Poste de supervision',
    title: 'Les rapports du mois, prêts pour la direction.',
    text: 'Au bureau, la console réunit toute la flotte. Sur le terrain, le téléphone reçoit les alertes.',
    points: ['Kilomètres et temps de conduite par véhicule', 'Arrêts et alertes du mois', 'Historique conservé un an'],
    button: 'Demander une démo',
    screenLabel: 'Rapport mensuel de la flotte sur un écran d’ordinateur',
    /* the report drawn on the monitor; the last menu entry is the open one */
    report: {
      menu: ['Carte', 'Véhicules', 'Trajets', 'Alertes', 'Rapports'],
      title: 'Rapport mensuel',
      search: 'Rechercher un véhicule',
      figures: [['Kilomètres', '28 450'], ['Conduite', '862 h'], ['Arrêts', '1 930'], ['Alertes', '74']],
      chart: 'Kilomètres par jour',
      columns: ['Véhicule', 'Kilomètres', 'Conduite', 'Arrêts'],
    },
    /* the screen of the phone; its alerts are about RD-204, RD-388 and RD-117, the second tab is the open one */
    phone: {
      title: 'Alertes',
      day: 'Aujourd’hui',
      alerts: [
        { event: 'Excès de vitesse', time: '9:32' },
        { event: 'Sortie de zone', time: '9:05' },
        { event: 'Arrêt prolongé', time: '8:47' },
      ],
      tabs: ['Carte', 'Alertes', 'Véhicules'],
    },
  },
  steps: {
    label: 'Déploiement',
    title: 'Quatre étapes, du boîtier à la carte.',
    items: [
      { title: 'Branchez', alt: 'Un boîtier GPS branché sous le tableau de bord', text: 'Un boîtier GPS dans le véhicule, ou simplement un téléphone.', done: 'Appareil reconnu', card: ['Appareil : connecté', 'Signal : bon', 'Alimentation : véhicule'] },
      { title: 'Ajoutez le véhicule', alt: 'Une personne enregistre un véhicule sur son ordinateur', text: 'Donnez-lui un nom et saisissez le numéro de l’appareil.', done: 'Véhicule ajouté', card: ['Nom : Camion 12', 'Numéro : RD-204', 'Type : camion'] },
      { title: 'Suivez en direct', alt: 'Une personne suit la flotte sur de grands écrans', text: 'Il apparaît sur la carte, avec sa vitesse et sa position.', done: 'Suivi en cours', card: ['Statut : en route', 'Vitesse : 54 km/h', 'Zone : secteur nord'] },
      { title: 'Rejouez le trajet', alt: 'Deux personnes relisent le rapport d’un trajet', text: 'Départ, arrêts et arrivée restent consultables.', done: 'Trajet enregistré', card: ['Distance : 38 km', 'Conduite : 2 h 10', 'Arrêts : 3'] },
    ],
  },
  pricing: {
    label: 'Tarifs',
    title: 'Un prix par véhicule.',
    note: 'Prix d’exemple, à remplacer par les vôtres.',
    periodLabel: 'Rythme de paiement',
    periods: ['Mensuel', 'Annuel, 2 mois offerts'],
    onQuote: 'Sur devis',
    perMonth: '/ mois',
    perVehicle: 'par véhicule',
    paidYearly: ', payé à l’année',
    plans: [
      { name: 'Essai', intro: 'Pour un ou deux véhicules', action: 'Commencer', lines: ['Jusqu’à 2 véhicules', 'Position en direct', '7 jours de trajets', 'Aide par e-mail'] },
      { name: 'Flotte', intro: 'Pour suivre une équipe', action: 'Choisir Flotte', lines: ['Véhicules sans limite', 'Alertes et zones', '1 an de trajets', 'Rapports par véhicule'] },
      { name: 'Sur mesure', intro: 'Pour les grandes flottes', action: 'Nous écrire', lines: ['Sur votre propre serveur', 'À vos couleurs', 'Accès par API', 'Un interlocuteur dédié'] },
    ],
  },
  customers: {
    label: 'Clients',
    title: 'Ce qu’en disent les équipes d’exploitation.',
    note: 'Avis et chiffres d’exemple, à remplacer par les vôtres.',
    previous: 'Avis précédent',
    next: 'Avis suivant',
    quotes: [
      { text: 'Le matin, je vois d’un coup d’œil qui est parti et qui est encore au dépôt. Je n’appelle plus chaque conducteur.', name: 'Camille Martin', role: 'Responsable de flotte, entreprise d’exemple' },
      { text: 'Quand un client demande où est sa livraison, je réponds avec une heure d’arrivée au lieu d’une supposition.', name: 'Sam Keller', role: 'Service client, entreprise d’exemple' },
      { text: 'Le rapport de fin de mois me donne les kilomètres par véhicule sans ressaisir les carnets de bord.', name: 'Noor Haddad', role: 'Comptabilité, entreprise d’exemple' },
    ],
    figures: [['24', 'véhicules suivis'], ['61', 'trajets par jour'], ['3', 'alertes par jour'], ['1 an', 'd’historique']],
  },
  closing: {
    label: 'Démonstration sur vos véhicules',
    title: 'Commencez avec un premier véhicule.',
    text: 'Un boîtier ou un téléphone suffit pour l’afficher sur la carte.',
    primary: 'Contacter les ventes',
    secondary: 'Revoir la démo',
    alt: 'Camions et utilitaires d’une flotte garés en rangs',
  },
  footer: {
    tagline: 'Suivi GPS de véhicules pour les entreprises.',
    columns: [
      { title: 'Produit', links: [['Suivi', '#suivi'], ['Fonctions', '#fonctions'], ['Tarifs', '#tarifs'], ['Supervision', '#supervision']] },
      { title: 'Découvrir', links: [['Flottes', '#flottes'], ['Déploiement', '#fonctionnement'], ['Clients', '#avis']] },
      { title: 'Contact', links: [['Contacter les ventes', CONTACT]] },
    ],
    social: 'Réseaux',
    source: 'Code source de la page',
    made: 'Réalisé par jeremi-24',
    copyright: '© 2026 Rode. Marque fictive, page open source.',
  },
};

export type Site = typeof fr;

const en: Site = {
  meta: { title: 'Rode: GPS vehicle tracking' },
  locale: 'en-GB',
  quoteMarks: ['“', '”'],
  names: { 'RD-204': 'Truck 12', 'RD-117': 'Van 3', 'RD-388': 'Bike 7', 'RD-052': 'Truck 4', 'RD-431': 'Truck 9' },
  statuses: { moving: 'On the road', arrived: 'Arrived', stopped: 'Stopped', depot: 'At depot', alert: 'Alert' },
  hours: (n) => `${n} h`,
  nav: {
    links: [
      { label: 'Platform', href: '#suivi' },
      { label: 'Fleets', href: '#flottes' },
      { label: 'Features', href: '#fonctions' },
      { label: 'Rollout', href: '#fonctionnement' },
      { label: 'Pricing', href: '#tarifs' },
      { label: 'Customers', href: '#avis' },
    ],
    demo: 'See the demo',
    sales: 'Contact sales',
    menu: 'Main menu',
    mobileMenu: 'Mobile menu',
    open: 'Open the menu',
    close: 'Close the menu',
    language: 'Language',
  },
  hero: {
    title: 'Run your whole fleet from a single desk.',
    text: 'Positions, trips, stops and alerts for your trucks, vans and motorbikes, all in one console.',
    primary: 'Request a demo',
    secondary: 'See live tracking',
    points: ['Runs on your own server', 'API access', 'A dedicated contact'],
    alt: 'A depot seen from above, trucks and vans parked in rows',
    cardsLabel: 'Examples of tracked vehicles',
    fuel: 'Fuel',
    rows: {
      'RD-052': [['Engine idling', '20 min'], ['Driver', 'L. Perrin']],
      'RD-431': [['Arrived', '6:48 am'], ['Driver', 'A. Diallo']],
      'RD-204': [['Departs', '7:30 am'], ['Destination', 'Dock 4, port']],
    },
  },
  tracking: {
    label: 'Live tracking',
    title: 'Know where every vehicle is.',
    text: 'Enter its number to see its position, its speed and today’s trip.',
    input: 'Vehicle number',
    placeholder: (id) => `Number, e.g. ${id}`,
    button: 'Locate',
    examples: 'Examples:',
    notFound: (id) => `No vehicle with this number. Try ${id}.`,
    tabs: ['Current trip', 'Today’s summary'],
    fields: { speed: 'Speed', eta: 'Arrival', to: 'Destination', from: 'Departure', zone: 'Zone', status: 'Status', distance: 'Distance', driveTime: 'Driving', stops: 'Stops', leftFrom: 'Left from' },
    mapLabel: (name) => `Position of ${name} on its trip`,
    trips: {
      'RD-204': { eta: '2:35 pm', driveTime: '2 h 10', zone: 'North sector', from: 'Central warehouse', to: 'Dock 4, port' },
      'RD-117': { eta: '11:02 am', driveTime: '48 min', zone: 'City centre', from: 'Freight station', to: 'Covered market' },
      'RD-388': { eta: 'on a break', driveTime: '1 h 05', zone: 'East bank', from: 'Branch office', to: 'Linden Street' },
    },
  },
  map: { label: 'Town map with a vehicle’s trip', streets: ['Linden Street', 'Harbour Avenue', 'Park', 'Station'], stops: ['Stop 12 min', 'Stop 25 min'] },
  fleets: {
    label: 'Fleet management',
    title: 'From the road to the control desk.',
    cards: [
      { alt: 'Trucks lined up in a haulier’s yard', title: 'Road haulage', text: 'Long distances: trips, stops and driving hours.' },
      { alt: 'Delivery vans parked outside a warehouse', title: 'City delivery', text: 'Rounds in town: positions, zones and arrival times.' },
      { alt: 'An operations manager at their screens', title: 'Operations', text: 'At the office: the whole fleet and its alerts in one view.' },
    ],
  },
  features: {
    label: 'Features',
    title: 'What an operations team follows every day.',
    live: { title: 'Live tracking', text: 'The position and speed of every vehicle, updated continuously.' },
    alerts: {
      title: 'Alerts',
      text: 'Speeding, long stop, unplugged tracker: you are told right away.',
      example: { title: 'Speeding', text: 'Truck 12 is doing 104 km/h', time: '1 min' },
    },
    zones: { title: 'Zones', text: 'Draw a perimeter and be told of every entry and exit.', example: 'Bike 7 has left the zone' },
    reports: { title: 'Reports', text: 'Mileage, driving time and stops, vehicle by vehicle.', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
  },
  supervision: {
    label: 'Control desk',
    title: 'Monthly reports, ready for management.',
    text: 'At the office, the console brings the whole fleet together. In the field, the phone gets the alerts.',
    points: ['Mileage and driving time per vehicle', 'Stops and alerts of the month', 'One year of history'],
    button: 'Request a demo',
    screenLabel: 'Monthly fleet report on a computer screen',
    report: {
      menu: ['Map', 'Vehicles', 'Trips', 'Alerts', 'Reports'],
      title: 'Monthly report',
      search: 'Find a vehicle',
      figures: [['Mileage', '28,450'], ['Driving', '862 h'], ['Stops', '1,930'], ['Alerts', '74']],
      chart: 'Kilometres per day',
      columns: ['Vehicle', 'Mileage', 'Driving', 'Stops'],
    },
    phone: {
      title: 'Alerts',
      day: 'Today',
      alerts: [
        { event: 'Speeding', time: '9:32' },
        { event: 'Left the zone', time: '9:05' },
        { event: 'Long stop', time: '8:47' },
      ],
      tabs: ['Map', 'Alerts', 'Vehicles'],
    },
  },
  steps: {
    label: 'Rollout',
    title: 'Four steps, from tracker to map.',
    items: [
      { title: 'Plug in', alt: 'A GPS tracker plugged in under a dashboard', text: 'A GPS tracker in the vehicle, or simply a phone.', done: 'Device recognised', card: ['Device: connected', 'Signal: good', 'Power: vehicle'] },
      { title: 'Add the vehicle', alt: 'Someone registers a vehicle on a laptop', text: 'Give it a name and enter the device number.', done: 'Vehicle added', card: ['Name: Truck 12', 'Number: RD-204', 'Type: truck'] },
      { title: 'Follow it live', alt: 'Someone follows the fleet on large screens', text: 'It appears on the map, with its speed and position.', done: 'Tracking', card: ['Status: on the road', 'Speed: 54 km/h', 'Zone: north sector'] },
      { title: 'Replay the trip', alt: 'Two people go over a trip report', text: 'Departure, stops and arrival stay available.', done: 'Trip saved', card: ['Distance: 38 km', 'Driving: 2 h 10', 'Stops: 3'] },
    ],
  },
  pricing: {
    label: 'Pricing',
    title: 'One price per vehicle.',
    note: 'Example prices, replace them with yours.',
    periodLabel: 'Billing period',
    periods: ['Monthly', 'Yearly, 2 months free'],
    onQuote: 'On quote',
    perMonth: '/ month',
    perVehicle: 'per vehicle',
    paidYearly: ', billed yearly',
    plans: [
      { name: 'Trial', intro: 'For one or two vehicles', action: 'Get started', lines: ['Up to 2 vehicles', 'Live position', '7 days of trips', 'Email support'] },
      { name: 'Fleet', intro: 'To follow a team', action: 'Choose Fleet', lines: ['Unlimited vehicles', 'Alerts and zones', '1 year of trips', 'Reports per vehicle'] },
      { name: 'Custom', intro: 'For large fleets', action: 'Write to us', lines: ['On your own server', 'In your colours', 'API access', 'A dedicated contact'] },
    ],
  },
  customers: {
    label: 'Customers',
    title: 'What operations teams say.',
    note: 'Example quotes and figures, replace them with yours.',
    previous: 'Previous quote',
    next: 'Next quote',
    quotes: [
      { text: 'In the morning I see at a glance who has left and who is still at the depot. I no longer call every driver.', name: 'Camille Martin', role: 'Fleet manager, example company' },
      { text: 'When a customer asks where their delivery is, I answer with an arrival time instead of a guess.', name: 'Sam Keller', role: 'Customer service, example company' },
      { text: 'The end-of-month report gives me the mileage per vehicle without retyping the logbooks.', name: 'Noor Haddad', role: 'Accounting, example company' },
    ],
    figures: [['24', 'vehicles tracked'], ['61', 'trips a day'], ['3', 'alerts a day'], ['1 yr', 'of history']],
  },
  closing: {
    label: 'A demo on your vehicles',
    title: 'Start with a first vehicle.',
    text: 'A tracker or a phone is enough to see it on the map.',
    primary: 'Contact sales',
    secondary: 'See the demo again',
    alt: 'A fleet’s trucks and vans parked in rows',
  },
  footer: {
    tagline: 'GPS vehicle tracking for businesses.',
    columns: [
      { title: 'Product', links: [['Tracking', '#suivi'], ['Features', '#fonctions'], ['Pricing', '#tarifs'], ['Control desk', '#supervision']] },
      { title: 'Explore', links: [['Fleets', '#flottes'], ['Rollout', '#fonctionnement'], ['Customers', '#avis']] },
      { title: 'Contact', links: [['Contact sales', CONTACT]] },
    ],
    social: 'Social',
    source: 'Source code of this page',
    made: 'Made by jeremi-24',
    copyright: '© 2026 Rode. A fictional brand, an open-source page.',
  },
};

const de: Site = {
  meta: { title: 'Rode: GPS-Ortung für Fahrzeuge' },
  locale: 'de-DE',
  quoteMarks: ['„', '“'],
  names: { 'RD-204': 'Lkw 12', 'RD-117': 'Transporter 3', 'RD-388': 'Motorrad 7', 'RD-052': 'Lkw 4', 'RD-431': 'Lkw 9' },
  statuses: { moving: 'Unterwegs', arrived: 'Angekommen', stopped: 'Steht', depot: 'Im Depot', alert: 'Warnung' },
  hours: (n) => `${n} Std.`,
  nav: {
    links: [
      { label: 'Plattform', href: '#suivi' },
      { label: 'Flotten', href: '#flottes' },
      { label: 'Funktionen', href: '#fonctions' },
      { label: 'Einführung', href: '#fonctionnement' },
      { label: 'Preise', href: '#tarifs' },
      { label: 'Kunden', href: '#avis' },
    ],
    demo: 'Demo ansehen',
    sales: 'Vertrieb kontaktieren',
    menu: 'Hauptmenü',
    mobileMenu: 'Mobiles Menü',
    open: 'Menü öffnen',
    close: 'Menü schließen',
    language: 'Sprache',
  },
  hero: {
    title: 'Ihre ganze Flotte an einem einzigen Arbeitsplatz.',
    text: 'Positionen, Fahrten, Stopps und Warnungen Ihrer Lkw, Transporter und Motorräder in einer Konsole.',
    primary: 'Demo anfragen',
    secondary: 'Live-Ortung ansehen',
    points: ['Auf Ihrem eigenen Server', 'Zugriff per API', 'Ein fester Ansprechpartner'],
    alt: 'Ein Depot von oben, Lkw und Transporter in Reihen',
    cardsLabel: 'Beispiele georteter Fahrzeuge',
    fuel: 'Tank',
    rows: {
      'RD-052': [['Motor läuft', '20 Min.'], ['Fahrer', 'L. Perrin']],
      'RD-431': [['Ankunft', '6:48 Uhr'], ['Fahrer', 'A. Diallo']],
      'RD-204': [['Abfahrt', '7:30 Uhr'], ['Ziel', 'Kai 4, Hafen']],
    },
  },
  tracking: {
    label: 'Live-Ortung',
    title: 'Wissen, wo jedes Fahrzeug ist.',
    text: 'Geben Sie die Nummer ein und sehen Sie Position, Tempo und die Fahrt von heute.',
    input: 'Fahrzeugnummer',
    placeholder: (id) => `Nummer, z. B. ${id}`,
    button: 'Orten',
    examples: 'Beispiele:',
    notFound: (id) => `Kein Fahrzeug mit dieser Nummer. Versuchen Sie ${id}.`,
    tabs: ['Aktuelle Fahrt', 'Tagesübersicht'],
    fields: { speed: 'Tempo', eta: 'Ankunft', to: 'Ziel', from: 'Start', zone: 'Zone', status: 'Status', distance: 'Strecke', driveTime: 'Fahrzeit', stops: 'Stopps', leftFrom: 'Abfahrt von' },
    mapLabel: (name) => `Position von ${name} auf der Fahrt`,
    trips: {
      'RD-204': { eta: '14:35 Uhr', driveTime: '2 Std. 10', zone: 'Sektor Nord', from: 'Zentrallager', to: 'Kai 4, Hafen' },
      'RD-117': { eta: '11:02 Uhr', driveTime: '48 Min.', zone: 'Zentrum', from: 'Güterbahnhof', to: 'Markthalle' },
      'RD-388': { eta: 'Pause', driveTime: '1 Std. 05', zone: 'Ostufer', from: 'Filiale', to: 'Lindenstraße' },
    },
  },
  map: { label: 'Stadtplan mit der Fahrt eines Fahrzeugs', streets: ['Lindenstraße', 'Hafenallee', 'Park', 'Bahnhof'], stops: ['Halt 12 Min.', 'Halt 25 Min.'] },
  fleets: {
    label: 'Flottenmanagement',
    title: 'Von der Straße bis zur Leitstelle.',
    cards: [
      { alt: 'Lkw in Reihe auf dem Hof einer Spedition', title: 'Güterverkehr', text: 'Lange Strecken: Fahrten, Stopps und Lenkzeiten.' },
      { alt: 'Lieferwagen vor einem Lager', title: 'Stadtlieferung', text: 'Touren in der Stadt: Positionen, Zonen und Ankunftszeiten.' },
      { alt: 'Disposition vor den Bildschirmen', title: 'Betrieb', text: 'Im Büro: die ganze Flotte und ihre Warnungen auf einen Blick.' },
    ],
  },
  features: {
    label: 'Funktionen',
    title: 'Was eine Disposition täglich im Blick hat.',
    live: { title: 'Live-Ortung', text: 'Position und Tempo jedes Fahrzeugs, laufend aktualisiert.' },
    alerts: {
      title: 'Warnungen',
      text: 'Zu schnell, langer Halt, Gerät getrennt: Sie erfahren es sofort.',
      example: { title: 'Zu schnell', text: 'Lkw 12 fährt 104 km/h', time: '1 Min.' },
    },
    zones: { title: 'Zonen', text: 'Zeichnen Sie ein Gebiet und erfahren Sie jede Ein- und Ausfahrt.', example: 'Motorrad 7 hat die Zone verlassen' },
    reports: { title: 'Berichte', text: 'Kilometer, Fahrzeit und Stopps, Fahrzeug für Fahrzeug.', days: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'] },
  },
  supervision: {
    label: 'Leitstelle',
    title: 'Monatsberichte, fertig für die Geschäftsleitung.',
    text: 'Im Büro zeigt die Konsole die ganze Flotte. Unterwegs kommen die Warnungen aufs Handy.',
    points: ['Kilometer und Fahrzeit je Fahrzeug', 'Stopps und Warnungen des Monats', 'Ein Jahr Verlauf'],
    button: 'Demo anfragen',
    screenLabel: 'Monatsbericht der Flotte auf einem Bildschirm',
    report: {
      menu: ['Karte', 'Fahrzeuge', 'Fahrten', 'Warnungen', 'Berichte'],
      title: 'Monatsbericht',
      search: 'Fahrzeug suchen',
      figures: [['Kilometer', '28.450'], ['Fahrzeit', '862 Std.'], ['Stopps', '1.930'], ['Warnungen', '74']],
      chart: 'Kilometer pro Tag',
      columns: ['Fahrzeug', 'Kilometer', 'Fahrzeit', 'Stopps'],
    },
    phone: {
      title: 'Warnungen',
      day: 'Heute',
      alerts: [
        { event: 'Zu schnell', time: '9:32' },
        { event: 'Zone verlassen', time: '9:05' },
        { event: 'Langer Halt', time: '8:47' },
      ],
      tabs: ['Karte', 'Warnungen', 'Fahrzeuge'],
    },
  },
  steps: {
    label: 'Einführung',
    title: 'Vier Schritte vom Gerät zur Karte.',
    items: [
      { title: 'Anschließen', alt: 'Ein GPS-Gerät wird unter dem Armaturenbrett angeschlossen', text: 'Ein GPS-Gerät im Fahrzeug oder einfach ein Handy.', done: 'Gerät erkannt', card: ['Gerät: verbunden', 'Signal: gut', 'Strom: Fahrzeug'] },
      { title: 'Fahrzeug anlegen', alt: 'Eine Person legt ein Fahrzeug am Laptop an', text: 'Geben Sie ihm einen Namen und die Gerätenummer.', done: 'Fahrzeug angelegt', card: ['Name: Lkw 12', 'Nummer: RD-204', 'Typ: Lkw'] },
      { title: 'Live verfolgen', alt: 'Eine Person verfolgt die Flotte auf großen Bildschirmen', text: 'Es erscheint auf der Karte, mit Tempo und Position.', done: 'Ortung läuft', card: ['Status: unterwegs', 'Tempo: 54 km/h', 'Zone: Sektor Nord'] },
      { title: 'Fahrt nachsehen', alt: 'Zwei Personen prüfen den Bericht einer Fahrt', text: 'Start, Stopps und Ankunft bleiben abrufbar.', done: 'Fahrt gespeichert', card: ['Strecke: 38 km', 'Fahrzeit: 2 Std. 10', 'Stopps: 3'] },
    ],
  },
  pricing: {
    label: 'Preise',
    title: 'Ein Preis pro Fahrzeug.',
    note: 'Beispielpreise, ersetzen Sie sie durch Ihre.',
    periodLabel: 'Zahlweise',
    periods: ['Monatlich', 'Jährlich, 2 Monate gratis'],
    onQuote: 'Auf Anfrage',
    perMonth: '/ Monat',
    perVehicle: 'pro Fahrzeug',
    paidYearly: ', jährlich bezahlt',
    plans: [
      { name: 'Test', intro: 'Für ein oder zwei Fahrzeuge', action: 'Loslegen', lines: ['Bis zu 2 Fahrzeuge', 'Live-Position', '7 Tage Fahrten', 'Hilfe per E-Mail'] },
      { name: 'Flotte', intro: 'Für ein ganzes Team', action: 'Flotte wählen', lines: ['Unbegrenzt Fahrzeuge', 'Warnungen und Zonen', '1 Jahr Fahrten', 'Berichte je Fahrzeug'] },
      { name: 'Individuell', intro: 'Für große Flotten', action: 'Schreiben Sie uns', lines: ['Auf Ihrem eigenen Server', 'In Ihren Farben', 'Zugriff per API', 'Ein fester Ansprechpartner'] },
    ],
  },
  customers: {
    label: 'Kunden',
    title: 'Was Dispositionsteams sagen.',
    note: 'Beispielstimmen und Beispielzahlen, ersetzen Sie sie durch Ihre.',
    previous: 'Vorherige Stimme',
    next: 'Nächste Stimme',
    quotes: [
      { text: 'Morgens sehe ich auf einen Blick, wer unterwegs ist und wer noch im Depot steht. Ich rufe nicht mehr jeden Fahrer an.', name: 'Camille Martin', role: 'Fuhrparkleitung, Beispielfirma' },
      { text: 'Fragt ein Kunde nach seiner Lieferung, nenne ich eine Ankunftszeit statt einer Vermutung.', name: 'Sam Keller', role: 'Kundendienst, Beispielfirma' },
      { text: 'Der Monatsbericht liefert mir die Kilometer je Fahrzeug, ohne die Fahrtenbücher abzutippen.', name: 'Noor Haddad', role: 'Buchhaltung, Beispielfirma' },
    ],
    figures: [['24', 'Fahrzeuge geortet'], ['61', 'Fahrten pro Tag'], ['3', 'Warnungen pro Tag'], ['1 J.', 'Verlauf']],
  },
  closing: {
    label: 'Demo mit Ihren Fahrzeugen',
    title: 'Starten Sie mit einem Fahrzeug.',
    text: 'Ein Gerät oder ein Handy genügt, um es auf der Karte zu sehen.',
    primary: 'Vertrieb kontaktieren',
    secondary: 'Demo noch einmal',
    alt: 'Lkw und Transporter einer Flotte in Reihen',
  },
  footer: {
    tagline: 'GPS-Ortung von Fahrzeugen für Unternehmen.',
    columns: [
      { title: 'Produkt', links: [['Ortung', '#suivi'], ['Funktionen', '#fonctions'], ['Preise', '#tarifs'], ['Leitstelle', '#supervision']] },
      { title: 'Entdecken', links: [['Flotten', '#flottes'], ['Einführung', '#fonctionnement'], ['Kunden', '#avis']] },
      { title: 'Kontakt', links: [['Vertrieb kontaktieren', CONTACT]] },
    ],
    social: 'Netzwerke',
    source: 'Quellcode dieser Seite',
    made: 'Erstellt von jeremi-24',
    copyright: '© 2026 Rode. Eine fiktive Marke, eine Open-Source-Seite.',
  },
};

export const site = { fr, en, de };
export type Lang = keyof typeof site;
export const LANGS: Lang[] = ['fr', 'en', 'de'];
