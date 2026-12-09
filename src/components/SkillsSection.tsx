"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { projectsData } from "@/data/projects";

interface SkillsSectionProps {
  onOpenProject: (slug: string) => void;
}

const headerPastels = [
  "bg-[#F6C846]",
  "bg-[#B5E5CF]",
  "bg-[#BAE6FD]",
  "bg-[#FBCFE8]",
  "bg-[#DDD6FE]",
  "bg-[#FED7AA]",
  "bg-[#BBF7D0]",
  "bg-[#FDE68A]",
];

export function SkillsSection({ onOpenProject }: SkillsSectionProps) {
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string;
    relatedProjects: string[];
  } | null>(null);

  const matchedProjects = selectedSkill
    ? projectsData.filter((p) => selectedSkill.relatedProjects.includes(p.slug))
    : [];

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div>
          <span className="inline-block rotate-1 border border-[#141414] bg-[#F6C846] px-3.5 py-1 font-hand text-xl font-bold text-[#141414] shadow-[2px_2px_0_#141414]">
            03 // playground &amp; stack
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Technical Stack Linked to Real Builds.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
            Click any skill chip to inspect the exact projects where it is applied—no generic
            percentage bars.
          </p>
        </div>

        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border-[1.5px] border-[#141414] bg-[#F6C846] px-5 py-3.5 text-[#141414] shadow-[4px_4px_0_#141414]"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-bold uppercase tracking-wider">
                Applied in ({selectedSkill.name}):
              </span>
              {matchedProjects.map((proj) => (
                <button
                  key={proj.slug}
                  type="button"
                  onClick={() => onOpenProject(proj.slug)}
                  className="crayon-btn inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-mono text-xs font-bold text-[#141414] cursor-pointer"
                >
                  {proj.title.split("–")[0].trim()}
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="font-mono text-xs font-bold underline cursor-pointer"
            >
              Clear ×
            </button>
          </motion.div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="crayon-card flex flex-col overflow-hidden rounded-2xl"
            >
              <div
                className={`border-b-[1.5px] border-[#141414] px-4 py-3 text-[#141414] ${
                  headerPastels[idx % headerPastels.length]
                }`}
              >
                <h3 className="font-[family-name:var(--font-display)] text-sm font-bold">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs text-[var(--text-muted)]">{category.subtitle}</p>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => {
                    const active = selectedSkill?.name === skill.name;
                    return (
                      <motion.button
                        key={skill.name}
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() =>
                          setSelectedSkill(
                            active ? null : { name: skill.name, relatedProjects: skill.relatedProjects }
                          )
                        }
                        className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                          active
                            ? "border-[#141414] bg-[#141414] text-white"
                            : "border-[var(--border-ink)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:bg-[#F6C846] hover:text-[#141414]"
                        }`}
                      >
                        {skill.name}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
