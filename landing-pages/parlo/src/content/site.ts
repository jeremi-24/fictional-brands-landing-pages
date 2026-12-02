/*
 * Every word of the opening, in French, English and German: each language has the same shape.
 * Parlo is fictional.
 */
const fr = {
  meta: { title: 'Parlo : votre agent IA répond à vos clients 24 h/24' },
  nav: {
    brand: 'Parlo',
    links: [
      { label: 'Produit', href: '#produit' },
      { label: 'Cas d’usage', href: '#usages' },
      { label: 'Sécurité', href: '#securite' },
      { label: 'Tarifs', href: '#tarifs' },
    ],
    language: 'Langue',
    music: { play: 'Musique d’attente', stop: 'Couper la musique', note: 'Celle que vos clients n’entendront plus.' },
    cta: 'Demander une démo',
  },
  hero: {
    /** the first line is a customer's question, one after another; the second is Parlo's answer to all of them */
    title: {
      asks: ['Un colis en retard ?', 'Une facture à renvoyer ?', 'Un rendez-vous à décaler ?', 'Un prix à vérifier ?', 'Un produit à retourner ?', 'Une réclamation ?'],
      answer: 'Parlo répond 24 h/24, 7 j/7.',
    },
    text: 'Un agent IA qui connaît toute votre entreprise et répond à vos clients sur n’importe quel sujet, comme le ferait votre meilleur employé.',
    demo: 'Demander une démo',
    more: 'Voir comment ça marche',
    /** what you would ask Parlo to do; typed in turn while the field is empty */
    brief: {
      label: 'Dites à Parlo qui appeler et quoi leur dire',
      examples: [
        'Rappelle les clients dont la facture a plus de 30 jours de retard.',
        'Confirme les rendez-vous de demain, propose un autre créneau si besoin.',
        'Préviens les clients de la commande 4821 que la livraison aura un jour de retard.',
        'Réponds aux appels sur les retours et les remboursements.',
      ],
      source: 'Source',
      sources: ['Clients Shopify', 'Contacts HubSpot', 'Agenda Google', 'Fichier Google Sheets'],
      attach: 'Joindre',
      file: 'catalogue-2026.pdf',
      remove: 'Retirer',
      voice: 'Voix :',
      voices: ['Clara', 'Hugo', 'Inès'],
      send: 'Lancer les appels',
      empty: 'Écrivez d’abord ce que Parlo doit faire.',
      sent: 'Parlo a compris. Pour l’essayer sur vos vrais clients :',
      sentLink: 'demandez une démo',
    },
    tools: 'Se branche sur les outils que vous utilisez déjà',
    phone: 'Téléphone',
  },
  statement: {
    /** revealed word by word as the page scrolls; three cards under it */
    text: 'Vos équipes passent leurs journées à répondre aux mêmes questions. Pendant ce temps, des clients raccrochent sans réponse. Parlo prend la relève, et votre équipe revient à ce qui compte vraiment.',
    cards: {
      hours: { title: 'Disponible 24/7', text: 'La nuit, le week-end et les jours fériés.' },
      languages: { title: '30+ langues', text: 'Il répond dans la langue de votre client.' },
      parallel: {
        title: '1 000 appels en même temps',
        text: 'Ni file ni musique d’attente : chaque client est pris en moins d’une seconde.',
        cta: 'Demander une démo',
        calls: [
          { name: 'Claire M.', topic: 'Livraison', time: '02:14' },
          { name: 'Thomas L.', topic: 'Facture', time: '00:48' },
          { name: 'Inès B.', topic: 'Rendez-vous', time: '01:32' },
        ],
      },
    },
  },
  steps: {
    title: 'Prêt en une après-midi.',
    text: 'Trois étapes, aucune ligne de code.',
    items: [
      { title: 'Branchez vos outils', text: 'Shopify, Gmail, votre agenda, vos fichiers : Parlo s’y connecte en quelques clics.' },
      { title: 'Parlo apprend votre entreprise', text: 'Tarifs, catalogue, règles de retour, historique de chaque client : il lit tout et retient tout.' },
      { title: 'Il répond et rappelle', text: 'Il décroche à la première sonnerie, rappelle quand il le faut et vous résume chaque appel.' },
    ],
    /** kind: pdf, doc or sheet, which sets the icon */
    docs: [{ name: 'Catalogue 2026.pdf', kind: 'pdf' }, { name: 'Règles de retour', kind: 'doc' }, { name: 'Annuaire client récurrent', kind: 'sheet' }, { name: 'Historique clients', kind: 'doc' }],
    learned: 'Appris',
    call: { topic: 'Livraison', asks: 'Ma commande n’est pas arrivée.', answer: 'Elle part demain à 9 h, je vous envoie le suivi par SMS.', summary: 'Résumé envoyé par e-mail' },
    agent: 'Parlo',
    you: 'Client',
  },
  subjects: {
    title: 'Traite tous vos sujets.',
    text: 'Livraison, facture, rendez-vous ou réclamation : Parlo connaît la réponse, et la donne comme il faut.',
    soundOn: 'Activer le bruitage',
    soundOff: 'Couper le bruitage',
    /** short subjects passing on a wheel, each with what Parlo did about it */
    items: [
      { icon: 'truck', topic: 'Livraison', done: 'Suivi envoyé par SMS' },
      { icon: 'receipt', topic: 'Facture', done: 'Facture renvoyée' },
      { icon: 'calendar-clock', topic: 'Rendez-vous', done: 'Rendez-vous déplacé' },
      { icon: 'credit-card', topic: 'Paiement', done: 'Lien de paiement envoyé' },
      { icon: 'undo-2', topic: 'Retour', done: 'Étiquette envoyée' },
      { icon: 'file-text', topic: 'Devis', done: 'Devis envoyé' },
      { icon: 'heart-handshake', topic: 'Réclamation', done: 'Client rassuré' },
      { icon: 'clock', topic: 'Horaires', done: 'Horaires donnés' },
      { icon: 'repeat', topic: 'Abonnement', done: 'Abonnement modifié' },
      { icon: 'languages', topic: 'Langues', done: 'Répondu en espagnol' },
    ],
  },
  trust: {
    title: 'Vos clients restent entre de bonnes mains.',
    items: [
      { icon: 'headset', title: 'Un humain quand il le faut', text: 'Dès qu’une demande le dépasse, Parlo passe l’appel à votre équipe, avec tout le contexte.' },
      { icon: 'lock', title: 'Vos données restent les vôtres', text: 'Chiffrées, hébergées en Europe et conformes au RGPD.' },
      { icon: 'shield-check', title: 'Seulement vos clients', text: 'Parlo n’appelle que les personnes qui ont accepté d’être contactées.' },
      { icon: 'file-text', title: 'Chaque appel résumé', text: 'Enregistrement, transcription et résumé, consultables à tout moment.' },
    ],
  },
  trades: {
    title: 'Fait pour votre métier.',
    text: 'Boutique, cabinet, agence ou support client : Parlo parle comme vous.',
    /** one photo per trade, 4:5, real people at work; a soft ground until each comes */
    items: [
      { name: 'Boutique en ligne', does: 'Suivis de colis, retours, questions sur les tailles.', picture: '/images/metier-boutique.webp' },
      { name: 'Cabinet médical', does: 'Prise et rappel des rendez-vous, sans surcharger l’accueil.', picture: '/images/metier-cabinet.webp' },
      { name: 'Agence immobilière', does: 'Visites, dossiers et relances des propriétaires.', picture: '/images/metier-agence.webp' },
      { name: 'Centre de support client', does: 'Il absorbe les pics d’appels et ne laisse plus personne en attente.', picture: '/images/metier-support.webp' },
    ],
  },
  pricing: {
    title: 'Des tarifs simples.',
    text: 'Sans engagement. Changez de formule quand vous voulez.',
    perMonth: '/mois',
    /** the plan with a badge is the one set apart */
    reassure: 'Sans engagement, résiliable en un clic.',
    plans: [
      { name: 'Essentiel', pitch: 'Pour démarrer avec un seul numéro.', price: '49 €', minutes: '500 minutes d’appel', features: ['1 numéro', 'Appels entrants', 'Résumé par e-mail'], cta: 'Commencer', badge: '' },
      { name: 'Pro', pitch: 'Pour les équipes qui reçoivent beaucoup d’appels.', price: '199 €', minutes: '3 000 minutes d’appel', features: ['3 numéros', 'Appels entrants et sortants', 'Toutes les intégrations', '30+ langues'], cta: 'Commencer', badge: 'Le plus choisi' },
      { name: 'Entreprise', pitch: 'Pour les gros volumes et le sur-mesure.', price: 'Sur devis', minutes: 'Volume illimité', features: ['Numéros illimités', 'Voix sur mesure', 'Hébergement dédié', 'Accompagnement au démarrage'], cta: 'Nous contacter', badge: '' },
    ],
  },
  closing: {
    /** the sequel of the opening's picture; the halo until it comes */
    picture: '/images/fin.webp',
    title: 'Prêt à ne plus rater un appel\u00a0?',
    text: 'Branchez Parlo cet après-midi : dès ce soir, chaque client a quelqu’un au bout du fil.',
    cta: 'Demander une démo',
    more: 'Voir comment ça marche',
  },
  footer: {
    text: 'L’agent IA qui répond à vos clients, sur tout, à toute heure.',
    columns: [
      { title: 'Produit', links: [{ label: 'Comment ça marche', href: '#produit' }, { label: 'Cas d’usage', href: '#usages' }, { label: 'Sécurité', href: '#securite' }, { label: 'Tarifs', href: '#tarifs' }] },
      { title: 'Entreprise', links: [{ label: 'À propos', href: '#top' }, { label: 'Carrières', href: '#top' }, { label: 'Contact', href: '#demo' }] },
      { title: 'Ressources', links: [{ label: 'Centre d’aide', href: '#top' }, { label: 'Blog', href: '#top' }, { label: 'État du service', href: '#top' }] },
    ],
    social: 'Réseaux',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/j%C3%A9r%C3%A9mie-ekou%C3%A9-a95873308/', icon: 'linkedin' },
      { label: 'GitHub', href: 'https://github.com/jeremi-24', icon: 'github' },
    ],
    source: { label: 'Code source de la page', href: 'https://github.com/jeremi-24/fictional-brands-landing-pages/tree/main/landing-pages/parlo' },
    copyright: '© 2026 Parlo. Marque fictive, page open source.',
  },
};

