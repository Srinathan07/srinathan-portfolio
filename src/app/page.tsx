import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsAndEducationSection } from "@/components/SkillsAndEducationSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col light-blue-canvas text-[#0A2540]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsAndEducationSection />
      </main>
      <ContactFooter />
    </div>
  );
}
