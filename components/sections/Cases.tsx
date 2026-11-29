import type { Content } from "@/lib/content";
import Icon from "../ui/Icon";
import { Eyebrow, FadeUp, LineReveal } from "../ui/Reveal";

/** Casi studio reali (dal portfolio di core829.net). */
export default function Cases({ c: content }: { c: Content }) {
  const { cases, site, ui } = content;
  return (
    <section id="casi-studio" data-scene='{"morph":1,"x":0,"y":0,"scale":1.5,"opacity":0.16}' className="relative z-10 py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>{cases.eyebrow}</Eyebrow>
            <LineReveal
              lines={[cases.title[0], <span key="t" className="text-fg/40">{cases.title[1]}</span>]}
              className="mt-6 text-[11vw] leading-[0.95] font-medium tracking-[-0.05em] md:text-[6vw] lg:text-[4.4vw] xl:text-[64px]"
            />
          </div>
          <FadeUp>
            <a href={site.portfolio} target="_blank" rel="noopener noreferrer" className="group inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-5 text-[14px] text-fg transition-colors hover:border-fg/60">
              {cases.all}
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden className="transition-transform duration-300 group-hover:-rotate-45"><path d="M1 7h12m0 0L7.5 1.5M13 7l-5.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </FadeUp>
        </div>

        <p className="eyebrow mt-6 flex items-center gap-2 md:hidden" aria-hidden>
          {ui.scrollToSeeAll}
          <svg width="22" height="8" viewBox="0 0 28 10" fill="none"><path d="M0 5h26m0 0L22 1m4 4-4 4" stroke="currentColor" strokeWidth="1.2" /></svg>
        </p>
        <div className="no-scrollbar mt-6 -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:mt-16 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
          {cases.items.map((c, i) => (
            <FadeUp key={c.name} delay={i * 0.1} className="h-full w-[86%] shrink-0 snap-center md:w-auto">
              <article className="h-full">
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-bg-elev/85 p-2.5 backdrop-blur-md transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-accent/50"
                >
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-inner bg-bg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.thumb} alt={`${c.name}: anteprima del sito`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
                  </span>
                  <span className="flex flex-1 flex-col px-3.5 pt-5 pb-3">
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-[22px] font-medium tracking-[-0.03em]">{c.name}</span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                        <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden className="-rotate-45"><path d="M1 7h12m0 0L7.5 1.5M13 7l-5.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </span>
                    </span>
                    <span className="mt-1 font-mono text-[11px] tracking-[0.14em] text-dim uppercase">{c.domain}</span>
                    <span className="mt-4 text-[15px] leading-relaxed text-muted">{c.tagline}. {c.summary}</span>
                    <span className="mt-4 block">
                      <span className="eyebrow mb-2 block">{ui.whatWeDid}</span>
                      <span className="grid gap-2">
                        {c.did.map((d) => (
                          <span key={d} className="flex items-start gap-2.5 text-[14px] text-fg/90">
                            <Icon name="check" size={16} className="mt-0.5 shrink-0 text-positive" />
                            {d}
                          </span>
                        ))}
                      </span>
                    </span>
                    <span className="mt-auto flex flex-wrap gap-1.5 pt-5">
                      {c.tags.map((t) => (
                        <span key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-fg/80 uppercase">
                          {t}
                        </span>
                      ))}
                    </span>
                  </span>
                </a>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
