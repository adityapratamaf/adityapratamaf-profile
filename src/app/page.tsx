import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import {
  About,
  Contact,
  Experience,
  Footer,
  Projects,
  Skills,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
