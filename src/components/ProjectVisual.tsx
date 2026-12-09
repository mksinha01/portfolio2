"use client";

import React from "react";
import Image from "next/image";
import { ProjectItem } from "@/data/projects";

interface ProjectVisualProps {
  project: ProjectItem;
  compact?: boolean;
}

export function ProjectVisual({ project, compact = false }: ProjectVisualProps) {
  if (project.imagePath) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#080B14]">
        <Image
          src={project.imagePath}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#080B14] p-4">
      {/* Fine technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(82,123,255,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(82,123,255,0.09) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Project-specific vector schematic */}
      <SchematicArtwork variant={project.visualVariant} compact={compact} />

      {/* Clear illustrative visual badge */}
      <span className="pointer-events-none absolute right-3 bottom-2.5 rounded-md border border-white/10 bg-[#080B14]/85 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#929CB2]">
        Illustrative Schematic
      </span>
    </div>
  );
}

function SchematicArtwork({
  variant,
  compact,
}: {
  variant: ProjectItem["visualVariant"];
  compact: boolean;
}) {
  const heightClass = compact ? "h-36" : "h-44 sm:h-48";

  switch (variant) {
    case "smart-goggles":
      return (
        <svg viewBox="0 0 360 170" className={`relative z-10 w-full ${heightClass}`} aria-hidden="true">
          <defs>
            <linearGradient id="sgGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#527BFF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#9875FF" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          {/* Camera POV frame */}
          <rect x="20" y="28" width="96" height="104" rx="10" fill="#101626" stroke="#527BFF" strokeOpacity="0.55" />
          <rect x="33" y="46" width="44" height="36" rx="4" fill="none" stroke="#9875FF" strokeDasharray="3 3" strokeWidth="1.5" />
          <circle cx="92" cy="96" r="14" fill="none" stroke="#527BFF" strokeWidth="1.5" />
          <text x="28" y="41" fill="#929CB2" fontSize="8" fontFamily="monospace">CAM + OPENCV</text>
          <text x="37" y="67" fill="#527BFF" fontSize="8" fontFamily="monospace">YOLO</text>

          {/* Flow arrows */}
          <path d="M116 80 L146 80" stroke="url(#sgGrad)" strokeWidth="2" />
          <polygon points="146,76 154,80 146,84" fill="#9875FF" />

          {/* RPi Edge Compute */}
          <rect x="154" y="38" width="92" height="84" rx="12" fill="#141C30" stroke="url(#sgGrad)" strokeWidth="1.5" />
          <text x="167" y="64" fill="#F5F7FF" fontSize="10" fontWeight="bold" fontFamily="monospace">RPi EDGE</text>
          <text x="167" y="82" fill="#929CB2" fontSize="8.5" fontFamily="monospace">YOLOv5/v8</text>
          <text x="167" y="96" fill="#929CB2" fontSize="8.5" fontFamily="monospace">OCR Engine</text>
          <text x="167" y="110" fill="#527BFF" fontSize="8" fontFamily="monospace">Priority Filter</text>

          <path d="M246 80 L274 80" stroke="url(#sgGrad)" strokeWidth="2" />
          <polygon points="274,76 282,80 274,84" fill="#9875FF" />

          {/* Audio TTS Waves */}
          <rect x="282" y="48" width="58" height="64" rx="10" fill="#101626" stroke="#9875FF" strokeOpacity="0.6" />
          <path d="M298 80 Q306 66 312 80 T326 80" fill="none" stroke="#527BFF" strokeWidth="2" />
          <path d="M296 90 Q306 76 316 90 T328 90" fill="none" stroke="#9875FF" strokeWidth="1.5" strokeOpacity="0.7" />
          <text x="296" y="64" fill="#F5F7FF" fontSize="9" fontFamily="monospace">TTS</text>
        </svg>
      );

    case "mh2-vecna":
      return (
        <svg viewBox="0 0 360 170" className={`relative z-10 w-full ${heightClass}`} aria-hidden="true">
          {/* Wake-word waveform */}
          <rect x="18" y="45" width="76" height="80" rx="10" fill="#101626" stroke="#527BFF" strokeOpacity="0.5" />
          {[32, 42, 52, 62, 72, 82].map((x, i) => {
            const h = [14, 28, 38, 22, 34, 16][i];
            return (
              <rect
                key={x}
                x={x}
                y={85 - h / 2}
                width="4"
                height={h}
                rx="2"
                fill={i % 2 === 0 ? "#527BFF" : "#9875FF"}
              />
            );
          })}
          <text x="28" y="61" fill="#929CB2" fontSize="8" fontFamily="monospace">WAKE + STT</text>

          <path d="M94 85 L120 85" stroke="#527BFF" strokeWidth="1.8" />

          {/* Whisper + Multimodal Router */}
          <rect x="120" y="26" width="122" height="118" rx="14" fill="#141C30" stroke="#9875FF" strokeOpacity="0.65" strokeWidth="1.5" />
          <text x="135" y="48" fill="#F5F7FF" fontSize="10" fontWeight="bold" fontFamily="monospace">MH2 // VECNA</text>
          <rect x="133" y="58" width="96" height="22" rx="6" fill="#080B14" stroke="#527BFF" strokeOpacity="0.4" />
          <text x="142" y="72" fill="#527BFF" fontSize="8.5" fontFamily="monospace">Whisper + Vision</text>
          <rect x="133" y="86" width="96" height="22" rx="6" fill="#080B14" stroke="#9875FF" strokeOpacity="0.4" />
          <text x="142" y="100" fill="#9875FF" fontSize="8.5" fontFamily="monospace">Ollama / Gemini</text>
          <rect x="133" y="114" width="96" height="20" rx="6" fill="#080B14" stroke="#929CB2" strokeOpacity="0.3" />
          <text x="142" y="127" fill="#F5F7FF" fontSize="8" fontFamily="monospace">LLaVA Context</text>

          <path d="M242 85 L268 85" stroke="#9875FF" strokeWidth="1.8" />

          <rect x="268" y="45" width="74" height="80" rx="10" fill="#101626" stroke="#9875FF" strokeOpacity="0.55" />
          <circle cx="305" cy="79" r="16" fill="none" stroke="#527BFF" strokeWidth="1.5" />
          <circle cx="305" cy="79" r="7" fill="#9875FF" fillOpacity="0.8" />
          <text x="279" y="113" fill="#F5F7FF" fontSize="8.5" fontFamily="monospace">VOICE + ACT</text>
        </svg>
      );

    case "find-missing":
      return (
        <svg viewBox="0 0 360 170" className={`relative z-10 w-full ${heightClass}`} aria-hidden="true">
          <rect x="18" y="34" width="84" height="102" rx="10" fill="#101626" stroke="#527BFF" strokeOpacity="0.5" />
          <circle cx="60" cy="74" r="18" fill="none" stroke="#527BFF" strokeDasharray="3 2" strokeWidth="1.5" />
          <path d="M46 74 L74 74 M60 60 L60 88" stroke="#9875FF" strokeOpacity="0.6" strokeWidth="1" />
          <text x="30" y="50" fill="#929CB2" fontSize="8" fontFamily="monospace">CCTV + FACE</text>
          <text x="34" y="118" fill="#527BFF" fontSize="8.5" fontFamily="monospace">ArcFace 512d</text>

          <path d="M102 85 L128 85" stroke="#527BFF" strokeWidth="1.8" />

          <rect x="128" y="34" width="104" height="102" rx="12" fill="#141C30" stroke="#9875FF" strokeOpacity="0.6" />
          <text x="140" y="56" fill="#F5F7FF" fontSize="9.5" fontWeight="bold" fontFamily="monospace">MATCH ENGINE</text>
          <text x="140" y="76" fill="#929CB2" fontSize="8.5" fontFamily="monospace">FastAPI + Redis</text>
          <text x="140" y="94" fill="#929CB2" fontSize="8.5" fontFamily="monospace">Vector Index</text>
          <text x="140" y="112" fill="#527BFF" fontSize="8.5" fontFamily="monospace">PostgreSQL DB</text>

          <path d="M232 85 L258 85" stroke="#9875FF" strokeWidth="1.8" />

          <rect x="258" y="42" width="84" height="86" rx="10" fill="#101626" stroke="#527BFF" strokeOpacity="0.5" />
          <rect x="270" y="58" width="60" height="14" rx="3" fill="#527BFF" fillOpacity="0.2" />
          <rect x="270" y="78" width="60" height="14" rx="3" fill="#9875FF" fillOpacity="0.2" />
          <text x="274" y="68" fill="#F5F7FF" fontSize="7.5" fontFamily="monospace">HIT #1 0.89</text>
          <text x="274" y="88" fill="#929CB2" fontSize="7.5" fontFamily="monospace">CAM-04 LOG</text>
          <text x="272" y="114" fill="#929CB2" fontSize="8" fontFamily="monospace">REACT UI</text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 360 150" className={`relative z-10 w-full ${heightClass}`} aria-hidden="true">
          <rect x="26" y="42" width="86" height="66" rx="10" fill="#101626" stroke="#527BFF" strokeOpacity="0.55" />
          <text x="41" y="72" fill="#929CB2" fontSize="8.5" fontFamily="monospace">INPUT</text>
          <text x="41" y="88" fill="#F5F7FF" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
            {variant === "sarus-robot"
              ? "RPi 4"
              : variant === "voice-robot"
              ? "SPEECH"
              : variant === "test-checker"
              ? "RUBRIC"
              : variant === "shorts-gen"
              ? "PROMPT"
              : variant === "line-follower"
              ? "IR ARRAY"
              : "RC LINK"}
          </text>

          <path d="M112 75 L138 75" stroke="#527BFF" strokeWidth="1.8" />

          <rect x="138" y="34" width="92" height="82" rx="12" fill="#141C30" stroke="#9875FF" strokeOpacity="0.65" />
          <text x="152" y="68" fill="#527BFF" fontSize="8.5" fontFamily="monospace">CORE NODE</text>
          <text x="152" y="86" fill="#F5F7FF" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
            {variant === "sarus-robot"
              ? "OLLAMA"
              : variant === "voice-robot"
              ? "RPi GPIO"
              : variant === "test-checker"
              ? "n8n AGENT"
              : variant === "shorts-gen"
              ? "OPENAI"
              : variant === "line-follower"
              ? "ARDUINO"
              : "HYBRID MCU"}
          </text>

          <path d="M230 75 L256 75" stroke="#9875FF" strokeWidth="1.8" />

          <rect x="256" y="42" width="78" height="66" rx="10" fill="#101626" stroke="#9875FF" strokeOpacity="0.55" />
          <text x="270" y="72" fill="#929CB2" fontSize="8.5" fontFamily="monospace">OUTPUT</text>
          <text x="270" y="88" fill="#F5F7FF" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
            {variant === "sarus-robot"
              ? "LAB AI"
              : variant === "voice-robot"
              ? "MOTORS"
              : variant === "test-checker"
              ? "GRADES"
              : variant === "shorts-gen"
              ? "11LABS"
              : variant === "line-follower"
              ? "DRIVE"
              : "ROTOR+CH"}
          </text>
        </svg>
      );
  }
}

