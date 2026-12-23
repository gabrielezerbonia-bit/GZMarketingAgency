// Dati reali di GZ Marketing Agency — Gabriele Zerbonia

export const AGENCY = {
  name: 'GZ Marketing Agency',
  founder: 'Gabriele Zerbonia',
  role: 'Fondatore & Stratega',
  piva: '03318380809',
  address: 'Contrada Taccone 6, 89862 Drapia (VV)',
  email: 'gabriele.zerbonia@gmail.com',
  phoneDisplay: '+39 351 345 6448',
  phoneRaw: '393513456448',
  whatsappUrl(msg = 'Ciao Gabriele, vorrei prenotare una consulenza gratuita di 30 minuti') {
    return `https://wa.me/${this.phoneRaw}?text=${encodeURIComponent(msg)}`;
  },
};

export const PORTFOLIO = [
  {
    id: 'biofertility',
    name: 'BioFertility — Prof. Claudio Manna',
    shortName: 'BioFertility',
    sector: 'PMA · Sanità Privata',
    status: 'Completato',
    ongoing: false,
    featured: true,
    logo: '/logos/biofertility.webp',
    stats: [
      { n: '4x', l: 'Richieste e pazienti' },
      { n: '1.000+', l: 'Persone in diretta' },
    ],
    headlineMetric: 'Richieste e pazienti quadruplicati',
    summary:
      'Da una presenza social poco efficace al gruppo Facebook più grande in Italia sulla PMA. Richieste e pazienti quadruplicati e costi di marketing ridotti drasticamente, con una crescita tutta organica.',
    story: [
      'Quando ho iniziato a seguire il Prof. Manna, le pagine social esistevano ma non parlavano alle persone giuste: pochi contenuti, poco chiari, nessun posizionamento forte. Nel frattempo venivano spesi ogni mese migliaia di euro in Google Ads, più il costo di chi le gestiva, senza generare pazienti reali.',
      "L'obiettivo era preciso: arrivare a più persone possibili interessate alla PMA, con un messaggio basato su personalizzazione, trasparenza e divulgazione scientifica chiara. Mostrare il medico per com'è davvero: diretto, onesto, vicino alle coppie. Abbiamo scelto di spegnere la dipendenza dalle sponsorizzate e costruire tutto sulla crescita organica.",
    ],
    results: [
      'Gruppo Facebook privato: il più grande in Italia sulla PMA',
      'Dirette seguite da oltre 1.000 persone',
      "Richieste e pazienti quadruplicati rispetto all'inizio",
      'Costi di marketing ridotti drasticamente eliminando Ads inutili',
      'BioFertility ai primi posti per recensioni su Top Doctors',
    ],
  },
  {
    id: 'espertisanita',
    name: 'EspertiSanità',
    shortName: 'EspertiSanità',
    sector: 'Brand · Consulenza Sanitaria',
    status: 'Completato',
    ongoing: false,
    featured: false,
    logo: '/logos/espertisanita.webp',
    headlineMetric: 'Brand da zero · Sito & Posizionamento',
    summary:
      'Creazione completa del brand EspertiSanità: naming, posizionamento, nuovo sito web, profili social e riscrittura delle convenzioni professionali per renderle comprensibili e fruibili.',
    story: [
      'Laura aveva già una presenza online, ma non rifletteva la sua visione: offrire un supporto completo al mondo sanitario, dalla parte contabile e fiscale a quella aziendale, finanziaria e organizzativa.',
    ],
    results: [
      'Nuovo posizionamento chiaro e riconoscibile',
      'Creazione del brand EspertiSanità da zero',
      'Nuovo sito web pensato per spiegare temi complessi in modo semplice',
      'Nuovi profili social coerenti con il posizionamento',
      'Revisione e riscrittura delle convenzioni per renderle accessibili',
    ],
  },
  {
    id: 'liana-merlenghi',
    name: 'Liana Merlenghi',
    shortName: 'Liana Merlenghi',
    sector: 'Rebranding · Psicologia',
    status: 'In corso',
    ongoing: true,
    featured: false,
    logo: '/logos/liana-merlenghi.webp',
    headlineMetric: 'Rebranding & Posizionamento Digitale',
    summary:
      'Per la dottoressa Liana Merlenghi stiamo curando un processo completo di rebranding per ridefinire la sua immagine professionale e il posizionamento digitale, valorizzando la sua unicità come psicologa.',
    story: [
      'Stiamo costruendo un linguaggio visivo ed editoriale su misura, capace di comunicare autorevolezza clinica ed empatia autentica, differenziando la professionista sul digitale.',
    ],
    results: [
      'Ridefinizione del posizionamento professionale',
      'Nuova identità visiva e tono di voce',
      'Strategia editoriale e presenza digitale coerente',
    ],
  },
  {
    id: 'cardone',
    name: 'Francesco Cardone',
    shortName: 'Francesco Cardone',
    sector: 'Comunicazione Politica · Local Marketing',
    status: 'Completato',
    ongoing: false,
    featured: false,
    logo: '/logos/cardone.webp',
    headlineMetric: 'Brand Awareness capillare · Palmi',
    summary:
      'Campagna di comunicazione politica e local marketing per il candidato a Sindaco di Palmi. Risultati straordinari in Brand Awareness: visibilità e riconoscibilità capillare sul territorio.',
    story: [
      'Una campagna territoriale mirata a costruire riconoscibilità immediata, messaggi chiari e presenza costante nei canali locali e digitali durante tutta la corsa elettorale.',
    ],
    results: [
      'Visibilità e riconoscibilità capillare sul territorio di Palmi',
      'Direzione strategica dei contenuti e del local marketing',
      'Coerenza comunicativa su canali digitali e territoriali',
    ],
  },
  {
    id: 'studio-zappia',
    name: 'Studio Zappia — Amministrazioni Condominiali',
    shortName: 'Studio Zappia',
    sector: 'Human Branding · Imprenditoria Femminile',
    status: 'In corso',
    ongoing: true,
    featured: false,
    logo: '/logos/studio-zappia.webp',
    headlineMetric: 'Human Branding · Caterina & Terry',
    summary:
      "Gestione della visibilità aziendale e avvio di un importante progetto di Human Branding: Caterina e sua figlia Terry diventeranno i volti ufficiali dell'azienda in un settore a dominanza maschile.",
    story: [
      'Portare volti reali, competenza e leadership femminile al centro della comunicazione di uno studio di amministrazioni condominiali, rompendo gli schemi anonimi del settore.',
    ],
    results: [
      'Strategia di Human Branding centrata sulle fondatrici',
      'Gestione della visibilità aziendale sul territorio',
      'Produzione contenuti dedicati per fiducia e autorevolezza',
    ],
  },
  {
    id: 'faedil',
    name: 'FAedil s.r.l.',
    shortName: 'FAedil s.r.l.',
    sector: 'Costruzioni · Edilizia',
    status: 'In corso',
    ongoing: true,
    featured: false,
    logo: '/logos/faedil.webp',
    headlineMetric: 'Brand Identity & Lead Generation',
    summary:
      "Gestione della comunicazione strategica, brand identity e lead generation per un'azienda di costruzioni in forte espansione. Asset strategico con un rapporto che va oltre la semplice consulenza.",
    story: [
      "Un percorso continuativo di affiancamento strategico per posizionare l'impresa edile come punto di riferimento solido e affidabile, generando richieste qualificate.",
    ],
    results: [
      'Direzione della comunicazione strategica e brand identity',
      'Sistema di acquisizione lead qualificati',
      'Affiancamento continuativo come partner strategico',
    ],
  },
  {
    id: 'tiche',
    name: 'Tiche',
    shortName: 'Tiche',
    sector: 'Real Estate · Immobiliare',
    status: 'In corso',
    ongoing: true,
    featured: false,
    logo: null,
    initials: 'T',
    headlineMetric: 'Valorizzazione Brand & Immobili',
    summary:
      "Comunicazione e valorizzazione del brand nel settore immobiliare. Strategia di contenuti per aumentare la visibilità degli immobili e rafforzare la reputazione dell'agenzia sul territorio.",
    story: [
      "Elevare la percezione del brand immobiliare attraverso contenuti curati che valorizzano ogni proprietà e costruiscono reputazione duratura sul territorio.",
    ],
    results: [
      'Strategia editoriale dedicata alla valorizzazione degli immobili',
      'Rafforzamento della reputazione sul territorio',
      'Identità comunicativa distintiva nel real estate',
    ],
  },
];

