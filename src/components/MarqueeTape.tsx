"use client";

import React from "react";
import { motion } from "framer-motion";

const ITEMS = [
  "IIT ROPAR SUMMERSHIP '26",
  "NIT RAIPUR THINK LAB",
  "DRISHTI (KOTLIN + LIVEKIT + TFLITE)",
  "MINDFULU (LIVEKIT + BEYOND PRESENCE)",
  "FIND-MISSING-PEP (SCRFD + ARCFACE + FAISS)",
  "AI VOICE SALES BOT (GEMINI 2.0 + DEEPGRAM)",
  "7TH @ LENOVO LEAP HACKATHON",
  "NEXTRONIX ROBOTICS PRESIDENT",
];

export function MarqueeTape() {
  return (
    <div className="relative z-20 -my-3 overflow-hidden border-y-[1.8px] border-[#141414] bg-[#F6C846] py-3 text-[#141414] shadow-[0_6px_0_#141414] sm:-rotate-[0.8deg]">
      <motion.div
        className="flex w-max items-center gap-6 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 30,
        }}
      >
        {[...ITEMS, ...ITEMS].map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center gap-6">
            <span className="font-mono text-xs font-extrabold tracking-[0.18em] sm:text-sm">
              {item}
            </span>
            <span
              className={`inline-block h-2.5 w-2.5 rotate-45 border border-[#141414] ${index % 3 === 0
                  ? "bg-[#FF5D9E]"
                  : index % 3 === 1
                    ? "bg-[#2563EB]"
                    : "bg-[#B5E5CF]"
                }`}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
