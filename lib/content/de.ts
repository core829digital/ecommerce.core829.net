/** Texte der Landingpage auf DEUTSCH. Gleiche Struktur wie it.ts; unveränderliche Daten (Logos, Telefon, Adressen) kommen aus it.ts. */
import type { Content } from "./index";
import { it } from "./it";

const M = "https://core829.net/de";

const site = {
  ...it.site,
  portfolio: `${M}#clienti`,
  booking: "https://bookings.core829.net/book/intro-call?lang=de&service=ecommerce",
  whatsapp: {
    number: it.site.whatsapp.number,
    href: "https://wa.me/393485129616?text=" + encodeURIComponent("Hallo CORE829, ich hätte gern Informationen zu meinem Onlineshop."),
  },
};

const nav = [
  { label: "Über uns", href: "#chi-siamo", featured: false },
  { label: "Was wir bauen", href: "#cosa-costruiamo", featured: false },
  { label: "Fallstudien", href: "#casi-studio", featured: false },
  { label: "CORE Framework", href: "#framework", featured: true },
  { label: "So starten wir", href: "#come-cominciare", featured: false },
];

const header = { portal: "Kundenbereich", whatsapp: "WhatsApp", booking: "Gespräch buchen" };

const footer = {
  ...it.footer,
  tagline: "Die E-Commerce-Abteilung von CORE829: Onlineshops, mit dem CORE Framework geplant und gebaut, um zu verkaufen.",
  columns: [
    {
      title: "Leistungen",
      links: [
        { label: "E-Commerce", href: "#top" },
        { label: "Individuelle Server", href: `${M}/servizi/server` },
        { label: "B2B-Automatisierungen", href: `${M}/servizi/automations` },
        { label: "Webdesign", href: `${M}/servizi/webdesign` },
        { label: "Web-Apps", href: `${M}/servizi/webapp` },
        { label: "Ausführbare Software", href: `${M}/servizi/desktop` },
        { label: "SEO-Indexierung", href: `${M}/servizi/seo` },
        { label: "360° Marketing (Organisch & Paid)", href: `${M}/servizi/marketing` },
        { label: "Individuelle Software", href: "https://core829.net/en/software-su-misura" },
        { label: "KI für Unternehmen", href: "https://core829.net/en/ai-per-aziende" },
        { label: "Alle Leistungen", href: `${M}/servizi` },
        { label: "Preise", href: `${M}/prezzi` },
      ],
    },
    { title: "Kunden", links: it.footer.columns[1].links.map((l) => ({ ...l, href: l.href.replace("https://core829.net/it", M) })) },
    {
      title: "Unternehmen",
      links: [
        { label: "Startseite", href: M },
        { label: "Methode", href: `${M}#metodo` },
        { label: "Kontakt", href: `${M}/contatti` },
        { label: "Über uns", href: `${M}/chi-siamo` },
      ],
    },
  ],
  founders: [
    { ...it.footer.founders[0], role: "Gründer" },
    { ...it.footer.founders[1], role: "Mitgründer" },
  ],
  copyright: "CORE829 SRL — Alle Rechte vorbehalten.",
  policies: [
    { label: "Datenschutz", href: `${M}/privacy-policy` },
    { label: "Nutzungsbedingungen", href: `${M}/termini-di-servizio` },
    { label: "DSGVO", href: `${M}/gdpr` },
    { label: "Cookie-Richtlinie", href: `${M}/cookie-policy` },
  ],
};

const hero = {
  eyebrow: "Neu: E-Commerce-Entwicklung mit dem CORE Framework",
  titleLines: ["Wir bauen", "Ihren Onlineshop,", "bereit,", "zu verkaufen."],
  sub: "Wir planen und entwickeln Ihren individuellen Onlineshop: Design, Katalog, Zahlungen, Versand und Produktfotos. Und wenn Sie online sind, helfen wir Ihnen auf Wunsch auch beim Wachsen.",
  ctaPrimary: "Kostenloses Gespräch buchen",
  ctaWhatsapp: "Auf WhatsApp schreiben",
};

const offers = ["Kostenloses Erstgespräch", "Kostenloser Entwurf Ihres Shops", "Zufrieden, oder wir arbeiten kostenlos weiter"];

