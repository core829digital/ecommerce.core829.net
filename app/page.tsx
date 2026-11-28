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

export default function Page() {
  return (
    <>
      <Experience />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <BuildList />
        <Cases />
        <Manifesto />
        <Framework />
        <BuildDemo />
        <Gift />
        <Start />
        <Resources />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
