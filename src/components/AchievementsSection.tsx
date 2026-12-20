"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Award,
  Compass,
  Cpu,
  Expand,
  ExternalLink,
  Layers,
  Trophy,
  X,
} from "lucide-react";
import { achievementsData } from "@/data/experience";

const icons = [Award, Trophy, Layers, Cpu, Compass, Trophy];
const iconBgs = [
  "bg-[#F6C846]",
  "bg-[#B5E5CF]",
  "bg-[#BAE6FD]",
  "bg-[#FBCFE8]",
  "bg-[#DDD6FE]",
  "bg-[#FED7AA]",
];

const quickHighlights = [
  { value: "IIT Ropar '26", label: "Summer Research Fellow", bg: "bg-[#BAE6FD]" },
  { value: "NIT Raipur", label: "THINK Lab Research Intern", bg: "bg-[#B5E5CF]" },
  { value: "7th Rank", label: "Lenovo LEAP · 5+ Finalist", bg: "bg-[#F6C846]" },
  { value: "100+ Students", label: "Nextronix Club President", bg: "bg-[#FBCFE8]" },
];

function getGridSpan(id: string) {
  if (id === "lenovo-leap-hackathon") return "md:col-span-2 lg:col-span-4";
  if (id === "codenicely-traceflow") return "md:col-span-1 lg:col-span-2";
  return "md:col-span-1 lg:col-span-3";
}