const marquee = [
  "Individuelle Entwicklung",
  "UX-/UI-Design",
  "Produktkatalog",
  "Warenkorb und Checkout",
  "Online-Zahlungen",
  "Versand",
  "Produktfotos",
  "Video",
  "Technisches SEO",
  "Integrationen",
  "Wachstum",
];

const about = {
  ...it.about,
  eyebrow: "Über uns",
  title: ["Wir bauen Onlineshops", "von A bis Z."],
  body: "CORE829 ist eine Digitalagentur, die individuelle Software plant und entwickelt. In unserer E-Commerce-Abteilung bauen wir komplette Onlineshops: Design, Entwicklung, Zahlungen, Versand und Produktfotos in unserem eigenen Studio. Ein Team und ein Ansprechpartner, von der Idee bis zur ersten Bestellung.",
  doneTitle: "Was wir gemacht haben",
  done: [
    { value: 15, label: "Projekte in unserem Portfolio" },
    { value: 12, label: "Betreute Enterprise-Kunden" },
    { value: 8, label: "Leistungen unter einem Dach" },
  ],
  services: ["Individuelles Design", "Entwicklung", "Katalog und Checkout", "Zahlungen", "Versand", "Foto und Video", "Technisches SEO", "Wachstum"],
  logosTitle: "Sie haben CORE829 gewählt",
};

const mission = {
  eyebrow: "Unsere Mission",
  text: "Für jedes Unternehmen einen Onlineshop zu bauen, der es wirklich repräsentiert: klar, schnell und solide, gemacht, um zu verkaufen. Mit einer einfachen Methode und ohne Fachchinesisch.",
};

const buildList = {
  eyebrow: "Was wir bauen",
  title: ["Ein kompletter Onlineshop,", "bereit ab dem ersten Tag."],
  items: [
    { icon: "design", title: "Individuelles Design", body: "Der Shop sieht aus wie Ihre Marke, nicht wie eine Vorlage." },
    { icon: "tag", title: "Produktkatalog", body: "Kategorien, Varianten und Filter, um alles sofort zu finden." },
    { icon: "cart", title: "Warenkorb und Checkout", body: "Kaufen in wenigen Schritten, auch am Smartphone." },
    { icon: "pay", title: "Online-Zahlungen", body: "Karte, PayPal, Apple Pay und Google Pay." },
    { icon: "ship", title: "Versand", body: "Klare Kosten, Lieferzeiten und Sendungsverfolgung für Ihre Kunden." },
    { icon: "data", title: "Verwaltungsbereich", body: "Produkte, Bestellungen und Kunden an einem Ort." },
    { icon: "photo", title: "Produktfotos und -videos", body: "In unserem Studio aufgenommen, bereit für den Shop." },
    { icon: "seo", title: "Schnell und leicht zu finden", body: "Leichte Seiten und technisches SEO ab dem ersten Tag." },
  ],
  growth: "Und nach dem Start? Auf Wunsch helfen wir Ihnen auch beim Wachsen: SEO, Werbung und E-Mail.",
  growthCta: "Die Methode entdecken",
};

const cases = {
  eyebrow: "Fallstudien",
  title: ["Sehen Sie, was", "wir gebaut haben."],
  items: [
    {
      ...it.cases.items[0],
      tagline: "Onlineshop für legalen Hanf und CBD",
      summary: "Vom Onlineshop bis zur Kommunikation: ein Projekt, von Anfang bis Ende begleitet.",
      did: ["Onlineshop mit Katalog nach Kategorien", "Produkt-Fotoshooting", "Grafik, Social Media und SEO"],
      tags: ["E-Commerce", "SEO", "Marketing"],
    },
    {
      ...it.cases.items[1],
      tagline: "Modemarke: Hosen Made in Italy",
      summary: "Ein Shop, der die Marke ebenso erzählt, wie er sie verkauft.",
      did: ["Onlineshop mit Kollektionen und Markengeschichte", "Persönliche Marketingberatung", "Grafik und professionelle E-Mail"],
      tags: ["E-Commerce", "Marketing"],
    },
    {
      ...it.cases.items[2],
      tagline: "Website und Onlineshop des Künstlers Dimitri Boutourline",
      summary: "Ein Musikshop zum Anhören, online Bezahlen und Herunterladen mit Lizenz.",
      did: ["Shop für Beats, Sample Packs und Soundtracks", "Zahlungen mit Stripe und Lizenz per E-Mail", "Kundenbereich und Verwaltungsbereich"],
      tags: ["E-Commerce", "Web-App"],
    },
  ],
  all: "Alle 15 Projekte ansehen",
};

