import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BrandIdentity } from "@/components/BrandIdentity";
import { TracksSection } from "@/components/TracksSection";
import { LevelsSection } from "@/components/LevelsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { BeginnerSection } from "@/components/BeginnerSection";
import { LearningGrid } from "@/components/LearningGrid";
import { RepoStructure } from "@/components/RepoStructure";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className="noise" />
      <Navbar />
      <main>
        <Hero />
        <BrandIdentity />
        <TracksSection />
        <LevelsSection />
        <ProjectsSection />
        <BeginnerSection />
        <LearningGrid />
        <RepoStructure />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
