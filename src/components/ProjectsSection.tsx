"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Bookmark, ExternalLink, Layers } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { projectCategories, ProjectCategory, ProjectItem, projectsData } from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisual";
import { ProjectModal } from "@/components/ProjectModal";

interface ProjectsSectionProps {
  externalSelectedSlug?: string | null;
  onClearExternalSlug?: () => void;
}

const flagshipStickers = ["bg-[#F6C846]", "bg-[#B5E5CF]", "bg-[#BAE6FD]"];

export function ProjectsSection({
  externalSelectedSlug,
  onClearExternalSlug,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  const effectiveModalProject = useMemo(() => {
    if (modalProject) return modalProject;
    if (externalSelectedSlug) {
      return projectsData.find((p) => p.slug === externalSelectedSlug) ?? null;
    }
    return null;
  }, [modalProject, externalSelectedSlug]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projectsData;
    return projectsData.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const flagshipProjects = filteredProjects.filter((p) => p.tier === "flagship");
  const engineeringProjects = filteredProjects.filter((p) => p.tier === "engineering");

  const handleCloseModal = () => {
    setModalProject(null);
    onClearExternalSlug?.();
  };

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div>
          <span className="inline-block -rotate-1 border border-[#141414] bg-[#BAE6FD] px-3.5 py-1 font-hand text-xl font-bold text-[#141414] shadow-[2px_2px_0_#141414]">
            04 // case studies &amp; builds
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Flagship AI Case Studies &amp; Hardware Systems.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
            Three signature AI systems highlighted first, followed by robotics, local LLM, and
            automation prototypes. Click any card to inspect problem, solution, and architecture.
          </p>
        </div>

        {/* Filter bar with tactile click pop & live count */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {projectCategories.map((category) => {
              const active = activeCategory === category;
              return (
                <motion.button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setActiveCategory(category)}
                  className={`crayon-btn relative z-0 overflow-hidden rounded-full px-4 py-2 font-mono text-xs font-semibold cursor-pointer ${active
                    ? "bg-[#141414] text-white"
                    : "bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[#F6C846] hover:text-[#141414]"
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 z-0 rounded-full bg-[#141414]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </motion.button>
              );
            })}
          </div>

          <motion.span
            key={activeCategory}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 340, damping: 20 }}
            className="rounded-md border border-[#141414] bg-[#B5E5CF] px-3 py-1 font-mono text-[11px] font-bold text-[#141414] shadow-[2px_2px_0_#141414]"
          >
            {`SHOWING ${filteredProjects.length} ${filteredProjects.length === 1 ? "PROJECT" : "PROJECTS"}`}
          </motion.span>
        </div>

        {/* Tier 1: Flagship Case Studies */}
        {flagshipProjects.length > 0 && (
          <div className="mt-10">
            <div className="mb-4 flex items-center gap-2">
              <Bookmark className="h-4 w-4 text-[#FF6B35]" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                Flagship Generative AI &amp; Vision Case Studies
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {flagshipProjects.map((project, idx) => (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  onClick={() => setModalProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setModalProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open case study for ${project.title}`}
                  className="crayon-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <div className="h-48 w-full overflow-hidden border-b-[1.5px] border-[#141414]">
                    <ProjectVisual project={project} />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-md border border-[#141414] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#141414] ${flagshipStickers[idx % flagshipStickers.length]
                            }`}
                        >
                          {`${project.number} // FLAGSHIP`}
                        </span>
                        <span className="rounded-full border border-[var(--border-ink)] bg-[var(--bg-primary)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-primary)]">
                          {project.status}
                        </span>
                      </div>

                      <h4 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)] group-hover:text-[#2563EB]">
                        {project.title}
                      </h4>
                      {project.metricHighlight && (
                        <p className="mt-2 inline-block rounded-md border border-[#141414]/30 bg-[#FEF3C7] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#141414]">
                          {project.metricHighlight}
                        </p>
                      )}
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                        {project.overview}
                      </p>
                    </div>

                    <div className="mt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5 font-mono text-xs font-bold text-[var(--text-primary)]">
                          <span className="inline-flex items-center gap-1">
                            OPEN CASE STUDY
                            <ArrowUpRight className="h-4 w-4 text-[#2563EB] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                          <div className="flex items-center gap-2">
                            {project.demoUrl && (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="crayon-btn inline-flex items-center gap-1 rounded-md bg-[#B5E5CF] px-2.5 py-1 text-[10px] font-bold text-[#141414]"
                              >
                                <ExternalLink className="h-3 w-3" />
                                DEMO
                              </a>
                            )}
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="crayon-btn inline-flex items-center gap-1.5 rounded-md bg-[#F6C846] px-2.5 py-1 text-[10px] font-bold text-[#141414]"
                              >
                                <GithubIcon className="h-3 w-3" />
                                REPO
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* Tier 2: Additional Engineering & Robotics Projects */}
        {engineeringProjects.length > 0 && (
          <div className="mt-12">
            <div className="mb-4 flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#2563EB]" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                Robotics, Local LLM &amp; Automation Builds
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {engineeringProjects.map((project, idx) => (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  onClick={() => setModalProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setModalProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open details for ${project.title}`}
                  className="crayon-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <div className="h-36 w-full overflow-hidden border-b-[1.5px] border-[#141414]">
                    <ProjectVisual project={project} compact />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#2563EB]">
                          #{project.number}
                        </span>
                        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-muted)]">
                          {project.status}
                        </span>
                      </div>
                      <h4 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-primary)] group-hover:text-[#2563EB]">
                        {project.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="mt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-primary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 font-mono text-xs font-bold text-[var(--text-primary)]">
                          <span className="inline-flex items-center gap-1">
                            VIEW DETAILS
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#2563EB]" />
                          </span>
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="crayon-btn inline-flex items-center gap-1.5 rounded-md bg-[#F6C846] px-2.5 py-1 text-[10px] font-bold text-[#141414]"
                            >
                              <GithubIcon className="h-3 w-3" />
                              REPO
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>

      <ProjectModal project={effectiveModalProject} onClose={handleCloseModal} />
    </section>
  );
}
