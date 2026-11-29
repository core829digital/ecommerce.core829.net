/**
 * Testi della landing in ITALIANO (lingua di riferimento: le altre lingue hanno la stessa forma, vedi ./index.ts).
 * Tono: parole semplici, frasi brevi, offerte gratuite in evidenza.
 */
import type { CaseStudy, InterestKey, Phase, Resource } from "./types";

const site = {
  brand: "CORE829",
  product: "E-commerce",
  url: "https://ecommerce.core829.net",
  mainSite: "https://core829.net",
  portfolio: "https://core829.net/it#clienti",
  company: "CORE829 SRL",
  country: "Romania",
  booking: "https://bookings.core829.net/book/intro-call?lang=it&service=ecommerce",
  portal: "https://portal.core829.net",
  salesEmail: "sales@core829.net",
  whatsapp: {
    number: "+39 348 512 9616",
    href: "https://wa.me/393485129616?text=" + encodeURIComponent("Ciao CORE829, vorrei informazioni per il mio e-commerce."),
  },
};

const nav = [
  { label: "Chi siamo", href: "#chi-siamo", featured: false },
  { label: "Cosa costruiamo", href: "#cosa-costruiamo", featured: false },
  { label: "Casi studio", href: "#casi-studio", featured: false },
  { label: "Framework CORE", href: "#framework", featured: true },
  { label: "Come cominciare", href: "#come-cominciare", featured: false },
];

const header = {
  portal: "Area clienti",
  whatsapp: "WhatsApp",
  booking: "Prenota la chiamata",
};

