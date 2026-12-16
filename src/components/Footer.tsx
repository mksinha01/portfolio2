import React from "react";
import { Mail } from "lucide-react";
import { profileData } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { ResumeDownloadButton } from "@/components/ResumeDownloadButton";
import { VisitorCounter } from "@/components/VisitorCounter";

export function Footer() {
  return (
    <footer className="border-t-[1.5px] border-[var(--border-ink)] bg-[var(--bg-secondary)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
            {profileData.brandMark}{" "}
            <span className="text-sm font-normal text-[var(--text-muted)]">
              — {profileData.name}
            </span>
          </p>
          <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
            {profileData.heroTagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-xs font-semibold text-[var(--text-primary)]">
          <a href="#about" className="hover:underline">
            ABOUT
          </a>
          <a href="#skills" className="hover:underline">
            PLAYGROUND
          </a>
          <a href="#projects" className="hover:underline">
            CASE STUDY
          </a>
          <a href="#experience" className="hover:underline">
            EXPERIENCE
          </a>
          <a href="#resume" className="hover:underline">
            RESUME
          </a>
          <a href="#contact" className="hover:underline">
            CONTACT
          </a>
        </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <VisitorCounter />
            <ResumeDownloadButton variant="icon" />
            <a
              href={profileData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="crayon-btn inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FF5D9E] text-white"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={profileData.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="crayon-btn inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6C846] text-[#141414]"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profileData.contact.email}`}
              aria-label="Email Manoj"
              className="crayon-btn inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#B5E5CF] text-[#141414]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
    </footer>
  );
}
