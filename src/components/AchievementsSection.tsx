"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Compass, Cpu, Expand, ExternalLink, Layers, Trophy, X } from "lucide-react";
import { achievementsData } from "@/data/experience";

const icons = [Award, Trophy, Layers, Cpu, Compass];
const iconBgs = ["bg-[#F6C846]", "bg-[#B5E5CF]", "bg-[#BAE6FD]", "bg-[#FBCFE8]", "bg-[#DDD6FE]"];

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
    <section id="achievements" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <span className="inline-block -rotate-1 border border-[#141414] bg-[#DDD6FE] px-3.5 py-1 font-hand text-xl font-bold text-[#141414] shadow-[2px_2px_0_#141414]">
          06 // milestones &amp; focus
        </span>
        <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Achievements, Events &amp; Research Direction.
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
          Verified leadership roles, hackathon recognitions, campus robotics festival
          coordination, and core AI research focus.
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
                className="crayon-card flex flex-col justify-between overflow-hidden rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border-[1.5px] border-[#141414] text-[#141414] ${iconBgs[idx % iconBgs.length]
                        }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                      {item.category}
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

                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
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
