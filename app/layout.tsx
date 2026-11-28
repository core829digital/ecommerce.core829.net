import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

/* Font del brand CORE829 (come su core829.net): Inter per testi e titoli, JetBrains Mono per etichette. */
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
  axes: ["opsz"],
});
const jetbrains = JetBrains_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-jetbrains-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ecommerce.core829.net"),
  title: "CORE829 E-commerce — Negozi online costruiti per vendere",
  description:
    "Il Framework CORE: strategia, design, foto e video, sviluppo e marketing in un unico team. CORE829 SRL costruisce e-commerce per aziende che vogliono vendere online davvero.",
  openGraph: {
    title: "CORE829 E-commerce — Negozi online costruiti per vendere",
    description: "Il Framework CORE: 4 fasi, 1 obiettivo. Strategia, design, foto, video, sviluppo e marketing in un unico team.",
    url: "https://ecommerce.core829.net",
    siteName: "CORE829 E-commerce",
    locale: "it_IT",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#141416",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}
