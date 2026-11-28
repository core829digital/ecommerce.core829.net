"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { frameworkIntro as c } from "@/lib/content";
import Icon from "../ui/Icon";
import { Eyebrow, LineReveal } from "../ui/Reveal";

const tiles = [
  { i: "brand", l: "Brand" }, { i: "photo", l: "Foto" }, { i: "video", l: "Video" }, { i: "tag", l: "Prodotti" },
  { i: "design", l: "Design" }, { i: "dev", l: "Sviluppo" }, { i: "cart", l: "Carrello" }, { i: "pay", l: "Pagamenti" },
  { i: "ship", l: "Spedizioni" }, { i: "seo", l: "SEO" }, { i: "ads", l: "Pubblicità" }, { i: "data", l: "Analytics" },
];

/** Metafora visiva: dal caos (pezzi sparsi) all'ordine (sistema) mentre scorri. */
export default function FrameworkIntro() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 1024px)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (m) => {
          const { desktop, reduced } = m.conditions as { desktop: boolean; reduced: boolean };
          const items = gsap.utils.toArray<HTMLElement>("[data-tile]", el);
          let seed = 829;
          const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

          if (reduced) {
            gsap.set(items, { clearProps: "all" });
            gsap.set("[data-state='with']", { opacity: 1 });
            gsap.set("[data-state='without']", { opacity: 0 });
            return;
          }

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: desktop
              ? { trigger: el, start: "top top", end: "+=130%", scrub: 0.8, pin: true, anticipatePin: 1 }
              : { trigger: "[data-board]", start: "top 85%", end: "bottom 45%", scrub: 0.8 },
          });

          tl.fromTo(
            items,
            {
              x: () => rnd() * (desktop ? 220 : 90),
              y: () => rnd() * (desktop ? 180 : 110),
              rotation: () => rnd() * 38,
              scale: () => 0.78 + Math.abs(rnd()) * 0.3,
              opacity: 0.55,
              borderColor: "rgba(168,168,173,0.28)",
            },
            {
              x: 0, y: 0, rotation: 0, scale: 1, opacity: 1,
              borderColor: "rgba(255,39,67,0.34)",
              stagger: { each: 0.03, from: "random" },
              duration: 1,
            },
          )
            .to("[data-state='without']", { opacity: 0, y: -10, duration: 0.2 }, 0.45)
            .fromTo("[data-state='with']", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.2 }, 0.55)
            .fromTo("[data-glow]", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.7);
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      data-scene='{"morph":0,"x":0,"y":0,"scale":1.4,"opacity":0.18}'
      className="relative z-10 flex min-h-[100svh] items-center py-24 lg:py-0"
    >
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <LineReveal
            lines={[c.title[0], <span key="t" className="accent-word text-accent">{c.title[1]}</span>]}
            className="mt-6 text-[11vw] leading-[0.95] font-medium tracking-[-0.05em] md:text-[6vw] lg:text-[4.6vw] xl:text-[68px]"
          />
          <p className="mt-8 max-w-[52ch] text-[16px] leading-relaxed text-muted md:text-[18px]">{c.body}</p>
        </div>

        <div data-board className="relative">
          <div data-glow aria-hidden className="absolute -inset-10 rounded-[40px] bg-[radial-gradient(closest-side,rgba(255,39,67,0.18),transparent)] opacity-0 blur-2xl" />
          <div className="relative rounded-[28px] border border-line bg-bg/70 p-4 backdrop-blur-md sm:p-6">
            <div className="mb-4 flex h-8 items-center justify-between sm:mb-6">
              <div className="relative h-8">
                <div data-state="without" className="absolute inset-0 flex items-center gap-2 whitespace-nowrap">
                  <span className="h-2 w-2 rounded-full bg-negative" />
                  <span className="eyebrow !text-fg">{c.without.label}</span>
                </div>
                <div data-state="with" className="absolute inset-0 flex items-center gap-2 whitespace-nowrap opacity-0">
                  <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" />
                  <span className="eyebrow !text-fg">{c.with.label}</span>
                </div>
              </div>
              <span className="font-mono text-[10px] text-dim">12 / 12</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3">
              {tiles.map((t) => (
                <div
                  key={t.l}
                  data-tile
                  className="flex aspect-square flex-col justify-between rounded-2xl border border-line bg-white/[0.03] p-3 will-change-transform sm:p-4"
                >
                  <Icon name={t.i} className="text-accent" />
                  <span className="text-[12px] font-medium text-fg/85 sm:text-[13px]">{t.l}</span>
                </div>
              ))}
            </div>

            <div className="relative mt-4 grid sm:mt-6 [&>*]:col-start-1 [&>*]:row-start-1">
              <ul data-state="without" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-dim sm:text-[13px]">
                {c.without.points.map((p) => <li key={p} className="flex items-center gap-1.5"><Icon name="x" size={14} className="text-negative" />{p}</li>)}
              </ul>
              <ul data-state="with" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-fg opacity-0 sm:text-[13px]">
                {c.with.points.map((p) => <li key={p} className="flex items-center gap-1.5"><Icon name="check" size={14} className="text-accent" />{p}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
