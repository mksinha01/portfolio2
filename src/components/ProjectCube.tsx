"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Hamster } from "./Hamster";
import styles from "./Cube.module.css";

const sides = [
  ["VISION", "Drishti AI", "smart-goggles", "#ffcf48"],
  ["AVATAR", "AI Avatar Counsellor", "ai-avatar-counsellor", "#ffa3c8"],
  ["SEARCH", "Find Missing People", "find-missing-people", "#9fe7c9"],
  ["VOICE", "AI Voice Sales Bot", "livekit-voice-agent", "#9ddaff"],
];

export function ProjectCube({ open }: { open: (slug: string) => void }) {
  const [turn, setTurn] = useState(0);
  const start = useRef(0);
  const [drag, setDrag] = useState<number | null>(null);
  const index = (turn % 4 + 4) % 4;
  const [, title, slug] = sides[index];

  return <div className={styles.gallery} role="group" aria-label="Featured projects"
    onKeyDown={e=>{
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        setTurn(t=>t+(e.key==="ArrowRight"?1:-1));
      }
    }}>
    <div className="font-hand text-2xl font-bold -rotate-3">Drag to explore my projects ↝</div>
    <div className={styles.stage} aria-hidden="true"
      onPointerDown={e=>{
        if (!e.isPrimary || e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current=e.clientX;
        setDrag(0);
      }}
      onPointerMove={e=>{
        if(e.currentTarget.hasPointerCapture(e.pointerId)) setDrag(e.clientX-start.current);
      }}
      onLostPointerCapture={()=>setDrag(null)}
      onPointerUp={e=>{
        if(!e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const delta=e.clientX-start.current;
        if(Math.abs(delta)>24) setTurn(t=>t-Math.sign(delta));
        else if(Math.abs(delta)<6) open(slug);
        setDrag(null);
      }}>
      <div className={styles.cube} style={{
        transform:`rotateX(-17deg) rotateY(${-25-turn*90+Math.max(-90,Math.min(90,(drag??0)*.55))}deg)`,
        transition:drag===null?undefined:"none"
      }}>
        {sides.map(([label,,,color],i)=><div key={label} className={styles.face}
          style={{background:color,transform:`rotateY(${90*i}deg) translateZ(var(--half))`}}>
          <svg viewBox="0 0 160 160">
            <text x="11" y="19" fontSize="10">MKS / 0{i+1}</text>
            <path d="M124 15h25M136 9v12M12 65h16M20 57v16" stroke="#191724" strokeWidth="3"/>
            <g transform="translate(80 74)"><Hamster gear={label}/></g>
            <text x="80" y="146" textAnchor="middle" fontSize="15" letterSpacing="3">{label}</text>
          </svg>
        </div>)}
        <div className={styles.lid}>MKS.</div>
      </div>
    </div>
    <div className="flex items-center justify-center gap-3">
      <button aria-label="Previous project" onClick={()=>setTurn(t=>t-1)}><ArrowLeft size={18}/></button>
      <button aria-live="polite" onClick={()=>open(slug)}>{title}<ArrowUpRight size={16}/></button>
      <button aria-label="Next project" onClick={()=>setTurn(t=>t+1)}><ArrowRight size={18}/></button>
    </div>
  </div>;
}
