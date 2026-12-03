import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Building from "@/components/Building";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Availability from "@/components/Availability";
import Closing from "@/components/Closing";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Building />
        <Skills />
        <Experience />
        <Availability />
      </main>
      <Closing />
      <Reveal />
    </>
  );
}
