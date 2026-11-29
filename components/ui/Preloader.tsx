"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { markIntroDone } from "@/lib/intro";
import { LogoSymbol } from "./Logo";
import { useContent } from "@/lib/content/context";

const EASE = [0.76, 0, 0.24, 1] as const;

export default function Preloader() {
  const { ui } = useContent();
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 200 : 1700;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const start = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // easeInOutCubic: parte lento, accelera, rallenta sul 100
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setCount(Math.round(e * 100));
      if (t < 1) raf = requestAnimationFrame(loop);
      else
        setTimeout(() => {
          setVisible(false);
          html.style.overflow = "";
          markIntroDone();
        }, reduced ? 0 : 250);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      html.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-bg p-5 md:p-10"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1, ease: EASE }}
          aria-live="polite"
          aria-label={ui.loading}
        >
          <div className="flex items-center justify-between">
            <span className="eyebrow">CORE829 SRL</span>
            <span className="eyebrow">Framework CORE</span>
          </div>

          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              exit={{ y: "-40%", opacity: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="flex items-end justify-between gap-6"
            >
              <span className="flex items-end gap-[3vw] text-fg">
                <LogoSymbol className="h-[17vw] w-auto md:h-[11vw]" title="CORE829" />
                <span className="pb-[0.6vw] font-mono text-[3.4vw] tracking-[0.14em] text-muted uppercase md:text-[1.6vw]">E-commerce</span>
              </span>
              <span className="pb-[1.2vw] font-mono text-[9vw] leading-none tabular-nums text-muted md:text-[5vw]">
                {String(count).padStart(3, "0")}
              </span>
            </motion.div>
          </div>

          <div className="h-px w-full bg-line">
            <div className="h-px bg-accent" style={{ width: `${count}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
