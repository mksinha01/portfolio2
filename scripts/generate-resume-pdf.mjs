import fs from "node:fs";
import path from "node:path";

/**
 * Generates a valid, clean 1-page PDF resume at public/Manoj_Kumar_Sinha_Resume.pdf
 * using only verified profile details. Replace public/Manoj_Kumar_Sinha_Resume.pdf
 * with your own exported PDF whenever ready.
 */

const outputPath = path.join(process.cwd(), "public", "Manoj_Kumar_Sinha_Resume.pdf");

function escapePdfText(text) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

const lines = [
  { text: "MANOJ KUMAR SINHA", size: 18, bold: true, gap: 22 },
  { text: "Generative AI Developer  |  AI Agents  |  Voice AI  |  Robotics", size: 10.5, bold: false, gap: 16 },
  { text: "India  |  mksinha77756@gmail.com  |  manoj.300012824032@csvtu.ac.in", size: 9, bold: false, gap: 13 },
  { text: "GitHub: github.com/mksinha01   |   LinkedIn: linkedin.com/in/mksinnha", size: 9, bold: false, gap: 22 },

  { text: "PROFESSIONAL SUMMARY", size: 11, bold: true, gap: 15 },
  { text: "B.Tech (Honors) student at CSVTU UTD, Bhilai and President of Nextronix Robotics Club.", size: 9.5, bold: false, gap: 13 },
  { text: "Focused on building intelligent AI systems connecting Large Language Models, autonomous agents,", size: 9.5, bold: false, gap: 13 },
  { text: "real-time voice interfaces, computer vision, and embedded robotics hardware.", size: 9.5, bold: false, gap: 20 },

  { text: "EDUCATION", size: 11, bold: true, gap: 15 },
  { text: "B.Tech (Honors) - University Teaching Department (UTD), CSVTU, Bhilai", size: 9.5, bold: true, gap: 13 },
  { text: "Latest Reported CGPA: 7.86  (Confirm against official transcript)", size: 9.5, bold: false, gap: 20 },

  { text: "LEADERSHIP & ORGANIZATIONAL EXPERIENCE", size: 11, bold: true, gap: 15 },
  { text: "President - Nextronix Robotics Club, CSVTU UTD, Bhilai", size: 9.5, bold: true, gap: 13 },
  { text: "- Leading the student robotics and IoT community and coordinating technical initiatives.", size: 9.5, bold: false, gap: 12 },
  { text: "- Organized Arduino Basics Workshop, RC Car Racing, Robo Hurdle, RoboWar, and hackathons.", size: 9.5, bold: false, gap: 12 },
  { text: "- Planned KAUSHALYA 2.0 robotics festival events including Robo Sumo, Robo Soccer, Robo Hurdle.", size: 9.5, bold: false, gap: 20 },

  { text: "TECHNICAL SKILLS", size: 11, bold: true, gap: 15 },
  { text: "Programming: Python, JavaScript, HTML, CSS, Embedded C", size: 9.5, bold: false, gap: 12 },
  { text: "Generative AI: LLMs, LangChain, LangGraph, RAG, AI Agents, Prompt Engineering", size: 9.5, bold: false, gap: 12 },
  { text: "AI/ML & Vision: Machine Learning, Deep Learning, NLP, Computer Vision, YOLO, OpenCV, ArcFace", size: 9.5, bold: false, gap: 12 },
  { text: "Voice AI: Whisper, Speech-to-Text, Text-to-Speech, Real-Time Voice Assistants", size: 9.5, bold: false, gap: 12 },
  { text: "Backend & Tools: FastAPI, REST APIs, PostgreSQL, Redis, Docker, Ollama, Git, GitHub, n8n, Make.com", size: 9.5, bold: false, gap: 12 },
  { text: "Robotics & Hardware: Raspberry Pi, Arduino, ESP32, Embedded Systems, Sensors & Actuators", size: 9.5, bold: false, gap: 20 },

  { text: "SELECTED PROJECTS", size: 11, bold: true, gap: 15 },
  { text: "1. Smart Goggles - Blind Vision Assistant (Python, Raspberry Pi, YOLOv5/v8, OpenCV, OCR, TTS)", size: 9.5, bold: true, gap: 12 },
  { text: "   Assistive computer vision hardware providing real-time scene & text audio feedback.", size: 9.5, bold: false, gap: 14 },
  { text: "2. MH2 / Vecna - AI Desktop Assistant (Python, Whisper, Ollama, Gemini, LLaVA, TTS)", size: 9.5, bold: true, gap: 12 },
  { text: "   Wake-word activated multimodal voice assistant combining speech recognition and local/cloud LLMs.", size: 9.5, bold: false, gap: 14 },
  { text: "3. Find Missing People - AI Surveillance Concept (FastAPI, React, PostgreSQL, OpenCV, ArcFace, Redis)", size: 9.5, bold: true, gap: 12 },
  { text: "   Proposed face-embedding search pipeline matching missing-person queries against CCTV streams.", size: 9.5, bold: false, gap: 14 },
  { text: "4. Sarus - AI Lab Assistant Robot (Raspberry Pi 4, Python, Ollama, LLMs)", size: 9.5, bold: true, gap: 12 },
  { text: "   Locally hosted LLM robotics assistant designed for interactive laboratory support.", size: 9.5, bold: false, gap: 14 },
  { text: "5. Additional Builds: Voice-Controlled RPi Robot, AI Class Test Checker (n8n), AI YouTube Shorts", size: 9.5, bold: false, gap: 12 },
  { text: "   Generator (OpenAI API, ElevenLabs), Line-Following Robot (Arduino), RC-Drone Hybrid Concept.", size: 9.5, bold: false, gap: 18 },

  { text: "Note: Placeholder resume generated from portfolio profile data. Replace with latest signed PDF.", size: 8, bold: false, gap: 12 },
];

let streamOps = ["BT"];
let y = 760;

for (const item of lines) {
  const font = item.bold ? "/F2" : "/F1";
  streamOps.push(`${font} ${item.size} Tf`);
  streamOps.push(`1 0 0 1 50 ${y} Tm`);
  streamOps.push(`(${escapePdfText(item.text)}) Tj`);
  y -= item.gap;
}

streamOps.push("ET");
const contentStream = streamOps.join("\n");

const objects = [
  "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
  "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
  "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n",
  "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
  "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
  `6 0 obj\n<< /Length ${Buffer.byteLength(contentStream, "utf8")} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
];

let pdf = "%PDF-1.4\n";
const offsets = [0];

for (const obj of objects) {
  offsets.push(Buffer.byteLength(pdf, "utf8"));
  pdf += obj;
}

const xrefStart = Buffer.byteLength(pdf, "utf8");
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += "0000000000 65535 f \n";
for (let i = 1; i < offsets.length; i++) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}

pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, pdf, "utf8");
console.log(`Generated resume PDF at ${outputPath} (${Buffer.byteLength(pdf, "utf8")} bytes)`);

