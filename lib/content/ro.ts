/** Textele landing-ului în ROMÂNĂ. Aceeași formă ca it.ts; datele care nu se schimbă (logo-uri, telefoane, adrese) vin din it.ts. */
import type { Content } from "./index";
import { it } from "./it";

const M = "https://core829.net/ro";

const site = {
  ...it.site,
  portfolio: `${M}#clienti`,
  booking: "https://bookings.core829.net/book/intro-call?lang=ro&service=ecommerce",
  whatsapp: {
    number: it.site.whatsapp.number,
    href: "https://wa.me/393485129616?text=" + encodeURIComponent("Bună CORE829, aș dori informații pentru magazinul meu online."),
  },
};

const nav = [
  { label: "Despre noi", href: "#chi-siamo", featured: false },
  { label: "Ce construim", href: "#cosa-costruiamo", featured: false },
  { label: "Studii de caz", href: "#casi-studio", featured: false },
  { label: "Framework CORE", href: "#framework", featured: true },
  { label: "Cum începem", href: "#come-cominciare", featured: false },
];

const header = { portal: "Zona clienți", whatsapp: "WhatsApp", booking: "Programează apelul" };

const footer = {
  ...it.footer,
  tagline: "Departamentul e-commerce al CORE829: magazine online proiectate cu Framework-ul CORE și construite să vândă.",
  columns: [
    {
      title: "Servicii",
      links: [
        { label: "E-commerce", href: "#top" },
        { label: "Servere Personalizate", href: `${M}/servizi/server` },
        { label: "Automatizări B2B", href: `${M}/servizi/automations` },
        { label: "Creare WebDesign", href: `${M}/servizi/webdesign` },
        { label: "Creare WebApp", href: `${M}/servizi/webapp` },
        { label: "Creare Software Executabile", href: `${M}/servizi/desktop` },
        { label: "Indexare SEO", href: `${M}/servizi/seo` },
        { label: "Marketing 360° (Organic și Paid)", href: `${M}/servizi/marketing` },
        { label: "Software personalizat", href: "https://core829.net/en/software-su-misura" },
        { label: "AI pentru companii", href: "https://core829.net/en/ai-per-aziende" },
        { label: "Toate serviciile", href: `${M}/servizi` },
        { label: "Prețuri", href: `${M}/prezzi` },
      ],
    },
    { title: "Clienți", links: it.footer.columns[1].links.map((l) => ({ ...l, href: l.href.replace("https://core829.net/it", M) })) },
    {
      title: "Companie",
      links: [
        { label: "Acasă", href: M },
        { label: "Metodă", href: `${M}#metodo` },
        { label: "Contact", href: `${M}/contatti` },
        { label: "Despre noi", href: `${M}/chi-siamo` },
      ],
    },
  ],
  founders: [
    { ...it.footer.founders[0], role: "Fondator" },
    { ...it.footer.founders[1], role: "Co-fondator" },
  ],
  copyright: "CORE829 SRL — Toate drepturile rezervate.",
  policies: [
    { label: "Politica de confidențialitate", href: `${M}/privacy-policy` },
    { label: "Termeni și condiții", href: `${M}/termini-di-servizio` },
    { label: "GDPR", href: `${M}/gdpr` },
    { label: "Politica de cookie-uri", href: `${M}/cookie-policy` },
  ],
};

const hero = {
  eyebrow: "Nou: dezvoltare e-commerce cu Framework-ul CORE",
  titleLines: ["Construim", "magazinul tău online,", "gata", "să vândă."],
  sub: "Proiectăm și dezvoltăm magazinul tău online personalizat: design, catalog, plăți, livrări și fotografii de produs. Iar după lansare, dacă vrei, te ajutăm și să crești.",
  ctaPrimary: "Programează apelul gratuit",
  ctaWhatsapp: "Scrie-ne pe WhatsApp",
};

const offers = ["Primul apel gratuit", "Schiță gratuită a magazinului tău", "Mulțumit sau continuăm gratuit"];

const marquee = [
  "Dezvoltare personalizată",
  "Design UX / UI",
  "Catalog de produse",
  "Coș și checkout",
  "Plăți online",
  "Livrări",
  "Fotografii de produs",
  "Video",
  "SEO tehnic",
  "Integrări",
  "Creștere",
];

