"use client";

import dynamic from "next/dynamic";
import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { pointer, setSceneTarget, type SceneTarget } from "@/lib/scene";
import { useReducedMotion } from "@/lib/useMedia";
import Preloader from "./ui/Preloader";
import Cursor from "./ui/Cursor";
import ScrollProgress from "./ui/ScrollProgress";

const ParticleCore = dynamic(() => import("./three/ParticleCore"), { ssr: false });

/**
 * Regista dell'esperienza: smooth scroll (Lenis) sincronizzato con GSAP,
 * puntatore condiviso con la scena 3D e cambio "scena" per ogni sezione
 * che dichiara data-scene='{"morph":1,...}'.
 */
export default function Experience() {
  const reduced = useReducedMotion();

  useEffect(() => {
    let lenis: Lenis | null = null;
    let tick: ((t: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    }

    // ancore interne con smooth scroll
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -10, duration: 1.6 });
      else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    };
    document.addEventListener("click", onClick);

    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // scene per sezione: a ogni frame di scroll si cerca la sezione che
    // attraversa la linea al 60% del viewport (robusto anche a salti/ancore).
    let current: Element | null = null;
    let frame = 0;
    const pick = () => {
      frame = 0;
      const line = window.innerHeight * 0.6;
      const els = document.querySelectorAll<HTMLElement>("[data-scene]");
      for (const el of els) {
        const box = el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
        const r = box.getBoundingClientRect();
        if (r.height === 0 || r.top > line || r.bottom <= line) continue;
        if (el === current) return;
        current = el;
        try {
          setSceneTarget(JSON.parse(el.dataset.scene || "{}") as Partial<SceneTarget>);
        } catch {}
        return;
      }
      current = null;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(pick);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const raf = requestAnimationFrame(pick);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("click", onClick);
      window.removeEventListener("pointermove", onMove);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, [reduced]);

  return (
    <>
      <ParticleCore reduced={reduced} />
      <ScrollProgress />
      <Cursor />
      <Preloader />
    </>
  );
}
