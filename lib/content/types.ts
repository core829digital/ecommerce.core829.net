/** Tipi condivisi dai testi di tutte le lingue. */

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

export type Phase = {
  letter: string;
  index: string;
  name: string;
  tagline: string;
  body: string;
  simple: string;
  deliverables: string[];
};

export type Resource = { kind: "list" | "link"; title: string; body: string; items?: string[]; cta: string };

/** Interessi del modulo: la chiave viaggia verso il server, l'etichetta cambia con la lingua. */
export type InterestKey = "call" | "draft" | "quote";