export const SERVICES = [
  { title: 'Strategia di Marketing', desc: 'Analisi del mercato, obiettivi e un piano su misura per aumentare il profitto.' },
  { title: 'Brand Identity & Reputation', desc: 'Logo, tono di voce, posizionamento e reputazione digitale.' },
  { title: 'Content Marketing', desc: 'Articoli, video e copy che creano fiducia e richieste qualificate.' },
  { title: 'Social Media Management', desc: 'Canali gestiti da noi, community reali e contatti qualificati.' },
  { title: 'Google Ads & Lead Generation', desc: 'Campagne per chi sta già cercando ciò che offri. Non clic: clienti reali.' },
  {
    title: 'Produzione Video In-House',
    desc: 'Giriamo noi i contenuti, con attrezzatura professionale e senza delegare a terzi.',
    tags: ['Video 4K', 'Audio wireless', 'Set luci', 'Reels e TikTok'],
    dark: true,
  },
];

export const TRAITS = [
  { title: 'Vendita & Negoziazione', desc: "So come le persone prendono decisioni d'acquisto." },
  { title: 'Marketing Strategico', desc: 'Sistemi su misura che generano profitto misurabile.' },
  { title: 'Visione Imprenditoriale', desc: 'KPI chiari, nessun alibi, risultati verificabili.' },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Analisi del Business',
    desc: "Partiamo da dove sei ora: mercato, concorrenza, posizionamento attuale e obiettivi reali. Solo con dati chiari si costruisce una strategia che funziona davvero.",
  },
  {
    num: '02',
    title: 'Posizionamento & Brand',
    desc: "Definiamo cosa rende unico il tuo brand: il messaggio, i valori differenzianti e l'identità visiva. Tutto coerente su ogni punto di contatto col cliente.",
  },
  {
    num: '03',
    title: 'Strategia Contenuti',
    desc: 'Piano editoriale, format, calendario e produzione. Ogni contenuto è pensato per un obiettivo preciso: educare il pubblico, costruire fiducia e generare richieste.',
  },
  {
    num: '04',
    title: 'Distribuzione & Social',
    desc: 'Gestione attiva dei canali social con engagement costante e community building. Crescita organica sulle piattaforme strategiche per il tuo settore.',
  },
  {
    num: '05',
    title: 'Performance & Ads',
    desc: "Google Ads e Meta Ads attivati solo quando le fondamenta organiche sono solide. L'obiettivo non sono i clic: sono i lead qualificati e i clienti reali.",
  },
  {
    num: '06',
    title: 'Misurazione & Crescita',
    desc: 'Report mensili, KPI concreti e ottimizzazione continua. Monitoriamo ciò che conta davvero: profitto generato, qualità dei contatti e crescita sostenibile.',
  },
];

export const PARTNER_SITES = [
  {
    name: 'BioFertility',
    domain: 'prenotazioni-biofertility.com',
    url: 'https://prenotazioni-biofertility.com',
    logo: '/logos/biofertility.webp',
  },
  {
    name: 'EspertiSanità',
    domain: 'espertisanita.it',
    url: 'https://www.espertisanita.it',
    logo: '/logos/espertisanita.webp',
  },
  {
    name: 'Sinergia Posturale',
    domain: 'sinergiaposturale.com',
    url: 'https://ticket.sinergiaposturale.com',
    initials: 'SP',
  },
  {
    name: 'Camere in Brescia',
    domain: 'camere-in-brescia',
    url: 'https://camere-in-brescia-production.up.railway.app',
    initials: 'CB',
  },
];
