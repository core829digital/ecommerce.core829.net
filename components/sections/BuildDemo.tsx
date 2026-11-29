"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { gsap } from "@/lib/gsap";
import { useContent } from "@/lib/content/context";
import Icon from "../ui/Icon";
import { Eyebrow, LineReveal } from "../ui/Reveal";

/* Illustrazioni prodotto minimali (nessuna immagine esterna). */
function ProductArt({ i }: { i: number }) {
  const bgs = [
    "from-[#3a2f24] to-[#1a1512]",
    "from-[#23303a] to-[#11161b]",
    "from-[#2e2a3a] to-[#14121b]",
    "from-[#2c2c30] to-[#141416]",
  ];
  return (
    <div className={clsx("relative aspect-[3/2] w-full overflow-hidden rounded-inner bg-gradient-to-br lg:aspect-[4/5]", bgs[i])}>
      {i === 0 && (
        <>
          <div className="absolute top-[38%] left-1/2 h-[42%] w-[56%] -translate-x-1/2 rounded-[8px] bg-gradient-to-br from-[#d9b48a] to-[#8a6340]" />
          <div className="absolute top-[24%] left-1/2 h-[20%] w-[30%] -translate-x-1/2 rounded-t-full border-[3px] border-b-0 border-[#c49a6c]" />
        </>
      )}
      {i === 1 && (
        <div className="absolute top-[52%] left-1/2 h-[20%] w-[72%] -translate-x-1/2 rounded-[40%_60%_14px_14px] bg-gradient-to-r from-[#e8edf2] to-[#9fb2c2]">
          <div className="absolute bottom-0 h-[26%] w-full rounded-b-[14px] bg-white/80" />
        </div>
      )}
      {i === 2 && (
        <>
          <div className="absolute top-[18%] left-1/2 h-[64%] w-[16%] -translate-x-1/2 rounded bg-[#4a4458]" />
          <div className="absolute top-1/2 left-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[4px] border-[#cfc6e6] bg-[#1d1a26]">
            <div className="absolute top-1/2 left-1/2 h-[34%] w-[2px] origin-bottom -translate-x-1/2 -translate-y-full rotate-[40deg] bg-accent" />
          </div>
        </>
      )}
      {i === 3 && (
        <div className="absolute top-1/2 left-1/2 flex w-[76%] -translate-x-1/2 -translate-y-1/2 items-center justify-between">
          <span className="aspect-square w-[42%] rounded-full border-[3px] border-[#d9d9dc] bg-[#141416]/80" />
          <span className="h-[3px] w-[16%] bg-[#d9d9dc]" />
          <span className="aspect-square w-[42%] rounded-full border-[3px] border-[#d9d9dc] bg-[#141416]/80" />
        </div>
      )}
    </div>
  );
}

/**
 * Il "viaggio" in miniatura: un negozio che si costruisce da solo
 * mentre scorri — brand, foto, prodotti, carrello, primo ordine.
 */