const framework = {
  eyebrow: "Unsere Methode",
  title: ["4 Schritte.", "1 Shop, bereit zu verkaufen."],
  phases: [
    {
      letter: "C",
      index: "01",
      name: "Check",
      tagline: "Bevor wir bauen, hören wir zu.",
      body: "Wir lernen Ihr Unternehmen, Ihre Produkte und Ihre Kunden kennen. Gemeinsam legen wir fest, was Ihr Shop leisten muss, bevor wir eine Zeile Code schreiben.",
      simple: "Wie ein Schneider, der Maß nimmt, bevor er zuschneidet.",
      deliverables: ["Was der Shop leisten muss", "Ihr idealer Kunde", "Wettbewerbsanalyse"],
    },
    {
      letter: "O",
      index: "02",
      name: "Organisieren",
      tagline: "Wir planen den Shop.",
      body: "Wir entwerfen, wie Produkte präsentiert, gefunden und gekauft werden. Ausgehend vom Smartphone, wo die meisten Kunden einkaufen.",
      simple: "Wie der Architekt, der festlegt, wohin jeder Raum kommt.",
      deliverables: ["Struktur des Katalogs", "Prototyp zum Ausprobieren", "Kauf in wenigen Schritten"],
    },
    {
      letter: "R",
      index: "03",
      name: "Realisieren",
      tagline: "Wir entwickeln Ihren Onlineshop.",
      body: "Wir bauen den Shop mit individuellem Design: schnell, sicher und leicht zu verwalten. Produktfotos und -videos machen wir selbst, in unserem Studio.",
      simple: "Wie ein Koch, der seine Zutaten selbst anbaut.",
      deliverables: ["Individuelle Entwicklung", "Zahlungen und Versand startklar", "Professionelle Fotos und Videos"],
    },
    {
      letter: "E",
      index: "04",
      name: "Erweitern",
      tagline: "Wir starten, dann wachsen wir gemeinsam.",
      body: "Wir bringen den Shop online, nachdem wir ihn gründlich getestet haben. Danach helfen wir Ihnen auf Wunsch, mit SEO, Werbung und E-Mail Besucher und Umsatz zu steigern.",
      simple: "Wie ein Gärtner: Pflanzen allein reicht nicht, man muss sich kümmern.",
      deliverables: ["Start und vollständige Tests", "Wir zeigen Ihnen die Verwaltung", "Wachstum: SEO und Werbung"],
    },
  ],
};

const build = {
  eyebrow: "So bauen wir ihn",
  title: ["Von Ihrer Idee", "zur ersten Bestellung."],
  steps: ["Ihre Marke", "Ihre Fotos", "Ihre Produkte", "Der Warenkorb", "Die erste Bestellung"],
  store: {
    name: "MAISON",
    heroTitle: "Herbstkollektion",
    heroCta: "Jetzt entdecken",
    products: [
      { name: "Tasche Aurora", price: "189 €" },
      { name: "Sneaker Linea", price: "129 €" },
      { name: "Uhr Nord", price: "249 €" },
      { name: "Sonnenbrille Sole", price: "99 €" },
    ],
    addToCart: "In den Warenkorb",
    order: "Neue Bestellung eingegangen",
    orderSub: "Tasche Aurora · 189 €",
  },
};

const gift = {
  eyebrow: "Unser Geschenk",
  title: ["Ein kostenloser Entwurf", "Ihres Onlineshops."],
  body: "Bevor Sie sich entscheiden, sehen Sie, wie Ihr Shop aussehen könnte. Wir bereiten einen Entwurf der Startseite vor, zugeschnitten auf Ihre Marke. Kostenlos und unverbindlich.",
  points: ["Zugeschnitten auf Ihre Marke", "Das Ergebnis sehen, bevor Sie entscheiden", "Kostenlos und unverbindlich"],
  cta: "Kostenlosen Entwurf anfordern",
};

