import { ImageResponse } from "next/og";
import { getContent, isLang, LANGS } from "@/lib/content";

/** Immagine per la condivisione sui social (1200×630), una per lingua, nei colori CORE829. */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "CORE829 E-commerce";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const c = getContent(isLang(lang) ? lang : "it");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#141416",
          color: "#f8f8f8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26, letterSpacing: 6 }}>
          <div style={{ width: 18, height: 18, background: "#ff2743" }} />
          <div style={{ display: "flex" }}>CORE829 · E-COMMERCE</div>
        </div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.05, fontWeight: 700, letterSpacing: -2, maxWidth: 1000 }}>{c.meta.ogTitle}</div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {c.offers.map((o) => (
            <div key={o} style={{ display: "flex", padding: "12px 22px", borderRadius: 999, border: "1px solid rgba(248,248,248,0.28)", fontSize: 24 }}>
              {o}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
