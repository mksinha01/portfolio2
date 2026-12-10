"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, ArrowRight, CheckCircle2, ExternalLink, Layers, X } from "lucide-react";
import { ProjectItem } from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisual";
import { profileData } from "@/data/profile";
import { GithubIcon } from "@/components/BrandIcons";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [slideState, setSlideState] = useState<{ slug: string; idx: number }>({
    slug: "",
    idx: 0,
  });

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const activeSlideIdx =
    project && slideState.slug === project.slug ? slideState.idx : 0;

  const activeSlide =
    project?.gallery && project.gallery.length > 0
      ? project.gallery[activeSlideIdx % project.gallery.length]
      : null;

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141414]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border-[2px] border-[#141414] bg-[var(--bg-secondary)] shadow-[8px_8px_0_#141414]"
          >
            {/* Sticky modal header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b-[1.5px] border-[#141414] bg-[#F6C846] px-6 py-4 text-[#141414]">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold">
                    {`CASE STUDY ${project.number}`}
                  </span>
                  <span className="rounded-full border border-[#141414] bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold">
                    {project.status}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="crayon-btn inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#141414] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-7 p-6 sm:p-8">
              {/* Visual banner or multi-image gallery */}
              {project.gallery && activeSlide ? (
                <div className="space-y-3">
                  <div className="relative h-64 overflow-hidden rounded-xl border-[1.5px] border-[#141414] bg-[#FAF9F6] sm:h-80">
                    <Image
                      src={activeSlide.src}
                      alt={activeSlide.caption}
                      fill
                      sizes="(max-width: 1024px) 100vw, 820px"
                      className="object-contain"
                    />
                  </div>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    {activeSlide.caption}
                  </p>
                    <div
                      className={`grid gap-2.5 ${project.gallery.length >= 4
                          ? "grid-cols-2 sm:grid-cols-4"
                          : "grid-cols-3"
                        }`}
                    >
                      {project.gallery.map((item, idx) => {
                        const selected = idx === activeSlideIdx % project.gallery!.length;
                        return (
                          <button
                            key={item.src}
                            type="button"
                            onClick={() => setSlideState({ slug: project.slug, idx })}
                            className={`relative h-16 overflow-hidden rounded-lg border-[1.5px] transition cursor-pointer sm:h-20 ${selected
                              ? "border-[#141414] ring-2 ring-[#F6C846]"
                              : "border-[var(--border-subtle)] opacity-75 hover:opacity-100"
                              }`}
                          >
                            <Image
                              src={item.src}
                              alt={item.caption}
                              fill
                              sizes="240px"
                              className="object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  ) : (
                  <div className="h-52 overflow-hidden rounded-xl border-[1.5px] border-[#141414] sm:h-60">
                    <ProjectVisual project={project} />
                  </div>
              )}

                  {/* Overview */}
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      Overview
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-[var(--text-primary)]">
                      {project.overview}
                    </p>
                  </div>

                  {/* Problem & Solution */}
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="rounded-xl border-[1.5px] border-[var(--border-ink)] bg-[#FFF1F2] p-5 text-[#141414]">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#E11D48]">
                        Problem Statement
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#3F3F46]">{project.problem}</p>
                    </div>

                    <div className="rounded-xl border-[1.5px] border-[var(--border-ink)] bg-[#ECFDF5] p-5 text-[#141414]">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#15803D]">
                        Proposed / Implemented Solution
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#3F3F46]">{project.solution}</p>
                    </div>
                  </div>

                  {/* Architecture Pipeline */}
                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <Layers className="h-4 w-4 text-[#2563EB]" />
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                        System Architecture Pipeline
                      </p>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {project.architecture.map((step, i) => (
                        <div
                          key={step.layer}
                          className="flex flex-col justify-between rounded-xl border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-primary)] p-4"
                        >
                          <div>
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                              {step.layer}
                            </span>
                            <h4 className="mt-1 font-[family-name:var(--font-display)] text-sm font-bold text-[var(--text-primary)]">
                              {step.title}
                            </h4>
                            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                              {step.detail}
                            </p>
                          </div>
                          {i < project.architecture.length - 1 && (
                            <ArrowRight className="mt-3 hidden h-3.5 w-3.5 text-[#2563EB] lg:block" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Challenges */}
                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-[#FF6B35]" />
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#FF6B35]">
                        Key Technical Challenges
                      </p>
                    </div>
                    <ul className="space-y-2.5">
                      {project.challenges.map((challenge) => (
                        <li
                          key={challenge}
                          className="flex items-start gap-2.5 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack */}
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Technology Stack
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-ink)] bg-[#B5E5CF] px-3 py-1 font-mono text-xs font-semibold text-[#141414]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
                    <div className="flex flex-wrap items-center gap-3">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="crayon-btn inline-flex items-center gap-2 rounded-lg bg-[#141414] px-4 py-2.5 font-mono text-xs font-bold text-white"
                        >
                          <GithubIcon className="h-4 w-4" />
                          VIEW REPOSITORY
                        </a>
                      ) : (
                        <a
                          href={profileData.contact.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="crayon-btn inline-flex items-center gap-2 rounded-lg bg-[var(--bg-primary)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--text-primary)]"
                        >
                          <GithubIcon className="h-4 w-4" />
                          GitHub Profile (Repo Link Pending)
                        </a>
                      )}

                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="crayon-btn inline-flex items-center gap-2 rounded-lg bg-[#F6C846] px-4 py-2.5 font-mono text-xs font-bold text-[#141414]"
                        >
                          <ExternalLink className="h-4 w-4" />
                          LIVE DEMO
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[var(--border-ink)] px-4 py-2.5 font-mono text-xs text-[var(--text-muted)]">
                          <ExternalLink className="h-3.5 w-3.5" />
                          Demo Walkthrough (Editable Placeholder)
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={onClose}
                      className="crayon-btn rounded-lg bg-[#F6C846] px-5 py-2 font-mono text-xs font-bold text-[#141414] cursor-pointer"
                    >
                      CLOSE
                    </button>
                  </div>
                </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
