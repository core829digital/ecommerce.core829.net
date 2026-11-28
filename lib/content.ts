/**
 * Tutti i testi della landing page in un unico punto.
 * Tono: parole semplici, frasi brevi, offerte gratuite in evidenza.
 */

export const site = {
  brand: "CORE829",
  product: "E-commerce",
  url: "https://ecommerce.core829.net",
  mainSite: "https://core829.net",
  portfolio: "https://core829.net/it#clienti",
  company: "CORE829 SRL",
  country: "Romania",
  booking: "https://bookings.core829.net/book/intro-call?lang=it",
  portal: "https://portal.core829.net",
  salesEmail: "sales@core829.net",
  whatsapp: {
    number: "+39 348 512 9616",
    href: "https://wa.me/393485129616?text=" + encodeURIComponent("Ciao CORE829, vorrei informazioni per il mio e-commerce."),
  },
};

export const nav = [
  { label: "Chi siamo", href: "#chi-siamo", featured: false },
  { label: "Casi studio", href: "#casi-studio", featured: false },
  { label: "Framework CORE", href: "#framework", featured: true },
  { label: "Come cominciare", href: "#come-cominciare", featured: false },
  { label: "Risorse gratuite", href: "#risorse", featured: false },
];

export const header = {
  portal: "Area clienti",
  whatsapp: "WhatsApp",
  booking: "Prenota la chiamata",
};

export const footer = {
  tagline: "Il reparto e-commerce di CORE829: negozi online progettati con il Framework CORE e costruiti per vendere.",
  department: "E-commerce",
  social: [
    { name: "Instagram", href: "https://www.instagram.com/core829.digital/" },
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61578645275966" },
    { name: "TikTok", href: "https://www.tiktok.com/@core829digital" },
    { name: "Threads", href: "https://www.threads.com/@core829.digital" },
    { name: "YouTube", href: "https://www.youtube.com/@core829digital" },
    { name: "GitHub", href: "https://github.com/core829digital" },
  ],
  columns: [
    {
      title: "Servizi",
      links: [
        { label: "E-commerce", href: "#top" },
        { label: "Server Personalizzati", href: "https://core829.net/it/servizi/server" },
        { label: "Automazioni B2B", href: "https://core829.net/it/servizi/automations" },
        { label: "Creazione WebDesign", href: "https://core829.net/it/servizi/webdesign" },
        { label: "Creazione WebApp", href: "https://core829.net/it/servizi/webapp" },
        { label: "Creazione Software Eseguibili", href: "https://core829.net/it/servizi/desktop" },
        { label: "Indicizzazione SEO", href: "https://core829.net/it/servizi/seo" },
        { label: "Marketing a 360 Gradi (Organico e Paid)", href: "https://core829.net/it/servizi/marketing" },
        { label: "Software su misura", href: "https://core829.net/it/software-su-misura" },
        { label: "AI per aziende", href: "https://core829.net/it/ai-per-aziende" },
        { label: "Tutti i servizi", href: "https://core829.net/it/servizi" },
        { label: "Prezzi", href: "https://core829.net/it/prezzi" },
      ],
    },
    {
      title: "Clienti",
      links: [
        ["OneSpec", "onespec"], ["Winex", "winex"], ["Andromedia Web", "andromedia"], ["Doctor Haus", "doctor-haus"],
        ["Revive App", "revive"], ["Bidwyz", "bidwyz"], ["DBYoung", "dbyoung"], ["Eventi DBYoung", "events-dbyoung"],
        ["Giemme Doors & Service", "giemme-doors"], ["Dottor Canapa", "dottor-canapa"], ["Sara Calligrafia", "sara-calligrafia"],
        ["The Office Agency", "the-office-agency"], ["QuartoAtto", "quartoatto"], ["C'era Una Volta", "cera-una-volta"], ["Recon", "recon"],
      ].map(([label, id]) => ({ label, href: `https://core829.net/it#cliente-${id}` })),
    },
    {
      title: "Azienda",
      links: [
        { label: "Home", href: "https://core829.net/it" },
        { label: "Metodo", href: "https://core829.net/it#metodo" },
        { label: "Contatti", href: "https://core829.net/it/contatti" },
        { label: "Chi siamo", href: "https://core829.net/it/chi-siamo" },
      ],
    },
  ],
  legal: {
    registry: "CORE829 SRL — Reg. Com. J2026029428009",
    cui: "CUI / CIF 54616345",
    address: "Str. Mihai Eminescu, 10, Roman, Romania",
    hours: "24/7",
  },
  phones: [
    { label: "+40 766 668 482", href: "tel:+40766668482" },
    { label: "+39 375 946 8881", href: "tel:+393759468881" },
  ],
  emails: ["hello@core829.net", "office@core829.net", "partnerships@core829.net", "sales@core829.net", "projects@core829.net"],
  founders: [
    {
      role: "Fondatore",
      name: "Stefan Serban",
      contacts: [
        { label: "+40 766 668 482", href: "tel:+40766668482", icon: "phone" },
        { label: "+39 375 946 8881", href: "tel:+393759468881", icon: "phone" },
      ],
    },
    {
      role: "Co-fondatore",
      name: "Vasile Serban",
      contacts: [
        { label: "+40 766 231 632", href: "tel:+40766231632", icon: "phone" },
        { label: "WhatsApp: +40 766 231 632", href: "https://wa.me/40766231632", icon: "message" },
      ],
    },
  ],
  copyright: "CORE829 SRL — Tutti i diritti riservati.",
  policies: [
    { label: "Privacy Policy", href: "https://core829.net/it/privacy-policy" },
    { label: "Termini di Servizio", href: "https://core829.net/it/termini-di-servizio" },
    { label: "GDPR", href: "https://core829.net/it/gdpr" },
    { label: "Cookie Policy", href: "https://core829.net/it/cookie-policy" },
  ],
};

