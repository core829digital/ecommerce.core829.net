"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";
import clsx from "clsx";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  cursor?: string;
  onClick?: () => void;
  /** apre in una nuova scheda (link esterni, es. prenotazione) */
  external?: boolean;
};

/** Bottone "magnetico": segue leggermente il puntatore, con riempimento animato. */
export default function MagneticButton({ href, children, variant = "primary", className, cursor, onClick, external }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.6 });

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onPointerMove={move}
      onPointerLeave={reset}
      data-cursor={cursor}
      style={{ x: sx, y: sy }}
      className={clsx(
        "group relative inline-flex h-14 items-center gap-3 overflow-hidden rounded-full px-7 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-500",
        // regole .btn-primary / .btn-secondary (su scuro) di core829.net
        variant === "primary" ? "border border-accent bg-accent text-accent-ink" : "border border-fg/70 text-fg",
        className,
      )}
    >
      <span
        aria-hidden
        className={clsx("absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0", variant === "primary" ? "bg-bg" : "bg-fg")}
      />
      <span
        className={clsx(
          "relative z-10 flex items-center gap-3 transition-colors duration-500",
          variant === "ghost" ? "group-hover:text-bg" : "group-hover:text-fg",
        )}
      >
        {children}
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-rotate-45">
          <path d="M1 7h12m0 0L7.5 1.5M13 7l-5.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </motion.a>
  );
}
