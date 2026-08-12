import dynamic from 'next/dynamic';
import Hero from "@/components/hero/Hero";
import Intro from "@/components/sections/Intro";

const Projects = dynamic(() => import("@/components/sections/Projects"));
const Experience = dynamic(() => import("@/components/sections/Experience"));
const Skills = dynamic(() => import("@/components/sections/Skills"));
const DSA = dynamic(() => import("@/components/sections/DSA"));
const About = dynamic(() => import("@/components/sections/About"));
const Chess = dynamic(() => import("@/components/sections/Chess"));
const Interlude = dynamic(() => import("@/components/sections/Interlude"));
const Contact = dynamic(() => import("@/components/sections/Contact"));
const Footer = dynamic(() => import("@/components/layout/Footer"));
const ScrollProgress = dynamic(() => import("@/components/ui/ScrollProgress"));


export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <Intro />
      <Projects />
      <Experience />
      <Skills />
      <DSA />
      <About />
      <Chess />
      <Interlude />
      <Contact />
      <Footer />
      <ScrollProgress />
    </main>
  );
}
