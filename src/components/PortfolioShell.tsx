"use client";

import React, { useCallback, useState } from "react";
import { IntroSplash } from "@/components/IntroSplash";
import { CreativeCursorFX } from "@/components/CreativeCursorFX";
import { MarqueeTape } from "@/components/MarqueeTape";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { ResumeSection } from "@/components/ResumeSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export function PortfolioShell() {
  const [introVisible, setIntroVisible] = useState(true);
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(null);

  const handleIntroFinish = useCallback(() => {
    setIntroVisible(false);
  }, []);

  const handleOpenProjectFromSkill = (slug: string) => {
    setSelectedProjectSlug(slug);
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-ruled-paper">
      <IntroSplash visible={introVisible} onFinish={handleIntroFinish} />
      <CreativeCursorFX />
      <Navbar />
      <main>
        <HeroSection open={setSelectedProjectSlug} />
        <MarqueeTape />
        <AboutSection />
        <SkillsSection onOpenProject={handleOpenProjectFromSkill} />
        <ProjectsSection
          externalSelectedSlug={selectedProjectSlug}
          onClearExternalSlug={() => setSelectedProjectSlug(null)}
        />
        <ExperienceSection />
        <AchievementsSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
