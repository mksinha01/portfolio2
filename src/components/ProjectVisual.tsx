"use client";

import { ArrowRight, MailCheck, MessageSquareText, Workflow } from "lucide-react";
import React from "react";
import Image from "next/image";
import { ProjectItem } from "@/data/projects";

interface ProjectVisualProps {
  project: ProjectItem;
  compact?: boolean;
}

export function ProjectVisual({ project, compact = false }: ProjectVisualProps) {
  if (project.visualVariant === "resolveloop-ai") {
    return (
      <div
        role="img"
        aria-label="Feedback enters AI triage and the customer receives a resolution email after staff review"
        className="flex h-full items-center justify-center gap-2 bg-[#152039] px-2 text-white"
        style={{ backgroundImage: "radial-gradient(#ffffff24 1px, transparent 1px)", backgroundSize: "16px 16px" }}
      >
        {[
          { label: "Feedback", Icon: MessageSquareText, color: "bg-[#BAE6FD]" },
          { label: "AI triage", Icon: Workflow, color: "bg-[#F6C846]" },
          { label: "Resolved", Icon: MailCheck, color: "bg-[#B5E5CF]" },
        ].map(({ label, Icon, color }, index) => (
          <React.Fragment key={label}>
            {index > 0 && <ArrowRight className="mb-6 w-4 shrink" />}
            <div className="flex flex-col items-center gap-3 font-mono text-[10px] font-bold">
              <span className={`rounded-xl border-2 border-black p-3 text-[#141414] shadow-[3px_4px_0_#070d19] ${color}`}>
                <Icon size={compact ? 22 : 28} />
              </span>
              {label}
            </div>
          </React.Fragment>
        ))}
      </div>
    );
  }

  if (project.imagePath) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#F3F0E8]">
        <Image
          src={project.imagePath}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
          <span
            className={`pointer-events-none absolute right-2.5 bottom-2 rounded border border-[#141414] px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#141414] ${project.isRealPhoto ? "bg-[#B5E5CF]/95" : "bg-[#FAF9F6]/90"
              }`}
          >
            {project.isRealPhoto ? "Real Prototype" : "Concept Visual"}
          </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#FAF9F6] p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(20,20,20,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,20,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div
        className={`relative z-10 flex w-full max-w-[300px] items-center justify-between gap-2 rounded-xl border-[1.5px] border-[#141414] bg-white px-4 py-3 shadow-[3px_3px_0_#141414] ${compact ? "text-[11px]" : "text-xs"
          }`}
      >
        <div className="min-w-0">
          <span className="font-mono text-[10px] font-bold text-[#2563EB]">
            #{project.number}
          </span>
          <p className="truncate font-[family-name:var(--font-display)] font-bold text-[#141414]">
            {project.title.split("–")[0].trim()}
          </p>
        </div>
        <span className="shrink-0 rounded border border-[#141414] bg-[#F6C846] px-2 py-0.5 font-mono text-[10px] font-bold text-[#141414]">
          {project.stack[0]}
        </span>
      </div>

      <span className="pointer-events-none absolute right-2.5 bottom-2 rounded border border-[#141414]/25 bg-white px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#52525B]">
        Project Blueprint
      </span>
    </div>
  );
}
