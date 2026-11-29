"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useContent } from "@/lib/content/context";
import { Eyebrow, FadeUp, LineReveal } from "../ui/Reveal";

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {v}
    </span>
  );
}

/** Chi è CORE829, cosa ha fatto (numeri reali del portfolio) e chi ci ha scelto. */
export default function About() {
  const { about, ui } = useContent();
  const logos = [...about.logos, ...about.logos];
  return (
    <section id="chi-siamo" data-scene='{"morph":0,"x":2.6,"y":0,"scale":0.8,"opacity":0.35}' className="relative z-10 py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <LineReveal
            lines={[about.title[0], <span key="t" className="accent-word text-accent">{about.title[1]}</span>]}
            className="mt-6 text-[11vw] leading-[0.95] font-medium tracking-[-0.05em] md:text-[6vw] lg:text-[4.4vw] xl:text-[64px]"
          />
          <FadeUp>
            <p className="mt-8 max-w-[52ch] text-[16px] leading-relaxed text-muted md:text-[18px]">{about.body}</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label={ui.whatWeDo}>
              {about.services.map((s) => (
                <li key={s} className="rounded-full border border-line bg-white/[0.03] px-4 py-2 text-[14px] text-fg/90">
                  {s}
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>

        <FadeUp className="self-end">
          <p className="eyebrow mb-4">{about.doneTitle}</p>
          <ul className="grid gap-3">
            {about.done.map((d) => (
              <li key={d.label} className="flex items-baseline gap-5 rounded-card border border-line bg-bg-elev/80 px-6 py-5 backdrop-blur-md">
                <span className="w-[2.2ch] text-[48px] leading-none font-medium tracking-[-0.05em] md:text-[56px]">
                  <Counter to={d.value} />
                </span>
                <span className="text-[16px] leading-snug text-fg/85">{d.label}</span>
              </li>
            ))}
          </ul>
        </FadeUp>
      </div>

      <div className="mt-20">
        <p className="eyebrow mb-6 text-center">{about.logosTitle}</p>
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="marquee-track" style={{ animationDuration: "48s" }}>
            {logos.map((l, i) => (
              <li key={i} aria-hidden={i >= about.logos.length || undefined} className="flex shrink-0 items-center px-8 md:px-12">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={l.src}
                  alt={i < about.logos.length ? l.name : ""}
                  width={l.w}
                  height={36}
                  draggable={false}
                  className="h-9 w-auto opacity-60 [filter:brightness(0)_invert(1)] transition-opacity duration-300 hover:opacity-100"
                  style={{ width: l.w, height: 36 }}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
