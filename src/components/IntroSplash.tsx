"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface IntroSplashProps {
  visible: boolean;
  onFinish: () => void;
}

export function IntroSplash({ visible, onFinish }: IntroSplashProps) {
  const [step, setStep] = useState<1 | 2>(1);

  useEffect(() => {
    if (!visible) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const quick = setTimeout(onFinish, 450);
      return () => clearTimeout(quick);
    }

    const t1 = setTimeout(() => setStep(2), 900);
    const t2 = setTimeout(() => {
      onFinish();
      setStep(1);
    }, 2050);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        onFinish();
        setStep(1);
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("keydown", onKey);
    };
  }, [visible, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="crayon-intro-splash"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={onFinish}
          role="button"
          tabIndex={0}
          aria-label="Welcome intro — click to enter portfolio"
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-ruled-paper px-6"
        >
          {/* Floating kinetic stickers popping around the greeting */}
          <motion.span
            initial={{ opacity: 0, scale: 0, x: -40, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0, rotate: -8 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.18 }}
            className="mb-6 rounded-full border-[1.5px] border-[#141414] bg-[#B5E5CF] px-4 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#141414] shadow-[3px_3px_0_#141414]"
          >
            GENAI · AGENTS · ROBOTICS
          </motion.span>

          {/* Animated decorative burst doodles */}
          <div className="relative flex items-center justify-center">
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: [0, 15, -10, 0] }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute -top-8 -left-10 hidden h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-[#141414] bg-[#FF5D9E] text-xs font-bold text-white shadow-[2px_2px_0_#141414] sm:flex"
            >
              ★
            </motion.span>

            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
              transition={{ delay: 0.42, duration: 0.8 }}
              className="absolute -right-12 -bottom-6 hidden rounded-md border-[1.5px] border-[#141414] bg-[#2563EB] px-2 py-0.5 font-mono text-[10px] font-bold text-white shadow-[2px_2px_0_#141414] sm:block"
            >
              MKS.OS
            </motion.span>

            {/* Exact "Oh, hello!" yellow speech-bubble card */}
            <motion.div
              initial={{ scale: 0.55, opacity: 0, rotate: -6 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 340, damping: 18 }}
              className="relative rounded-tl-sm rounded-tr-2xl rounded-br-2xl rounded-bl-2xl border-[2px] border-[#141414] bg-[#F6C846] px-9 py-4 shadow-[5px_5px_0px_#141414]"
            >
              <AnimatePresence mode="wait">
                {step === 1 ? (
                  <motion.p
                    key="oh-hello"
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                    className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#141414] sm:text-5xl"
                  >
                    Oh, hello!
                  </motion.p>
                ) : (
                  <motion.p
                    key="im-manoj"
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                    className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#141414] sm:text-4xl"
                  >
                    I&apos;m Manoj — welcome in.
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Hand-drawn squiggle line */}
          <svg width="160" height="16" viewBox="0 0 160 16" fill="none" className="mt-6">
            <motion.path
              d="M4 10 Q25 2 46 10 T88 10 T130 10 T156 8"
              stroke="#141414"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.25 }}
            />
          </svg>

          {/* Progress bar & skip hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-4 flex flex-col items-center gap-2"
          >
            <div className="h-2 w-40 overflow-hidden rounded-full border-[1.5px] border-[#141414] bg-white">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.95, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-[#2563EB] via-[#FF5D9E] to-[#22C55E]"
              />
            </div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#52525B]">
              Click anywhere to skip
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