const about = {
  ...it.about,
  eyebrow: "Despre noi",
  title: ["Construim magazine online", "de la A la Z."],
  body: "CORE829 este o agenție digitală care proiectează și dezvoltă software personalizat. În departamentul e-commerce construim magazine online complete: design, dezvoltare, plăți, livrări și fotografii de produs în studioul nostru. O singură echipă și un singur interlocutor, de la idee la prima comandă.",
  doneTitle: "Ce am realizat",
  done: [
    { value: 15, label: "Proiecte în portofoliul nostru" },
    { value: 12, label: "Clienți enterprise" },
    { value: 8, label: "Servicii sub același acoperiș" },
  ],
  services: ["Design personalizat", "Dezvoltare", "Catalog și checkout", "Plăți", "Livrări", "Foto și video", "SEO tehnic", "Creștere"],
  logosTitle: "Au ales CORE829",
};

const mission = {
  eyebrow: "Misiunea noastră",
  text: "Să construim pentru fiecare companie un magazin online care o reprezintă cu adevărat: clar, rapid și solid, făcut să vândă. Cu o metodă simplă și fără cuvinte complicate.",
};

const buildList = {
  eyebrow: "Ce construim",
  title: ["Un magazin online complet,", "gata din prima zi."],
  items: [
    { icon: "design", title: "Design personalizat", body: "Magazinul arată ca brandul tău, nu ca un șablon." },
    { icon: "tag", title: "Catalog de produse", body: "Categorii, variante și filtre pentru a găsi totul într-o clipă." },
    { icon: "cart", title: "Coș și checkout", body: "Cumpărarea durează câțiva pași, chiar și de pe telefon." },
    { icon: "pay", title: "Plăți online", body: "Card, PayPal, Apple Pay și Google Pay." },
    { icon: "ship", title: "Livrări", body: "Costuri, termene și urmărire clare pentru client." },
    { icon: "data", title: "Panou de administrare", body: "Produse, comenzi și clienți într-un singur loc." },
    { icon: "photo", title: "Foto și video de produs", body: "Realizate în studioul nostru, gata pentru magazin." },
    { icon: "seo", title: "Rapid și ușor de găsit", body: "Pagini ușoare și SEO tehnic din prima zi." },
  ],
  growth: "Și după lansare? Dacă vrei, te ajutăm și să crești: SEO, publicitate și email.",
  growthCta: "Descoperă metoda",
};

const cases = {
  eyebrow: "Studii de caz",
  title: ["Vezi ce", "am construit."],
  items: [
    {
      ...it.cases.items[0],
      tagline: "Magazin online de cânepă legală și CBD",
      summary: "De la magazinul online la comunicare: un proiect urmărit de la început până la sfârșit.",
      did: ["Magazin online cu catalog pe categorii", "Ședință foto de produs", "Grafică, social media și SEO"],
      tags: ["E-commerce", "SEO", "Marketing"],
    },
    {
      ...it.cases.items[1],
      tagline: "Brand de modă: pantaloni Made in Italy",
      summary: "Un magazin care spune povestea brandului la fel de bine cum îl vinde.",
      did: ["Magazin online cu colecții și povestea brandului", "Consultanță de marketing dedicată", "Grafică și email profesional"],
      tags: ["E-commerce", "Marketing"],
    },
    {
      ...it.cases.items[2],
      tagline: "Site-ul și magazinul online al artistului Dimitri Boutourline",
      summary: "Un magazin de muzică unde asculți, plătești online și descarci cu licență.",
      did: ["Magazin de beat-uri, sample pack-uri și coloane sonore", "Plăți cu Stripe și licență pe email", "Zonă clienți și panou de administrare"],
      tags: ["E-commerce", "Web app"],
    },
  ],
  all: "Vezi toate cele 15 proiecte",
};

const framework = {
  eyebrow: "Metoda noastră",
  title: ["4 pași.", "1 magazin gata să vândă."],
  phases: [
    {
      letter: "C",
      index: "01",
      name: "Cunoaștere",
      tagline: "Înainte să construim, ascultăm.",
      body: "Studiem compania, produsele și clienții tăi. Decidem împreună ce trebuie să facă magazinul, înainte de a scrie o singură linie de cod.",
      simple: "Ca un croitor care ia măsurile înainte să taie.",
      deliverables: ["Ce trebuie să facă magazinul", "Clientul tău ideal", "Analiza concurenței"],
    },
    {
      letter: "O",
      index: "02",
      name: "Organizare",
      tagline: "Proiectăm magazinul.",
      body: "Stabilim cum se prezintă, cum se găsesc și cum se cumpără produsele. Pornind de la telefon, de unde cumpără majoritatea clienților.",
      simple: "Ca arhitectul care decide unde merge fiecare cameră.",
      deliverables: ["Structura catalogului", "Prototip de încercat", "Cumpărare în câțiva pași"],
    },
    {
      letter: "R",
      index: "03",
      name: "Realizare",
      tagline: "Dezvoltăm magazinul tău online.",
      body: "Construim magazinul cu un design personalizat: rapid, sigur și ușor de administrat. Fotografiile și videoclipurile produselor le facem noi, în studioul nostru.",
      simple: "Ca un bucătar care își cultivă singur ingredientele.",
      deliverables: ["Dezvoltare personalizată", "Plăți și livrări gata", "Foto și video profesionale"],
    },
    {
      letter: "E",
      index: "04",
      name: "Extindere",
      tagline: "Lansăm, apoi creștem împreună.",
      body: "Punem magazinul online după ce l-am testat temeinic. Apoi, dacă vrei, te ajutăm să aduci vizite și vânzări cu SEO, publicitate și email.",
      simple: "Ca un grădinar: nu e de ajuns să plantezi, trebuie să îngrijești.",
      deliverables: ["Lansare și teste complete", "Te învățăm să îl administrezi", "Creștere: SEO și publicitate"],
    },
  ],
};

