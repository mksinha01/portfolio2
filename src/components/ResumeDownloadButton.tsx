"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Download, FileCheck2 } from "lucide-react";
import { profileData } from "@/data/profile";

interface ResumeDownloadButtonProps {
  variant?: "hero" | "resume" | "icon";
  label?: string;
}

const CONFETTI = [
  { dx: -26, dy: -28, color: "#F6C846", rot: -25 },
  { dx: 24, dy: -32, color: "#FF5D9E", rot: 35 },
  { dx: -34, dy: 4, color: "#B5E5CF", rot: -45 },
  { dx: 34, dy: -6, color: "#2563EB", rot: 20 },
  { dx: -16, dy: 24, color: "#FF6B35", rot: 40 },
  { dx: 20, dy: 24, color: "#F6C846", rot: -30 },
];

export function ResumeDownloadButton({
  variant = "hero",
  label = "RESUME PDF",
}: ResumeDownloadButtonProps) {
  const [stage, setStage] = useState<"idle" | "packing" | "done">("idle");

  const handleDownload = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (stage !== "idle") {
      e.preventDefault();
      return;
    }

    setStage("packing");
    setTimeout(() => {
      setStage("done");
    }, 480);
    setTimeout(() => {
      setStage("idle");
    }, 2600);
  };

  if (variant === "icon") {
    return (
      <div className="relative inline-flex">
        <motion.a
          href={profileData.resumePdfUrl}
          download={profileData.resumeFileName}
          onClick={handleDownload}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.9 }}
          title="Download Resume PDF"
          aria-label="Download Resume PDF"
          className={`crayon-btn relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full transition-colors ${
            stage === "done"
              ? "bg-[#B5E5CF] text-[#141414]"
              : "bg-[#22C55E] text-white"
          }`}
        >
          <AnimatePresence mode="wait">
            {stage === "done" ? (
              <motion.span
                key="done-icon"
                initial={{ scale: 0.4, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0.5, opacity: 0 }}
              >
                <Check className="h-4 w-4" />
              </motion.span>
            ) : (
              <motion.span
                key="dl-icon"
                animate={stage === "packing" ? { y: [0, 3, 0] } : {}}
                transition={{ repeat: Infinity, duration: 0.35 }}
              >
                <Download className="h-4 w-4" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.a>

        {stage === "done" && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {CONFETTI.map((c, i) => (
              <motion.span
                key={i}
                initial={{ x: 14, y: 14, scale: 1, opacity: 1, rotate: 0 }}
                animate={{ x: 14 + c.dx, y: 14 + c.dy, scale: 0.4, opacity: 0, rotate: c.rot }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                style={{ backgroundColor: c.color }}
                className="absolute h-2 w-2 rounded-[2px] border border-[#141414]"
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  const isResumeBanner = variant === "resume";

  return (
    <div className="relative inline-flex">
      <motion.a
        href={profileData.resumePdfUrl}
        download={profileData.resumeFileName}
        onClick={handleDownload}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.95 }}
        className={`crayon-btn relative inline-flex items-center gap-2 overflow-hidden font-mono text-xs font-bold tracking-wider ${
          isResumeBanner
            ? stage === "done"
              ? "rounded-lg bg-[#B5E5CF] px-6 py-3.5 text-[#141414]"
              : "rounded-lg bg-[#141414] px-6 py-3.5 text-white"
            : stage === "done"
            ? "bg-[#B5E5CF] px-5 py-3 text-[#141414]"
            : "bg-[var(--bg-secondary)] px-5 py-3 text-[var(--text-primary)]"
        }`}
      >
        {/* Animated fill bar while packing */}
        {stage === "packing" && (
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="absolute inset-0 origin-left bg-[#2563EB]/25"
          />
        )}

        <AnimatePresence mode="wait">
          {stage === "idle" && (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="relative z-10 inline-flex items-center gap-2"
            >
              <Download
                className={`h-4 w-4 ${isResumeBanner ? "text-[#F6C846]" : "text-[#2563EB]"}`}
              />
              <span>{label}</span>
            </motion.span>
          )}

          {stage === "packing" && (
            <motion.span
              key="packing"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="relative z-10 inline-flex items-center gap-2"
            >
              <Download className="h-4 w-4 animate-bounce text-[#2563EB]" />
              <span>SAVING PDF...</span>
            </motion.span>
          )}

          {stage === "done" && (
            <motion.span
              key="done"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 360, damping: 18 }}
              className="relative z-10 inline-flex items-center gap-2"
            >
              <FileCheck2 className="h-4 w-4 text-[#15803D]" />
              <span>DOWNLOADED!</span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.a>

      {/* Tactile confetti squares bursting out on save */}
      {stage === "done" && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {CONFETTI.map((c, i) => (
            <motion.span
              key={i}
              initial={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }}
              animate={{ x: c.dx * 1.4, y: c.dy * 1.2, scale: 0.4, opacity: 0, rotate: c.rot }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              style={{ backgroundColor: c.color }}
              className="absolute h-2.5 w-2.5 rounded-[2px] border border-[#141414]"
            />
          ))}
        </div>
      )}
    </div>
  );
}

