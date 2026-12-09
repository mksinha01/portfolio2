"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MoveHorizontal, Pause, Play, RotateCw } from "lucide-react";

interface FrameSpec {
  id: string;
  label: string;
  angleDeg: number;
  src: string;
}

/**
 * 6-step orbital ping-pong sequence:
 * Front -> Front-left -> Side -> Back -> Side -> Front-left -> (loops to Front)
 */
const ORBIT_SEQUENCE: FrameSpec[] = [
  { id: "front", label: "FRONT", angleDeg: 0, src: "/images/portrait/angle-front.webp" },
  { id: "front-left-a", label: "3/4 VIEW", angleDeg: 60, src: "/images/portrait/angle-front-left.webp" },
  { id: "side-a", label: "SIDE", angleDeg: 120, src: "/images/portrait/angle-side.webp" },
  { id: "back", label: "BACK", angleDeg: 180, src: "/images/portrait/angle-back.webp" },
  { id: "side-b", label: "SIDE", angleDeg: 240, src: "/images/portrait/angle-side.webp" },
  { id: "front-left-b", label: "3/4 VIEW", angleDeg: 300, src: "/images/portrait/angle-front-left.webp" },
];

const UNIQUE_FRAMES = [
  { key: "front", label: "0° FRONT", phaseTarget: 0, src: "/images/portrait/angle-front.webp" },
  { key: "front-left", label: "60° 3/4", phaseTarget: 1, src: "/images/portrait/angle-front-left.webp" },
  { key: "side", label: "120° SIDE", phaseTarget: 2, src: "/images/portrait/angle-side.webp" },
  { key: "back", label: "180° BACK", phaseTarget: 3, src: "/images/portrait/angle-back.webp" },
];

const SPEEDS = [0.5, 1, 1.5, 2] as const;

