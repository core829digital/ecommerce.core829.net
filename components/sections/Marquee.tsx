import type { Content } from "@/lib/content";

export default function Marquee({ c: content }: { c: Content }) {
  const { marquee, ui } = content;
  const items = [...marquee, ...marquee];
  return (
    <section aria-label={ui.ourServices} className="relative z-10 overflow-hidden border-y border-line bg-bg/60 py-6 backdrop-blur-sm md:py-8">
      <div className="marquee-track">
        {items.map((m, i) => (
          <span key={i} className="flex shrink-0 items-center gap-8 pr-8 text-[28px] font-medium tracking-[-0.03em] whitespace-nowrap md:gap-12 md:pr-12 md:text-[44px]">
            <span className={i % 2 ? "text-dim" : ""}>{m}</span>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden className="text-accent">
              <path d="M9 0l2.2 6.8L18 9l-6.8 2.2L9 18l-2.2-6.8L0 9l6.8-2.2z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </section>
  );
}