export function AchievementsSection() {
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImage(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxImage]);

  return (
      <section id="achievements" className="relative py-16 sm:py-20">
        <div className="sheet mx-auto">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block -rotate-1 border border-[#141414] bg-[#F6C846] px-3.5 py-1 font-hand text-xl font-bold text-[#141414] shadow-[2px_2px_0_#141414]">
                02 // achievements &amp; milestones
              </span>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Research Fellowships, Hackathon Wins &amp; Leadership.
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
                Verified milestones across IIT Ropar, NIT Raipur THINK Lab, national hackathons,
                and campus robotics leadership.
              </p>
            </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="#projects"
                  className="crayon-btn inline-flex items-center gap-1.5 rounded-xl bg-[#141414] px-4 py-2.5 font-mono text-xs font-bold text-white"
                >
                  EXPLORE CASE STUDIES
                  <ArrowDownRight className="h-3.5 w-3.5 text-[#F6C846]" />
                </a>
                <a
                  href="#about"
                  className="crayon-btn inline-flex items-center gap-1.5 rounded-xl bg-[var(--bg-secondary)] px-4 py-2.5 font-mono text-xs font-bold text-[var(--text-primary)]"
                >
                  MY STORY
                </a>
              </div>
            </div>

            {/* High-visibility Key Highlights Strip */}
            <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {quickHighlights.map((stat, idx) => (
                <motion.div
                  key={stat.value}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className={`rounded-xl border-[1.5px] border-[#141414] ${stat.bg} px-4 py-3 text-[#141414] shadow-[3px_3px_0_#141414]`}
                >
                  <div className="font-[family-name:var(--font-display)] text-lg font-extrabold tracking-tight sm:text-xl">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#141414]/80">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Balanced 6-column Bento Grid */}
            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
              {achievementsData.map((item, idx) => {
                const Icon = icons[idx % icons.length];
                const accentBg = iconBgs[idx % iconBgs.length];
                const hasHorizontalImage = Boolean(item.image) && item.id === "lenovo-leap-hackathon";

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className={`crayon-card flex flex-col justify-between overflow-hidden rounded-2xl ${getGridSpan(
                      item.id
                    )}`}
                  >
                      {/* Top pastel accent strip */}
                      <div className={`h-2 w-full border-b-[1.5px] border-[#141414] ${accentBg}`} />

                      <div className="flex flex-1 flex-col justify-between p-6">
                        {hasHorizontalImage ? (
                          <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-center">
                            <button
                              type="button"
                              onClick={() => setLightboxImage({ src: item.image!, title: item.title })}
                              aria-label={`View full photo for ${item.title}`}
                              className="group relative block h-52 w-full overflow-hidden rounded-xl border-[1.5px] border-[#141414] bg-[#141414] cursor-pointer sm:col-span-5 sm:h-full sm:min-h-[210px]"
                            >
                              <Image
                                src={item.image!}
                                alt={item.title}
                                fill
                                sizes="(max-width: 768px) 100vw, 320px"
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                              <span className="absolute top-2.5 left-2.5 rounded-md border border-[#141414] bg-[#F6C846] px-2 py-0.5 font-mono text-[10px] font-bold text-[#141414] shadow-[1px_1px_0_#141414]">
                                7TH RANK // 5+ FINALIST
                              </span>
                              <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-[#141414] bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#141414] shadow-[1px_1px_0_#141414]">
                                <Expand className="h-3 w-3" />
                                VIEW PHOTO
                              </span>
                            </button>

                            <div className="flex flex-col justify-between sm:col-span-7">
                              <div>
                                <div className="flex items-center justify-between gap-3">
                                  <span
                                    className={`inline-flex items-center gap-1.5 rounded-full border border-[#141414] px-3 py-1 font-mono text-[11px] font-bold text-[#141414] ${accentBg}`}
                                  >
                                    <Icon className="h-3.5 w-3.5" />
                                    {item.category}
                                  </span>
                                  <span className="font-mono text-xs font-bold text-[var(--text-muted)]">
                                    #{String(idx + 1).padStart(2, "0")}
                                  </span>
                                </div>

                          <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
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
                                    className="rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--text-primary)]"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div>
                              <div className="flex items-center justify-between gap-3">
                                <span
                                  className={`inline-flex items-center gap-1.5 rounded-full border border-[#141414] px-3 py-1 font-mono text-[11px] font-bold text-[#141414] ${accentBg}`}
                                >
                                  <Icon className="h-3.5 w-3.5" />
                                  {item.category}
                                </span>
                                <span className="font-mono text-xs font-bold text-[var(--text-muted)]">
                                  #{String(idx + 1).padStart(2, "0")}
                                </span>
                              </div>

                              {item.image && (
                                <button
                                  type="button"
                                  onClick={() => setLightboxImage({ src: item.image!, title: item.title })}
                                  aria-label={`View full photo for ${item.title}`}
                                  className="group relative mt-4 block h-40 w-full overflow-hidden rounded-xl border-[1.5px] border-[#141414] bg-[#141414] cursor-pointer"
                                >
                                  <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 360px"
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                  />
                                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-[#141414] bg-[#F6C846] px-2 py-0.5 font-mono text-[10px] font-bold text-[#141414] shadow-[1px_1px_0_#141414]">
                                    <Expand className="h-3 w-3" />
                                    VIEW PHOTO
                                  </span>
                                </button>
                              )}

                              <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                                {item.title}
                              </h3>
                              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                                {item.description}
                              </p>

                              {item.link && (
                                <a
                                  href={item.link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="crayon-btn mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#B5E5CF] px-3 py-1.5 font-mono text-[11px] font-bold text-[#141414]"
                                >
                                  <ExternalLink className="h-3 w-3" />
                                  {item.link.label}
                                </a>
                              )}
                            </div>

                            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--text-primary)]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Photo Lightbox Modal */}
          {lightboxImage && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={lightboxImage.title}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            >
              <div
                onClick={() => setLightboxImage(null)}
                className="absolute inset-0 bg-[#141414]/75 backdrop-blur-sm"
              />
              <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border-[2px] border-[#141414] bg-white shadow-[8px_8px_0_#141414]">
                <div className="flex items-center justify-between gap-4 border-b-[1.5px] border-[#141414] bg-[#F6C846] px-5 py-3 text-[#141414]">
                  <span className="font-mono text-xs font-bold sm:text-sm">{lightboxImage.title}</span>
                  <button
                    type="button"
                    onClick={() => setLightboxImage(null)}
                    aria-label="Close photo"
                    className="crayon-btn inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#141414] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="relative aspect-[16/10] w-full bg-[#141414]">
                  <Image
                    src={lightboxImage.src}
                    alt={lightboxImage.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 768px"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          )}
      </section>
      );
}
