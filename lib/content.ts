/**
 * Tutti i testi della landing page in un unico punto.
 * Modificare qui per aggiornare il copy (o per aggiungere altre lingue).
 */

export const site = {
  brand: "CORE829",
  product: "E-commerce",
  url: "https://ecommerce.core829.net",
  mainSite: "https://core829.net",
  company: "CORE829 SRL",
  country: "Romania",
  // Link reali dal sito principale core829.net
  booking: "https://bookings.core829.net/book/intro-call?lang=it",
  portal: "https://portal.core829.net",
  salesEmail: "sales@core829.net",
};

export const nav = [
  { label: "Framework CORE", href: "#framework", featured: true },
  { label: "Metodo", href: "#metodo" },
  { label: "Servizi", href: "#servizi" },
  { label: "FAQ", href: "#faq" },
];

export const header = {
  portal: "Area clienti",
  booking: "Prenota",
  sales: "Contatta le vendite",
};

/** Footer: stessi contenuti e struttura di core829.net (link assoluti al sito principale). */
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
  titleLines: ["Non costruiamo", "negozi online.", "Costruiamo negozi", "che vendono."],
  sub: "Con il Framework CORE trasformiamo la tua azienda in un e-commerce che lavora per te, 24 ore su 24. Strategia, design, foto, video, sviluppo e marketing: un solo team, un solo metodo.",
  ctaPrimary: "Prenota una call",
  ctaSecondary: "Scopri il metodo",
};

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

export const manifesto =
  "La maggior parte degli e-commerce non fallisce per colpa del prodotto. Fallisce perché viene costruito senza un metodo: bello, forse, ma improvvisato. Noi abbiamo scelto la strada opposta.";

export const stats = {
  eyebrow: "Il problema, in numeri",
  title: ["Ogni dettaglio sbagliato", "costa vendite."],
  items: [
    {
      value: 70,
      suffix: "%",
      label: "dei carrelli viene abbandonato prima del pagamento.",
      source: "Baymard Institute, media di 49 studi",
    },
    {
      value: 53,
      suffix: "%",
      label: "degli utenti da telefono lascia un sito che impiega più di 3 secondi a caricarsi.",
      source: "Google / SOASTA Research",
    },
    {
      value: 3,
      prefix: "< ",
      suffix: "%",
      label: "dei visitatori di un e-commerce medio compra davvero qualcosa.",
      source: "Media di settore, e-commerce globale",
    },
  ],
  outro: "La buona notizia? Sono tutti problemi che si risolvono con il metodo giusto.",
};

export const frameworkIntro = {
  eyebrow: "Cos'è un framework? Spiegato semplice.",
  title: ["Un framework è", "una ricetta collaudata."],
  body: "Uno chef stellato non improvvisa: segue una ricetta precisa, con gli ingredienti giusti, nell'ordine giusto. Per questo il piatto è perfetto ogni volta. Il nostro framework è esattamente questo: la ricetta con cui costruiamo ogni e-commerce. Niente tentativi, niente sorprese: ogni passo ha uno scopo, e ogni scopo porta a una vendita.",
  without: {
    label: "Senza framework",
    points: ["Idee sparse", "Fornitori diversi", "Risultati a caso"],
  },
  with: {
    label: "Con il Framework CORE",
    points: ["Un piano chiaro", "Un solo team", "Risultati misurabili"],
  },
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
  eyebrow: "Il Framework CORE",
  title: ["4 fasi.", "1 obiettivo: vendere."],
  phases: [
    {
      letter: "C",
      index: "01",
      name: "Conoscere",
      tagline: "Prima di disegnare, ascoltiamo.",
      body: "Studiamo la tua azienda, i tuoi clienti ideali e i tuoi concorrenti. Capiamo cosa ti rende unico e perché qualcuno dovrebbe comprare da te e non da altri.",
      simple: "Come un sarto che prende le misure prima di tagliare il tessuto.",
      deliverables: [
        "Analisi di mercato e concorrenti",
        "Profilo del cliente ideale",
        "Strategia di offerta e prezzo",
        "Obiettivi misurabili",
      ],
    },
    {
      letter: "O",
      index: "02",
      name: "Organizzare",
      tagline: "Disegniamo il percorso perfetto.",
      body: "Progettiamo ogni passaggio, dal primo clic al pagamento: come si presentano i prodotti, come si trovano, come si comprano. Partendo dal telefono, perché è lì che compra la maggior parte dei tuoi clienti.",
      simple: "Come l'architetto che decide dove va ogni stanza prima di posare un mattone.",
      deliverables: [
        "Struttura del catalogo",
        "Percorso d'acquisto senza ostacoli",
        "Prototipo navigabile mobile-first",
        "Testi pensati per vendere",
      ],
    },
    {
      letter: "R",
      index: "03",
      name: "Realizzare",
      tagline: "Costruiamo, fotografiamo, filmiamo.",
      body: "Diamo vita al tuo negozio con un design su misura e una tecnologia veloce e sicura. E qui c'è il nostro vantaggio: foto e video dei tuoi prodotti li realizziamo noi, nel nostro studio.",
      simple: "Come una cucina dove lo chef coltiva anche i propri ingredienti.",
      deliverables: [
        "Design su misura del tuo brand",
        "Sviluppo veloce e sicuro",
        "Foto e video prodotto professionali",
        "Pagamenti, spedizioni e fatture integrati",
      ],
    },
    {
      letter: "E",
      index: "04",
      name: "Espandere",
      tagline: "Il lancio non è la fine. È l'inizio.",
      body: "Portiamo i clienti giusti nel tuo negozio con pubblicità, SEO e email. Misuriamo tutto, ogni mese, e miglioriamo ciò che funziona meno. Il tuo e-commerce cresce, mese dopo mese.",
      simple: "Come un giardiniere: non basta piantare, bisogna curare ogni giorno.",
      deliverables: [
        "Campagne Meta & Google",
        "SEO per farti trovare",
        "Email automatiche che recuperano vendite",
        "Report mensili chiari",
      ],
    },
  ],
};

