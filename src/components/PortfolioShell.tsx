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

// Track only the surface under the pointer, without rerendering the page.
function tiltCard(event: React.PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const card = (event.target as Element).closest<HTMLElement>(".crayon-card");
  if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - .5;
  const y = (event.clientY - bounds.top) / bounds.height - .5;
  card.style.setProperty("--tilt", `${-y} ${x} 0 ${Math.hypot(x, y) * 7}deg`);
}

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
    <div className="relative min-h-screen portfolio-desk">
      <IntroSplash visible={introVisible} onFinish={handleIntroFinish} />
      <CreativeCursorFX />
      <Navbar />
      <main onPointerMove={tiltCard}>
        <HeroSection />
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
