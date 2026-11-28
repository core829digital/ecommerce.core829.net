"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/content";
import { Eyebrow, FadeUp, LineReveal } from "../ui/Reveal";

function Counter({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2.2, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {v}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section data-scene='{"morph":0,"x":0,"y":0,"scale":1.6,"opacity":0.32}' className="relative z-10 pb-32 md:pb-44">
      <div className="container-x">
        <Eyebrow>{stats.eyebrow}</Eyebrow>
        <LineReveal
          lines={stats.title}
          lineClassName={(i) => (i === 1 ? "text-fg/40" : undefined)}
          className="mt-6 text-[10vw] leading-[0.95] font-medium tracking-[-0.05em] md:text-[5.4vw] xl:text-[76px]"
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius)] border border-line bg-line md:mt-24 md:grid-cols-3">
          {stats.items.map((s, i) => (
            <FadeUp key={i} delay={i * 0.12} className="group relative bg-bg/85 p-7 backdrop-blur-md md:p-10">
              <div className="text-[22vw] leading-none font-medium tracking-[-0.06em] md:text-[8vw] xl:text-[120px]">
                <Counter to={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <p className="mt-6 max-w-[28ch] text-[17px] leading-snug text-fg/85">{s.label}</p>
              <p className="mt-6 font-mono text-[10px] tracking-[0.14em] text-dim uppercase">Fonte · {s.source}</p>
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 group-hover:scale-x-100" />
            </FadeUp>
          ))}
        </div>

        <FadeUp className="mt-12 flex items-center gap-4 md:mt-16">
          <span className="h-px w-10 bg-accent" />
          <p className="text-[18px] text-fg md:text-[22px]">{stats.outro}</p>
        </FadeUp>
      </div>
    </section>
  );
}