export const hero = {
  eyebrow: "Nuovo: e-commerce con il Framework CORE",
  titleLines: ["Da idea", "a e-commerce", "che vende", "davvero."],
  sub: "Ti aiutiamo ad aprire o rilanciare il tuo negozio online con un metodo semplice e un solo team: strategia, foto, video, sviluppo e pubblicità.",
  ctaPrimary: "Prenota la chiamata gratuita",
  ctaWhatsapp: "Scrivici su WhatsApp",
};

/** Le tre promesse ripetute in hero e in "Come cominciare". */
export const offers = ["Prima chiamata gratuita", "Bozza gratuita del tuo e-commerce", "Soddisfatti o rimborsati"];

export const marquee = [
  "Strategia",
  "UX / UI Design",
  "Sviluppo su misura",
  "Foto prodotto",
  "Video & Reels",
  "SEO",
  "Pagamenti",
  "Spedizioni",
  "Advertising",
  "Email marketing",
  "Analytics",
];

export const about = {
  eyebrow: "Chi siamo",
  title: ["Un solo team", "per il tuo e-commerce."],
  body: "CORE829 è un'agenzia digitale che progetta e sviluppa software su misura. Nel reparto e-commerce mettiamo insieme sviluppo, marketing e il nostro studio foto e video: così hai un solo referente, dall'idea fino alle prime vendite.",
  doneTitle: "Cosa abbiamo fatto",
  done: [
    { value: 15, label: "Progetti nel nostro portfolio" },
    { value: 12, label: "Clienti enterprise seguiti" },
    { value: 8, label: "Servizi sotto lo stesso tetto" },
  ],
  services: ["Strategia", "Design", "Foto e video", "Sviluppo", "SEO", "Pubblicità", "Email marketing"],
  logosTitle: "Hanno scelto CORE829",
  logos: [
    { name: "OneSpec", src: "/logos/onespec.webp", w: 127 },
    { name: "Winex", src: "/logos/winex.webp", w: 101 },
    { name: "Andromedia Web", src: "/logos/andromedia.webp", w: 244 },
    { name: "Revive App", src: "/logos/revive.webp", w: 46 },
    { name: "Bidwyz", src: "/logos/bidwyz.webp", w: 32 },
    { name: "DBYoung", src: "/logos/dbyoung.webp", w: 40 },
    { name: "Dottor Canapa", src: "/logos/dottor-canapa.webp", w: 135 },
    { name: "Sara Calligrafia", src: "/logos/sara-calligrafia.webp", w: 123 },
    { name: "QuartoAtto", src: "/logos/quartoatto.webp", w: 207 },
    { name: "Giemme Doors", src: "/logos/giemme-doors.webp", w: 106 },
    { name: "C'era Una Volta", src: "/logos/cera-una-volta.webp", w: 38 },
  ],
};

