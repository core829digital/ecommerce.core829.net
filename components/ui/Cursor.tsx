"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** Cursore personalizzato (solo dispositivi con puntatore preciso). */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = (e.target as HTMLElement)?.closest<HTMLElement>("a, button, [data-cursor], input, textarea, summary");
      if (!t) return setHover(null);
      setHover(t.dataset.cursor ?? (t.matches("input, textarea") ? "text" : "link"));
    };
    const leave = () => { x.set(-100); y.set(-100); };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;
  const isLabel = hover && hover !== "link" && hover !== "text";

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[90] mix-blend-difference"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[10px] font-medium tracking-[0.14em] text-black uppercase"
        animate={{
          width: isLabel ? 88 : hover === "link" ? 44 : hover === "text" ? 4 : 10,
          height: isLabel ? 88 : hover === "link" ? 44 : hover === "text" ? 26 : 10,
          borderRadius: hover === "text" ? 2 : 999,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        {isLabel ? hover : null}
      </motion.div>
    </motion.div>
  );
}
