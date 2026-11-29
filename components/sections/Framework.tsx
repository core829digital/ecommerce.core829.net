"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { Phase } from "@/lib/content";
import { useContent } from "@/lib/content/context";
import { setSceneTarget } from "@/lib/scene";
import Icon from "../ui/Icon";
import { Eyebrow, LineReveal } from "../ui/Reveal";

function PhaseCard({ p, compact }: { p: Phase; compact?: boolean }) {
  const { ui } = useContent();
  return (
    <article
      className={clsx(
        "relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-bg-elev/95",
        compact ? "p-6" : "p-10 xl:p-12",
      )}
    >
      <span
        aria-hidden
        className={clsx(
          "pointer-events-none absolute -top-[0.18em] -right-[0.06em] leading-none font-semibold tracking-[-0.08em] text-transparent select-none",
          compact ? "text-[46vw]" : "text-[min(30vw,420px)]",
        )}
        style={{ WebkitTextStroke: "1px rgba(255,39,67,0.26)" }}
      >
        {p.letter}
      </span>

      <div className="relative flex items-center gap-3">
        <span className="font-mono text-[12px] text-accent">{p.index}</span>
        <span className="h-px w-8 bg-line-strong" />
        <span className="eyebrow">Fase {p.letter}</span>
      </div>

      <h3 className={clsx("relative mt-6 font-medium tracking-[-0.05em]", compact ? "text-[13vw] leading-[0.9]" : "text-[min(7vw,104px)] leading-[0.88]")}>
        <span className="text-accent">{p.letter}</span>
        {p.name.slice(1)}
      </h3>
      <p className={clsx("accent-word relative mt-3 text-fg/90", compact ? "text-[24px]" : "text-[min(2.6vw,36px)]")}>{p.tagline}</p>

      <p className={clsx("relative mt-6 max-w-[46ch] leading-relaxed text-muted", compact ? "text-[15px]" : "text-[17px]")}>{p.body}</p>

      <div className="relative mt-6 flex flex-col items-start gap-1.5 rounded-inner border border-accent/20 bg-accent/[0.06] p-4 sm:flex-row sm:gap-3">
        <span className="mt-0.5 font-mono text-[10px] tracking-[0.14em] whitespace-nowrap text-accent uppercase">{ui.inSimpleWords}</span>
        <p className="text-[14px] leading-snug text-fg/90">{p.simple}</p>
      </div>

      <div className="relative mt-auto pt-8">
        <p className="eyebrow mb-3">{ui.whatYouGet}</p>
        <ul className={clsx("grid gap-x-6 gap-y-2.5", !compact && "sm:grid-cols-2")}>
          {p.deliverables.map((d) => (
            <li key={d} className="flex items-start gap-2.5 text-[14px] text-fg/90">
              <Icon name="check" size={16} className="mt-0.5 shrink-0 text-positive" />
              {d}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/**
 * Desktop: scroll orizzontale "pinnato" attraverso le 4 fasi; la scena 3D
 * cambia forma insieme alla fase (sfera → vetrina → borsa → nodo).
 * Mobile: carte impilate "sticky", una sopra l'altra.
 */
export default function Framework() {
  const { framework, ui } = useContent();
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => tr.scrollWidth - window.innerWidth;
        const tween = gsap.to(tr, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            // lo scroll verticale è il 55% dello spostamento orizzontale: stessa animazione, pagina più corta
            end: () => "+=" + distance() * 0.55,
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onToggle: (self) => {
              if (self.isActive) setSceneTarget({ x: 2.85, y: 0, scale: 0.85, opacity: 1 });
            },
            onUpdate: (self) => {
              const seg = self.progress * 4; // 0: intro · 1..4: fasi
              const morph = gsap.utils.clamp(0, 3, seg - 1);
              setSceneTarget({ morph });
              setActive(seg < 0.5 ? -1 : Math.min(3, Math.round(seg - 1)));
            },
          },
        });

        // parallasse interno di ogni pannello
        gsap.utils.toArray<HTMLElement>("[data-panel-inner]", el).forEach((p) => {
          gsap.fromTo(
            p,
            { x: 140 },
            {
              x: 0,
              ease: "none",
              scrollTrigger: { trigger: p, containerAnimation: tween, start: "left 95%", end: "left 35%", scrub: true },
            },
          );
        });
        return () => ScrollTrigger.refresh();
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="framework" ref={root} className="relative z-10">
      {/* ───────── Desktop: orizzontale ───────── */}
      <div className="hidden h-[100svh] items-center overflow-hidden motion-safe:lg:flex">
        <div ref={track} className="flex h-full items-center will-change-transform">
          <div className="flex h-full w-screen shrink-0 flex-col justify-center px-[max(40px,calc((100vw-1320px)/2+40px))]">
            <Eyebrow>{framework.eyebrow}</Eyebrow>
            <LineReveal
              lines={[framework.title[0], <span key="t" className="accent-word text-accent">{framework.title[1]}</span>]}
              className="mt-6 text-[8vw] leading-[0.92] font-medium tracking-[-0.055em] xl:text-[128px]"
            />
            <div className="mt-12 flex items-center gap-6">
              {framework.phases.map((p) => (
                <div key={p.letter} className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line-strong text-[18px] font-semibold">{p.letter}</span>
                  <span className="text-[15px] text-muted">{p.name}</span>
                </div>
              ))}
            </div>
            <p className="eyebrow mt-14 flex items-center gap-3">
              {ui.keepScrolling}
              <svg width="28" height="10" viewBox="0 0 28 10" fill="none" aria-hidden><path d="M0 5h26m0 0L22 1m4 4-4 4" stroke="currentColor" strokeWidth="1.2" /></svg>
            </p>
          </div>

          {framework.phases.map((p) => (
            <div key={p.letter} className="flex h-full w-[100vw] shrink-0 items-center pr-[40vw] pl-[max(40px,calc((100vw-1320px)/2+40px))]">
              <div data-panel-inner className="h-[min(78svh,760px)] w-full max-w-[760px]">
                <PhaseCard p={p} />
              </div>
            </div>
          ))}
        </div>

        {/* indicatore C·O·R·E */}
        <div className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-line bg-bg/70 p-1.5 backdrop-blur-md">
          {framework.phases.map((p, i) => (
            <span
              key={p.letter}
              className={clsx(
                "flex h-9 items-center justify-center rounded-full px-4 text-[13px] font-semibold transition-all duration-500",
                active === i ? "bg-accent text-accent-ink" : "text-dim",
              )}
            >
              {p.letter}
              <span className={clsx("overflow-hidden font-normal transition-all duration-500", active === i ? "ml-1.5 max-w-[120px]" : "max-w-0")}>
                {p.name.slice(1)}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* ───────── Mobile / tablet / reduced motion: carte impilate ───────── */}
      <div className="container-x py-24 motion-safe:lg:hidden">
        <Eyebrow>{framework.eyebrow}</Eyebrow>
        <LineReveal
          lines={[framework.title[0], <span key="t" className="accent-word text-accent">{framework.title[1]}</span>]}
          className="mt-6 text-[13vw] leading-[0.92] font-medium tracking-[-0.055em] md:text-[8vw]"
        />
        <p className="eyebrow mt-8 flex items-center gap-2 md:hidden" aria-hidden>
          {ui.scrollToSeeAll}
          <svg width="22" height="8" viewBox="0 0 28 10" fill="none"><path d="M0 5h26m0 0L22 1m4 4-4 4" stroke="currentColor" strokeWidth="1.2" /></svg>
        </p>
        <div className="no-scrollbar mt-6 -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:mt-14 md:block md:space-y-6 md:overflow-visible md:px-0 md:pb-0">
          {framework.phases.map((p, i) => (
            <div
              key={p.letter}
              data-scene={JSON.stringify({ morph: i, x: 0, y: 0, scale: 1.25, opacity: 0.5 })}
              className="w-[86%] shrink-0 snap-center md:sticky md:w-auto"
              style={{ top: `${84 + i * 14}px` }}
            >
              <PhaseCard p={p} compact />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