export type Site = typeof fr;

const en: Site = {
  meta: { title: 'Parlo: your AI agent answers your customers 24/7' },
  nav: {
    brand: 'Parlo',
    links: [
      { label: 'Product', href: '#produit' },
      { label: 'Use cases', href: '#usages' },
      { label: 'Security', href: '#securite' },
      { label: 'Pricing', href: '#tarifs' },
    ],
    language: 'Language',
    music: { play: 'Hold music', stop: 'Stop the music', note: 'The one your customers won’t hear any more.' },
    cta: 'Book a demo',
  },
  hero: {
    title: {
      asks: ['A late parcel?', 'An invoice to resend?', 'A booking to move?', 'A price to check?', 'A product to return?', 'A complaint?'],
      answer: 'Parlo answers 24/7.',
    },
    text: 'An AI agent that knows your whole company and answers your customers on any subject, just like your best employee would.',
    demo: 'Book a demo',
    more: 'See how it works',
    brief: {
      label: 'Tell Parlo who to call and what to say',
      examples: [
        'Call back every customer whose invoice is over 30 days late.',
        'Confirm tomorrow’s appointments, offer another slot if needed.',
        'Tell the customers of order 4821 their delivery will be a day late.',
        'Answer calls about returns and refunds.',
      ],
      source: 'Source',
      sources: ['Shopify customers', 'HubSpot contacts', 'Google Calendar', 'Google Sheets file'],
      attach: 'Attach',
      file: 'catalogue-2026.pdf',
      remove: 'Remove',
      voice: 'Voice:',
      voices: ['Clara', 'Hugo', 'Inès'],
      send: 'Start the calls',
      empty: 'First write what Parlo should do.',
      sent: 'Parlo got it. To try it on your real customers,',
      sentLink: 'book a demo',
    },
    tools: 'Plugs into the tools you already use',
    phone: 'Phone',
  },
  statement: {
    text: 'Your team spends its days answering the same questions. Meanwhile, customers hang up without an answer. Parlo takes over, and your team gets back to what really matters.',
    cards: {
      hours: { title: 'Available 24/7', text: 'At night, at weekends and on public holidays.' },
      languages: { title: '30+ languages', text: 'It answers in your customer’s language.' },
      parallel: {
        title: '1,000 calls at once',
        text: 'No queue, no hold music: every customer is picked up in under a second.',
        cta: 'Book a demo',
        calls: [
          { name: 'Claire M.', topic: 'Delivery', time: '02:14' },
          { name: 'Thomas L.', topic: 'Invoice', time: '00:48' },
          { name: 'Inès B.', topic: 'Booking', time: '01:32' },
        ],
      },
    },
  },
  steps: {
    title: 'Ready in an afternoon.',
    text: 'Three steps, not a line of code.',
    items: [
      { title: 'Plug in your tools', text: 'Shopify, Gmail, your calendar, your files: Parlo connects in a few clicks.' },
      { title: 'Parlo learns your company', text: 'Prices, catalogue, return rules, every customer’s history: it reads it all and remembers it all.' },
      { title: 'It answers and calls back', text: 'It picks up on the first ring, calls back when needed and sums up every call for you.' },
    ],
    /** kind: pdf, doc or sheet, which sets the icon */
    docs: [{ name: 'Catalogue 2026.pdf', kind: 'pdf' }, { name: 'Return rules', kind: 'doc' }, { name: 'Repeat customer directory', kind: 'sheet' }, { name: 'Customer history', kind: 'doc' }],
    learned: 'Learned',
    call: { topic: 'Delivery', asks: 'My order hasn’t arrived.', answer: 'It ships tomorrow at 9 am, I’m texting you the tracking.', summary: 'Summary sent by e-mail' },
    agent: 'Parlo',
    you: 'Customer',
  },
  subjects: {
    title: 'Handles every subject.',
    text: 'Delivery, invoice, booking or complaint: Parlo knows the answer, and gives it the right way.',
    soundOn: 'Turn ticks on',
    soundOff: 'Turn ticks off',
    /** short subjects passing on a wheel, each with what Parlo did about it */
    items: [
      { icon: 'truck', topic: 'Delivery', done: 'Tracking texted' },
      { icon: 'receipt', topic: 'Invoice', done: 'Invoice resent' },
      { icon: 'calendar-clock', topic: 'Booking', done: 'Booking moved' },
      { icon: 'credit-card', topic: 'Payment', done: 'Payment link sent' },
      { icon: 'undo-2', topic: 'Return', done: 'Label sent' },
      { icon: 'file-text', topic: 'Quote', done: 'Quote sent' },
      { icon: 'heart-handshake', topic: 'Complaint', done: 'Customer reassured' },
      { icon: 'clock', topic: 'Opening hours', done: 'Hours given' },
      { icon: 'repeat', topic: 'Subscription', done: 'Plan changed' },
      { icon: 'languages', topic: 'Languages', done: 'Answered in Spanish' },
    ],
  },
  trust: {
    title: 'Your customers stay in good hands.',
    items: [
      { icon: 'headset', title: 'A human when it matters', text: 'As soon as a request is beyond it, Parlo hands the call to your team, with all the context.' },
      { icon: 'lock', title: 'Your data stays yours', text: 'Encrypted, hosted in Europe and GDPR compliant.' },
      { icon: 'shield-check', title: 'Only your customers', text: 'Parlo only calls people who agreed to be contacted.' },
      { icon: 'file-text', title: 'Every call summed up', text: 'Recording, transcript and summary, available at any time.' },
    ],
  },
  trades: {
    title: 'Made for your trade.',
    text: 'Shop, practice, agency or support desk: Parlo speaks your language.',
    /** one photo per trade, 4:5, real people at work; a soft ground until each comes */
    items: [
      { name: 'Online shop', does: 'Parcel tracking, returns, sizing questions.', picture: '/images/metier-boutique.webp' },
      { name: 'Medical practice', does: 'Booking and reminding appointments, without overloading reception.', picture: '/images/metier-cabinet.webp' },
      { name: 'Estate agency', does: 'Viewings, files and following up with owners.', picture: '/images/metier-agence.webp' },
      { name: 'Customer support centre', does: 'It absorbs call peaks and leaves no one on hold.', picture: '/images/metier-support.webp' },
    ],
  },
  pricing: {
    title: 'Simple pricing.',
    text: 'No commitment. Change plans whenever you like.',
    perMonth: '/month',
    /** the plan with a badge is the one set apart */
    reassure: 'No commitment, cancel in one click.',
    plans: [
      { name: 'Essential', pitch: 'To get started with a single number.', price: '€49', minutes: '500 call minutes', features: ['1 phone number', 'Inbound calls', 'Summary by e-mail'], cta: 'Get started', badge: '' },
      { name: 'Pro', pitch: 'For teams that take lots of calls.', price: '€199', minutes: '3,000 call minutes', features: ['3 phone numbers', 'Inbound and outbound calls', 'Every integration', '30+ languages'], cta: 'Get started', badge: 'Most chosen' },
      { name: 'Enterprise', pitch: 'For large volumes and custom needs.', price: 'Custom', minutes: 'Unlimited volume', features: ['Unlimited numbers', 'Custom voice', 'Dedicated hosting', 'Onboarding support'], cta: 'Contact us', badge: '' },
    ],
  },
  closing: {
    /** the sequel of the opening's picture; the halo until it comes */
    picture: '/images/fin.webp',
    title: 'Ready to never miss a call?',
    text: 'Plug Parlo in this afternoon: from tonight, every customer has someone on the line.',
    cta: 'Book a demo',
    more: 'See how it works',
  },
  footer: {
    text: 'The AI agent that answers your customers, on anything, at any hour.',
    columns: [
      { title: 'Product', links: [{ label: 'How it works', href: '#produit' }, { label: 'Use cases', href: '#usages' }, { label: 'Security', href: '#securite' }, { label: 'Pricing', href: '#tarifs' }] },
      { title: 'Company', links: [{ label: 'About', href: '#top' }, { label: 'Careers', href: '#top' }, { label: 'Contact', href: '#demo' }] },
      { title: 'Resources', links: [{ label: 'Help centre', href: '#top' }, { label: 'Blog', href: '#top' }, { label: 'Status', href: '#top' }] },
    ],
    social: 'Social',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/j%C3%A9r%C3%A9mie-ekou%C3%A9-a95873308/', icon: 'linkedin' },
      { label: 'GitHub', href: 'https://github.com/jeremi-24', icon: 'github' },
    ],
    source: { label: 'Source code of this page', href: 'https://github.com/jeremi-24/fictional-brands-landing-pages/tree/main/landing-pages/parlo' },
    copyright: '© 2026 Parlo. A fictional brand, an open-source page.',
  },
};

