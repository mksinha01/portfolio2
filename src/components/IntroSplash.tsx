"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface IntroSplashProps {
  visible: boolean;
  onFinish: () => void;
}

export function IntroSplash({ visible, onFinish }: IntroSplashProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    if (!visible) return;
    const finishNow = () => onFinishRef.current();

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const quick = setTimeout(finishNow, 450);
      return () => clearTimeout(quick);
    }

    const t1 = setTimeout(() => setStep(2), 850);
    const t2 = setTimeout(() => {
      finishNow();
    }, 1900);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        finishNow();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("keydown", onKey);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="crayon-intro-splash"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={onFinish}
          role="button"
          tabIndex={0}
          aria-label="Welcome intro — click to enter portfolio"
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-ruled-paper px-6"
        >
          {/* Clean "Oh, hello!" yellow speech-bubble card matching reference */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0, rotate: -4 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="relative rounded-tl-sm rounded-tr-2xl rounded-br-2xl rounded-bl-2xl border-[2px] border-[#141414] bg-[#F6C846] px-9 py-4 shadow-[5px_5px_0px_#141414]"
          >
            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.p
                  key="oh-hello"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#141414] sm:text-5xl"
                >
                  Oh, hello!
                </motion.p>
              ) : (
                <motion.p
                  key="im-manoj"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#141414] sm:text-4xl"
                >
                  I&apos;m Manoj — welcome in.
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Hand-drawn squiggle line */}
          <svg width="150" height="16" viewBox="0 0 150 16" fill="none" className="mt-6">
            <motion.path
              d="M4 10 Q25 2 46 10 T88 10 T130 10 T146 8"
              stroke="#141414"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, delay: 0.2 }}
            />
          </svg>

          <span className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#52525B]">
            Click anywhere to skip
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
