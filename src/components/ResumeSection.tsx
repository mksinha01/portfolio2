"use client";

import React, { useEffect, useState } from "react";
import { Download, ExternalLink, Eye, FileText, X } from "lucide-react";
import { profileData } from "@/data/profile";

export function ResumeSection() {
  const [viewerOpen, setViewerOpen] = useState(false);

  useEffect(() => {
    if (!viewerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setViewerOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [viewerOpen]);

  return (
    <section id="resume" className="relative py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="rounded-2xl border-[2px] border-[#141414] bg-[#F6C846] p-7 text-[#141414] shadow-[6px_6px_0_#141414] sm:p-10">
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#141414] bg-white px-3.5 py-1 font-mono text-xs font-bold">
                <FileText className="h-3.5 w-3.5 text-[#2563EB]" />
                CURRICULUM VITAE // PDF
              </div>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
                Want to know more about my technical journey?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#27272A] sm:text-base">
                Download or preview my resume covering B.Tech (Honors) at CSVTU UTD Bhilai,
                Generative AI &amp; robotics projects, and Nextronix Robotics Club leadership.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={profileData.resumePdfUrl}
                download={profileData.resumeFileName}
                className="crayon-btn inline-flex items-center gap-2 rounded-lg bg-[#141414] px-6 py-3.5 font-mono text-xs font-bold tracking-wider text-white"
              >
                <Download className="h-4 w-4 text-[#F6C846]" />
                DOWNLOAD RESUME
              </a>

              <button
                type="button"
                onClick={() => setViewerOpen(true)}
                className="crayon-btn inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 font-mono text-xs font-bold tracking-wider text-[#141414] cursor-pointer"
              >
                <Eye className="h-4 w-4 text-[#2563EB]" />
                VIEW RESUME
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Embedded PDF Modal Viewer */}
      {viewerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Preview"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setViewerOpen(false)}
            className="absolute inset-0 bg-[#141414]/65 backdrop-blur-sm"
          />
          <div className="relative z-10 flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border-[2px] border-[#141414] bg-white shadow-[8px_8px_0_#141414]">
            <div className="flex items-center justify-between gap-4 border-b-[1.5px] border-[#141414] bg-[#F6C846] px-6 py-3.5 text-[#141414]">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4" />
                <span className="font-mono text-xs font-bold sm:text-sm">
                  {profileData.resumeFileName}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={profileData.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="crayon-btn inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#141414]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Tab
                </a>
                <a
                  href={profileData.resumePdfUrl}
                  download={profileData.resumeFileName}
                  className="crayon-btn inline-flex items-center gap-1.5 rounded-lg bg-[#141414] px-3 py-1.5 font-mono text-xs font-bold text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setViewerOpen(false)}
                  aria-label="Close resume preview"
                  className="crayon-btn inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#141414] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <iframe
              src={profileData.resumePdfUrl}
              title="Manoj Kumar Sinha Resume PDF"
              className="h-full w-full bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
}