export const mission = {
  eyebrow: "La nostra missione",
  text: "Aiutiamo le aziende a vendere online con un negozio che le rappresenti davvero: chiaro, veloce e fatto per crescere. Con un metodo semplice e senza parole difficili.",
};

export type CaseStudy = {
  name: string;
  url: string;
  domain: string;
  thumb: string;
  tagline: string;
  summary: string;
  did: string[];
  tags: string[];
};

/** Casi studio reali, testi dal portfolio di core829.net. */
export const cases: { eyebrow: string; title: string[]; items: CaseStudy[]; all: string } = {
  eyebrow: "Casi studio",
  title: ["Guarda cosa", "abbiamo costruito."],
  items: [
    {
      name: "Dottor Canapa",
      url: "https://dottorcanapa.com/",
      domain: "dottorcanapa.com",
      thumb: "/clients/dottorcanapa.com.webp",
      tagline: "Negozio online di canapa legale e CBD",
      summary: "Dal negozio online alla comunicazione: un progetto seguito dall'inizio alla fine.",
      did: ["Shop online con catalogo per categorie", "Set fotografico dei prodotti", "Grafiche, social e SEO"],
      tags: ["E-commerce", "SEO", "Marketing"],
    },
    {
      name: "QuartoAtto",
      url: "https://quartoatto.com/",
      domain: "quartoatto.com",
      thumb: "/clients/quartoatto.com.webp",
      tagline: "Brand di moda: pantaloni Made in Italy",
      summary: "Uno shop che racconta il marchio quanto lo vende.",
      did: ["Shop online con collezioni e storia del brand", "Consulenza marketing dedicata", "Grafiche e mail professionale"],
      tags: ["E-commerce", "Marketing"],
    },
    {
      name: "Giemme Doors & Service",
      url: "https://core829.net/it#cliente-giemme-doors",
      domain: "giemmedoors.it",
      thumb: "/clients/giemmedoors.it.webp",
      tagline: "Porte da interno e porte blindate a Foligno",
      summary: "Uno showroom che funziona online: prodotti, preventivi e contatto in un clic.",
      did: ["Configuratore per i preventivi online", "Contatto rapido via WhatsApp", "Pagine legali GDPR e SEO di base"],
      tags: ["Web design", "Preventivi online"],
    },
  ],
  all: "Guarda tutti i 15 progetti",
};

export type Phase = {
  letter: string;
  index: string;
  name: string;
  tagline: string;
  body: string;
  simple: string;
  deliverables: string[];
};

