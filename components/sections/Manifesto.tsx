"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useContent } from "@/lib/content/context";

/** La nostra missione: le parole si "accendono" una alla volta seguendo lo scroll. */
export default function Manifesto() {
  const { mission } = useContent();
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const words = el.querySelectorAll<HTMLElement>("[data-w]");
      gsap.fromTo(
        words,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 45%", scrub: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const words = mission.text.split(" ");
  const accent = new Set(["davvero:", "semplice"]);

  return (
    <section
      id="missione"
      data-scene='{"morph":0,"x":0,"y":0,"scale":1.6,"opacity":0.32}'
      className="relative z-10 py-24 md:py-36"
    >
      <div className="container-x">
        <p className="eyebrow mb-10 flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {mission.eyebrow}
        </p>
        <p ref={ref} className="max-w-[26ch] text-[8vw] leading-[1.08] font-medium tracking-[-0.04em] md:text-[4.6vw] xl:text-[64px]">
          {words.map((w, i) => (
            <span key={i}>
              <span data-w className={accent.has(w) ? "accent-word whitespace-nowrap text-accent" : "whitespace-nowrap"}>
                {w}
              </span>{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
