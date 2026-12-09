import fs from "node:fs";
import path from "node:path";

const outputPath = path.join(process.cwd(), "public", "Manoj_Kumar_Sinha_Resume.pdf");

function escapePdfText(text) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

const lines = [
  { text: "MANOJ KUMAR SINHA", size: 17, bold: true, gap: 20 },
  { text: "Gen AI & Agentic AI Developer  |  Voice Agents  |  LLM Automation", size: 10, bold: false, gap: 14 },
  { text: "+91-6267835219  |  mksinha77756@gmail.com  |  linkedin.com/in/mksinnha  |  github.com/mksinha01", size: 8.5, bold: false, gap: 18 },

  { text: "PROFESSIONAL SUMMARY", size: 10.5, bold: true, gap: 13 },
  { text: "B.Tech CSE (Data Science) student building production-style Gen AI and computer vision products:", size: 9, bold: false, gap: 11 },
  { text: "real-time voice agents, RAG-based AI agents, and face-recognition/object-detection systems.", size: 9, bold: false, gap: 11 },
  { text: "Research fellow at IIT Ropar, former research intern at NIT Raipur, and President of Nextronix.", size: 9, bold: false, gap: 17 },

  { text: "EDUCATION", size: 10.5, bold: true, gap: 13 },
  { text: "B.Tech (Hons.) CSE - Data Science, UTD, CSVTU Bhilai  |  CGPA: 7.86 (5th sem)   (2024 - 2028)", size: 9, bold: true, gap: 17 },

  { text: "EXPERIENCE", size: 10.5, bold: true, gap: 13 },
  { text: "Summer Research Fellow - Vicharanashala Lab, IIT Ropar  (Aug - Sep 2026)", size: 9, bold: true, gap: 11 },
  { text: "- Selected for IIT Ropar Summership 2026; pursuing Applied AI & MERN stack + open-source work.", size: 8.8, bold: false, gap: 14 },
  { text: "Research Intern - THINK Lab, NIT Raipur  (Jul 2026)", size: 9, bold: true, gap: 11 },
  { text: "- Built an open-source bioastronautics dataset (Python, GitHub) on simulated-microgravity research.", size: 8.8, bold: false, gap: 11 },
  { text: "- Designed n8n workflows integrating OpenAlex, Europe PMC & Groq (Llama-3.3-70B) APIs.", size: 8.8, bold: false, gap: 17 },

  { text: "PROJECTS", size: 10.5, bold: true, gap: 13 },
  { text: "AI Avatar Counsellor for Students - LangChain, Pipecat, OpenCV  (2025 - 2026)", size: 9, bold: true, gap: 11 },
  { text: "- Real-time AI voice avatar for student guidance using Pipecat pipelines & LangChain memory.", size: 8.8, bold: false, gap: 13 },
  { text: "Drishti AI - Blind Vision Assistant / Smart Goggles - Python, RPi, YOLOv8, OpenCV, OCR, TTS", size: 9, bold: true, gap: 11 },
  { text: "- Wearable vision assistant combining object detection, OCR, and spoken audio feedback.", size: 8.8, bold: false, gap: 13 },
  { text: "Find Missing People - AI-Powered Detection System - Python, OpenCV, ArcFace, FastAPI, React, PostgreSQL, Pinecone", size: 9, bold: true, gap: 11 },
  { text: "- Matches reported identities against CCTV streams with facial embeddings & last-seen alerts.", size: 8.8, bold: false, gap: 13 },
  { text: "RAG-Based AI Agent for Automated Test Evaluation - LangChain, Python, RAG, Vector DB, LLMs", size: 9, bold: true, gap: 11 },
  { text: "- Evaluates student answers against reference materials using semantic retrieval & LLM feedback.", size: 8.8, bold: false, gap: 13 },
  { text: "LiveKit Voice Agent - LiveKit, Pipecat, ElevenLabs, Docker, WebRTC  (2025)", size: 9, bold: true, gap: 11 },
  { text: "- Real-time WebRTC voice AI agent containerized with Docker for concurrent voice sessions.", size: 8.8, bold: false, gap: 17 },

  { text: "TECHNICAL SKILLS", size: 10.5, bold: true, gap: 13 },
  { text: "Gen AI & Agents: LangChain, LlamaIndex, RAG, Tool-Calling Agents, Agno, OpenAI/Gemini/Groq, HF, ChromaDB", size: 8.8, bold: false, gap: 11 },
  { text: "Voice AI: LiveKit, Pipecat, ElevenLabs, WebRTC, Whisper, Speech Recognition & TTS", size: 8.8, bold: false, gap: 11 },
  { text: "Automation & DevOps: n8n, Docker, REST APIs, Slack/Instagram APIs, Git/GitHub, Azure, GCP", size: 8.8, bold: false, gap: 11 },
  { text: "ML & Programming: Python, C/C++, PyTorch, TensorFlow, Scikit-learn, OpenCV, Pandas, NumPy, Arduino, RPi", size: 8.8, bold: false, gap: 17 },

  { text: "LEADERSHIP & HACKATHONS", size: 10.5, bold: true, gap: 13 },
  { text: "- Leadership: President, Nextronix Robotics Club (2025-Present), 100+ students; Core Member, Programmers' Paradise.", size: 8.8, bold: false, gap: 11 },
  { text: "- Hackathons: 5+ finalist; 7th at Lenovo LEAP Hackathon (Find Missing People); TraceFlow AI at CodeNicely (Aug 2026).", size: 8.8, bold: false, gap: 11 },
];

let streamOps = ["BT"];
let y = 762;

for (const item of lines) {
  const font = item.bold ? "/F2" : "/F1";
  streamOps.push(`${font} ${item.size} Tf`);
  streamOps.push(`1 0 0 1 46 ${y} Tm`);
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
console.log(`Updated resume PDF at ${outputPath} (${Buffer.byteLength(pdf, "utf8")} bytes)`);
