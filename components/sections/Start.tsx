"use client";

import { motion } from "framer-motion";
import { useContent } from "@/lib/content/context";
import MagneticButton from "../ui/MagneticButton";
import { Eyebrow, FadeUp, LineReveal } from "../ui/Reveal";

/** Come cominciare: 3 passi + garanzia "soddisfatti o continuiamo gratis". */
export default function Start() {
  const { site, start } = useContent();
  return (
    <section id="come-cominciare" data-scene='{"morph":3,"x":2.6,"y":0,"scale":0.8,"opacity":0.4}' className="relative z-10 py-24 md:py-32">
      <div className="container-x">
        <Eyebrow>{start.eyebrow}</Eyebrow>
        <LineReveal
          lines={[start.title[0], <span key="t" className="accent-word text-accent">{start.title[1]}</span>]}
          className="mt-6 text-[11vw] leading-[0.95] font-medium tracking-[-0.05em] md:text-[6vw] xl:text-[80px]"
        />

        <div className="relative mt-14 md:mt-20">
          <motion.div
            aria-hidden
            className="absolute top-[27px] right-0 left-0 hidden h-px origin-left bg-gradient-to-r from-accent via-accent/50 to-transparent md:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            {start.steps.map((s, i) => (
              <li key={s.n} className="relative list-none">
                <FadeUp delay={0.15 + i * 0.15}>
                  <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-bg font-mono text-[14px] text-accent">{s.n}</span>
                  <h3 className="mt-6 text-[26px] font-medium tracking-[-0.03em] md:text-[30px]">{s.title}</h3>
                  <p className="mt-3 max-w-[34ch] text-[16px] leading-relaxed text-muted">{s.body}</p>
                </FadeUp>
              </li>
            ))}
          </ol>
        </div>

        <FadeUp className="mt-14 md:mt-20">
          <div className="flex flex-col gap-6 rounded-card border border-line bg-bg-elev/85 p-6 backdrop-blur-md md:flex-row md:items-center md:justify-between md:p-8">
            <div className="flex items-start gap-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-positive text-positive-ink">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-6 w-6">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <div>
                <h3 className="text-[24px] font-medium tracking-[-0.03em] md:text-[28px]">{start.guaranteeTitle}</h3>
                <p className="mt-2 max-w-[56ch] text-[16px] leading-relaxed text-muted">{start.guaranteeBody}</p>
              </div>
            </div>
            <MagneticButton href={site.booking} external className="shrink-0">{start.cta}</MagneticButton>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
