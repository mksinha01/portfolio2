"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Bot, Cpu, LayoutGrid } from "lucide-react";
import Image from "next/image";
import { profileData } from "@/data/profile";
import { ResumeDownloadButton } from "@/components/ResumeDownloadButton";

const emptySubscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

/**
 * Pixel-block geometric letterforms for "MANOJ" (5x7 grid per glyph).
 */
const PIXEL_GLYPHS: Record<string, string[]> = {
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  J: ["00111", "00010", "00010", "00010", "10010", "10010", "01100"],
};

function PixelWordmark({ fill }: { fill: string }) {
  const letters = ["M", "A", "N", "O", "J"];
  const cell = 14;
  const letterWidth = 5 * cell;
  const gap = 20;
  const startX = 48;
  const startY = 30;

  return (
    <g fill={fill}>
      {letters.map((char, li) => {
        const rows = PIXEL_GLYPHS[char];
        const ox = startX + li * (letterWidth + gap);
        return rows.map((row, r) =>
          row.split("").map((bit, c) =>
            bit === "1" ? (
              <rect
                key={`${char}-${r}-${c}`}
                x={ox + c * cell}
                y={startY + r * cell}
                width={cell - 0.8}
                height={cell - 0.8}
                rx={1}
              />
            ) : null
          )
        );
      })}
    </g>
  );
}

