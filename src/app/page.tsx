import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Showcase from "@/components/sections/Showcase";
import Portfolio from "@/components/sections/Portfolio";
import Roadmap from "@/components/sections/Roadmap";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Showcase />
      <Portfolio />
      <Roadmap />
      <About />
      <Contact />
    </>
  );
}
