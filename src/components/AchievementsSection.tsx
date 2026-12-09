"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Compass, Cpu, Layers, Trophy } from "lucide-react";
import { achievementsData } from "@/data/experience";

const icons = [Award, Trophy, Layers, Cpu, Compass];
const iconBgs = ["bg-[#F6C846]", "bg-[#B5E5CF]", "bg-[#BAE6FD]", "bg-[#FBCFE8]", "bg-[#DDD6FE]"];

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <span className="inline-block -rotate-1 border border-[#141414] bg-[#DDD6FE] px-3.5 py-1 font-hand text-xl font-bold text-[#141414] shadow-[2px_2px_0_#141414]">
          06 // milestones &amp; focus
        </span>
        <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Achievements, Events &amp; Research Direction.
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
          Verified leadership roles, campus robotics festival coordination, multi-domain
          prototyping, and core AI research focus.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {achievementsData.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="crayon-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border-[1.5px] border-[#141414] text-[#141414] ${
                        iconBgs[idx % iconBgs.length]
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
