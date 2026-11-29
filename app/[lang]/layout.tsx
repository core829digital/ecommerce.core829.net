import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, JetBrains_Mono } from "next/font/google";
import { getContent, isLang, LANGS, pathFor } from "@/lib/content";
import "../globals.css";

/* Font del brand CORE829 (come su core829.net): Inter per testi e titoli, JetBrains Mono per etichette. */
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
  axes: ["opsz"],
});
const jetbrains = JetBrains_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-jetbrains-mono", display: "swap" });

const BASE = "https://ecommerce.core829.net";

/** Una pagina per lingua: / (italiano), /en, /ro, /de. Altri valori → 404. */
export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta } = getContent(lang);
  const languages = Object.fromEntries(LANGS.map((l) => [l, pathFor(l)]));
  return {
    metadataBase: new URL(BASE),
    title: meta.title,
    description: meta.description,
    alternates: { canonical: pathFor(lang), languages: { ...languages, "x-default": "/" } },
    openGraph: {
      title: meta.ogTitle,
      description: meta.description,
      url: pathFor(lang),
      siteName: "CORE829 E-commerce",
      locale: meta.ogLocale,
      type: "website",
    },
    twitter: { card: "summary_large_image", title: meta.ogTitle, description: meta.description },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#141416",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children, params }: { children: React.ReactNode } & Params) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}
