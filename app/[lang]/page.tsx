import Experience from "@/components/Experience";
import Nav from "@/components/ui/Nav";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import About from "@/components/sections/About";
import BuildList from "@/components/sections/BuildList";
import Manifesto from "@/components/sections/Manifesto";
import Cases from "@/components/sections/Cases";
import Framework from "@/components/sections/Framework";
import BuildDemo from "@/components/sections/BuildDemo";
import Gift from "@/components/sections/Gift";
import Start from "@/components/sections/Start";
import Resources from "@/components/sections/Resources";
import Faq from "@/components/sections/Faq";
import Cta from "@/components/sections/Cta";
import Footer from "@/components/sections/Footer";
import PageView from "@/components/PageView";
import { notFound } from "next/navigation";
import { getContent, isLang } from "@/lib/content";
import { ContentProvider } from "@/lib/content/context";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = getContent(lang);
  return (
    <ContentProvider c={c} lang={lang}>
      <PageView lang={lang} />
      <Experience />
      <Nav />
      <main>
        <Hero />
        <Marquee c={c} />
        <About />
        <BuildList c={c} />
        <Cases c={c} />
        <Manifesto />
        <Framework />
        <BuildDemo />
        <Gift c={c} />
        <Start />
        <Resources />
        <Faq />
        <Cta />
      </main>
      <Footer c={c} />
    </ContentProvider>
  );
}
