"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { useContent } from "@/lib/content/context";
import { useIntroDone } from "@/lib/intro";
import { LogoSymbol } from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import { LangMenu, LangRow } from "./LangSwitch";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Stili pulsante del brand (da core829.net: .btn-primary / .btn-secondary su sfondo scuro / .btn-ghost). */
const btnBase =
  "inline-flex h-11 min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border px-4 font-mono text-[10px] font-medium uppercase tracking-[0.08em] transition-colors duration-300 2xl:px-5";
export const btnPrimary = "border-accent bg-accent text-accent-ink hover:bg-[#141416] hover:text-[#f8f8f8] active:bg-[#2c2c30]";
export const btnSecondaryDark = "border-fg/70 bg-transparent text-fg hover:bg-fg hover:text-bg active:bg-[#e2e2e4]";
const btnSecondaryLight = "border-fg/[0.28] bg-bg text-fg hover:bg-fg hover:text-bg active:bg-[#2c2c30]";
const btnGhostDark = "border-transparent bg-transparent text-fg hover:bg-fg/[0.14] active:bg-fg/[0.22]";

const linkCls =
  "flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted transition-colors duration-300 hover:text-accent";

/**
 * Header come su core829.net: barra a pillola centrata, variante scura
 * (vetro Ink 55% + blur), simbolo CORE829, link mono maiuscoli e CTA del brand.
 */
export default function Nav() {
  const { header, nav, site, ui } = useContent();
  const intro = useIntroDone();
  const [open, setOpen] = useState(false);
  // come su core829.net: barra scura sulle sezioni Ink, chiara quando passa sopra il footer Paper
  const [light, setLight] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const footer = document.querySelector("footer");
      setLight(!!footer && footer.getBoundingClientRect().top < 72);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  const paper = light && !open;

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: intro ? 0 : -90, opacity: intro ? 1 : 0 }}
        transition={{ duration: 0.9, ease: EASE }}
        className={clsx(
          "fixed inset-x-0 top-0 z-[80] flex justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6",
          paper && "theme-paper",
        )}
      >
        <div
          className={clsx(
            "flex h-14 w-full items-center justify-between gap-1 rounded-full border pr-1.5 pl-4 backdrop-blur-[18px] transition-[background-color,border-color,box-shadow] duration-500 xl:w-auto xl:justify-start xl:pl-3",
            paper
              ? "border-line bg-bg/[0.92] shadow-[0_10px_28px_-16px_rgba(20,20,22,0.35)]"
              : "border-fg/20 bg-bg/55 shadow-[0_10px_28px_-16px_rgba(0,0,0,0.6)]",
          )}
        >
          <a href="#top" aria-label={ui.backToTop} className="flex min-h-11 min-w-11 shrink-0 items-center justify-center px-2 text-fg xl:px-4">
            <LogoSymbol className="h-7 w-auto" />
          </a>

          <nav aria-label={ui.mainNav} className="hidden items-center xl:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className={linkCls}>
                {n.featured && <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-fg" />}
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <LangMenu />
            <div className="hidden items-center gap-1 pl-1 xl:flex">
              <a href={site.portal} className={clsx(btnBase, btnGhostDark, "!px-3 2xl:!px-5")}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-3.5 w-3.5">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                  <polyline points="10 17 15 12 10 7" />
                  <line x1="15" x2="3" y1="12" y2="12" />
                </svg>
                <span className="sr-only 2xl:not-sr-only">{header.portal}</span>
              </a>
              <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer" aria-label={`${header.whatsapp} ${site.whatsapp.number}`} className={clsx(btnBase, paper ? btnSecondaryLight : btnSecondaryDark)}>
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                {header.whatsapp}
              </a>
              <a href={site.booking} target="_blank" rel="noopener noreferrer" className={clsx(btnBase, btnPrimary)}>
                {header.booking}
              </a>
            </div>

            {/* sotto 1280px: WhatsApp come icona rotonda (colori originali del marchio) + Prenota */}
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${header.whatsapp} ${site.whatsapp.number}`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-300 hover:scale-105 xl:hidden"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a href={site.booking} target="_blank" rel="noopener noreferrer" className={clsx(btnBase, btnPrimary, "hidden sm:inline-flex xl:hidden")}>
              {header.booking}
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={ui.menu}
              className="flex h-11 w-11 items-center justify-center rounded-full text-fg transition-colors hover:bg-fg/5 hover:text-accent active:bg-fg/10 xl:hidden"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-5 w-5">
                {open ? (
                  <>
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </>
                ) : (
                  <>
                    <line x1="4" x2="20" y1="12" y2="12" />
                    <line x1="4" x2="20" y1="6" y2="6" />
                    <line x1="4" x2="20" y1="18" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Menu mobile come su core829.net: pannello a tutto schermo, voci grandi separate da filetti */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[75] flex flex-col overflow-y-auto bg-bg px-[clamp(1.25rem,0.5rem+3.6vw,7rem)] pt-28 pb-10 xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <ul>
              {[...nav, { label: ui.contacts, href: "#contatto", featured: false }].map((n, i) => (
                <motion.li
                  key={n.href}
                  className="border-b border-line"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.6, ease: EASE }}
                >
                  <a href={n.href} onClick={() => setOpen(false)} className="flex min-h-[72px] items-center text-[34px] tracking-[-0.02em] text-fg transition-colors hover:text-accent">
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <LangRow className="mt-8" />
            <div className="mt-6 flex flex-col gap-3">
              <a href={site.booking} target="_blank" rel="noopener noreferrer" className={clsx(btnBase, btnPrimary, "h-12 text-[11px]")}>
                {header.booking}
              </a>
              <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer" className={clsx(btnBase, btnSecondaryDark, "h-12 text-[11px]")}>
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                {header.whatsapp} · {site.whatsapp.number}
              </a>
              <a href={site.portal} className={clsx(btnBase, btnGhostDark, "h-12 text-[11px]")}>
                {header.portal}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
