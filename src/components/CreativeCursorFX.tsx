"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface BurstParticle {
  id: number;
  x: number;
  y: number;
  color: string;
  dx: number;
  dy: number;
  rotate: number;
}

const BURST_COLORS = ["#F6C846", "#FF5D9E", "#2563EB", "#B5E5CF", "#FF6B35"];

export function CreativeCursorFX() {
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [bursts, setBursts] = useState<BurstParticle[]>([]);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 280, damping: 24, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 280, damping: 24, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const rafEnable = requestAnimationFrame(() => setEnabled(true));

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, [data-cursor='hover']")
      );
      setHoveringInteractive(interactive);
    };

    const onClick = (e: MouseEvent) => {
      const now = Date.now();
      const particles: BurstParticle[] = Array.from({ length: 6 }, (_, i) => {
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.4;
        const dist = 26 + Math.random() * 24;
        return {
          id: now + i,
          x: e.clientX,
          y: e.clientY,
          color: BURST_COLORS[(now + i) % BURST_COLORS.length],
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist,
          rotate: Math.round(Math.random() * 180 - 90),
        };
      });

      setBursts((prev) => [...prev.slice(-18), ...particles]);
      setTimeout(() => {
        setBursts((prev) => prev.filter((p) => !particles.some((np) => np.id === p.id)));
      }, 650);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(rafEnable);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {/* Spring-following creative ink ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hoveringInteractive ? 42 : 24,
          height: hoveringInteractive ? 42 : 24,
          backgroundColor: hoveringInteractive
            ? "rgba(246, 200, 70, 0.22)"
            : "rgba(37, 99, 235, 0.08)",
          borderColor: hoveringInteractive ? "#FF5D9E" : "#141414",
        }}
        transition={{ duration: 0.16 }}
        className="fixed top-0 left-0 rounded-full border-[1.5px]"
      />

      {/* Crisp center dot */}
      <motion.div
        style={{
          x: rawX,
          y: rawY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#2563EB]"
      />

      {/* Click confetti/doodle bursts */}
      {bursts.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: p.x, y: p.y, scale: 1, opacity: 1, rotate: 0 }}
          animate={{
            x: p.x + p.dx,
            y: p.y + p.dy,
            scale: 0.3,
            opacity: 0,
            rotate: p.rotate,
          }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          style={{ backgroundColor: p.color }}
          className="fixed top-0 left-0 h-2.5 w-2.5 rounded-[2px] border border-[#141414]"
        />
      ))}
    </div>
  );
}