const build = {
  eyebrow: "Vezi cum îl construim",
  title: ["De la ideea ta", "la prima comandă."],
  steps: ["Brandul tău", "Fotografiile tale", "Produsele tale", "Coșul", "Prima comandă"],
  store: {
    name: "MAISON",
    heroTitle: "Colecția de toamnă",
    heroCta: "Descoperă acum",
    products: [
      { name: "Geantă Aurora", price: "189 €" },
      { name: "Sneaker Linea", price: "129 €" },
      { name: "Ceas Nord", price: "249 €" },
      { name: "Ochelari Sole", price: "99 €" },
    ],
    addToCart: "Adaugă în coș",
    order: "Comandă nouă primită",
    orderSub: "Geantă Aurora · 189 €",
  },
};

const gift = {
  eyebrow: "Cadoul nostru",
  title: ["Îți oferim schița", "magazinului tău online."],
  body: "Înainte să decizi, vezi cum ar putea arăta magazinul tău. Pregătim o schiță a paginii principale, făcută pentru brandul tău. Este gratuită și fără obligații.",
  points: ["Făcută pentru brandul tău", "Vezi rezultatul înainte să decizi", "Gratuită și fără obligații"],
  cta: "Vreau schița gratuită",
};

const start = {
  eyebrow: "Cum începem",
  title: ["Trei pași.", "Zero riscuri."],
  steps: [
    { n: "01", title: "Apel gratuit", body: "Ne povestești proiectul tău. Facem un audit gratuit al magazinului sau al ideii tale." },
    { n: "02", title: "Schiță gratuită", body: "Primești schița magazinului și o ofertă clară, fără costuri ascunse." },
    { n: "03", title: "Începem", body: "Construim magazinul împreună. Tu urmărești fiecare pas, noi ne ocupăm de rest." },
  ],
  guaranteeTitle: "Mulțumit sau continuăm gratuit",
  guaranteeBody: "Dacă rezultatul nu te convinge, continuăm să lucrăm fără costuri suplimentare până corespunde cu ce am stabilit împreună. Iar tu aprobi fiecare pas, așa că nu există surprize la final.",
  cta: "Programează apelul gratuit",
};

const resources = {
  eyebrow: "Resurse gratuite",
  title: ["Instrumente utile,", "gratuit."],
  items: [
    {
      kind: "list" as const,
      title: "Checklist: 10 verificări înainte de lansare",
      body: "Verifică în 5 minute dacă magazinul tău online e gata să vândă.",
      cta: "Deschide checklist-ul",
      items: [
        "Site-ul se deschide rapid, chiar și pe telefon",
        "Se cumpără în câțiva pași, chiar și fără cont",
        "Fiecare produs are fotografii frumoase și o descriere clară",
        "Prețul, livrarea și termenele se văd înainte de plată",
        "Există mai multe moduri de plată: card, PayPal, Apple Pay sau Google Pay",
        "Retururile și garanțiile sunt explicate pe înțelesul tuturor",
        "Confidențialitatea, cookie-urile și condițiile de vânzare sunt în regulă",
        "Instrumentele de măsurare a vizitelor și vânzărilor sunt active",
        "Paginile de produs sunt gândite să fie găsite pe Google",
        "Clientul îți poate pune o întrebare într-o clipă, de exemplu pe WhatsApp",
      ],
    },
    {
      kind: "list" as const,
      title: "8 întrebări înainte de a alege o agenție",
      body: "Întrebările potrivite ca să nu ai surprize după.",
      cta: "Citește întrebările",
      items: [
        "Îmi arătați magazine online pe care le-ați realizat deja?",
        "Magazinul va fi al meu: domeniu, date și conturi?",
        "Cine se ocupă de fotografiile și textele produselor?",
        "Ce este inclus în preț și ce nu?",
        "Cât costă întreținerea în fiecare lună?",
        "Îl voi putea actualiza singur?",
        "Cum mă ajutați să aduc vizite și vânzări după lansare?",
        "Ce se întâmplă dacă rezultatul nu mă mulțumește?",
      ],
    },
    {
      kind: "link" as const,
      title: "Audit gratuit al magazinului tău",
      body: "Analizăm magazinul tău online, sau ideea ta, în timpul apelului gratuit.",
      cta: "Programează auditul",
    },
  ],
};

