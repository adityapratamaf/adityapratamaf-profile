import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ArchitectureSection } from "@/components/sections/architecture-section";
import { CareerSection } from "@/components/sections/career-section";
import { CompetenciesSection } from "@/components/sections/competencies-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { NotesSection } from "@/components/sections/notes-section";
import { PortfolioSection } from "@/components/sections/portfolio-section";
import { PrinciplesSection } from "@/components/sections/principles-section";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ArchitectureSection />
        <PortfolioSection />
        {/* Menu "Karya" (#karya) menunjuk ke kompetensi; prinsip & karier tetap di bawahnya */}
        <CompetenciesSection />
        <PrinciplesSection />
        <CareerSection />
        <NotesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