const start = {
  eyebrow: "So starten wir",
  title: ["Drei Schritte.", "Null Risiko."],
  steps: [
    { n: "01", title: "Kostenloses Gespräch", body: "Sie erzählen uns von Ihrem Projekt. Wir machen ein kostenloses Audit Ihres Shops oder Ihrer Idee." },
    { n: "02", title: "Kostenloser Entwurf", body: "Sie erhalten den Entwurf Ihres Shops und ein klares Angebot ohne versteckte Kosten." },
    { n: "03", title: "Los geht's", body: "Wir bauen Ihren Shop gemeinsam. Sie verfolgen jeden Schritt, um den Rest kümmern wir uns." },
  ],
  guaranteeTitle: "Zufrieden, oder wir arbeiten kostenlos weiter",
  guaranteeBody: "Wenn Sie das Ergebnis nicht überzeugt, arbeiten wir ohne Mehrkosten weiter, bis es dem entspricht, was wir gemeinsam vereinbart haben. Und Sie geben jeden Schritt frei, so gibt es am Ende keine Überraschungen.",
  cta: "Kostenloses Gespräch buchen",
};

const resources = {
  eyebrow: "Kostenlose Ressourcen",
  title: ["Nützliche Werkzeuge,", "kostenlos."],
  items: [
    {
      kind: "list" as const,
      title: "Checkliste: 10 Prüfpunkte vor dem Start",
      body: "Prüfen Sie in 5 Minuten, ob Ihr Onlineshop bereit ist zu verkaufen.",
      cta: "Checkliste öffnen",
      items: [
        "Die Seite lädt schnell, auch am Smartphone",
        "Kaufen geht in wenigen Schritten, auch ohne Registrierung",
        "Jedes Produkt hat schöne Fotos und eine klare Beschreibung",
        "Preis, Versand und Lieferzeit sind vor dem Bezahlen sichtbar",
        "Es gibt mehrere Zahlungsarten: Karte, PayPal, Apple Pay oder Google Pay",
        "Rückgabe und Garantie sind in einfachen Worten erklärt",
        "Datenschutz, Cookies und Verkaufsbedingungen sind rechtskonform",
        "Werkzeuge zur Messung von Besuchen und Verkäufen sind aktiv",
        "Produktseiten sind so gestaltet, dass sie bei Google gefunden werden",
        "Kunden können Ihnen schnell eine Frage stellen, zum Beispiel per WhatsApp",
      ],
    },
    {
      kind: "list" as const,
      title: "8 Fragen vor der Wahl einer Agentur",
      body: "Die richtigen Fragen, damit es später keine Überraschungen gibt.",
      cta: "Fragen lesen",
      items: [
        "Können Sie mir Onlineshops zeigen, die Sie bereits gebaut haben?",
        "Gehört der Shop mir: Domain, Daten und Konten?",
        "Wer kümmert sich um Produktfotos und -texte?",
        "Was ist im Preis enthalten und was nicht?",
        "Was kostet die monatliche Wartung?",
        "Kann ich ihn selbst aktualisieren?",
        "Wie helfen Sie mir nach dem Start zu mehr Besuchern und Umsatz?",
        "Was passiert, wenn ich mit dem Ergebnis nicht zufrieden bin?",
      ],
    },
    {
      kind: "link" as const,
      title: "Kostenloses Audit Ihres Shops",
      body: "Wir analysieren Ihren Onlineshop oder Ihre Idee im kostenlosen Gespräch.",
      cta: "Audit buchen",
    },
  ],
};