export const framework: { eyebrow: string; title: string[]; phases: Phase[] } = {
  eyebrow: "Il nostro metodo",
  title: ["4 passi.", "1 obiettivo: vendere."],
  phases: [
    {
      letter: "C",
      index: "01",
      name: "Conoscere",
      tagline: "Prima ascoltiamo.",
      body: "Studiamo la tua azienda, i tuoi clienti e i tuoi concorrenti. Capiamo perché qualcuno dovrebbe comprare proprio da te.",
      simple: "Come un sarto che prende le misure prima di tagliare.",
      deliverables: ["Analisi di mercato e concorrenti", "Il tuo cliente ideale", "Offerta e prezzi giusti"],
    },
    {
      letter: "O",
      index: "02",
      name: "Organizzare",
      tagline: "Disegniamo il percorso d'acquisto.",
      body: "Decidiamo come si presentano i prodotti, come si trovano e come si comprano. Partendo dal telefono, dove compra la maggior parte dei clienti.",
      simple: "Come l'architetto che decide dove va ogni stanza.",
      deliverables: ["Catalogo ordinato", "Acquisto in pochi passaggi", "Testi che vendono"],
    },
    {
      letter: "R",
      index: "03",
      name: "Realizzare",
      tagline: "Costruiamo, fotografiamo, filmiamo.",
      body: "Diamo vita al tuo negozio con un design su misura. Foto e video dei prodotti li facciamo noi, nel nostro studio.",
      simple: "Come uno chef che coltiva anche i suoi ingredienti.",
      deliverables: ["Design su misura del tuo brand", "Foto e video professionali", "Pagamenti e spedizioni pronti"],
    },
    {
      letter: "E",
      index: "04",
      name: "Espandere",
      tagline: "Il lancio è solo l'inizio.",
      body: "Portiamo nel negozio le persone giuste con pubblicità, Google ed email. Ogni mese misuriamo e miglioriamo.",
      simple: "Come un giardiniere: non basta piantare, bisogna curare.",
      deliverables: ["Pubblicità su Meta e Google", "SEO per farti trovare", "Report mensili chiari"],
    },
  ],
};

export const build = {
  eyebrow: "Guarda come nasce",
  title: ["Dalla tua idea", "al primo ordine."],
  steps: ["Il tuo brand", "Le tue foto", "I tuoi prodotti", "Il carrello", "Il primo ordine"],
  store: {
    name: "MAISON",
    heroTitle: "Collezione Autunno",
    heroCta: "Scopri ora",
    products: [
      { name: "Borsa Aurora", price: "€ 189" },
      { name: "Sneaker Linea", price: "€ 129" },
      { name: "Orologio Nord", price: "€ 249" },
      { name: "Occhiali Sole", price: "€ 99" },
    ],
    addToCart: "Aggiungi al carrello",
    order: "Nuovo ordine ricevuto",
    orderSub: "Borsa Aurora · € 189",
  },
};

export const gift = {
  eyebrow: "Il nostro regalo",
  title: ["Ti regaliamo la bozza", "del tuo e-commerce."],
  body: "Prima di decidere, vedi come potrebbe essere il tuo negozio. Prepariamo una bozza della pagina principale, su misura per il tuo brand. È gratis e senza impegno.",
  points: ["Su misura per il tuo brand", "Vedi il risultato prima di decidere", "Gratis e senza impegno"],
  cta: "Voglio la bozza gratuita",
};

export const start = {
  eyebrow: "Come cominciare",
  title: ["Tre passi.", "Zero rischi."],
  steps: [
    { n: "01", title: "Chiamata gratuita", body: "Ci racconti il tuo progetto. Facciamo un audit gratuito del tuo negozio o della tua idea." },
    { n: "02", title: "Bozza gratuita", body: "Ricevi la bozza del tuo e-commerce e un preventivo chiaro, senza costi nascosti." },
    { n: "03", title: "Si parte", body: "Costruiamo il tuo negozio insieme. Tu segui ogni passo, noi pensiamo al resto." },
  ],
  guaranteeTitle: "Soddisfatti o rimborsati",
  guaranteeBody: "Se il lavoro non ti soddisfa, ti restituiamo i soldi. Le condizioni sono scritte in modo chiaro nel preventivo, prima di iniziare.",
  cta: "Prenota la chiamata gratuita",
};

export type Resource = { kind: "list" | "link"; title: string; body: string; items?: string[]; cta: string };