const footer = {
  tagline: "Il reparto e-commerce di CORE829: negozi online progettati con il Framework CORE e costruiti per vendere.",
  department: "E-commerce",
  social: [
    { name: "Instagram", href: "https://www.instagram.com/core829.digital/" },
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61578645275966" },
    { name: "TikTok", href: "https://www.tiktok.com/@core829digital" },
    { name: "Threads", href: "https://www.threads.com/@core829.digital" },
    { name: "YouTube", href: "https://www.youtube.com/@core829digital" },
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

const hero = {
  eyebrow: "Nuovo: sviluppo e-commerce con il Framework CORE",
  titleLines: ["Costruiamo", "il tuo e-commerce,", "pronto", "a vendere."],
  sub: "Progettiamo e sviluppiamo il tuo negozio online su misura: design, catalogo, pagamenti, spedizioni e foto dei prodotti. E quando sei online, se vuoi, ti aiutiamo anche a crescere.",
  ctaPrimary: "Prenota la chiamata gratuita",
  ctaWhatsapp: "Scrivici su WhatsApp",
};

/** Le tre promesse ripetute in hero e in "Come cominciare". */
const offers = ["Prima chiamata gratuita", "Bozza gratuita del tuo e-commerce", "Soddisfatti o continuiamo gratis"];

const marquee = [
  "Sviluppo su misura",
  "Design UX / UI",
  "Catalogo prodotti",
  "Carrello e checkout",
  "Pagamenti online",
  "Spedizioni",
  "Foto prodotto",
  "Video",
  "SEO tecnica",
  "Integrazioni",
  "Crescita",
];

const about = {
  eyebrow: "Chi siamo",
  title: ["Costruiamo e-commerce", "dalla A alla Z."],
  body: "CORE829 è un'agenzia digitale che progetta e sviluppa software su misura. Nel reparto e-commerce costruiamo negozi online completi: design, sviluppo, pagamenti, spedizioni e foto dei prodotti nel nostro studio. Un solo team e un solo referente, dall'idea al primo ordine.",
  doneTitle: "Cosa abbiamo fatto",
  done: [
    { value: 15, label: "Progetti nel nostro portfolio" },
    { value: 12, label: "Clienti enterprise seguiti" },
    { value: 8, label: "Servizi sotto lo stesso tetto" },
  ],
  services: ["Design su misura", "Sviluppo", "Catalogo e checkout", "Pagamenti", "Spedizioni", "Foto e video", "SEO tecnica", "Crescita"],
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

const mission = {
  eyebrow: "La nostra missione",
  text: "Costruire per ogni azienda un negozio online che la rappresenti davvero: chiaro, veloce e solido, fatto per vendere. Con un metodo semplice e senza parole difficili.",
};

/** Cosa include il negozio che costruiamo: la parte concreta del servizio. */
const buildList = {
  eyebrow: "Cosa costruiamo",
  title: ["Un e-commerce completo,", "pronto dal primo giorno."],
  items: [
    { icon: "design", title: "Design su misura", body: "Il negozio ha la faccia del tuo brand, non di un template." },
    { icon: "tag", title: "Catalogo prodotti", body: "Categorie, varianti e filtri per trovare tutto in un attimo." },
    { icon: "cart", title: "Carrello e checkout", body: "Si compra in pochi passaggi, anche dal telefono." },
    { icon: "pay", title: "Pagamenti online", body: "Carta, PayPal, Apple Pay e Google Pay." },
    { icon: "ship", title: "Spedizioni", body: "Costi, tempi e tracciamento chiari per il cliente." },
    { icon: "data", title: "Pannello di gestione", body: "Prodotti, ordini e clienti in un posto solo." },
    { icon: "photo", title: "Foto e video prodotto", body: "Realizzati nel nostro studio, pronti per il negozio." },
    { icon: "seo", title: "Veloce e trovabile", body: "Pagine leggere e SEO tecnica fin dal primo giorno." },
  ],
  growth: "E dopo il lancio? Se vuoi, ti aiutiamo anche a crescere: SEO, pubblicità ed email.",
  growthCta: "Scopri il metodo",
};


/** Casi studio reali, testi dal portfolio di core829.net. */
const cases: { eyebrow: string; title: string[]; items: CaseStudy[]; all: string } = {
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
      name: "DBYoung",
      url: "https://www.dbyoung.it",
      domain: "dbyoung.it",
      thumb: "/clients/dbyoung.it.webp",
      tagline: "Sito e negozio online dell'artista Dimitri Boutourline",
      summary: "Un negozio di musica dove si ascolta, si paga online e si scarica con licenza.",
      did: ["Shop di beat, sample pack e colonne sonore", "Pagamenti online con Stripe e licenza via email", "Area clienti e pannello di gestione"],
      tags: ["E-commerce", "Web app"],
    },
  ],
  all: "Guarda tutti i 15 progetti",
};


const framework: { eyebrow: string; title: string[]; phases: Phase[] } = {
  eyebrow: "Il nostro metodo",
  title: ["4 passi.", "1 negozio pronto a vendere."],
  phases: [
    {
      letter: "C",
      index: "01",
      name: "Conoscere",
      tagline: "Prima di costruire, ascoltiamo.",
      body: "Studiamo la tua azienda, i tuoi prodotti e i tuoi clienti. Decidiamo insieme cosa deve fare il tuo negozio, prima di scrivere una riga di codice.",
      simple: "Come un sarto che prende le misure prima di tagliare.",
      deliverables: ["Cosa deve fare il negozio", "Il tuo cliente ideale", "Analisi dei concorrenti"],
    },
    {
      letter: "O",
      index: "02",
      name: "Organizzare",
      tagline: "Progettiamo il negozio.",
      body: "Disegniamo come si presentano i prodotti, come si trovano e come si comprano. Partendo dal telefono, dove compra la maggior parte dei clienti.",
      simple: "Come l'architetto che decide dove va ogni stanza.",
      deliverables: ["Struttura del catalogo", "Prototipo da provare", "Acquisto in pochi passaggi"],
    },
    {
      letter: "R",
      index: "03",
      name: "Realizzare",
      tagline: "Sviluppiamo il tuo e-commerce.",
      body: "Costruiamo il negozio con un design su misura: veloce, sicuro e facile da gestire. Foto e video dei prodotti li facciamo noi, nel nostro studio.",
      simple: "Come uno chef che coltiva anche i suoi ingredienti.",
      deliverables: ["Sviluppo su misura", "Pagamenti e spedizioni pronti", "Foto e video professionali"],
    },
    {
      letter: "E",
      index: "04",
      name: "Espandere",
      tagline: "Lanciamo, e poi cresciamo insieme.",
      body: "Mettiamo online il negozio dopo averlo provato a fondo. Poi, se vuoi, ti aiutiamo a portare visite e vendite con SEO, pubblicità ed email.",
      simple: "Come un giardiniere: non basta piantare, bisogna curare.",
      deliverables: ["Lancio e test completi", "Ti insegniamo a gestirlo", "Crescita: SEO e pubblicità"],
    },
  ],
};

const build = {
  eyebrow: "Guarda come lo costruiamo",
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

const gift = {
  eyebrow: "Il nostro regalo",
  title: ["Ti regaliamo la bozza", "del tuo e-commerce."],
  body: "Prima di decidere, vedi come potrebbe essere il tuo negozio. Prepariamo una bozza della pagina principale, su misura per il tuo brand. È gratis e senza impegno.",
  points: ["Su misura per il tuo brand", "Vedi il risultato prima di decidere", "Gratis e senza impegno"],
  cta: "Voglio la bozza gratuita",
};

const start = {
  eyebrow: "Come cominciare",
  title: ["Tre passi.", "Zero rischi."],
  steps: [
    { n: "01", title: "Chiamata gratuita", body: "Ci racconti il tuo progetto. Facciamo un audit gratuito del tuo negozio o della tua idea." },
    { n: "02", title: "Bozza gratuita", body: "Ricevi la bozza del tuo e-commerce e un preventivo chiaro, senza costi nascosti." },
    { n: "03", title: "Si parte", body: "Costruiamo il tuo negozio insieme. Tu segui ogni passo, noi pensiamo al resto." },
  ],
  guaranteeTitle: "Soddisfatti o continuiamo gratis",
  guaranteeBody: "Se il risultato non ti convince, continuiamo a lavorarci senza costi in più, finché non è come lo abbiamo concordato insieme. E approvi ogni passaggio, così non ci sono sorprese alla fine.",
  cta: "Prenota la chiamata gratuita",
};


const resources: { eyebrow: string; title: string[]; items: Resource[] } = {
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

const faq = {
  eyebrow: "Domande frequenti",
  title: ["Hai ancora", "qualche dubbio?"],
  items: [
    {
      q: "Quanto costa un e-commerce?",
      a: "Dipende da quanti prodotti hai e dai servizi che ti servono. Dopo la chiamata gratuita ricevi un preventivo chiaro, senza costi nascosti.",
    },
    {
      q: "Potrò gestire prodotti e ordini da solo?",
      a: "Sì. Costruiamo il negozio perché sia facile da usare e ti insegniamo a gestire prodotti, ordini e clienti. Non serve essere esperti di tecnologia.",
    },
    {
      q: "Ho già un e-commerce. Potete migliorarlo?",
      a: "Sì. Con l'audit gratuito troviamo cosa frena le vendite e ti diciamo se conviene migliorarlo o rifarlo.",
    },
    {
      q: "E se il risultato non mi soddisfa?",
      a: "Continuiamo a lavorarci gratis finché non corrisponde a quanto concordato nel preventivo. E siccome approvi ogni passaggio, dalla bozza al negozio finito, ce ne accorgiamo subito.",
    },
  ],
};

const interests: { key: InterestKey; label: string }[] = [
  { key: "call", label: "Chiamata gratuita" },
  { key: "draft", label: "Bozza gratuita" },
  { key: "quote", label: "Preventivo" },
];

const cta = {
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
    message: "Che e-commerce vuoi costruire? Cosa vendi?",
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

/** Testi brevi dell'interfaccia (etichette, accessibilità). */
const ui = {
  backToTop: "CORE829 E-commerce, torna all'inizio",
  mainNav: "Principale",
  menu: "Menu",
  contacts: "Contatti",
  loading: "Caricamento",
  whatWeDo: "Cosa facciamo",
  ourServices: "I nostri servizi",
  founders: "Founders",
  whatWeDid: "Cosa abbiamo fatto",
  honeypot: "Non compilare questo campo",
  scrollToStart: "Scorri per iniziare",
  inSimpleWords: "In parole semplici",
  whatYouGet: "Cosa ricevi",
  keepScrolling: "Continua a scorrere",
  scrollToSeeAll: "Scorri per vedere tutto",
  close: "Chiudi",
  language: "Lingua",
};

const meta = {
  title: "CORE829 E-commerce — Negozi online costruiti per vendere",
  description:
    "Progettiamo e sviluppiamo il tuo e-commerce su misura: design, catalogo, pagamenti, spedizioni e foto dei prodotti. Prima chiamata e bozza gratuite. CORE829 SRL.",
  ogTitle: "Costruiamo il tuo e-commerce, pronto a vendere",
  ogLocale: "it_IT",
};

export const it = { meta, ui, site, nav, header, footer, hero, offers, marquee, about, mission, buildList, cases, framework, build, gift, start, resources, faq, interests, cta };
