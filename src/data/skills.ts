export interface SkillItem {
  name: string;
  /** Slugs of projects in `projects.ts` where this skill is applied */
  relatedProjects: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: "blue" | "violet";
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "voice-ai",
    title: "Voice AI & Real-Time RTC",
    subtitle: "Full-duplex WebRTC audio, VAD, STT & neural speech synthesis",
    accent: "violet",
    skills: [
      { name: "LiveKit", relatedProjects: ["smart-goggles", "ai-avatar-counsellor", "livekit-voice-agent"] },
      { name: "Deepgram", relatedProjects: ["livekit-voice-agent"] },
      { name: "Cartesia", relatedProjects: ["livekit-voice-agent"] },
      { name: "Edge TTS", relatedProjects: ["livekit-voice-agent"] },
      { name: "Silero VAD", relatedProjects: ["smart-goggles", "livekit-voice-agent"] },
      { name: "Beyond Presence", relatedProjects: ["ai-avatar-counsellor"] },
      { name: "Sarvam AI", relatedProjects: ["smart-goggles"] },
    ],
  },
  {
    id: "genai-agents",
    title: "Gen AI & Agents",
    subtitle: "LLM orchestration, retrieval pipelines & structured extraction",
    accent: "blue",
    skills: [
      { name: "LangChain", relatedProjects: ["livekit-voice-agent", "ai-class-test-checker"] },
      { name: "RAG", relatedProjects: ["ai-class-test-checker"] },
      { name: "Google Gemini 2.0", relatedProjects: ["livekit-voice-agent", "smart-goggles"] },
      { name: "Groq / OpenAI APIs", relatedProjects: ["smart-goggles", "ai-youtube-shorts", "ai-class-test-checker"] },
      { name: "Vector Database", relatedProjects: ["ai-class-test-checker", "find-missing-people"] },
      { name: "Prompt Engineering", relatedProjects: ["livekit-voice-agent", "ai-class-test-checker", "ai-youtube-shorts"] },
    ],
  },
  {
    id: "ml-vision",
    title: "Computer Vision & ML",
    subtitle: "On-device detection, face embeddings, tracking & anomaly graphs",
    accent: "blue",
    skills: [
      { name: "TensorFlow Lite", relatedProjects: ["smart-goggles"] },
      { name: "YOLOv8n", relatedProjects: ["smart-goggles"] },
      { name: "SCRFD & ArcFace", relatedProjects: ["find-missing-people"] },
      { name: "ByteTrack", relatedProjects: ["find-missing-people"] },
      { name: "FAISS", relatedProjects: ["find-missing-people"] },
      { name: "OpenCV", relatedProjects: ["find-missing-people"] },
      { name: "ONNX Runtime", relatedProjects: ["find-missing-people"] },
      { name: "NetworkX & Isolation Forest", relatedProjects: ["traceflow-ai"] },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core languages across AI backends, mobile & web",
    accent: "violet",
    skills: [
      { name: "Python", relatedProjects: ["smart-goggles", "find-missing-people", "livekit-voice-agent", "traceflow-ai"] },
      { name: "TypeScript", relatedProjects: ["ai-avatar-counsellor"] },
      { name: "Kotlin (Android)", relatedProjects: ["smart-goggles", "find-missing-people"] },
      { name: "C / C++", relatedProjects: ["line-following-robot", "smart-goggles"] },
      { name: "JavaScript", relatedProjects: ["find-missing-people"] },
    ],
  },
  {
    id: "backend-frontend",
    title: "Full-Stack & Data",
    subtitle: "APIs, modern web apps, relational & caching databases",
    accent: "blue",
    skills: [
      { name: "FastAPI", relatedProjects: ["find-missing-people", "livekit-voice-agent"] },
      { name: "React & Vite", relatedProjects: ["ai-avatar-counsellor", "find-missing-people"] },
      { name: "Tailwind & shadcn/ui", relatedProjects: ["ai-avatar-counsellor"] },
      { name: "PostgreSQL", relatedProjects: ["find-missing-people"] },
      { name: "Redis", relatedProjects: ["find-missing-people"] },
      { name: "Firebase Auth", relatedProjects: ["ai-avatar-counsellor", "find-missing-people"] },
    ],
  },
  {
    id: "automation-devops",
    title: "Automation & DevOps",
    subtitle: "Workflow orchestration, containers & API pipelines",
    accent: "violet",
    skills: [
      { name: "n8n", relatedProjects: ["ai-avatar-counsellor", "ai-class-test-checker"] },
      { name: "Docker", relatedProjects: ["livekit-voice-agent", "find-missing-people"] },
      { name: "REST APIs", relatedProjects: ["find-missing-people", "livekit-voice-agent", "ai-youtube-shorts"] },
      { name: "Git / GitHub", relatedProjects: ["smart-goggles", "ai-avatar-counsellor", "find-missing-people", "livekit-voice-agent"] },
    ],
  },
  {
    id: "hardware-robotics",
    title: "Hardware & Embedded",
    subtitle: "Microcontrollers, edge camera streaming & sensor actuation",
    accent: "blue",
    skills: [
      { name: "ESP32-CAM", relatedProjects: ["smart-goggles"] },
      { name: "Arduino", relatedProjects: ["line-following-robot"] },
      { name: "Embedded C & Sensors", relatedProjects: ["line-following-robot", "smart-goggles"] },
    ],
  },
  {
    id: "data-science",
    title: "Data Science & Analysis",
    subtitle: "Numerical arrays, tabular pipelines & classic ML",
    accent: "violet",
    skills: [
      { name: "Scikit-learn", relatedProjects: ["traceflow-ai"] },
      { name: "Pandas & NumPy", relatedProjects: ["traceflow-ai", "find-missing-people"] },
      { name: "InsightFace", relatedProjects: ["find-missing-people"] },
      { name: "OCR", relatedProjects: ["smart-goggles"] },
    ],
  },
];