const de: Site = {
  meta: { title: 'Parlo: Ihr KI-Agent antwortet Ihren Kunden rund um die Uhr' },
  nav: {
    brand: 'Parlo',
    links: [
      { label: 'Produkt', href: '#produit' },
      { label: 'Anwendungen', href: '#usages' },
      { label: 'Sicherheit', href: '#securite' },
      { label: 'Preise', href: '#tarifs' },
    ],
    language: 'Sprache',
    music: { play: 'Warteschleife', stop: 'Musik stoppen', note: 'Die Ihre Kunden nicht mehr hören werden.' },
    cta: 'Demo anfragen',
  },
  hero: {
    title: {
      asks: ['Paket verspätet?', 'Rechnung erneut senden?', 'Termin verschieben?', 'Preis prüfen?', 'Artikel zurückgeben?', 'Eine Reklamation?'],
      answer: 'Parlo antwortet rund um die Uhr.',
    },
    text: 'Ein KI-Agent, der Ihr ganzes Unternehmen kennt und Ihren Kunden zu jedem Thema antwortet, wie es Ihr bester Mitarbeiter tun würde.',
    demo: 'Demo anfragen',
    more: 'So funktioniert es',
    brief: {
      label: 'Sagen Sie Parlo, wen es anrufen soll und was es sagen soll',
      examples: [
        'Ruf alle Kunden an, deren Rechnung mehr als 30 Tage überfällig ist.',
        'Bestätige die Termine von morgen, biete bei Bedarf einen anderen an.',
        'Sag den Kunden der Bestellung 4821, dass die Lieferung einen Tag später kommt.',
        'Beantworte Anrufe zu Rücksendungen und Erstattungen.',
      ],
      source: 'Quelle',
      sources: ['Shopify-Kunden', 'HubSpot-Kontakte', 'Google Kalender', 'Google-Sheets-Datei'],
      attach: 'Anhängen',
      file: 'katalog-2026.pdf',
      remove: 'Entfernen',
      voice: 'Stimme:',
      voices: ['Clara', 'Hugo', 'Inès'],
      send: 'Anrufe starten',
      empty: 'Schreiben Sie zuerst, was Parlo tun soll.',
      sent: 'Parlo hat verstanden. Um es mit Ihren echten Kunden zu testen,',
      sentLink: 'fragen Sie eine Demo an',
    },
    tools: 'Verbindet sich mit den Tools, die Sie schon nutzen',
    phone: 'Telefon',
  },
  statement: {
    text: 'Ihr Team verbringt seine Tage damit, immer dieselben Fragen zu beantworten. Währenddessen legen Kunden ohne Antwort auf. Parlo übernimmt, und Ihr Team kümmert sich wieder um das, was wirklich zählt.',
    cards: {
      hours: { title: 'Rund um die Uhr', text: 'Nachts, am Wochenende und an Feiertagen.' },
      languages: { title: '30+ Sprachen', text: 'Es antwortet in der Sprache Ihres Kunden.' },
      parallel: {
        title: '1.000 Anrufe gleichzeitig',
        text: 'Keine Warteschlange, keine Wartemusik: Jeder Kunde wird in unter einer Sekunde angenommen.',
        cta: 'Demo anfragen',
        calls: [
          { name: 'Claire M.', topic: 'Lieferung', time: '02:14' },
          { name: 'Thomas L.', topic: 'Rechnung', time: '00:48' },
          { name: 'Inès B.', topic: 'Termin', time: '01:32' },
        ],
      },
    },
  },
  steps: {
    title: 'An einem Nachmittag startklar.',
    text: 'Drei Schritte, keine Zeile Code.',
    items: [
      { title: 'Tools verbinden', text: 'Shopify, Gmail, Ihr Kalender, Ihre Dateien: Parlo verbindet sich mit wenigen Klicks.' },
      { title: 'Parlo lernt Ihr Unternehmen', text: 'Preise, Katalog, Rückgaberegeln, die Historie jedes Kunden: Es liest alles und merkt sich alles.' },
      { title: 'Es antwortet und ruft zurück', text: 'Es hebt beim ersten Klingeln ab, ruft zurück, wenn nötig, und fasst jeden Anruf für Sie zusammen.' },
    ],
    /** kind: pdf, doc or sheet, which sets the icon */
    docs: [{ name: 'Katalog 2026.pdf', kind: 'pdf' }, { name: 'Rückgaberegeln', kind: 'doc' }, { name: 'Stammkundenverzeichnis', kind: 'sheet' }, { name: 'Kundenhistorie', kind: 'doc' }],
    learned: 'Gelernt',
    call: { topic: 'Lieferung', asks: 'Meine Bestellung ist nicht angekommen.', answer: 'Sie geht morgen um 9 Uhr raus, ich schicke Ihnen die Sendungsverfolgung per SMS.', summary: 'Zusammenfassung per E-Mail' },
    agent: 'Parlo',
    you: 'Kunde',
  },
  subjects: {
    title: 'Erledigt jedes Thema.',
    text: 'Lieferung, Rechnung, Termin oder Reklamation: Parlo kennt die Antwort und gibt sie im richtigen Ton.',
    soundOn: 'Klicken einschalten',
    soundOff: 'Klicken ausschalten',
    /** short subjects passing on a wheel, each with what Parlo did about it */
    items: [
      { icon: 'truck', topic: 'Lieferung', done: 'Tracking per SMS' },
      { icon: 'receipt', topic: 'Rechnung', done: 'Rechnung gesendet' },
      { icon: 'calendar-clock', topic: 'Termin', done: 'Termin verschoben' },
      { icon: 'credit-card', topic: 'Zahlung', done: 'Zahlungslink gesendet' },
      { icon: 'undo-2', topic: 'Rücksendung', done: 'Etikett gesendet' },
      { icon: 'file-text', topic: 'Angebot', done: 'Angebot gesendet' },
      { icon: 'heart-handshake', topic: 'Reklamation', done: 'Kunde beruhigt' },
      { icon: 'clock', topic: 'Öffnungszeiten', done: 'Zeiten genannt' },
      { icon: 'repeat', topic: 'Abo', done: 'Abo geändert' },
      { icon: 'languages', topic: 'Sprachen', done: 'Auf Spanisch beantwortet' },
    ],
  },
  trust: {
    title: 'Ihre Kunden bleiben in guten Händen.',
    items: [
      { icon: 'headset', title: 'Ein Mensch, wenn es darauf ankommt', text: 'Sobald eine Anfrage es übersteigt, übergibt Parlo den Anruf mit allem Kontext an Ihr Team.' },
      { icon: 'lock', title: 'Ihre Daten bleiben Ihre', text: 'Verschlüsselt, in Europa gehostet und DSGVO-konform.' },
      { icon: 'shield-check', title: 'Nur Ihre Kunden', text: 'Parlo ruft nur Menschen an, die einer Kontaktaufnahme zugestimmt haben.' },
      { icon: 'file-text', title: 'Jeder Anruf zusammengefasst', text: 'Aufnahme, Transkript und Zusammenfassung, jederzeit abrufbar.' },
    ],
  },
  trades: {
    title: 'Gemacht für Ihre Branche.',
    text: 'Shop, Praxis, Agentur oder Kundenservice: Parlo spricht Ihre Sprache.',
    /** one photo per trade, 4:5, real people at work; a soft ground until each comes */
    items: [
      { name: 'Onlineshop', does: 'Sendungsverfolgung, Rücksendungen, Fragen zu Größen.', picture: '/images/metier-boutique.webp' },
      { name: 'Arztpraxis', does: 'Termine vergeben und erinnern, ohne den Empfang zu überlasten.', picture: '/images/metier-cabinet.webp' },
      { name: 'Immobilienbüro', does: 'Besichtigungen, Unterlagen und Nachfassen bei Eigentümern.', picture: '/images/metier-agence.webp' },
      { name: 'Kundenservice-Center', does: 'Es fängt Anrufspitzen ab und lässt niemanden mehr warten.', picture: '/images/metier-support.webp' },
    ],
  },
  pricing: {
    title: 'Einfache Preise.',
    text: 'Ohne Vertragsbindung. Wechseln Sie den Tarif, wann Sie wollen.',
    perMonth: '/Monat',
    /** the plan with a badge is the one set apart */
    reassure: 'Ohne Bindung, mit einem Klick kündbar.',
    plans: [
      { name: 'Basis', pitch: 'Für den Start mit einer Rufnummer.', price: '49 €', minutes: '500 Gesprächsminuten', features: ['1 Rufnummer', 'Eingehende Anrufe', 'Zusammenfassung per E-Mail'], cta: 'Loslegen', badge: '' },
      { name: 'Pro', pitch: 'Für Teams mit vielen Anrufen.', price: '199 €', minutes: '3.000 Gesprächsminuten', features: ['3 Rufnummern', 'Ein- und ausgehende Anrufe', 'Alle Integrationen', '30+ Sprachen'], cta: 'Loslegen', badge: 'Am beliebtesten' },
      { name: 'Enterprise', pitch: 'Für große Volumen und Individuelles.', price: 'Auf Anfrage', minutes: 'Unbegrenztes Volumen', features: ['Unbegrenzte Rufnummern', 'Eigene Stimme', 'Dediziertes Hosting', 'Begleitung beim Start'], cta: 'Kontakt aufnehmen', badge: '' },
    ],
  },
  closing: {
    /** the sequel of the opening's picture; the halo until it comes */
    picture: '/images/fin.webp',
    title: 'Nie mehr einen Anruf verpassen?',
    text: 'Verbinden Sie Parlo heute Nachmittag: Ab heute Abend hat jeder Kunde jemanden am Apparat.',
    cta: 'Demo anfragen',
    more: 'So funktioniert es',
  },
  footer: {
    text: 'Der KI-Agent, der Ihren Kunden antwortet, zu allem, zu jeder Stunde.',
    columns: [
      { title: 'Produkt', links: [{ label: 'So funktioniert es', href: '#produit' }, { label: 'Anwendungen', href: '#usages' }, { label: 'Sicherheit', href: '#securite' }, { label: 'Preise', href: '#tarifs' }] },
      { title: 'Unternehmen', links: [{ label: 'Über uns', href: '#top' }, { label: 'Karriere', href: '#top' }, { label: 'Kontakt', href: '#demo' }] },
      { title: 'Ressourcen', links: [{ label: 'Hilfe', href: '#top' }, { label: 'Blog', href: '#top' }, { label: 'Status', href: '#top' }] },
    ],
    social: 'Netzwerke',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/j%C3%A9r%C3%A9mie-ekou%C3%A9-a95873308/', icon: 'linkedin' },
      { label: 'GitHub', href: 'https://github.com/jeremi-24', icon: 'github' },
    ],
    source: { label: 'Quellcode dieser Seite', href: 'https://github.com/jeremi-24/fictional-brands-landing-pages/tree/main/landing-pages/parlo' },
    copyright: '© 2026 Parlo. Eine fiktive Marke, eine Open-Source-Seite.',
  },
};

/** Parlo's mark: replace public/logo.png (square, 256 px or more) with your own */
export const LOGO = '/logo.png';

/** hands from all over the world holding out phones toward the middle, where the brief sits; shared by every language */
export const PICTURE = '/images/appels.webp';

/** behind the 1,000-calls card: a support agent on a headset, wide (3:1), the left side kept calm for the words */
export const CALLS_PICTURE = '/images/appels-support.webp';

export const LANGS = ['fr', 'en', 'de'] as const;
export type Lang = (typeof LANGS)[number];
export const site: Record<Lang, Site> = { fr, en, de };