export default function BuildDemo() {
  const { build: c } = useContent();
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [cart, setCart] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", reduced: "(prefers-reduced-motion: reduce)" },
        (m) => {
          if ((m.conditions as { reduced: boolean }).reduced) {
            setStep(4);
            setCart(1);
            return;
          }
          const q = gsap.utils.selector(el);
          const tl = gsap.timeline({
            defaults: { ease: "power3.out", duration: 1 },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "+=160%",
              scrub: 0.8,
              pin: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                const p = self.progress;
                setStep(p < 0.18 ? 0 : p < 0.38 ? 1 : p < 0.6 ? 2 : p < 0.8 ? 3 : 4);
                setCart(p > 0.74 ? 1 : 0);
              },
            },
          });

          // stato iniziale: scheletro
          tl.set(q("[data-sk]"), { opacity: 1 })
            // 1 · brand
            .from(q("[data-device]"), { y: 80, rotateX: 14, scale: 0.92, opacity: 0.4, duration: 1.2 })
            .to(q("[data-sk='nav']"), { opacity: 0, duration: 0.3 }, "<0.6")
            .from(q("[data-nav] > *"), { y: -14, opacity: 0, stagger: 0.08, duration: 0.6 }, "<")
            // 2 · foto
            .to(q("[data-sk='hero']"), { opacity: 0, duration: 0.3 })
            .fromTo(q("[data-flash]"), { opacity: 0 }, { opacity: 0.9, duration: 0.08, ease: "none" }, "<")
            .to(q("[data-flash]"), { opacity: 0, duration: 0.5, ease: "power2.out" })
            .from(q("[data-hero-img]"), { scale: 1.25, filter: "blur(10px) saturate(0)", duration: 1 }, "<")
            .from(q("[data-hero-copy] > *"), { y: 24, opacity: 0, stagger: 0.1, duration: 0.7 }, "<0.2")
            // 3 · prodotti
            .to(q("[data-sk='grid']"), { opacity: 0, duration: 0.3 })
            .from(q("[data-product]"), { y: 60, opacity: 0, rotate: 3, stagger: 0.12, duration: 0.8 }, "<")
            // 4 · carrello
            .fromTo(q("[data-pointer]"), { opacity: 0, x: 140, y: 120 }, { opacity: 1, x: 0, y: 0, duration: 0.9 })
            .to(q("[data-add]"), { scale: 0.92, duration: 0.12, ease: "power1.in" })
            .to(q("[data-add]"), { scale: 1, backgroundColor: "#ff2743", color: "#141416", duration: 0.3, ease: "back.out(3)" })
            .fromTo(q("[data-badge]"), { scale: 0 }, { scale: 1, duration: 0.4, ease: "back.out(4)" }, "<")
            .set(q("[data-fly]"), { opacity: 1, x: 0, y: 0, scale: 1 }, "<")
            .to(q("[data-fly]"), { opacity: 0, x: () => (window.innerWidth < 768 ? 120 : 380), y: -260, scale: 0.3, duration: 0.7, ease: "power2.in" }, "<")
            // 5 · ordine
            .to(q("[data-pointer]"), { opacity: 0, duration: 0.3 })
            .from(q("[data-toast]"), { y: -40, opacity: 0, scale: 0.9, duration: 0.7, ease: "back.out(2)" })
            .from(q("[data-ring]"), { scale: 0.4, opacity: 0, duration: 0.8 }, "<")
            .to({}, { duration: 0.6 });
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      data-scene='{"morph":2,"x":0,"y":0,"scale":1.6,"opacity":0.12}'
      className="relative z-10 flex min-h-[100svh] flex-col justify-center overflow-hidden pt-14 pb-4 lg:py-0"
    >
      <div className="container-x grid w-full items-center gap-5 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
        {/* testo + step */}
        <div>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <LineReveal
            lines={[c.title[0], <span key="t" className="accent-word text-accent">{c.title[1]}</span>]}
            className="mt-4 text-[9vw] leading-[0.95] font-medium tracking-[-0.05em] md:text-[6vw] lg:text-[4.2vw] xl:text-[60px]"
          />
          <ol className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:mt-10 lg:flex-col lg:gap-0 lg:overflow-visible">
            {c.steps.map((s, i) => (
              <li
                key={s}
                className={clsx(
                  "flex shrink-0 items-center gap-3 rounded-full border px-3 py-1.5 text-[13px] transition-all duration-500 lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-0 lg:py-4 lg:text-[17px]",
                  i === step ? "border-accent/40 text-fg" : "border-line text-dim",
                  i !== step && "max-lg:hidden",
                )}
              >
                <span className={clsx("font-mono text-[11px] transition-colors", i <= step ? "text-accent" : "text-dim")}>0{i + 1}</span>
                <span>{s}</span>
                <span className={clsx("ml-auto hidden h-1.5 w-1.5 rounded-full transition-all lg:block", i <= step ? "bg-accent shadow-[0_0_10px_var(--accent)]" : "bg-line-strong")} />
              </li>
            ))}
          </ol>
        </div>

        {/* dispositivo */}
        <div className="relative mx-auto w-full max-w-[400px] [perspective:1400px] lg:max-w-none">
          <div data-ring aria-hidden className="absolute top-1/2 left-1/2 -z-10 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,39,67,0.16),transparent)] blur-2xl" />

          <div data-device className="relative overflow-hidden rounded-card border border-line-strong bg-[#18181b] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.9)]">
            {/* barra del browser */}
            <div className="flex h-9 items-center gap-2 border-b border-line bg-white/[0.03] px-4">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="ml-3 flex h-5 flex-1 items-center rounded-full bg-white/[0.05] px-3 font-mono text-[10px] text-dim">
                <span className="mr-1.5 text-accent">●</span> iltuonegozio.com
              </span>
            </div>

            <div className="relative p-3 lg:p-5">
              {/* nav negozio */}
              <div className="relative h-9">
                <div data-sk="nav" className="absolute inset-0 flex items-center justify-between">
                  <span className="h-3 w-20 rounded bg-white/10" />
                  <span className="hidden gap-3 sm:flex"><span className="h-2 w-10 rounded bg-white/10" /><span className="h-2 w-10 rounded bg-white/10" /><span className="h-2 w-10 rounded bg-white/10" /></span>
                  <span className="h-5 w-5 rounded bg-white/10" />
                </div>
                <div data-nav className="absolute inset-0 flex items-center justify-between">
                  <span className="text-[15px] font-semibold tracking-[0.3em]">{c.store.name}</span>
                  <span className="hidden gap-5 text-[11px] text-muted sm:flex"><span>Donna</span><span>Uomo</span><span>Accessori</span></span>
                  <span className="relative">
                    <Icon name="cart" size={20} />
                    <span data-badge className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-accent-ink">
                      {cart}
                    </span>
                  </span>
                </div>
              </div>

              {/* hero negozio */}
              <div className="relative mt-3 overflow-hidden rounded-inner">
                <div data-sk="hero" className="absolute inset-0 z-10 bg-[#232327]">
                  <div className="absolute bottom-5 left-5 space-y-2"><div className="h-4 w-40 rounded bg-white/10" /><div className="h-3 w-20 rounded bg-white/10" /></div>
                </div>
                <div data-hero-img className="relative aspect-[5/2] bg-[radial-gradient(90%_120%_at_80%_20%,#7a5a3a_0%,#2b2018_45%,#0e0b09_100%)] lg:aspect-[21/8]">
                  <div className="absolute top-[18%] right-[10%] h-[64%] w-[22%] rounded-[12px] bg-gradient-to-br from-[#e2c39b] to-[#8a6340] shadow-[0_30px_50px_-10px_rgba(0,0,0,0.7)]" />
                  <div className="absolute top-[8%] right-[15%] h-[16%] w-[12%] rounded-t-full border-[3px] border-b-0 border-[#d3ae82]" />
                </div>
                <div data-hero-copy className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6">
                  <p className="font-mono text-[9px] tracking-[0.2em] text-fg/70 uppercase">Nuova collezione</p>
                  <p className="mt-1 text-[22px] leading-none font-medium tracking-[-0.03em] lg:text-[34px]">{c.store.heroTitle}</p>
                  <span className="mt-3 inline-block rounded-full bg-fg px-3.5 py-1.5 text-[11px] font-medium text-bg">{c.store.heroCta}</span>
                </div>
                <div data-flash className="pointer-events-none absolute inset-0 z-20 bg-white opacity-0" />
              </div>

              {/* griglia prodotti */}
              <div className="relative mt-3">
                <div data-sk="grid" className="absolute inset-0 z-10 grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-3">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className={clsx("rounded-inner bg-[#232327]", i > 1 && "max-lg:hidden")} />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-3">
                  {c.store.products.map((p, i) => (
                    <div key={p.name} data-product className={clsx("relative", i > 1 && "max-lg:hidden")}>
                      <ProductArt i={i} />
                      <div className="mt-2 flex items-baseline justify-between gap-2">
                        <span className="truncate text-[11px] text-fg/85 lg:text-[12px]">{p.name}</span>
                        <span className="text-[11px] font-medium lg:text-[12px]">{p.price}</span>
                      </div>
                      {i === 0 && (
                        <div className="relative mt-2">
                          <span data-add className="block rounded-full border border-line-strong py-1.5 text-center text-[10px] font-medium lg:text-[11px]">
                            {c.store.addToCart}
                          </span>
                          <span data-fly aria-hidden className="absolute top-0 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-accent opacity-0" />
                          {/* puntatore */}
                          <svg data-pointer width="22" height="22" viewBox="0 0 24 24" className="absolute top-3 left-1/2 z-20 opacity-0 drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]" aria-hidden>
                            <path d="M5 3l14 8-6 1.5L10 19 5 3Z" fill="#fff" stroke="#000" strokeWidth="1" />
                          </svg>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* notifica ordine */}
            <div data-toast className="absolute top-12 right-3 left-3 z-30 flex items-center gap-3 rounded-inner border border-positive/30 bg-bg-elev/95 p-3 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8)] backdrop-blur-md lg:top-14 lg:right-5 lg:left-auto lg:w-[300px]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-positive text-positive-ink">
                <Icon name="check" />
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-medium">{c.store.order}</p>
                <p className="truncate text-[12px] text-muted">{c.store.orderSub}</p>
              </div>
              <span className="ml-auto font-mono text-[10px] text-dim">ora</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
