"use client";

import React, { useEffect, useState } from "react";
import { Eye } from "lucide-react";

const SESSION_KEY = "mks-portfolio-visited";
let sharedPromise: Promise<number | null> | null = null;

function fetchVisitorCountOnce(): Promise<number | null> {
  if (sharedPromise) return sharedPromise;

  sharedPromise = (async () => {
    try {
      const alreadyVisited = window.sessionStorage.getItem(SESSION_KEY) === "1";
      const res = await fetch("/api/visitors", {
        method: alreadyVisited ? "GET" : "POST",
        cache: "no-store",
      });
      if (!res.ok) return null;
      const data = (await res.json()) as { count?: number };
      if (!alreadyVisited) {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      }
      return typeof data.count === "number" ? data.count : null;
    } catch {
      return null;
    }
  })();

  return sharedPromise;
}

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetchVisitorCountOnce().then((val) => {
      if (active && val !== null) {
        setCount(val);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const formatted = count !== null ? String(count).padStart(4, "0") : "----";

  return (
    <div
      title="Portfolio visitor count"
      className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[#141414] bg-[#F6C846] px-3 py-1.5 font-mono text-xs font-bold text-[#141414] shadow-[2px_2px_0_#141414]"
    >
      <Eye className="h-3.5 w-3.5 text-[#141414]" />
      <span>VISITORS:</span>
      <span className="rounded bg-white px-1.5 py-0.5 text-[#141414]">{formatted}</span>
    </div>
  );
}
