"use client";

import { motion } from "framer-motion";
import { process as c } from "@/lib/content";
import { Eyebrow, FadeUp, LineReveal } from "../ui/Reveal";

export default function Process() {
  return (
    <section data-scene='{"morph":3,"x":2.4,"y":0,"scale":0.85,"opacity":0.45}' className="relative z-10 pb-28 md:pb-40">
      <div className="container-x">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <LineReveal
          lines={[c.title[0], <span key="t" className="accent-word text-accent">{c.title[1]}</span>]}
          className="mt-6 text-[11vw] leading-[0.95] font-medium tracking-[-0.05em] md:text-[6vw] xl:text-[80px]"
        />

        <div className="relative mt-16 md:mt-24">
          <motion.div
            aria-hidden
            className="absolute top-[27px] right-0 left-0 hidden h-px origin-left bg-gradient-to-r from-accent via-accent/50 to-transparent md:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            {c.steps.map((s, i) => (
              <FadeUp key={s.n} delay={0.2 + i * 0.18}>
                <li className="relative list-none">
                  <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-bg font-mono text-[14px] text-accent">
                    {s.n}
                  </span>
                  <h3 className="mt-6 text-[26px] font-medium tracking-[-0.03em] md:text-[30px]">{s.title}</h3>
                  <p className="mt-3 max-w-[34ch] text-[16px] leading-relaxed text-muted">{s.body}</p>
                </li>
              </FadeUp>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