export function Portrait360Viewer() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const phaseRef = useRef<number>(0);
  const dragRef = useRef<{ active: boolean; startX: number; startPhase: number }>({
    active: false,
    startX: 0,
    startPhase: 0,
  });

  const [phase, setPhase] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [speed, setSpeed] = useState<(typeof SPEEDS)[number]>(1);
  const [spotlight, setSpotlight] = useState<{ x: number; y: number }>({ x: 50, y: 42 });

  // Synchronized single animation controller
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isPlaying && !isHovering && !dragRef.current.active) {
        // ~0.78 phase units/sec at 1x -> ~7.7s full 6-stage 360° cycle
        const next = (phaseRef.current + dt * 0.78 * speed) % 6;
        phaseRef.current = next;
        setPhase(next);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, isHovering, speed]);

  // Subtle scroll-linked rotation nudge when scrolling near the hero
  useEffect(() => {
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const sy = window.scrollY;
      const delta = sy - lastScrollY;
      lastScrollY = sy;
      if (!dragRef.current.active && sy < 850) {
        const next = (phaseRef.current + delta * 0.0022 + 6) % 6;
        phaseRef.current = next;
        setPhase(next);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Compute smooth interpolation weights between current & next frame
  const normalizedPhase = ((phase % 6) + 6) % 6;
  const currIdx = Math.floor(normalizedPhase) % 6;
  const nextIdx = (currIdx + 1) % 6;
  const rawT = normalizedPhase - Math.floor(normalizedPhase);
  // Smoothstep easing for seamless blend without abrupt cuts
  const blend = rawT * rawT * (3 - 2 * rawT);

  const currFrame = ORBIT_SEQUENCE[currIdx];
  const nextFrame = ORBIT_SEQUENCE[nextIdx];
  const liveDegrees = Math.round((normalizedPhase / 6) * 360) % 360;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startPhase: phaseRef.current,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      setSpotlight({
        x: Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)),
        y: Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100)),
      });
    }

    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const next = ((dragRef.current.startPhase + dx / 68) % 6 + 6) % 6;
    phaseRef.current = next;
    setPhase(next);
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const jumpToPhase = (target: number) => {
    phaseRef.current = target;
    setPhase(target);
  };

  const modeLabel = isDragging
    ? "MANUAL DRAG"
    : isHovering
    ? "HOVER PAUSE"
    : isPlaying
    ? "INTERACTIVE"
    : "PAUSED";

  return (
    <div className="relative flex flex-col items-center">
      {/* Main Interactive Portrait Viewport */}
      <div
        ref={containerRef}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false);
          setSpotlight({ x: 50, y: 42 });
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="region"
        aria-label="Interactive 360-degree rotating portrait of Manoj Kumar Sinha. Drag horizontally to rotate."
        className={`group relative flex h-[430px] w-full max-w-[430px] select-none items-center justify-center overflow-hidden rounded-3xl border border-[#527BFF]/30 bg-[#0B101D]/85 shadow-[0_24px_80px_-20px_rgba(82,123,255,0.45)] backdrop-blur-md touch-pan-y sm:h-[520px] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Minimal tracking grid inside viewport */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(82,123,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(82,123,255,0.14) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
          }}
        />

        {/* Mouse-following soft studio spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            background: `radial-gradient(290px circle at ${spotlight.x}% ${spotlight.y}%, rgba(120, 155, 255, 0.34), rgba(152, 117, 255, 0.14) 45%, transparent 72%)`,
          }}
        />

        {/* Studio rim backlight halo so dark suit has crisp separation */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#60A5FA]/30 via-[#527BFF]/20 to-[#9875FF]/25 blur-3xl"
        />

        {/* Circular Orbital Scanner Rings behind portrait */}
        <motion.svg
          viewBox="0 0 320 320"
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
          className="pointer-events-none absolute h-[320px] w-[320px] opacity-55 sm:h-[370px] sm:w-[370px]"
        >
          <circle
            cx="160"
            cy="160"
            r="146"
            fill="none"
            stroke="#527BFF"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle
            cx="160"
            cy="160"
            r="122"
            fill="none"
            stroke="#9875FF"
            strokeOpacity="0.3"
            strokeWidth="1"
            strokeDasharray="28 14 4 14"
          />
          <circle cx="160" cy="14" r="3.5" fill="#60A5FA" />
          <circle cx="306" cy="160" r="3" fill="#9875FF" />
        </motion.svg>

        {/* Bottom 3D Perspective Pedestal Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 h-12 w-56 rounded-[100%] border border-[#527BFF]/45 bg-gradient-to-t from-[#527BFF]/25 to-transparent shadow-[0_0_24px_rgba(82,123,255,0.35)]"
        />

        {/* Top-left Technical HUD Overlay */}
        <div className="pointer-events-none absolute top-4 left-4 z-20 rounded-xl border border-[#527BFF]/30 bg-[#080B14]/80 px-3 py-2 font-mono text-[10px] leading-relaxed text-[#E2E8F0] backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            <span>ROTATION: 360° ({liveDegrees}°)</span>
          </div>
          <div>PROFILE: ACTIVE</div>
          <div>MODE: {modeLabel}</div>
          <div className="text-[#60A5FA]">IDENTITY: MANOJ</div>
        </div>

        {/* Top-right Coordinate & Axis Markers */}
        <div className="pointer-events-none absolute top-4 right-4 z-20 text-right font-mono text-[10px] text-[#929CB2]">
          <div className="rounded border border-[#527BFF]/25 bg-[#080B14]/75 px-2 py-0.5 text-[#F5F7FF]">
            {currFrame.label}
          </div>
          <div className="mt-1.5">AXIS: LOCKED</div>
          <div>
            XY: {Math.round(spotlight.x)},{Math.round(spotlight.y)}
          </div>
        </div>

        {/* Coordinate-Locked 360° Portrait Stage */}
        <div
          className="relative z-10 h-[92%] w-[78%]"
          style={{ perspective: "1200px" }}
        >
          {UNIQUE_FRAMES.map((frame) => {
            const isCurrent = frame.src === currFrame.src;
            const isNext = frame.src === nextFrame.src;
            const sameSrc = currFrame.src === nextFrame.src;

            let opacity = 0;
            let rotateY = 0;
            let scale = 1;

            if (isCurrent && isNext && sameSrc) {
              opacity = 1;
            } else if (isCurrent) {
              opacity = 1 - blend;
              rotateY = -blend * 10;
              scale = 1 - blend * 0.012;
            } else if (isNext) {
              opacity = blend;
              rotateY = (1 - blend) * 10;
              scale = 1 - (1 - blend) * 0.012;
            }

            return (
              <Image
                key={frame.key}
                src={frame.src}
                alt={`Manoj Kumar Sinha — ${frame.label}`}
                fill
                priority
                unoptimized
                sizes="(max-width: 640px) 320px, 360px"
                draggable={false}
                className="pointer-events-none object-contain object-bottom will-change-[opacity,transform]"
                style={{
                  opacity,
                  transformOrigin: "50% 50%",
                  transform: `rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(4)})`,
                  filter: "drop-shadow(0 12px 24px rgba(0, 0, 0, 0.55))",
                }}
              />
            );
          })}
        </div>

        {/* Drag cue bottom pill */}
        <div className="pointer-events-none absolute bottom-3.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#527BFF]/30 bg-[#080B14]/85 px-3 py-1 font-mono text-[10px] text-[#929CB2] backdrop-blur-sm">
          <MoveHorizontal className="h-3 w-3 text-[#527BFF]" />
          <span>DRAG OR HOVER TO INSPECT</span>
        </div>

        {/* Corner technical brackets */}
        <span aria-hidden="true" className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t-2 border-l-2 border-[#527BFF]/70" />
        <span aria-hidden="true" className="pointer-events-none absolute top-2 right-2 h-3 w-3 border-t-2 border-r-2 border-[#527BFF]/70" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b-2 border-l-2 border-[#9875FF]/70" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-[#9875FF]/70" />
      </div>

      {/* Interactive Controls: Play/Pause, Speed, Angle Jump */}
      <div className="mt-4 flex w-full max-w-[430px] flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#527BFF]/25 bg-[#0D1324]/90 px-3.5 py-2.5 backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "Pause 360 rotation" : "Play 360 rotation"}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#527BFF]/35 bg-[#527BFF]/15 px-2.5 font-mono text-[11px] font-semibold text-[#F5F7FF] transition hover:bg-[#527BFF]/30 cursor-pointer"
          >
            {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{isPlaying ? "PAUSE" : "PLAY"}</span>
          </button>

          <div className="flex items-center rounded-lg border border-white/10 bg-[#080B14] p-0.5">
            {SPEEDS.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSpeed(sp)}
                className={`rounded-md px-2 py-1 font-mono text-[10px] transition cursor-pointer ${
                  speed === sp
                    ? "bg-[#527BFF] font-bold text-white"
                    : "text-[#929CB2] hover:text-white"
                }`}
              >
                {sp}x
              </button>
            ))}
          </div>
        </div>

        {/* Direct angle selector pills */}
        <div className="flex items-center gap-1">
          <RotateCw className="mr-0.5 h-3 w-3 text-[#9875FF]" />
          {UNIQUE_FRAMES.map((f) => {
            const active = currFrame.src === f.src;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => jumpToPhase(f.phaseTarget)}
                className={`rounded-md px-2 py-1 font-mono text-[10px] transition cursor-pointer ${
                  active
                    ? "border border-[#9875FF]/60 bg-[#9875FF]/25 font-bold text-white"
                    : "text-[#929CB2] hover:bg-white/5 hover:text-white"
                }`}
              >
                {f.label.split(" ")[1]}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