export const services = {
  eyebrow: "Tutto sotto lo stesso tetto",
  title: ["Un solo team.", "Zero rimbalzi tra fornitori."],
  items: [
    { key: "strategy", title: "Strategia", body: "Mercato, posizionamento, offerta e obiettivi chiari prima di iniziare." },
    { key: "design", title: "UX / UI Design", body: "Un negozio bello da vedere e semplice da usare, cucito sul tuo brand." },
    { key: "dev", title: "Sviluppo", body: "Veloce, sicuro e pronto a crescere con te. Perfetto su ogni telefono." },
    { key: "photo", title: "Foto prodotto", body: "Scatti professionali dal nostro studio. I tuoi prodotti, al loro meglio.", highlight: true },
    { key: "video", title: "Video & Reels", body: "Video che fanno venire voglia di comprare, pronti per social e negozio.", highlight: true },
    { key: "seo", title: "SEO", body: "Ti facciamo trovare su Google da chi sta già cercando ciò che vendi." },
    { key: "ads", title: "Advertising", body: "Campagne Meta e Google misurate su vendite reali, non su like." },
    { key: "pay", title: "Pagamenti & logistica", body: "Carte, wallet, spedizioni e fatturazione collegati e automatici." },
    { key: "data", title: "Analytics", body: "Sai sempre cosa vende, cosa no e dove investire il prossimo euro." },
  ],
  studio: {
    eyebrow: "Il nostro vantaggio",
    title: "Nessuna web agency ha il nostro studio foto e video.",
    body: "CORE829 nasce dalla produzione visiva: photoshooting e filmmaking sono il nostro DNA. Per il tuo e-commerce significa immagini e video coerenti, professionali e realizzati da chi costruisce anche il negozio. Un'unica visione, dal set al checkout.",
  },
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

export const compare = {
  eyebrow: "La differenza",
  title: ["Il solito modo", "vs il modo CORE829."],
  rows: [
    { old: "5 fornitori diversi, 5 telefonate", new: "1 team, 1 referente dedicato" },
    { old: "Template uguale a mille altri", new: "Design su misura del tuo brand" },
    { old: "Foto fatte col telefono o di stock", new: "Foto e video professionali dal nostro studio" },
    { old: "Lento e scomodo da telefono", new: "Progettato prima di tutto per il telefono" },
    { old: "Online e poi... silenzio", new: "Crescita misurata e migliorata ogni mese" },
  ],
};

export const process = {
  eyebrow: "Come iniziamo",
  title: ["Tre passi.", "Nessun impegno."],
  steps: [
    { n: "01", title: "Call conoscitiva", body: "Ci racconti la tua azienda e i tuoi obiettivi. Noi ascoltiamo e facciamo le domande giuste." },
    { n: "02", title: "Proposta su misura", body: "Ricevi un piano chiaro: cosa facciamo, in che ordine, con quali tempi e quale investimento." },
    { n: "03", title: "Si parte", body: "Avviamo il Framework CORE. Tu segui ogni fase, noi ci occupiamo di tutto il resto." },
  ],
};

export const faq = {
  eyebrow: "Domande frequenti",
  title: ["Tutto quello che", "vorresti sapere."],
  items: [
    {
      q: "Quanto costa un e-commerce con CORE829?",
      a: "Dipende da quanti prodotti hai, dalle funzioni che ti servono e dai servizi che scegli (ad esempio foto, video o pubblicità). Dopo la call conoscitiva ricevi una proposta chiara e dettagliata, senza costi nascosti.",
    },
    {
      q: "Quanto tempo serve per andare online?",
      a: "Dipende dalla dimensione del progetto. Nella proposta trovi una tabella di marcia con le date di ogni fase del Framework CORE, così sai sempre a che punto siamo.",
    },
    {
      q: "Non sono esperto di tecnologia. È un problema?",
      a: "Assolutamente no. Il framework esiste proprio per questo: ci occupiamo noi della parte tecnica e ti spieghiamo ogni passaggio in modo semplice. Alla fine saprai gestire il tuo negozio in autonomia.",
    },
    {
      q: "Ho già un e-commerce. Potete migliorarlo?",
      a: "Sì. Partiamo dalla fase Conoscere: analizziamo il tuo negozio attuale, troviamo cosa frena le vendite e ti proponiamo se conviene migliorarlo o ricostruirlo.",
    },
    {
      q: "Le foto e i video sono inclusi?",
      a: "Possono esserlo. È uno dei nostri punti di forza: avendo un nostro studio di produzione, possiamo realizzare foto e video dei tuoi prodotti come parte del progetto.",
    },
  ],
};

export const cta = {
  eyebrow: "Il prossimo passo",
  title: ["Pronto a", "vendere online?"],
  sub: "Raccontaci il tuo progetto. Ti rispondiamo entro un giorno lavorativo con le prime idee.",
  form: {
    name: "Nome e cognome",
    company: "Azienda",
    email: "Email",
    site: "Sito attuale (se ce l'hai)",
    budget: "Budget indicativo (facoltativo)",
    message: "Raccontaci cosa vendi e cosa vorresti ottenere",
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
