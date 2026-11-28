"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { hero, offers, site } from "@/lib/content";
import { useIntroDone } from "@/lib/intro";
import { LineReveal } from "../ui/Reveal";
import MagneticButton from "../ui/MagneticButton";
import WhatsAppIcon from "../ui/WhatsAppIcon";
import Icon from "../ui/Icon";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const play = useIntroDone();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      data-scene='{"morph":0,"x":2.55,"y":0.1,"scale":0.95,"opacity":1,"mx":1.25,"my":1.25,"mopacity":0.42}'
      className="relative flex min-h-[100svh] flex-col justify-end pt-28 pb-8 md:pb-12"
    >
      <motion.div style={{ y, opacity }} className="container-x relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={play ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          // badge "NUOVO": pillola come i pulsanti, mono maiuscolo
          className="mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-fg/30 bg-bg/40 py-1.5 pr-4 pl-3 backdrop-blur-md md:mb-8"
        >
          <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span className="font-mono text-[10px] tracking-[0.22em] text-fg uppercase sm:text-[11px]">{hero.eyebrow}</span>
        </motion.div>

        <LineReveal
          as="h1"
          play={play}
          delay={0.15}
          lines={hero.titleLines.map((l, i) =>
            i === 3 ? (
              <span key={i} className="accent-word text-accent">
                {l}
              </span>
            ) : (
              l
            ),
          )}
          lineClassName={(i) => (i < 2 ? "text-fg/35" : undefined)}
          className="max-w-[14ch] text-[13.5vw] leading-[0.9] font-medium tracking-[-0.055em] sm:text-[11vw] lg:text-[7.4vw] xl:text-[112px]"
        />

        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[1fr_auto] md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={play ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: EASE, delay: 0.7 }}
            className="max-w-[46ch] text-[16px] leading-relaxed text-muted md:text-[18px]"
          >
            {hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={play ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: EASE, delay: 0.85 }}
            className="flex flex-wrap items-center gap-3"
          >
            <MagneticButton href={site.booking} external cursor="Prenota">{hero.ctaPrimary}</MagneticButton>
            <MagneticButton href={site.whatsapp.href} external variant="ghost" cursor="WhatsApp">
              <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
              {hero.ctaWhatsapp}
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={play ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-10 flex items-center justify-between gap-6 border-t border-line pt-5 md:mt-14"
        >
          <ul className="flex flex-wrap gap-2">
            {offers.map((o) => (
              <li key={o} className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] py-1.5 pr-3.5 pl-2 text-[13px] text-fg/90 backdrop-blur-md">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-ink">
                  <Icon name="check" size={12} />
                </span>
                {o}
              </li>
            ))}
          </ul>
          <span aria-hidden className="relative hidden h-9 w-[22px] shrink-0 rounded-full border border-line-strong lg:block">
            <motion.span
              className="absolute top-1.5 left-1/2 h-2 w-[3px] -translate-x-1/2 rounded-full bg-accent"
              animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          <span className="eyebrow hidden xl:inline">Scorri per iniziare</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
