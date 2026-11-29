/** Landing texts in ENGLISH. Same shape as it.ts; data that does not change (logos, phones, addresses) comes from it.ts. */
import type { Content } from "./index";
import { it } from "./it";

const M = "https://core829.net/en";

const site = {
  ...it.site,
  portfolio: `${M}#clienti`,
  booking: "https://bookings.core829.net/book/intro-call?lang=en&service=ecommerce",
  whatsapp: {
    number: it.site.whatsapp.number,
    href: "https://wa.me/393485129616?text=" + encodeURIComponent("Hi CORE829, I'd like some information about my e-commerce store."),
  },
};

const nav = [
  { label: "About us", href: "#chi-siamo", featured: false },
  { label: "What we build", href: "#cosa-costruiamo", featured: false },
  { label: "Case studies", href: "#casi-studio", featured: false },
  { label: "CORE Framework", href: "#framework", featured: true },
  { label: "How to start", href: "#come-cominciare", featured: false },
];

const header = { portal: "Client area", whatsapp: "WhatsApp", booking: "Book a call" };

const footer = {
  ...it.footer,
  tagline: "The e-commerce department of CORE829: online stores designed with the CORE Framework and built to sell.",
  columns: [
    {
      title: "Services",
      links: [
        { label: "E-commerce", href: "#top" },
        { label: "Custom Servers", href: `${M}/servizi/server` },
        { label: "B2B Automations", href: `${M}/servizi/automations` },
        { label: "Web Design", href: `${M}/servizi/webdesign` },
        { label: "Web Apps", href: `${M}/servizi/webapp` },
        { label: "Executable Software", href: `${M}/servizi/desktop` },
        { label: "SEO Indexing", href: `${M}/servizi/seo` },
        { label: "360° Marketing (Organic & Paid)", href: `${M}/servizi/marketing` },
        { label: "Custom software", href: `${M}/software-su-misura` },
        { label: "AI for businesses", href: `${M}/ai-per-aziende` },
        { label: "All services", href: `${M}/servizi` },
        { label: "Pricing", href: `${M}/prezzi` },
      ],
    },
    { title: "Clients", links: it.footer.columns[1].links.map((l) => ({ ...l, href: l.href.replace("https://core829.net/it", M) })) },
    {
      title: "Company",
      links: [
        { label: "Home", href: M },
        { label: "Method", href: `${M}#metodo` },
        { label: "Contact", href: `${M}/contatti` },
        { label: "About us", href: `${M}/chi-siamo` },
      ],
    },
  ],
  founders: [
    { ...it.footer.founders[0], role: "Founder" },
    { ...it.footer.founders[1], role: "Co-founder" },
  ],
  copyright: "CORE829 SRL — All rights reserved.",
  policies: [
    { label: "Privacy Policy", href: `${M}/privacy-policy` },
    { label: "Terms of Service", href: `${M}/termini-di-servizio` },
    { label: "GDPR", href: `${M}/gdpr` },
    { label: "Cookie Policy", href: `${M}/cookie-policy` },
  ],
};

const hero = {
  eyebrow: "New: e-commerce development with the CORE Framework",
  titleLines: ["We build", "your online store,", "ready", "to sell."],
  sub: "We design and develop your custom online store: design, catalogue, payments, shipping and product photos. And once you are live, we can also help you grow, if you want.",
  ctaPrimary: "Book your free call",
  ctaWhatsapp: "Message us on WhatsApp",
};

const offers = ["Free first call", "Free draft of your store", "Satisfied, or we keep working for free"];

const marquee = [
  "Custom development",
  "UX / UI design",
  "Product catalogue",
  "Cart and checkout",
  "Online payments",
  "Shipping",
  "Product photos",
  "Video",
  "Technical SEO",
  "Integrations",
  "Growth",
];

const about = {
  ...it.about,
  eyebrow: "About us",
  title: ["We build online stores", "from A to Z."],
  body: "CORE829 is a digital agency that designs and develops custom software. In our e-commerce department we build complete online stores: design, development, payments, shipping and product photos in our own studio. One team and one point of contact, from the idea to the first order.",
  doneTitle: "What we have done",
  done: [
    { value: 15, label: "Projects in our portfolio" },
    { value: 12, label: "Enterprise clients served" },
    { value: 8, label: "Services under one roof" },
  ],
  services: ["Custom design", "Development", "Catalogue and checkout", "Payments", "Shipping", "Photo and video", "Technical SEO", "Growth"],
  logosTitle: "They chose CORE829",
};

const mission = {
  eyebrow: "Our mission",
  text: "To build, for every business, an online store that truly represents it: clear, fast and solid, made to sell. With a simple method and no jargon.",
};

