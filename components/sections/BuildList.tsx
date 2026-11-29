import type { Content } from "@/lib/content";
import Icon from "../ui/Icon";
import { Eyebrow, FadeUp, LineReveal } from "../ui/Reveal";

/** Cosa costruiamo: le parti concrete del negozio. La crescita resta un passo successivo. */
export default function BuildList({ c: content }: { c: Content }) {
  const { buildList } = content;
  return (
    <section id="cosa-costruiamo" data-scene='{"morph":1,"x":0,"y":0,"scale":1.5,"opacity":0.14}' className="relative z-10 py-24 md:py-32">
      <div className="container-x">
        <Eyebrow>{buildList.eyebrow}</Eyebrow>
        <LineReveal
          lines={[buildList.title[0], <span key="t" className="accent-word text-accent">{buildList.title[1]}</span>]}
          className="mt-6 text-[10vw] leading-[0.98] font-medium tracking-[-0.05em] md:text-[5.4vw] lg:text-[4.4vw] xl:text-[64px]"
        />

        <ul className="mt-12 grid grid-cols-2 gap-3 md:mt-16 lg:grid-cols-4 lg:gap-4">
          {buildList.items.map((it, i) => (
            <li key={it.title} className="list-none">
              <FadeUp delay={(i % 4) * 0.08} className="h-full">
                <div className="group h-full rounded-card border border-line bg-bg-elev/85 p-4 backdrop-blur-md transition-colors duration-500 hover:border-accent/40 sm:p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-accent-ink">
                    <Icon name={it.icon} size={20} />
                  </span>
                  <h3 className="mt-5 text-[16px] leading-tight font-medium tracking-[-0.02em] sm:mt-6 sm:text-[19px]">{it.title}</h3>
                  <p className="mt-2 text-[13px] leading-snug text-muted sm:text-[14px]">{it.body}</p>
                </div>
              </FadeUp>
            </li>
          ))}
        </ul>

        <FadeUp className="mt-6">
          <p className="flex flex-col items-start gap-4 rounded-card border border-line bg-bg-elev/60 px-6 py-5 text-[15px] text-fg/85 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
            <span>{buildList.growth}</span>
            <a href="#framework" className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-line-strong px-4 text-[14px] text-fg transition-colors hover:border-fg/60">
              {buildList.growthCta}
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden><path d="M1 7h12m0 0L7.5 1.5M13 7l-5.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
