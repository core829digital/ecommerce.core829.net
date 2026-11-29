import type { Content } from "@/lib/content";
import Icon from "../ui/Icon";
import MagneticButton from "../ui/MagneticButton";
import { Eyebrow, FadeUp, LineReveal } from "../ui/Reveal";

/** Il regalo: bozza gratuita del tuo e-commerce. */
export default function Gift({ c: content }: { c: Content }) {
  const { gift } = content;
  return (
    <section id="regalo" data-scene='{"morph":2,"x":2.5,"y":0,"scale":0.85,"opacity":0.95,"mx":0,"my":1.6,"mopacity":0.3}' className="relative z-10 py-24 md:py-32">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-card border border-accent/30 bg-gradient-to-br from-accent/[0.12] via-bg/85 to-bg/85 p-7 backdrop-blur-md md:p-12 lg:p-16">
          <div className="max-w-[640px]">
            <Eyebrow>{gift.eyebrow}</Eyebrow>
            <LineReveal
              lines={[gift.title[0], <span key="t" className="accent-word text-accent">{gift.title[1]}</span>]}
              className="mt-6 text-[10vw] leading-[0.98] font-medium tracking-[-0.05em] md:text-[5vw] xl:text-[60px]"
            />
            <FadeUp>
              <p className="mt-6 max-w-[50ch] text-[16px] leading-relaxed text-fg/85 md:text-[18px]">{gift.body}</p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <ul className="mt-7 flex flex-wrap gap-2">
                {gift.points.map((p) => (
                  <li key={p} className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 py-1.5 pr-4 pl-2 text-[14px]">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-positive text-positive-ink">
                      <Icon name="check" size={12} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </FadeUp>
            <FadeUp delay={0.2} className="mt-9">
              <MagneticButton href="#contatto">{gift.cta}</MagneticButton>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