const buildList = {
  eyebrow: "What we build",
  title: ["A complete online store,", "ready from day one."],
  items: [
    { icon: "design", title: "Custom design", body: "The store looks like your brand, not like a template." },
    { icon: "tag", title: "Product catalogue", body: "Categories, variants and filters to find everything in a moment." },
    { icon: "cart", title: "Cart and checkout", body: "Buying takes just a few steps, even on a phone." },
    { icon: "pay", title: "Online payments", body: "Card, PayPal, Apple Pay and Google Pay." },
    { icon: "ship", title: "Shipping", body: "Clear costs, delivery times and tracking for your customers." },
    { icon: "data", title: "Management panel", body: "Products, orders and customers in one place." },
    { icon: "photo", title: "Product photos and video", body: "Shot in our own studio, ready for the store." },
    { icon: "seo", title: "Fast and easy to find", body: "Light pages and technical SEO from day one." },
  ],
  growth: "And after the launch? If you want, we also help you grow: SEO, advertising and email.",
  growthCta: "Discover the method",
};

const cases = {
  eyebrow: "Case studies",
  title: ["See what", "we have built."],
  items: [
    {
      ...it.cases.items[0],
      tagline: "Online shop for legal hemp and CBD",
      summary: "From the online store to the communication: a project followed from start to finish.",
      did: ["Online shop with a category catalogue", "Product photo set", "Graphics, social media and SEO"],
      tags: ["E-commerce", "SEO", "Marketing"],
    },
    {
      ...it.cases.items[1],
      tagline: "Fashion brand: Made in Italy trousers",
      summary: "A shop that tells the brand's story as much as it sells it.",
      did: ["Online shop with collections and brand story", "Dedicated marketing consulting", "Graphics and professional email"],
      tags: ["E-commerce", "Marketing"],
    },
    {
      ...it.cases.items[2],
      tagline: "Website and online store of the artist Dimitri Boutourline",
      summary: "A music store where you listen, pay online and download with a licence.",
      did: ["Shop for beats, sample packs and soundtracks", "Stripe payments and licence by email", "Customer area and management panel"],
      tags: ["E-commerce", "Web app"],
    },
  ],
  all: "See all 15 projects",
};

const framework = {
  eyebrow: "Our method",
  title: ["4 steps.", "1 store ready to sell."],
  phases: [
    {
      letter: "C",
      index: "01",
      name: "Comprehend",
      tagline: "Before we build, we listen.",
      body: "We study your business, your products and your customers. Together we decide what your store has to do, before writing a single line of code.",
      simple: "Like a tailor who takes your measurements before cutting.",
      deliverables: ["What the store has to do", "Your ideal customer", "Competitor analysis"],
    },
    {
      letter: "O",
      index: "02",
      name: "Organise",
      tagline: "We design the store.",
      body: "We plan how products are presented, found and bought. Starting from the phone, where most customers shop.",
      simple: "Like the architect who decides where each room goes.",
      deliverables: ["Catalogue structure", "A prototype to try", "Checkout in a few steps"],
    },
    {
      letter: "R",
      index: "03",
      name: "Realise",
      tagline: "We develop your online store.",
      body: "We build the store with a custom design: fast, secure and easy to manage. We take the product photos and videos ourselves, in our own studio.",
      simple: "Like a chef who also grows his own ingredients.",
      deliverables: ["Custom development", "Payments and shipping ready", "Professional photos and video"],
    },
    {
      letter: "E",
      index: "04",
      name: "Expand",
      tagline: "We launch, then we grow together.",
      body: "We put the store online after testing it thoroughly. Then, if you want, we help you bring in visits and sales with SEO, advertising and email.",
      simple: "Like a gardener: planting is not enough, you have to look after it.",
      deliverables: ["Launch and full testing", "We teach you to manage it", "Growth: SEO and advertising"],
    },
  ],
};

const build = {
  eyebrow: "See how we build it",
  title: ["From your idea", "to the first order."],
  steps: ["Your brand", "Your photos", "Your products", "The cart", "The first order"],
  store: {
    name: "MAISON",
    heroTitle: "Autumn Collection",
    heroCta: "Shop now",
    products: [
      { name: "Aurora Bag", price: "€189" },
      { name: "Linea Sneaker", price: "€129" },
      { name: "Nord Watch", price: "€249" },
      { name: "Sole Sunglasses", price: "€99" },
    ],
    addToCart: "Add to cart",
    order: "New order received",
    orderSub: "Aurora Bag · €189",
  },
};

const gift = {
  eyebrow: "Our gift",
  title: ["A free draft", "of your online store."],
  body: "Before you decide, see what your store could look like. We prepare a draft of the home page, tailored to your brand. It is free and with no obligation.",
  points: ["Tailored to your brand", "See the result before you decide", "Free, with no obligation"],
  cta: "I want the free draft",
};

const start = {
  eyebrow: "How to start",
  title: ["Three steps.", "Zero risk."],
  steps: [
    { n: "01", title: "Free call", body: "Tell us about your project. We run a free audit of your store or your idea." },
    { n: "02", title: "Free draft", body: "You receive the draft of your store and a clear quote, with no hidden costs." },
    { n: "03", title: "We start", body: "We build your store together. You follow every step, we take care of the rest." },
  ],
  guaranteeTitle: "Satisfied, or we keep working for free",
  guaranteeBody: "If the result does not convince you, we keep working on it at no extra cost until it matches what we agreed together. And you approve every step, so there are no surprises at the end.",
  cta: "Book your free call",
};

