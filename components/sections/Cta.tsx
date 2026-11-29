"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import clsx from "clsx";
import type { InterestKey } from "@/lib/content";
import { useContent, useLang } from "@/lib/content/context";
import WhatsAppIcon from "../ui/WhatsAppIcon";
import Icon from "../ui/Icon";
import { Eyebrow, LineReveal } from "../ui/Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  invalid?: boolean;
};

function Field({ label, name, type = "text", required, textarea, autoComplete, inputMode, invalid }: FieldProps) {
  const id = `f-${name}`;
  const cls = clsx(
    // campi su una riga a pillola (come i pulsanti), area di testo con il raggio interno delle card
    textarea ? "rounded-inner" : "rounded-full",
    "peer w-full border bg-white/[0.03] px-5 pt-6 pb-2.5 text-[16px] text-fg outline-none transition-colors placeholder-transparent focus:bg-white/[0.05]",
    invalid ? "border-accent" : "border-line focus:border-accent/60",
  );
  const common = { id, name, required, placeholder: label, "aria-invalid": invalid || undefined };
  return (
    <label htmlFor={id} className="relative block">
      {textarea ? (
        <textarea {...common} rows={4} className={cls + " resize-none"} />
      ) : (
        <input {...common} type={type} autoComplete={autoComplete} inputMode={inputMode} className={cls} />
      )}
      <span className="pointer-events-none absolute top-2 left-5 text-[11px] text-dim transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-[15px] peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent">
        {label}
        {required && " *"}
      </span>
    </label>
  );
}

/** Endpoint del modulo: la route server /api/contact (inoltra al CRM). Sovrascrivibile per ambiente. */
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = "idle" | "submitting" | "success" | "validation" | "rate" | "error";