export const resources: { eyebrow: string; title: string[]; items: Resource[] } = {
  eyebrow: "Risorse gratuite",
  title: ["Strumenti utili,", "gratis."],
  items: [
    {
      kind: "list",
      title: "Checklist: 10 controlli prima di lanciare",
      body: "Verifica in 5 minuti se il tuo e-commerce è pronto a vendere.",
      cta: "Apri la checklist",
      items: [
        "Il sito si apre velocemente anche dal telefono",
        "Si compra in pochi passaggi, anche senza registrarsi",
        "Ogni prodotto ha foto belle e una descrizione chiara",
        "Prezzo, spedizione e tempi di consegna si vedono prima di pagare",
        "Ci sono più modi per pagare: carta, PayPal, Apple Pay o Google Pay",
        "Resi e garanzie sono spiegati in parole semplici",
        "Privacy, cookie e condizioni di vendita sono in regola",
        "Gli strumenti per misurare visite e vendite sono attivi",
        "Le pagine prodotto sono pensate per farsi trovare su Google",
        "Il cliente può farti una domanda in un attimo, per esempio su WhatsApp",
      ],
    },
    {
      kind: "list",
      title: "8 domande da fare prima di scegliere un'agenzia",
      body: "Le domande giuste per non avere sorprese dopo.",
      cta: "Leggi le domande",
      items: [
        "Mi mostrate e-commerce che avete già realizzato?",
        "Il negozio sarà mio: dominio, dati e account?",
        "Chi si occupa di foto e testi dei prodotti?",
        "Cosa è incluso nel prezzo e cosa no?",
        "Quanto costa mantenerlo ogni mese?",
        "Potrò aggiornarlo da solo?",
        "Come mi aiutate a portare visite e vendite dopo il lancio?",
        "Cosa succede se il risultato non mi soddisfa?",
      ],
    },
    {
      kind: "link",
      title: "Audit gratuito del tuo negozio",
      body: "Analizziamo il tuo e-commerce, o la tua idea, durante la chiamata gratuita.",
      cta: "Prenota l'audit",
    },
  ],
};

export const faq = {
  eyebrow: "Domande frequenti",
  title: ["Hai ancora", "qualche dubbio?"],
  items: [
    {
      q: "Quanto costa un e-commerce?",
      a: "Dipende da quanti prodotti hai e dai servizi che ti servono. Dopo la chiamata gratuita ricevi un preventivo chiaro, senza costi nascosti.",
    },
    {
      q: "Non sono esperto di tecnologia. È un problema?",
      a: "No. Pensiamo noi alla parte tecnica e ti spieghiamo tutto con parole semplici. Alla fine saprai gestire il negozio da solo.",
    },
    {
      q: "Ho già un e-commerce. Potete migliorarlo?",
      a: "Sì. Con l'audit gratuito troviamo cosa frena le vendite e ti diciamo se conviene migliorarlo o rifarlo.",
    },
    {
      q: "Come funziona \"soddisfatti o rimborsati\"?",
      a: "Se il lavoro non ti soddisfa, ti restituiamo i soldi. Trovi le condizioni scritte nel preventivo, prima di firmare.",
    },
  ],
};

export const interests = ["Chiamata gratuita", "Bozza gratuita", "Preventivo"] as const;

export const cta = {
  eyebrow: "Il prossimo passo",
  title: ["Parliamo del", "tuo e-commerce."],
  sub: "Scegli tu come: una chiamata gratuita, un messaggio su WhatsApp o il modulo qui sotto. Ti rispondiamo in fretta.",
  form: {
    interest: "Cosa ti interessa?",
    name: "Nome e cognome",
    company: "Azienda",
    email: "Email",
    site: "Sito attuale (se ce l'hai)",
    budget: "Budget indicativo (facoltativo)",
    message: "Cosa vendi e cosa vorresti ottenere?",
    submit: "Invia la richiesta",
    submitting: "Invio in corso…",
    consentBefore: "Acconsento al trattamento dei miei dati per essere ricontattato da CORE829 SRL, come descritto nella ",
    consentLink: "Privacy Policy",
    privacyUrl: "https://core829.net/it/privacy-policy",
    success: "Grazie! Abbiamo ricevuto la tua richiesta.",
    successSub: "Ti ricontattiamo al più presto all'indirizzo email che ci hai lasciato.",
    errorValidation: "Controlla i campi evidenziati: nome, un'email valida, un messaggio di almeno 10 caratteri e il consenso privacy.",
    errorRate: "Hai inviato troppe richieste in poco tempo. Riprova tra qualche minuto.",
    errorGeneric: "Non siamo riusciti a inviare la richiesta. Riprova tra poco oppure scrivici direttamente a",
  },
};
