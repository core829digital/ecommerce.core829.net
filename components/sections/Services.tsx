"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import clsx from "clsx";
import { services as c } from "@/lib/content";
import Icon from "../ui/Icon";
import { Eyebrow, FadeUp, LineReveal } from "../ui/Reveal";

/** Mirino animato: richiama lo studio foto/video di CORE829. */
function Viewfinder() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [frames, setFrames] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setFrames((f) => f + 1), 1000 / 25);
    return () => clearInterval(id);
  }, [inView]);
  const s = Math.floor(frames / 25);
  const tc = `00:${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}:${String(frames % 25).padStart(2, "0")}`;

  return (
    <div ref={ref} aria-hidden className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-[radial-gradient(120%_80%_at_70%_30%,#2a1619_0%,#141416_62%)]">
      {/* "prodotto" sul set */}
      <div className="absolute top-1/2 left-1/2 h-[46%] w-[34%] -translate-x-1/2 -translate-y-[42%] rounded-[14px] bg-gradient-to-br from-[#e9e4d8] to-[#a59d8c] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
        <div className="absolute -top-[26%] left-1/2 h-[30%] w-[48%] -translate-x-1/2 rounded-t-full border-[5px] border-b-0 border-[#cfc8b8]" />
        <div className="absolute bottom-[14%] left-1/2 h-[4px] w-[40%] -translate-x-1/2 rounded bg-black/15" />
      </div>
      <div className="absolute inset-x-[18%] bottom-[12%] h-4 rounded-[50%] bg-black/60 blur-md" />
      {/* luce che "respira" */}
      <div className="absolute -top-10 -left-10 h-48 w-48 animate-pulse rounded-full bg-accent/10 blur-3xl" />

      {/* angoli mirino */}
      {["top-4 left-4 border-t border-l", "top-4 right-4 border-t border-r", "bottom-4 left-4 border-b border-l", "right-4 bottom-4 border-r border-b"].map((p) => (
        <span key={p} className={clsx("absolute h-6 w-6 border-fg/70", p)} />
      ))}
      {/* fuoco */}
      <span className="absolute top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 animate-[focus_3.2s_ease-in-out_infinite] border border-accent" />
      <div className="absolute top-6 left-8 flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-fg/80">
        <span className="h-2 w-2 animate-[blink_1s_steps(2)_infinite] rounded-full bg-accent" /> REC
      </div>
      <div className="absolute top-6 right-8 font-mono text-[10px] tracking-[0.1em] text-fg/80 tabular-nums">{tc}</div>
      <div className="absolute right-8 bottom-6 left-8 flex justify-between font-mono text-[10px] tracking-[0.1em] text-fg/60">
        <span>ISO 200</span><span>f/2.8</span><span>1/250</span><span>4K · 25p</span>
      </div>
      <style>{`
        @keyframes focus { 0%,100% { transform: translate(-50%,-50%) scale(1.25); opacity:.4 } 40%,70% { transform: translate(-50%,-50%) scale(1); opacity:1 } }
        @keyframes blink { 50% { opacity: 0 } }
      `}</style>
    </div>
  );
}

function ServiceCard({ title, body, icon, highlight, i }: { title: string; body: string; icon: string; highlight?: boolean; i: number }) {
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <FadeUp delay={(i % 3) * 0.08} className="h-full">
      <div
        onPointerMove={onMove}
        className="group relative h-full overflow-hidden rounded-[22px] border border-line bg-bg/75 p-6 backdrop-blur-md transition-colors duration-500 hover:border-line-strong md:p-7"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: "radial-gradient(320px circle at var(--mx,50%) var(--my,50%), rgba(255,39,67,0.10), transparent 60%)" }}
        />
        <div className="relative flex items-start justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white/[0.03] text-accent transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
            <Icon name={icon} />
          </span>
          {highlight && (
            <span className="rounded-full border border-accent/30 px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-accent uppercase">In-house</span>
          )}
        </div>
        <h3 className="relative mt-10 text-[22px] font-medium tracking-[-0.03em]">{title}</h3>
        <p className="relative mt-2 text-[15px] leading-relaxed text-muted">{body}</p>
      </div>
    </FadeUp>
  );
}

export default function Services() {
  return (
    <section
      id="servizi"
      data-scene='{"morph":3,"x":-2.4,"y":0.2,"scale":0.8,"opacity":0.35}'
      className="relative z-10 py-28 md:py-40"
    >
      <div className="container-x">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <LineReveal
          lines={[c.title[0], <span key="t" className="text-fg/40">{c.title[1]}</span>]}
          className="mt-6 max-w-[18ch] text-[11vw] leading-[0.95] font-medium tracking-[-0.05em] md:text-[6vw] xl:text-[80px]"
        />

        {/* Studio: il vantaggio distintivo */}
        <FadeUp className="mt-16 md:mt-24">
          <div className="grid items-center gap-8 overflow-hidden rounded-[28px] border border-accent/20 bg-gradient-to-br from-accent/[0.07] via-bg/80 to-bg/80 p-5 backdrop-blur-md md:p-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:p-12">
            <div className="order-2 lg:order-1">
              <span className="eyebrow !text-accent">{c.studio.eyebrow}</span>
              <h3 className="mt-4 text-[8vw] leading-[1] font-medium tracking-[-0.045em] md:text-[4vw] xl:text-[52px]">
                {c.studio.title.split("studio foto e video")[0]}
                <span className="accent-word text-accent">studio foto e video</span>
                {c.studio.title.split("studio foto e video")[1]}
              </h3>
              <p className="mt-6 max-w-[52ch] text-[16px] leading-relaxed text-muted">{c.studio.body}</p>
            </div>
            <div className="order-1 lg:order-2" data-cursor="Studio">
              <Viewfinder />
            </div>
          </div>
        </FadeUp>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.items.map((s, i) => (
            <ServiceCard key={s.key} i={i} title={s.title} body={s.body} icon={s.key} highlight={s.highlight} />
          ))}
        </div>
      </div>
    </section>
  );
}