export default function Cta() {
  const { cta: c, interests, site, ui } = useContent();
  const lang = useLang();
  const [status, setStatus] = useState<Status>("idle");
  const [invalid, setInvalid] = useState<string[]>([]);
  const [interest, setInterest] = useState<InterestKey>(interests[0].key);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const data = {
      name: get("name"),
      email: get("email"),
      company: get("company"),
      site: get("site"),
      budget: get("budget"),
      message: get("message"),
      consent: fd.get("consent") === "on",
      hp: get("hp_website"),
      interest,
      lang,
    };

    // stessa validazione del server, per un riscontro immediato
    const bad: string[] = [];
    if (data.name.length < 2) bad.push("name");
    if (!EMAIL.test(data.email)) bad.push("email");
    if (data.message.length < 10) bad.push("message");
    if (!data.consent) bad.push("consent");
    setInvalid(bad);
    if (bad.length) return setStatus("validation");

    setStatus("submitting");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) return setStatus("success");
      const body = (await res.json().catch(() => ({}))) as { error?: string; fields?: string[] };
      if (res.status === 422 && body.fields) {
        setInvalid(body.fields);
        return setStatus("validation");
      }
      setStatus(res.status === 429 ? "rate" : "error");
    } catch {
      setStatus("error");
    }
  };

  const errorText =
    status === "validation" ? c.form.errorValidation : status === "rate" ? c.form.errorRate : status === "error" ? c.form.errorGeneric : null;

  return (
    <section
      id="contatto"
      data-scene='{"morph":3,"x":0,"y":0.4,"scale":1.35,"opacity":0.55}'
      className="relative z-10 pt-24 pb-20 md:pt-40 md:pb-28"
    >
      <div className="container-x">
        <div className="text-center">
          <Eyebrow className="justify-center">{c.eyebrow}</Eyebrow>
          <LineReveal
            lines={[c.title[0], <span key="t" className="accent-word text-accent">{c.title[1]}</span>]}
            className="mx-auto mt-6 text-[15vw] leading-[0.88] font-medium tracking-[-0.06em] md:text-[10vw] xl:text-[150px]"
          />
          <p className="mx-auto mt-8 max-w-[44ch] text-[16px] leading-relaxed text-muted md:text-[18px]">{c.sub}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={site.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-accent bg-accent px-6 text-[15px] font-medium text-accent-ink transition-colors hover:bg-[#141416] hover:text-[#f8f8f8]"
            >
              Prenota la chiamata gratuita
            </a>
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-fg/70 px-6 text-[15px] text-fg transition-colors hover:bg-fg hover:text-bg"
            >
              <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
              WhatsApp {site.whatsapp.number}
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1.1, ease: EASE }}
          className="glass relative mx-auto mt-14 max-w-[780px] rounded-card p-5 md:mt-20 md:p-10"
        >
          <AnimatePresence mode="wait">
            {status !== "success" ? (
              <motion.form key="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0, y: -10 }} className="grid gap-3 md:grid-cols-2">
                <fieldset className="md:col-span-2">
                  <legend className="mb-3 text-[13px] text-muted">{c.form.interest}</legend>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((it) => (
                      <label
                        key={it.key}
                        className={clsx(
                          "inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-5 text-[14px] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent",
                          interest === it.key ? "border-accent bg-accent text-accent-ink" : "border-line bg-white/[0.03] text-fg hover:border-fg/50",
                        )}
                      >
                        <input type="radio" name="interest" value={it.key} checked={interest === it.key} onChange={() => setInterest(it.key)} className="sr-only" />
                        {it.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <Field label={c.form.name} name="name" required autoComplete="name" invalid={invalid.includes("name")} />
                <Field label={c.form.company} name="company" autoComplete="organization" />
                <Field label={c.form.email} name="email" type="email" required autoComplete="email" invalid={invalid.includes("email")} />
                <Field label={c.form.site} name="site" inputMode="url" autoComplete="url" />
                <div className="md:col-span-2">
                  <Field label={c.form.budget} name="budget" />
                </div>
                <div className="md:col-span-2">
                  <Field label={c.form.message} name="message" textarea required invalid={invalid.includes("message")} />
                </div>

                {/* campo trappola anti-bot: invisibile e fuori dal tab order */}
                <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="f-hp">{ui.honeypot}</label>
                  <input id="f-hp" type="text" name="hp_website" tabIndex={-1} autoComplete="off" />
                </div>

                <label htmlFor="f-consent" className="mt-2 flex cursor-pointer items-start gap-3 md:col-span-2">
                  <input
                    id="f-consent"
                    type="checkbox"
                    name="consent"
                    required
                    aria-invalid={invalid.includes("consent") || undefined}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded-[0.3rem] border border-line accent-[var(--accent)]"
                  />
                  <span className={clsx("text-[13px] leading-snug", invalid.includes("consent") ? "text-accent-text" : "text-muted")}>
                    {c.form.consentBefore}
                    <a href={c.form.privacyUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-accent/50 underline-offset-2 hover:text-accent-text">
                      {c.form.consentLink}
                    </a>
                    . *
                  </span>
                </label>

                <div aria-live="polite" className="md:col-span-2">
                  {errorText && (
                    <p role="alert" className="rounded-inner border border-accent/40 bg-accent/[0.08] px-4 py-3 text-[14px] leading-snug text-fg">
                      {errorText}
                      {status === "error" && (
                        <>
                          {" "}
                          <span className="font-medium text-accent-text select-all">{site.salesEmail}</span>.
                        </>
                      )}
                    </p>
                  )}
                </div>

                <div className="flex justify-end md:col-span-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    aria-busy={status === "submitting"}
                    className="group relative inline-flex h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-full border border-accent bg-accent px-8 text-[15px] font-medium text-accent-ink transition-colors duration-500 hover:text-fg disabled:cursor-wait disabled:opacity-70 md:w-auto"
                  >
                    <span aria-hidden className="absolute inset-0 translate-y-full rounded-full bg-bg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
                    <span className="relative">{status === "submitting" ? c.form.submitting : c.form.submit}</span>
                    {status === "submitting" ? (
                      <span aria-hidden className="relative h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="relative transition-transform duration-500 group-hover:-rotate-45"><path d="M1 7h12m0 0L7.5 1.5M13 7l-5.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="ok"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="flex flex-col items-center py-12 text-center"
                role="status"
              >
                <motion.span
                  initial={{ scale: 0, rotate: -40 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-positive text-positive-ink"
                >
                  <Icon name="check" size={28} />
                </motion.span>
                <p className="mt-6 text-[24px] font-medium tracking-[-0.03em]">{c.form.success}</p>
                <p className="mt-2 max-w-[40ch] text-[15px] text-muted">{c.form.successSub}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
