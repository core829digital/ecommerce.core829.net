import Experience from "@/components/Experience";
import Nav from "@/components/ui/Nav";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Manifesto from "@/components/sections/Manifesto";
import Stats from "@/components/sections/Stats";
import FrameworkIntro from "@/components/sections/FrameworkIntro";
import Framework from "@/components/sections/Framework";
import Services from "@/components/sections/Services";
import BuildDemo from "@/components/sections/BuildDemo";
import Compare from "@/components/sections/Compare";
import Process from "@/components/sections/Process";
import Faq from "@/components/sections/Faq";
import Cta from "@/components/sections/Cta";
import Footer from "@/components/sections/Footer";

export default function Page() {
  return (
    <>
      <Experience />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <Stats />
        <FrameworkIntro />
        <Framework />
        <Services />
        <BuildDemo />
        <Compare />
        <Process />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
