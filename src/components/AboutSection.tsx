"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Cpu, GraduationCap, Layers } from "lucide-react";
import { profileData } from "@/data/profile";

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left Story Column */}
          <div className="lg:col-span-7">
            <span className="inline-block -rotate-1 border border-[#141414] bg-[#B5E5CF] px-3.5 py-1 font-hand text-xl font-bold text-[#141414] shadow-[2px_2px_0_#141414]">
              02 // my story
            </span>

            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {profileData.about.headline}
            </h2>

            <div className="mt-6 space-y-4 rounded-2xl border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-secondary)] p-6 text-sm leading-relaxed text-[var(--text-muted)] shadow-[4px_4px_0_var(--border-ink)] sm:text-base">
              {profileData.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Focus pillars */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {profileData.about.focusAreas.map((area, idx) => {
                const bg =
                  idx === 0 ? "bg-[#F6C846]" : idx === 1 ? "bg-[#B5E5CF]" : "bg-[#BAE6FD]";
                return (
                  <div
                    key={area.title}
                    className="crayon-card flex flex-col rounded-xl p-4"
                  >
                    <div
                      className={`mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border-[1.5px] border-[#141414] ${bg} text-[#141414]`}
                    >
                      {idx === 0 ? (
                        <Code2 className="h-4 w-4" />
                      ) : idx === 1 ? (
                        <Layers className="h-4 w-4" />
                      ) : (
                        <Cpu className="h-4 w-4" />
                      )}
                    </div>
                    <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--text-primary)]">
                      {area.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {area.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Education & Club Sticky Cards */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="crayon-card rounded-2xl p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-[#141414] bg-[#F6C846] text-[#141414]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                      Education
                    </p>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
                      {profileData.education.degree}
                    </h3>
                  </div>
                </div>
                <span className="rounded-md border border-[#141414] bg-[#B5E5CF] px-2.5 py-1 font-mono text-xs font-bold text-[#141414]">
                  {profileData.education.period}
                </span>
              </div>

              <div className="mt-5 space-y-3 border-t border-[var(--border-subtle)] pt-4 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-[var(--text-muted)]">University</span>
                  <span className="text-right font-semibold text-[var(--text-primary)]">
                    {profileData.education.institution}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-[var(--text-muted)]">Department</span>
                  <span className="text-right font-medium text-[var(--text-primary)]">
                    {profileData.education.department}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-[var(--text-muted)]">CGPA</span>
                  <span className="rounded border border-[#141414] bg-[#FEF3C7] px-2 py-0.5 font-mono text-xs font-bold text-[#141414]">
                    {profileData.education.cgpa}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-[var(--text-muted)]">Location</span>
                  <span className="text-right font-medium text-[var(--text-primary)]">
                    {profileData.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="crayon-card relative rounded-2xl bg-[#FFFBEB] p-6 dark:bg-[var(--bg-secondary)]">
              <span className="inline-block rotate-1 rounded-full border border-[#141414] bg-[#FF5D9E] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                Leadership
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
                {profileData.leadershipRole.role} — {profileData.leadershipRole.organization}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                Leading student builders at {profileData.leadershipRole.campus} across robotics,
                IoT, hands-on Arduino workshops, and technical festival events.
              </p>
              <a
                href="#experience"
                className="crayon-btn mt-4 inline-flex items-center gap-1.5 bg-[#F6C846] px-4 py-2 font-mono text-xs font-bold text-[#141414]"
              >
                VIEW TIMELINE →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
