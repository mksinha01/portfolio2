"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, CheckCircle2, Cpu, ExternalLink, Users } from "lucide-react";
import { experienceTimeline } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <span className="inline-block rotate-1 border border-[#141414] bg-[#FBCFE8] px-3.5 py-1 font-hand text-xl font-bold text-[#141414] shadow-[2px_2px_0_#141414]">
          05 // experience &amp; leadership
        </span>
        <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Research Fellowships, Internships &amp; Robotics Leadership.
        </h2>

        <div className="mt-8 space-y-6">
          {experienceTimeline.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="crayon-card rounded-2xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left role summary */}
                <div className={item.events ? "lg:col-span-7" : "lg:col-span-12"}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border border-[#141414] px-3 py-1 font-mono text-xs font-bold text-[#141414] ${item.badgeColor}`}
                    >
                      <Users className="h-3.5 w-3.5" />
                      {item.period}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                      {item.organization} · {item.location}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)]">
                    {item.role}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    {item.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {item.link && (
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="crayon-btn mt-5 inline-flex items-center gap-2 rounded-lg bg-[#B5E5CF] px-4 py-2 font-mono text-xs font-bold text-[#141414]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {item.link.label}
                    </a>
                  )}
                </div>

                {/* Optional right events block */}
                {item.events && (
                  <div className="lg:col-span-5">
                    <div className="rounded-xl border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-primary)] p-5">
                      <div className="mb-4 flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-[#2563EB]" />
                        <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                          Workshops, Festivals &amp; Competitions
                        </h4>
                      </div>

                      <div className="space-y-3">
                        {item.events.map((ev) => (
                          <div
                            key={ev.name}
                            className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-secondary)] p-3.5"
                          >
                            <div className="flex items-center gap-2">
                              <Cpu className="h-3.5 w-3.5 shrink-0 text-[#FF6B35]" />
                              <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--text-primary)]">
                                {ev.name}
                              </p>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                              {ev.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
