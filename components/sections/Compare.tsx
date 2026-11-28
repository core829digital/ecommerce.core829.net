"use client";

import { motion } from "framer-motion";
import { compare as c } from "@/lib/content";
import Icon from "../ui/Icon";
import { Eyebrow, LineReveal } from "../ui/Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Compare() {
  return (
    <section data-scene='{"morph":2,"x":3.3,"y":-1.1,"scale":0.6,"opacity":0.35,"mx":0.9,"my":-1.9,"mopacity":0.18}' className="relative z-10 py-28 md:py-40">
      <div className="container-x">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <LineReveal
          lines={[<span key="a" className="text-fg/40">{c.title[0]}</span>, c.title[1]]}
          className="mt-6 text-[11vw] leading-[0.95] font-medium tracking-[-0.05em] md:text-[6vw] xl:text-[80px]"
        />

        <div className="mt-14 overflow-hidden rounded-[28px] border border-line bg-bg/75 backdrop-blur-md md:mt-20">
          <div className="hidden grid-cols-[1fr_1fr] border-b border-line md:grid">
            <div className="flex items-center gap-2 px-8 py-5"><span className="h-2 w-2 rounded-full bg-negative" /><span className="eyebrow">Il solito modo</span></div>
            <div className="flex items-center gap-2 border-l border-line bg-accent/[0.05] px-8 py-5"><span className="h-2 w-2 rounded-full bg-accent" /><span className="eyebrow !text-accent">Il modo CORE829</span></div>
          </div>
          {c.rows.map((r, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "0px 0px -12% 0px" }}
              className="grid border-b border-line last:border-b-0 md:grid-cols-[1fr_1fr]"
            >
              <div className="relative flex items-center gap-4 px-5 pt-6 pb-2 md:px-8 md:py-7">
                <Icon name="x" size={18} className="shrink-0 text-negative" />
                <span className="relative text-[16px] text-dim md:text-[19px]">
                  {r.old}
                  <motion.span
                    aria-hidden
                    className="absolute top-1/2 left-0 h-px w-full origin-left bg-negative/70"
                    variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.8, ease: EASE, delay: 0.3 } } }}
                  />
                </span>
              </div>
              <motion.div
                className="flex items-center gap-4 px-5 pt-2 pb-6 md:border-l md:border-line md:bg-accent/[0.05] md:px-8 md:py-7"
                variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE, delay: 0.55 } } }}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink"><Icon name="check" size={14} /></span>
                <span className="text-[16px] font-medium text-fg md:text-[19px]">{r.new}</span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
