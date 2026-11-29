"use client";

import { useEffect } from "react";

/**
 * Conta la visita nel backoffice del portale (stesso contatore delle pagine di core829.net):
 * solo pagina e lingua, nessun cookie, nessun identificativo, nessun dato salvato sul dispositivo.
 */
export default function PageView({ lang }: { lang: string }) {
  useEffect(() => {
    try {
      const body = new Blob([JSON.stringify({ lang })], { type: "application/json" });
      if (!navigator.sendBeacon?.("/api/track", body)) {
        void fetch("/api/track", { method: "POST", body, keepalive: true }).catch(() => {});
      }
    } catch {
      /* il conteggio non deve mai disturbare la pagina */
    }
  }, [lang]);
  return null;
}