const resources = {
  eyebrow: "Free resources",
  title: ["Useful tools,", "for free."],
  items: [
    {
      kind: "list" as const,
      title: "Checklist: 10 checks before launch",
      body: "Check in 5 minutes whether your online store is ready to sell.",
      cta: "Open the checklist",
      items: [
        "The site opens quickly, even on a phone",
        "Buying takes a few steps, even without registering",
        "Every product has good photos and a clear description",
        "Price, shipping and delivery times are visible before paying",
        "There are several ways to pay: card, PayPal, Apple Pay or Google Pay",
        "Returns and warranties are explained in plain words",
        "Privacy, cookies and terms of sale are compliant",
        "Tools to measure visits and sales are active",
        "Product pages are designed to be found on Google",
        "Customers can ask you a question in a moment, for example on WhatsApp",
      ],
    },
    {
      kind: "list" as const,
      title: "8 questions to ask before choosing an agency",
      body: "The right questions to avoid surprises later.",
      cta: "Read the questions",
      items: [
        "Can you show me online stores you have already built?",
        "Will the store be mine: domain, data and accounts?",
        "Who takes care of product photos and texts?",
        "What is included in the price, and what is not?",
        "How much does it cost to maintain each month?",
        "Will I be able to update it myself?",
        "How will you help me bring in visits and sales after launch?",
        "What happens if I am not satisfied with the result?",
      ],
    },
    {
      kind: "link" as const,
      title: "Free audit of your store",
      body: "We analyse your online store, or your idea, during the free call.",
      cta: "Book the audit",
    },
  ],
};

const faq = {
  eyebrow: "Frequently asked questions",
  title: ["Still have", "some doubts?"],
  items: [
    {
      q: "How much does an online store cost?",
      a: "It depends on how many products you have and which services you need. After the free call you receive a clear quote, with no hidden costs.",
    },
    {
      q: "Will I be able to manage products and orders myself?",
      a: "Yes. We build the store to be easy to use and we teach you how to manage products, orders and customers. You do not need to be a tech expert.",
    },
    {
      q: "I already have an online store. Can you improve it?",
      a: "Yes. With the free audit we find what is holding sales back and tell you whether it is better to improve it or rebuild it.",
    },
    {
      q: "What if I am not satisfied with the result?",
      a: "We keep working on it for free until it matches what was agreed in the quote. And since you approve every step, from the draft to the finished store, we notice straight away.",
    },
  ],
};

const interests: Content["interests"] = [
  { key: "call", label: "Free call" },
  { key: "draft", label: "Free draft" },
  { key: "quote", label: "Quote" },
];

const cta = {
  eyebrow: "The next step",
  title: ["Let's talk about", "your online store."],
  sub: "You choose how: a free call, a WhatsApp message or the form below. We reply quickly.",
  form: {
    interest: "What are you interested in?",
    name: "Full name",
    company: "Company",
    email: "Email",
    site: "Current website (if you have one)",
    budget: "Indicative budget (optional)",
    message: "What online store do you want to build? What do you sell?",
    submit: "Send your request",
    submitting: "Sending…",
    consentBefore: "I agree to the processing of my data so that CORE829 SRL can contact me, as described in the ",
    consentLink: "Privacy Policy",
    privacyUrl: `${M}/privacy-policy`,
    success: "Thank you! We have received your request.",
    successSub: "We will get back to you as soon as possible at the email address you left us.",
    errorValidation: "Check the highlighted fields: name, a valid email, a message of at least 10 characters and the privacy consent.",
    errorRate: "You have sent too many requests in a short time. Please try again in a few minutes.",
    errorGeneric: "We could not send your request. Try again shortly or write to us directly at",
  },
};

const ui = {
  backToTop: "CORE829 E-commerce, back to top",
  mainNav: "Main",
  menu: "Menu",
  contacts: "Contact",
  loading: "Loading",
  whatWeDo: "What we do",
  ourServices: "Our services",
  founders: "Founders",
  whatWeDid: "What we did",
  honeypot: "Do not fill in this field",
  scrollToStart: "Scroll to start",
  inSimpleWords: "In simple words",
  whatYouGet: "What you get",
  keepScrolling: "Keep scrolling",
  scrollToSeeAll: "Scroll to see everything",
  close: "Close",
  language: "Language",
};

const meta = {
  title: "CORE829 E-commerce — Online stores built to sell",
  description:
    "We design and develop your custom online store: design, catalogue, payments, shipping and product photos. Free first call and free draft. CORE829 SRL.",
  ogTitle: "We build your online store, ready to sell",
  ogLocale: "en_GB",
};

export const en: Content = { meta, ui, site, nav, header, footer, hero, offers, marquee, about, mission, buildList, cases, framework, build, gift, start, resources, faq, interests, cta };
