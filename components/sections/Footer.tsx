import type { Content } from "@/lib/content";
import { LangRow } from "@/components/ui/LangSwitch";
import { AppIcon } from "../ui/Logo";
import { LucideIcon, SocialIcon } from "../ui/BrandIcons";

const linkCls =
  "inline-flex min-h-11 min-w-11 items-center text-sm text-muted transition-[color,transform] duration-300 hover:translate-x-1 hover:text-accent-text";
const contactCls = "inline-flex min-h-11 items-center transition-colors hover:text-accent-text";

const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

/**
 * Footer come su core829.net: tema chiaro (Paper), colonne Servizi / Clienti / Azienda,
 * fascia "surface" con dati societari, contatti e fondatori, barra legale.
 */
export default function Footer({ c: content }: { c: Content }) {
  const { footer: f, site, ui } = content;
  const year = new Date().getFullYear();
  const icon = "h-3.5 w-3.5 shrink-0 text-accent";

  return (
    <footer className="theme-paper relative z-10 border-t border-line bg-bg text-fg">
      <div className="container-core829 grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-4">
          <div className="flex flex-wrap items-center gap-4">
            <AppIcon className="h-14 w-14 rounded-[22%]" />
            <span aria-hidden className="h-10 w-px bg-line" />
            <span className="font-mono text-[12px] font-medium tracking-[0.14em] text-fg uppercase">{f.department}</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{f.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {f.social.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                title={s.name}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-fg/[0.28] bg-bg text-fg transition-colors duration-300 hover:bg-fg hover:text-bg"
              >
                <SocialIcon name={s.name} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:pl-12">
          {f.columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold text-fg">{col.title}</p>
              <ul className="mt-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} {...external(l.href)} className={linkCls}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-line bg-bg-elev">
        <div className="container-core829 grid grid-cols-1 gap-10 py-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-3 text-sm leading-relaxed text-muted lg:col-span-3">
            <p className="flex items-start gap-2">
              <LucideIcon name="building2" className={`mt-0.5 ${icon}`} />
              <span>
                {f.legal.registry}
                <br />
                {f.legal.cui}
              </span>
            </p>
            <p className="flex items-start gap-2">
              <LucideIcon name="map-pin" className={`mt-0.5 ${icon}`} />
              <span>{f.legal.address}</span>
            </p>
            <p className="flex items-start gap-2">
              <LucideIcon name="clock" className={`mt-0.5 ${icon}`} />
              <span>{f.legal.hours}</span>
            </p>
          </div>

          <div className="text-sm leading-relaxed text-muted lg:col-span-3">
            <p className="flex items-center gap-2">
              <LucideIcon name="phone" className={icon} />
              <span className="flex flex-wrap items-center gap-x-1.5">
                {f.phones.map((p, i) => (
                  <span key={p.href} className="flex items-center gap-x-1.5">
                    {i > 0 && <span aria-hidden>·</span>}
                    <a href={p.href} className={contactCls}>{p.label}</a>
                  </span>
                ))}
              </span>
            </p>
            {f.emails.map((e, i) => (
              <p key={e} className="flex items-center gap-2">
                <LucideIcon name={i === 0 ? "mail" : "arrow-up-right"} className={icon} />
                <a href={`mailto:${e}`} className={`${contactCls} break-all`}>{e}</a>
              </p>
            ))}
          </div>

          <div className="md:col-span-2 lg:col-span-6">
            <p className="text-sm font-semibold text-fg">{ui.founders}</p>
            <ul className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {f.founders.map((p) => (
                <li key={p.name} className="border-l border-line pl-4">
                  <p className="flex items-center gap-2">
                    <LucideIcon name="user-round" className={icon} />
                    <span className="text-sm text-muted">{p.role}</span>
                  </p>
                  <p className="mt-1 text-sm font-medium text-fg">{p.name}</p>
                  <ul className="mt-1.5 space-y-1">
                    {p.contacts.map((c) => (
                      <li key={c.href}>
                        <a href={c.href} {...external(c.href)} className={`${contactCls} gap-2 text-sm text-muted`}>
                          <LucideIcon name={c.icon === "message" ? "message-circle" : "phone"} className="h-3.5 w-3.5 shrink-0" />
                          {c.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-core829 py-5">
          <LangRow />
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-core829 flex flex-col items-start justify-between gap-4 py-6 md:flex-row md:items-center">
          <p className="text-xs text-muted">
            © {year} {f.copyright}
          </p>
          <div className="flex flex-wrap items-center gap-x-6">
            {f.policies.map((p) => (
              <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 min-w-11 items-center justify-center text-xs text-muted transition-colors hover:text-accent-text">
                {p.label}
              </a>
            ))}
            <a href={site.mainSite} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-xs text-muted transition-colors hover:text-accent-text">
              core829.net ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