export function HeroSection() {
  const mounted = useIsMounted();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const boxWidth = 178;
  const boxHeight = 148;
  const defaultBoxX = 338;
  const defaultBoxY = 4;

  // Smooth mouse-tracking motion values for the black X-ray selection box
  const rawBoxX = useMotionValue(defaultBoxX);
  const rawBoxY = useMotionValue(defaultBoxY);
  const smoothBoxX = useSpring(rawBoxX, { stiffness: 210, damping: 24, mass: 0.65 });
  const smoothBoxY = useSpring(rawBoxY, { stiffness: 210, damping: 24, mass: 0.65 });

  // Normalized pointer (-1 to 1) for multi-layer sticker parallax
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const parallaxXSlow = useSpring(useTransform(normX, [-1, 1], [-14, 14]), {
    stiffness: 120,
    damping: 20,
  });
  const parallaxYSlow = useSpring(useTransform(normY, [-1, 1], [-10, 10]), {
    stiffness: 120,
    damping: 20,
  });
  const parallaxXFast = useSpring(useTransform(normX, [-1, 1], [18, -18]), {
    stiffness: 140,
    damping: 20,
  });
  const parallaxYFast = useSpring(useTransform(normY, [-1, 1], [12, -12]), {
    stiffness: 140,
    damping: 20,
  });

  // Live coordinate display state synced gently from spring
  const [coords, setCoords] = useState({ x: defaultBoxX, y: defaultBoxY });
  const [pointerActive, setPointerActive] = useState(false);

  useEffect(() => {
    const unsubX = smoothBoxX.on("change", (vx) => {
      setCoords((prev) => ({ ...prev, x: Math.round(vx) }));
    });
    const unsubY = smoothBoxY.on("change", (vy) => {
      setCoords((prev) => ({ ...prev, y: Math.round(vy) }));
    });
    return () => {
      unsubX();
      unsubY();
    };
  }, [smoothBoxX, smoothBoxY]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const stage = stageRef.current;
    const svg = svgRef.current;
    if (!stage || !svg) return;

    const stageRect = stage.getBoundingClientRect();
    const nx = ((e.clientX - stageRect.left) / stageRect.width - 0.5) * 2;
    const ny = ((e.clientY - stageRect.top) / stageRect.height - 0.5) * 2;
    normX.set(Math.max(-1, Math.min(1, nx)));
    normY.set(Math.max(-1, Math.min(1, ny)));

    const svgRect = svg.getBoundingClientRect();
    const relX = ((e.clientX - svgRect.left) / svgRect.width) * 530;
    const clampedX = Math.max(8, Math.min(530 - boxWidth - 8, relX - boxWidth / 2));
    const offsetY = Math.max(-10, Math.min(18, ny * 14 + defaultBoxY));

    setPointerActive(true);
    rawBoxX.set(clampedX);
    rawBoxY.set(offsetY);
  };

  const handleMouseLeave = () => {
    setPointerActive(false);
    rawBoxX.set(defaultBoxX);
    rawBoxY.set(defaultBoxY);
    normX.set(0);
    normY.set(0);
  };

  return (
    <section
      id="home"
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Floating ambient sketchbook doodles */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
        className="pointer-events-none absolute top-28 left-[8%] hidden text-2xl font-bold text-[#FF5D9E] opacity-75 lg:block"
      >
        ✦
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 12, 0], rotate: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 6.2, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-32 right-[10%] hidden font-mono text-xl font-bold text-[#2563EB] opacity-75 lg:block"
      >
        ✳
      </motion.div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-4 text-center sm:px-8">
        {/* Handwritten "my name is" + double underline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mb-3 flex flex-col items-center"
        >
          <span className="font-hand text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            my name is
          </span>
          <svg width="94" height="14" viewBox="0 0 94 14" fill="none" className="-mt-1">
            <motion.path
              d="M4 6C28 3 62 3 90 6"
              stroke="var(--text-primary)"
              strokeWidth="1.8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.65, delay: 0.25 }}
            />
            <motion.path
              d="M14 11C35 9 58 9 80 11"
              stroke="var(--text-primary)"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, delay: 0.4 }}
            />
          </svg>
        </motion.div>

        {/* Centerpiece: MANOJ Pixel Wordmark + Mouse-Following X-Ray Box + Parallax Stickers */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="relative my-2 w-full max-w-[680px] select-none"
        >
          {/* Top-left parallax sticker pill: MADE THINGS */}
          <motion.div
            style={mounted ? { x: parallaxXSlow, y: parallaxYSlow } : undefined}
            className="absolute -top-6 left-2 z-20 hidden sm:left-4 sm:block"
          >
            <motion.div
              whileHover={{ scale: 1.09, rotate: -2 }}
              whileTap={{ scale: 0.94 }}
              initial={{ opacity: 0, y: -14, rotate: -10 }}
              animate={{ opacity: 1, y: 0, rotate: -7 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="cursor-pointer rounded-full border border-white/80 bg-[#B5E5CF] px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.14em] text-[#141414] shadow-[0_8px_18px_rgba(20,20,20,0.14)]"
            >
              MADE THINGS
            </motion.div>
          </motion.div>

          {/* Top-right parallax sticker pill: SWEAT THE DETAILS */}
          <motion.div
            style={mounted ? { x: parallaxXFast, y: parallaxYFast } : undefined}
            className="absolute -top-3 right-1 z-20 hidden sm:right-3 sm:block"
          >
            <motion.div
              whileHover={{ scale: 1.09, rotate: 2 }}
              whileTap={{ scale: 0.94 }}
              initial={{ opacity: 0, y: -14, rotate: 10 }}
              animate={{ opacity: 1, y: 0, rotate: 7 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="cursor-pointer rounded-full border border-[#F6C846]/65 bg-[#152039] px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.14em] text-white shadow-[0_10px_22px_rgba(20,20,20,0.24)]"
            >
              SWEAT THE DETAILS
            </motion.div>
          </motion.div>

          {/* Interactive SVG Wordmark + Sketch Frame + Mouse-Driven X-Ray Box */}
          <svg
            ref={svgRef}
            viewBox="0 0 530 156"
            className="w-full overflow-visible"
            role="img"
            aria-label="MANOJ — interactive pixel block nameplate with mouse-tracking X-ray selection box."
          >
            <defs>
              <linearGradient id="sketchFrameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B35" />
                <stop offset="65%" stopColor="#FF6B35" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
              <clipPath id="xrayClip">
                <rect x={coords.x} y={coords.y} width={boxWidth} height={boxHeight} />
              </clipPath>
            </defs>

            {/* Hand-drawn sketch border around MANOJ */}
            <path
              d="M 28 18 L 496 15 L 499 138 L 26 141 Z"
              fill="none"
              stroke="url(#sketchFrameGrad)"
              strokeWidth="1.6"
            />

            {/* Base MANOJ pixels */}
            <PixelWordmark fill="var(--text-primary)" />

            {/* Mouse-reactive Black X-Ray Selection Box */}
            <rect
              x={coords.x}
              y={coords.y}
              width={boxWidth}
              height={boxHeight}
              fill="#0D0D0F"
            />

            {/* White inverted MANOJ pixels inside the selection box */}
            <g clipPath="url(#xrayClip)">
              <PixelWordmark fill="#FFFFFF" />
            </g>

            {/* Live Figma-style coordinate readout inside box */}
            <text
              x={coords.x + 8}
              y={coords.y + 15}
              fill={pointerActive ? "#F6C846" : "#929CB2"}
              fontSize="7.5"
              fontFamily="monospace"
            >
              {`X:${coords.x} Y:${coords.y}`}
            </text>

            {/* 4 Black Corner Handles matching Figma selection frame */}
            <rect x={coords.x - 4} y={coords.y - 4} width="9" height="9" fill="#141414" stroke="#FAF9F6" strokeWidth="1" />
            <rect x={coords.x + boxWidth - 5} y={coords.y - 4} width="9" height="9" fill="#141414" stroke="#FAF9F6" strokeWidth="1" />
            <rect x={coords.x - 4} y={coords.y + boxHeight - 5} width="9" height="9" fill="#141414" stroke="#FAF9F6" strokeWidth="1" />
            <rect x={coords.x + boxWidth - 5} y={coords.y + boxHeight - 5} width="9" height="9" fill="#141414" stroke="#FAF9F6" strokeWidth="1" />
          </svg>

          {/* Bottom-left yellow sticky note + curved arrow */}
          <div className="mt-3 flex items-center justify-center gap-6 sm:mt-0 sm:block">
            <motion.div
              style={mounted ? { x: parallaxXFast, y: parallaxYSlow } : undefined}
              whileHover={{ scale: 1.07, rotate: 1 }}
              className="flex items-center gap-2 sm:absolute sm:-bottom-10 sm:left-0"
            >
              <span className="inline-block -rotate-2 border border-[#141414]/20 bg-[#F6C846] px-4 py-1.5 font-hand text-xl font-bold text-[#141414] shadow-[0_6px_14px_rgba(20,20,20,0.12)] sm:text-2xl">
                GenAI &amp; Robotics
              </span>
              <svg width="34" height="30" viewBox="0 0 34 30" fill="none" className="-mt-6 hidden sm:block">
                <path
                  d="M4 24 C12 20 20 12 25 4"
                  stroke="var(--text-primary)"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="M19 6 L26 3 L27 11"
                  stroke="var(--text-primary)"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>

            {/* Bottom-right mint sticky note + curved arrow */}
            <motion.div
              style={mounted ? { x: parallaxXSlow, y: parallaxYFast } : undefined}
              whileHover={{ scale: 1.07, rotate: -1 }}
              className="flex items-center gap-2 sm:absolute sm:-bottom-10 sm:right-4"
            >
              <svg width="34" height="30" viewBox="0 0 34 30" fill="none" className="-mt-6 hidden sm:block">
                <path
                  d="M30 24 C22 20 14 12 9 4"
                  stroke="var(--text-primary)"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="M15 6 L8 3 L7 11"
                  stroke="var(--text-primary)"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="inline-block rotate-2 border border-[#141414]/15 bg-[#B5E5CF] px-4 py-1.5 font-hand text-xl font-bold text-[#141414] shadow-[0_6px_14px_rgba(20,20,20,0.1)] sm:text-2xl">
                {profileData.location}
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* Status strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.35 }}
          className="mt-6 flex items-center justify-center gap-2.5 sm:mt-14"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2563EB] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
          </span>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--text-primary)] sm:text-xs">
            {profileData.availability}
          </p>
        </motion.div>

        {/* Floating left & right orange-ringed badges + Main editorial statement */}
        <div className="relative mt-8 flex w-full items-center justify-center">
          {/* Left floating orange-ring circular badge */}
          <motion.div
            style={mounted ? { x: parallaxXSlow, y: parallaxYFast } : undefined}
            className="absolute -top-6 left-2 hidden md:block lg:left-12"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}
              whileHover={{ scale: 1.15, rotate: -10 }}
              title="Manoj Kumar Sinha — AI & Systems"
              className="relative flex h-16 w-16 cursor-pointer items-center justify-center overflow-hidden rounded-full border-[3px] border-[#FF6B35] bg-[#152039] shadow-[3px_3px_0_#141414]"
            >
              {profileData.profileImage ? (
                <Image
                  src={profileData.profileImage}
                  alt={profileData.name}
                  fill
                  unoptimized
                  className="bg-[#FAF9F6] object-cover object-top scale-[1.85] translate-y-2"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-white">
                  <Bot className="h-5 w-5 text-[#F6C846]" />
                  <span className="font-mono text-[9px] font-bold">GEN AI</span>
                </div>
              )}
            </motion.div>
          </motion.div>

          {/* Right floating orange-ring circular badge */}
          <motion.div
            style={mounted ? { x: parallaxXFast, y: parallaxYSlow } : undefined}
            className="absolute top-6 right-2 hidden md:block lg:right-12"
          >
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut" }}
              whileHover={{ scale: 1.15, rotate: 10 }}
              title="Nextronix Robotics Club — CSVTU UTD"
              className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border-[3px] border-[#FF6B35] bg-[#F6C846] text-[#141414] shadow-[3px_3px_0_#141414]"
            >
              <div className="flex flex-col items-center justify-center">
                <Cpu className="h-5 w-5" />
                <span className="font-mono text-[9px] font-bold">ROBOT</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Main editorial headline with interactive spinning target & flower SVGs */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38 }}
            className="max-w-3xl font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.18] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.35rem]"
          >
            I build AI systems that{" "}
            <motion.span
              whileHover={{ scale: 1.25, rotate: 90 }}
              transition={{ type: "spring", stiffness: 300, damping: 14 }}
              className="inline-flex cursor-pointer align-middle"
              aria-hidden="true"
            >
              <svg width="38" height="38" viewBox="0 0 40 40" className="inline h-8 w-8 sm:h-10 sm:w-10">
                <circle cx="20" cy="20" r="16" fill="#22C55E" stroke="#141414" strokeWidth="2" />
                <circle cx="20" cy="20" r="9.5" fill="#FFFFFF" stroke="#141414" strokeWidth="1.5" />
                <circle cx="20" cy="20" r="4" fill="#16A34A" />
              </svg>
            </motion.span>{" "}
            connect with the real world.{" "}
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
              whileHover={{ scale: 1.3 }}
              className="inline-flex cursor-pointer align-middle"
              aria-hidden="true"
            >
              <svg width="38" height="38" viewBox="0 0 40 40" className="inline h-8 w-8 sm:h-10 sm:w-10">
                <g transform="translate(20,20)">
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                    <ellipse
                      key={deg}
                      cx="0"
                      cy="-10"
                      rx="4.2"
                      ry="7.5"
                      fill="#FF5D9E"
                      transform={`rotate(${deg})`}
                    />
                  ))}
                  <circle cx="0" cy="0" r="4.5" fill="#F6C846" />
                </g>
              </svg>
            </motion.span>
          </motion.h1>
        </div>

        {/* Supporting subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.45 }}
          className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base"
        >
          <span className="font-semibold text-[var(--text-primary)]">{profileData.name}</span> —{" "}
          {profileData.title}. {profileData.education.degree} at{" "}
          {profileData.education.shortInstitution} ({profileData.education.period}).
        </motion.p>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.5 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <motion.a
            href="#contact"
            whileTap={{ scale: 0.94 }}
            className="crayon-btn inline-flex items-center gap-3 bg-[#141414] pr-5 pl-2 py-2 font-mono text-xs font-bold tracking-wider text-white"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center bg-[#2563EB] text-white">
              <ArrowUpRight className="h-4 w-4" />
            </span>
            CONTACT ME
          </motion.a>

          <motion.a
            href="#projects"
            whileTap={{ scale: 0.94 }}
            className="crayon-btn inline-flex items-center gap-2 bg-[#F6C846] px-5 py-3 font-mono text-xs font-bold tracking-wider text-[#141414]"
          >
            <LayoutGrid className="h-4 w-4" />
            CASE STUDIES
          </motion.a>

          <ResumeDownloadButton variant="hero" label="RESUME PDF" />
        </motion.div>

        <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
          Move your cursor anywhere to glide the X-Ray box across &ldquo;MANOJ&rdquo;
        </p>
      </div>
    </section>
  );
}