const faq = {
  eyebrow: "Häufige Fragen",
  title: ["Noch", "Fragen offen?"],
  items: [
    {
      q: "Was kostet ein Onlineshop?",
      a: "Das hängt davon ab, wie viele Produkte Sie haben und welche Leistungen Sie brauchen. Nach dem kostenlosen Gespräch erhalten Sie ein klares Angebot ohne versteckte Kosten.",
    },
    {
      q: "Kann ich Produkte und Bestellungen selbst verwalten?",
      a: "Ja. Wir bauen den Shop so, dass er einfach zu bedienen ist, und zeigen Ihnen, wie Sie Produkte, Bestellungen und Kunden verwalten. Technikkenntnisse sind nicht nötig.",
    },
    {
      q: "Ich habe schon einen Onlineshop. Können Sie ihn verbessern?",
      a: "Ja. Mit dem kostenlosen Audit finden wir heraus, was den Verkauf bremst, und sagen Ihnen, ob sich eine Verbesserung oder ein Neubau lohnt.",
    },
    {
      q: "Und wenn ich mit dem Ergebnis nicht zufrieden bin?",
      a: "Wir arbeiten kostenlos weiter, bis es dem Angebot entspricht. Und weil Sie jeden Schritt freigeben, vom Entwurf bis zum fertigen Shop, merken wir es sofort.",
    },
  ],
};

const interests: Content["interests"] = [
  { key: "call", label: "Kostenloses Gespräch" },
  { key: "draft", label: "Kostenloser Entwurf" },
  { key: "quote", label: "Angebot" },
];

const cta = {
  eyebrow: "Der nächste Schritt",
  title: ["Sprechen wir über", "Ihren Onlineshop."],
  sub: "Sie wählen, wie: ein kostenloses Gespräch, eine WhatsApp-Nachricht oder das Formular unten. Wir antworten schnell.",
  form: {
    interest: "Wofür interessieren Sie sich?",
    name: "Vor- und Nachname",
    company: "Unternehmen",
    email: "E-Mail",
    site: "Aktuelle Website (falls vorhanden)",
    budget: "Ungefähres Budget (optional)",
    message: "Welchen Onlineshop möchten Sie bauen? Was verkaufen Sie?",
    submit: "Anfrage senden",
    submitting: "Wird gesendet…",
    consentBefore: "Ich willige in die Verarbeitung meiner Daten ein, damit CORE829 SRL mich kontaktieren kann, wie in der ",
    consentLink: "Datenschutzerklärung beschrieben",
    privacyUrl: `${M}/privacy-policy`,
    success: "Vielen Dank! Wir haben Ihre Anfrage erhalten.",
    successSub: "Wir melden uns so schnell wie möglich unter der angegebenen E-Mail-Adresse.",
    errorValidation: "Bitte prüfen Sie die markierten Felder: Name, eine gültige E-Mail, eine Nachricht mit mindestens 10 Zeichen und die Datenschutzeinwilligung.",
    errorRate: "Sie haben in kurzer Zeit zu viele Anfragen gesendet. Bitte versuchen Sie es in einigen Minuten erneut.",
    errorGeneric: "Ihre Anfrage konnte nicht gesendet werden. Versuchen Sie es gleich noch einmal oder schreiben Sie uns direkt an",
  },
};

const ui = {
  backToTop: "CORE829 E-Commerce, zurück nach oben",
  mainNav: "Hauptnavigation",
  menu: "Menü",
  contacts: "Kontakt",
  loading: "Wird geladen",
  whatWeDo: "Was wir tun",
  ourServices: "Unsere Leistungen",
  founders: "Gründer",
  whatWeDid: "Was wir gemacht haben",
  honeypot: "Dieses Feld nicht ausfüllen",
  scrollToStart: "Zum Starten scrollen",
  inSimpleWords: "Einfach gesagt",
  whatYouGet: "Was Sie erhalten",
  keepScrolling: "Weiter scrollen",
  scrollToSeeAll: "Scrollen, um alles zu sehen",
  close: "Schließen",
  language: "Sprache",
};

const meta = {
  title: "CORE829 E-Commerce — Onlineshops, gebaut um zu verkaufen",
  description:
    "Wir planen und entwickeln Ihren individuellen Onlineshop: Design, Katalog, Zahlungen, Versand und Produktfotos. Kostenloses Erstgespräch und kostenloser Entwurf. CORE829 SRL.",
  ogTitle: "Wir bauen Ihren Onlineshop, bereit zu verkaufen",
  ogLocale: "de_DE",
};

export const de: Content = { meta, ui, site, nav, header, footer, hero, offers, marquee, about, mission, buildList, cases, framework, build, gift, start, resources, faq, interests, cta };
