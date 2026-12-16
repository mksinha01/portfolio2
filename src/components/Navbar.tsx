"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Award, Briefcase, Cpu, FileText, Home, Layers, LayoutGrid, Menu, Moon, Smile, Sun, User, X } from "lucide-react";
import { profileData } from "@/data/profile";
import { useTheme } from "@/components/ThemeProvider";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { ResumeDownloadButton } from "@/components/ResumeDownloadButton";

const navItems = [
  { id: "home", label: "HOME", icon: Home },
  { id: "about", label: "ABOUT", icon: User },
  { id: "projects", label: "CASE STUDY", icon: LayoutGrid },
  { id: "skills", label: "PLAYGROUND", icon: Layers },
  { id: "experience", label: "EXPERIENCE", icon: Cpu },
  { id: "achievements", label: "MILESTONES", icon: Award },
];

  export function Navbar() {
    const [activeId, setActiveId] = useState<string>("home");
    const [clickedBar, setClickedBar] = useState<string | null>(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 28 });

    useEffect(() => {
      const allIds = [...navItems.map((i) => i.id), "contact"];
      const sections = allIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      if (sections.length === 0) return;

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length > 0 && visible[0].target.id) {
            setActiveId(visible[0].target.id);
          }
        },
        {
          rootMargin: "-25% 0px -58% 0px",
          threshold: [0.1, 0.25, 0.5],
        }
      );

      sections.forEach((sec) => observer.observe(sec));
      return () => observer.disconnect();
    }, []);

    useEffect(() => {
      const handleKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMobileOpen(false);
      };
      window.addEventListener("keydown", handleKey);
      return () => window.removeEventListener("keydown", handleKey);
    }, []);

    const handleBarClick = (id: string) => {
      setActiveId(id);
      setClickedBar(id);
      setTimeout(() => setClickedBar(null), 420);
    };

    return (
      <header className="fixed inset-x-0 top-0 z-50 border-b-[1.5px] border-[var(--border-ink)] bg-[var(--bg-glass)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-stretch justify-between px-4 sm:px-6">
          {/* Left: Pink smiley badge + Crayon segmented tab bar */}
          <div className="flex items-stretch">
          <a
              href="#home"
              aria-label="Manoj Kumar Sinha Home"
              className="my-auto mr-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#141414] bg-[#FF5D9E] text-white shadow-[2px_2px_0_#141414] transition-transform hover:scale-105"
            >
              <Smile className="h-5 w-5" />
          </a>

          <nav aria-label="Primary Navigation" className="hidden items-stretch lg:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeId === item.id;
              const justClicked = clickedBar === item.id;
              return (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleBarClick(item.id)}
                  whileTap={{ scale: 0.94 }}
                  className={`relative z-0 flex items-center gap-2 border-r border-[var(--border-subtle)] px-4 font-mono text-xs font-semibold tracking-wider transition-colors first:border-l ${active
                      ? "text-[#141414]"
                      : "text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="crayon-nav-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 z-0 bg-[#F6C846]"
                    />
                  )}
                  {justClicked && (
                    <motion.span
                      initial={{ scale: 0.5, opacity: 1 }}
                      animate={{ scale: 1.9, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="pointer-events-none absolute inset-1 z-0 border-2 border-[#141414]"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{item.label}</span>
                </motion.a>
              );
            })}
          </nav>
        </div>

        {/* Right: Colored social icons + Animated Resume + Contact */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <motion.a
            href={profileData.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            aria-label="LinkedIn Profile"
            className="crayon-btn inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6C846] text-[#141414]"
          >
            <LinkedinIcon className="h-4 w-4" />
          </motion.a>
          <motion.a
            href={profileData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            aria-label="GitHub Profile"
            className="crayon-btn inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FF5D9E] text-white"
          >
            <GithubIcon className="h-4 w-4" />
          </motion.a>

          <ResumeDownloadButton variant="icon" />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            title="Toggle Paper / Blueprint theme"
            className="crayon-btn inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--bg-secondary)] text-[var(--text-primary)] cursor-pointer"
          >
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <motion.a
            href="#contact"
            onClick={() => handleBarClick("contact")}
            whileTap={{ scale: 0.94 }}
            className={`crayon-btn inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-bold tracking-wider ${activeId === "contact"
                ? "bg-[#141414] text-white"
                : "bg-[var(--bg-secondary)] text-[var(--text-primary)]"
              }`}
          >
            <Briefcase className="h-3.5 w-3.5 text-[#FF5D9E]" />
            CONTACT
          </motion.a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ResumeDownloadButton variant="icon" />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="crayon-btn inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--bg-secondary)] text-[var(--text-primary)]"
          >
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="crayon-btn inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6C846] text-[#141414]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll-linked multi-color progress line */ }
    <motion.div
      style={{ scaleX }}
      className="h-[3px] w-full origin-left bg-gradient-to-r from-[#FF5D9E] via-[#F6C846] to-[#2563EB]"
    />

    {/* Mobile Drawer */ }
    {
      mobileOpen && (
        <div className="border-t-[1.5px] border-[var(--border-ink)] bg-[var(--bg-primary)] px-4 py-4 lg:hidden">
          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile Navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => {
                    handleBarClick(item.id);
                    setMobileOpen(false);
                  }}
                  className={`crayon-btn flex items-center gap-2 rounded-lg px-3 py-2.5 font-mono text-xs font-semibold ${active
                      ? "bg-[#F6C846] text-[#141414]"
                      : "bg-[var(--bg-secondary)] text-[var(--text-primary)]"
                    }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </a>
              );
            })}
            <a
              href="#resume"
              onClick={() => setMobileOpen(false)}
              className="crayon-btn flex items-center gap-2 rounded-lg bg-[#B5E5CF] px-3 py-2.5 font-mono text-xs font-semibold text-[#141414]"
            >
              <FileText className="h-3.5 w-3.5" />
              RESUME
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="crayon-btn flex items-center justify-center gap-2 rounded-lg bg-[#141414] px-3 py-2.5 font-mono text-xs font-bold text-white"
            >
              CONTACT ME
            </a>
          </nav>
        </div>
      )
    }
    </header >
  );
  }
