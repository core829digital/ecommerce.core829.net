"use client";

import { motion, type Variants } from "framer-motion";
import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import clsx from "clsx";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Le parole con il trattino (es. "e-commerce") non vanno mai a capo a metà. */
function keepHyphenated(node: ReactNode): ReactNode {
  if (typeof node === "string") {
    if (!node.includes("-")) return node;
    return node.split(/(\s+)/).map((part, i) =>
      part.includes("-") ? (
        <span key={i} className="whitespace-nowrap">
          {part}
        </span>
      ) : (
        part
      ),
    );
  }
  if (isValidElement(node)) {
    const el = node as ReactElement<{ children?: ReactNode }>;
    if (typeof el.props.children === "string") return cloneElement(el, {}, keepHyphenated(el.props.children));
  }
  return node;
}

/** Titolo a righe che emergono dal basso (maschera). */
export function LineReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  as: Tag = "h2",
  play,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: (i: number) => string | undefined;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p";
  /** se definito, controlla manualmente l'avvio (es. dopo il preloader) */
  play?: boolean;
}) {
  const MotionTag = motion[Tag];
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: delay } } };
  const line: Variants = {
    hidden: { y: "105%", rotate: 2.5 },
    show: { y: "0%", rotate: 0, transition: { duration: 1.1, ease: EASE } },
  };
  const control =
    play === undefined
      ? { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } }
      : { initial: "hidden", animate: play ? "show" : "hidden" };

  return (
    <MotionTag className={className} variants={container} {...control}>
      {lines.map((l, i) => (
        <span key={i} className="split-line block">
          <motion.span variants={line} className={clsx("block origin-top-left will-change-transform", lineClassName?.(i))}>
            {keepHyphenated(l)}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/** Dissolvenza + salita all'ingresso in viewport. */
export function FadeUp({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <FadeUp y={12} className={clsx("flex items-center gap-3", className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
      <span className="eyebrow">{children}</span>
    </FadeUp>
  );
}
