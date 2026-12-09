"use client";

import React, { useEffect, useRef } from "react";

interface NodePoint {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  ring: number;
  label?: string;
}

const domainLabels = ["LLM", "RAG", "Agent", "Whisper", "YOLO", "RPi", "FastAPI", "ArcFace"];

export function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = 0;
    let width = 0;
    let height = 0;

    const nodes: NodePoint[] = Array.from({ length: 22 }, (_, i) => {
      const ring = (i % 3) + 1;
      return {
        angle: (i / 22) * Math.PI * 2,
        radius: 0.19 * ring + (i % 2 === 0 ? 0.03 : -0.02),
        speed: (0.0012 + ring * 0.00045) * (i % 2 === 0 ? 1 : -0.8),
        size: ring === 1 ? 3.2 : ring === 2 ? 2.6 : 2.2,
        ring,
        label: i < domainLabels.length ? domainLabels[i] : undefined,
      };
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const minDim = Math.min(width, height);
      const cx = width * 0.5 + (pointerRef.current.active ? pointerRef.current.x * 12 : 0);
      const cy = height * 0.5 + (pointerRef.current.active ? pointerRef.current.y * 12 : 0);

      // Ambient orbital rings
      [0.2, 0.36, 0.52].forEach((factor, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, minDim * factor, 0, Math.PI * 2);
        ctx.strokeStyle =
          idx === 1 ? "rgba(152, 117, 255, 0.16)" : "rgba(82, 123, 255, 0.14)";
        ctx.lineWidth = 1;
        ctx.setLineDash(idx === 1 ? [4, 6] : []);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      const positions = nodes.map((node) => {
        if (!prefersReducedMotion) {
          node.angle += node.speed;
        }
        const r = minDim * node.radius;
        return {
          x: cx + Math.cos(node.angle) * r,
          y: cy + Math.sin(node.angle) * r * 0.88,
          node,
        };
      });

      // Synaptic links between nearby orbital nodes and core
      positions.forEach((p, idx) => {
        // Connect inner ring to core
        if (p.node.ring === 1) {
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = "rgba(82, 123, 255, 0.2)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        for (let j = idx + 1; j < positions.length; j++) {
          const q = positions[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < minDim * 0.29) {
            const alpha = (1 - dist / (minDim * 0.29)) * 0.24;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(125, 138, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      // Core node glow
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, minDim * 0.17);
      glow.addColorStop(0, "rgba(82, 123, 255, 0.48)");
      glow.addColorStop(0.55, "rgba(152, 117, 255, 0.16)");
      glow.addColorStop(1, "rgba(8, 11, 20, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, minDim * 0.17, 0, Math.PI * 2);
      ctx.fill();

      // Core center badge
      ctx.beginPath();
      ctx.arc(cx, cy, 16, 0, Math.PI * 2);
      ctx.fillStyle = "#101626";
      ctx.fill();
      ctx.strokeStyle = "rgba(82, 123, 255, 0.7)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#F5F7FF";
      ctx.font = "600 10px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("MKS", cx, cy);

      // Orbital nodes
      positions.forEach((p, idx) => {
        const pulse = 0.5 + 0.5 * Math.sin(time * 0.002 + idx);
        const isBlue = idx % 2 === 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.node.size + pulse * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = isBlue ? "#527BFF" : "#9875FF";
        ctx.fill();

        if (p.node.label) {
          ctx.fillStyle = "rgba(245, 247, 255, 0.78)";
          ctx.font = "500 10px monospace";
          ctx.textAlign = "left";
          ctx.fillText(p.node.label, p.x + 8, p.y + 3);
        }
      });

      if (!prefersReducedMotion) {
        frameId = window.requestAnimationFrame(draw);
      }
    };

    frameId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive orbital AI systems visualization"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
          active: true,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
      className="h-full w-full"
    />
  );
}