const faq = {
  eyebrow: "Întrebări frecvente",
  title: ["Mai ai", "nelămuriri?"],
  items: [
    {
      q: "Cât costă un magazin online?",
      a: "Depinde de câte produse ai și de serviciile de care ai nevoie. După apelul gratuit primești o ofertă clară, fără costuri ascunse.",
    },
    {
      q: "Voi putea gestiona singur produsele și comenzile?",
      a: "Da. Construim magazinul să fie ușor de folosit și te învățăm să gestionezi produse, comenzi și clienți. Nu trebuie să fii expert în tehnologie.",
    },
    {
      q: "Am deja un magazin online. Îl puteți îmbunătăți?",
      a: "Da. Cu auditul gratuit găsim ce frânează vânzările și îți spunem dacă merită îmbunătățit sau refăcut.",
    },
    {
      q: "Și dacă rezultatul nu mă mulțumește?",
      a: "Continuăm să lucrăm gratuit până corespunde cu ce s-a stabilit în ofertă. Și pentru că aprobi fiecare pas, de la schiță la magazinul finalizat, observăm imediat.",
    },
  ],
};

const interests: Content["interests"] = [
  { key: "call", label: "Apel gratuit" },
  { key: "draft", label: "Schiță gratuită" },
  { key: "quote", label: "Ofertă de preț" },
];

const cta = {
  eyebrow: "Următorul pas",
  title: ["Hai să vorbim despre", "magazinul tău online."],
  sub: "Alegi tu cum: un apel gratuit, un mesaj pe WhatsApp sau formularul de mai jos. Îți răspundem repede.",
  form: {
    interest: "Ce te interesează?",
    name: "Nume și prenume",
    company: "Companie",
    email: "Email",
    site: "Site-ul actual (dacă ai unul)",
    budget: "Buget orientativ (opțional)",
    message: "Ce magazin online vrei să construiești? Ce vinzi?",
    submit: "Trimite cererea",
    submitting: "Se trimite…",
    consentBefore: "Sunt de acord cu prelucrarea datelor mele pentru a fi contactat de CORE829 SRL, așa cum este descris în ",
    consentLink: "Politica de confidențialitate",
    privacyUrl: `${M}/privacy-policy`,
    success: "Mulțumim! Am primit cererea ta.",
    successSub: "Te contactăm cât mai curând la adresa de email pe care ne-ai lăsat-o.",
    errorValidation: "Verifică câmpurile evidențiate: numele, un email valid, un mesaj de cel puțin 10 caractere și acordul de confidențialitate.",
    errorRate: "Ai trimis prea multe cereri într-un timp scurt. Încearcă din nou peste câteva minute.",
    errorGeneric: "Nu am reușit să trimitem cererea. Încearcă din nou puțin mai târziu sau scrie-ne direct la",
  },
};

const ui = {
  backToTop: "CORE829 E-commerce, înapoi sus",
  mainNav: "Principal",
  menu: "Meniu",
  contacts: "Contact",
  loading: "Se încarcă",
  whatWeDo: "Ce facem",
  ourServices: "Serviciile noastre",
  founders: "Fondatori",
  whatWeDid: "Ce am făcut",
  honeypot: "Nu completa acest câmp",
  scrollToStart: "Derulează pentru a începe",
  inSimpleWords: "Pe scurt",
  whatYouGet: "Ce primești",
  keepScrolling: "Continuă să derulezi",
  scrollToSeeAll: "Derulează pentru a vedea tot",
  close: "Închide",
  language: "Limbă",
};

const meta = {
  title: "CORE829 E-commerce — Magazine online construite să vândă",
  description:
    "Proiectăm și dezvoltăm magazinul tău online personalizat: design, catalog, plăți, livrări și fotografii de produs. Primul apel și schița sunt gratuite. CORE829 SRL.",
  ogTitle: "Construim magazinul tău online, gata să vândă",
  ogLocale: "ro_RO",
};

export const ro: Content = { meta, ui, site, nav, header, footer, hero, offers, marquee, about, mission, buildList, cases, framework, build, gift, start, resources, faq, interests, cta };
