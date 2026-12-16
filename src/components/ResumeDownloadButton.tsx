"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Download, X } from "lucide-react";
import { profileData } from "@/data/profile";
import { Hamster } from "./Hamster";
import styles from "./Bookshop.module.css";

const variants = {
  icon: "h-9 w-9 justify-center rounded-full bg-[#15803d] text-white",
  hero: "bg-[var(--bg-secondary)] px-5 py-3 text-[var(--text-primary)]",
  resume: "rounded-lg bg-[#141414] px-6 py-3.5 text-white",
  preview: "rounded-lg bg-[#141414] px-3 py-1.5 text-white",
};

export function ResumeDownloadButton({variant="hero",label="RESUME PDF"}: {
  variant?: keyof typeof variants;
  label?: string;
}) {
  const [play, setPlay] = useState(0);

  useEffect(()=>{
    if(!play) return;
    const close = () => setPlay(0);
    const timer = window.setTimeout(close, 5900);
    function escape(e: KeyboardEvent) {
      if(e.key==="Escape") {
        e.stopPropagation();
        close();
      }
    }
    window.addEventListener("keydown",escape,true);
    return ()=>{
      window.clearTimeout(timer);
      window.removeEventListener("keydown",escape,true);
    };
  },[play]);

  return <>
    <a href={profileData.resumePdfUrl} download={profileData.resumeFileName}
      onClick={()=>setPlay(n=>n+1)}
      aria-label={variant==="icon"?"Download Resume PDF":undefined}
      title="Download Resume PDF"
      className={`crayon-btn inline-flex items-center gap-2 font-mono text-xs font-bold tracking-wider ${variants[variant]}`}>
      <Download size={16}/>{variant!=="icon" && label}
    </a>
    {play>0 && createPortal(<div key={play} className={styles.shop}>
      <button onClick={()=>setPlay(0)} aria-label="Dismiss animation"><X size={19}/></button>
      <Bookshop/>
      <p role="status">Résumé PDF requested · Check your downloads</p>
    </div>,document.body)}
  </>;
}

function Copy() {
  return <g>
    <rect x="-23" y="-30" width="46" height="60" rx="3" fill="#fffefa"/>
    <text y="-15" fontSize="10">MKS.</text>
    <path stroke="#2563eb" d="M-15 -9h30"/>
    <path d="M-15 -2h24M-15 5h30M-15 12h20M-15 19h27" strokeWidth="2"/>
  </g>;
}

function Bookshop(){
  return <svg viewBox="0 0 500 240" aria-label="A hamster fetches Manoj’s résumé from a bookstore shelf, prints it and hands you a copy." role="img">
    <g stroke="#251829" strokeWidth="3" strokeLinejoin="round">
      <path fill="#ffc887" d="M0 192h500v50H0z"/>
      <path stroke="#dc935f" d="M0 207h500M0 226h500M90 207v19M379 226v14M194 193v14"/>
      <rect x="17" y="43" width="129" height="163" rx="4" fill="#ae6747"/>
      <rect x="25" y="55" width="113" height="141" fill="#643f39"/>
      {[117,195].map(y=><g key={y}>
        {["#ff768a","#ffc944","#b5e5cf","#648aff","#fc9965","#ffa5bd","#ffd248"].map((c,i)=>
          y===117 && i>=4 ? null : <g key={c} transform={`translate(${28+i*15} ${y})`}>
            <rect y={-45-i%3*6} width="15" height={45+i%3*6} rx="2" fill={c}/>
            <path d="M4 -12h7M4 -18h7" strokeWidth="2"/>
          </g>)}
      </g>)}
      <rect x="19" y="117" width="125" height="8" fill="#efaa76"/>
      <rect x="12" y="13" width="139" height="35" rx="7" fill="#ffcf48"/>
      <text x="82" y="36" fontSize="17">BOOKSTORE</text>
      <path d="M179 0v28m-24 17q24-39 48 0z" fill="#ff8250"/>
      <path d="M171 49q8 17 16 0" fill="#ffcf48"/>
      <rect x="363" y="165" width="123" height="45" rx="5" fill="#b07a58"/>
      <rect x="355" y="157" width="138" height="11" rx="3" fill="#ffbe86"/>
      <rect x="381" y="84" width="85" height="29" fill="#33405f"/>
      <g className={styles.runner}>
        <ellipse cy="49" rx="42" ry="6" fill="#85432655" stroke="none"/>
        <g className={styles.hop}><Hamster/></g>
      </g>
      <g className={styles.original}><Copy/></g>
      <g className={styles.printer}>
        <rect x="367" y="99" width="113" height="58" rx="11" fill="#7395ff"/>
        <path d="M379 111h33" strokeWidth="5"/>
        <circle cx="465" cy="113" r="5" fill="#74ffad"/>
        <rect x="378" y="128" width="91" height="20" rx="5" fill="#25263e"/>
      </g>
      <g className={styles.copy}>
        <Copy/>
        <g fill="#ffc499" className={styles.paws}>
          <ellipse cx="-23" cy="8" rx="6" ry="8"/>
          <ellipse cx="23" cy="8" rx="6" ry="8"/>
        </g>
      </g>
      <g className={styles.spark} fill="#ffce32">
        <path d="M170 77l7 18 17 6-17 6-7 18-6-18-17-6 17-6ZM327 45l6 16 16 6-16 6-6 16-6-16-16-6 16-6Z"/>
        <text x="257" y="37" fontSize="17">For you!</text>
      </g>
    </g>
  </svg>;
}
