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
    id: "genai-agents",
    title: "Gen AI & Agents",
    subtitle: "LLM orchestration, retrieval pipelines, tool-calling agents & vector stores",
    accent: "blue",
    skills: [
      { name: "LangChain", relatedProjects: ["ai-avatar-counsellor", "livekit-voice-agent", "ai-class-test-checker"] },
      { name: "LlamaIndex", relatedProjects: ["ai-class-test-checker"] },
      { name: "RAG", relatedProjects: ["ai-class-test-checker"] },
      { name: "Tool-Calling Agents", relatedProjects: ["ai-avatar-counsellor", "livekit-voice-agent", "ai-class-test-checker"] },
      { name: "Agno", relatedProjects: ["ai-class-test-checker"] },
      { name: "OpenAI / Gemini / Groq APIs", relatedProjects: ["smart-goggles", "livekit-voice-agent", "ai-youtube-shorts", "ai-class-test-checker", "resolveloop-ai"] },
      { name: "Hugging Face", relatedProjects: ["find-missing-people", "ai-class-test-checker"] },
      { name: "ChromaDB / Vector DB", relatedProjects: ["ai-class-test-checker", "find-missing-people"] },
    ],
  },
  {
    id: "voice-ai",
    title: "Voice AI & Real-Time RTC",
    subtitle: "Full-duplex WebRTC audio, STT, VAD & neural speech synthesis",
    accent: "violet",
    skills: [
      { name: "LiveKit", relatedProjects: ["smart-goggles", "ai-avatar-counsellor", "livekit-voice-agent"] },
      { name: "Pipecat", relatedProjects: ["ai-avatar-counsellor", "livekit-voice-agent"] },
      { name: "ElevenLabs", relatedProjects: ["livekit-voice-agent", "ai-youtube-shorts"] },
      { name: "WebRTC", relatedProjects: ["ai-avatar-counsellor", "livekit-voice-agent"] },
      { name: "Speech Recognition & TTS", relatedProjects: ["smart-goggles", "livekit-voice-agent"] },
      { name: "Deepgram & Cartesia", relatedProjects: ["livekit-voice-agent"] },
      { name: "Beyond Presence", relatedProjects: ["ai-avatar-counsellor"] },
      { name: "Silero VAD", relatedProjects: ["smart-goggles", "livekit-voice-agent"] },
    ],
  },
  {
    id: "ml-programming",
    title: "ML & Programming",
    subtitle: "Core languages, deep learning frameworks & embedded hardware",
    accent: "blue",
    skills: [
      { name: "Python", relatedProjects: ["smart-goggles", "find-missing-people", "livekit-voice-agent", "ai-class-test-checker", "traceflow-ai"] },
      { name: "C / C++", relatedProjects: ["line-following-robot", "smart-goggles"] },
      { name: "PyTorch", relatedProjects: ["find-missing-people", "smart-goggles"] },
      { name: "TensorFlow / TFLite", relatedProjects: ["smart-goggles"] },
      { name: "Scikit-learn", relatedProjects: ["traceflow-ai"] },
      { name: "OpenCV", relatedProjects: ["smart-goggles", "ai-avatar-counsellor", "find-missing-people"] },
      { name: "Pandas & NumPy", relatedProjects: ["traceflow-ai", "find-missing-people"] },
      { name: "Arduino", relatedProjects: ["line-following-robot"] },
      { name: "Raspberry Pi", relatedProjects: ["smart-goggles"] },
    ],
  },
  {
    id: "automation-devops",
    title: "Automation & DevOps",
    subtitle: "Workflow orchestration, containers, APIs & cloud platforms",
    accent: "violet",
    skills: [
      { name: "n8n", relatedProjects: ["ai-avatar-counsellor", "ai-class-test-checker", "resolveloop-ai"] },
      { name: "Docker", relatedProjects: ["livekit-voice-agent", "find-missing-people"] },
      { name: "REST APIs", relatedProjects: ["find-missing-people", "livekit-voice-agent", "ai-youtube-shorts", "resolveloop-ai"] },
      { name: "Slack API", relatedProjects: ["ai-class-test-checker"] },
      { name: "Instagram Graph API", relatedProjects: ["ai-youtube-shorts"] },
      { name: "Git / GitHub", relatedProjects: ["smart-goggles", "ai-avatar-counsellor", "find-missing-people", "livekit-voice-agent", "resolveloop-ai"] },
      { name: "Azure", relatedProjects: ["livekit-voice-agent"] },
      { name: "GCP", relatedProjects: ["find-missing-people", "smart-goggles"] },
    ],
  },
  {
    id: "vision-biometrics",
    title: "Computer Vision & Graph ML",
    subtitle: "Object detection, facial embeddings, tracking & AML graph analytics",
    accent: "blue",
    skills: [
      { name: "YOLOv8 / YOLOv8n", relatedProjects: ["smart-goggles"] },
      { name: "ArcFace & SCRFD", relatedProjects: ["find-missing-people"] },
      { name: "ByteTrack", relatedProjects: ["find-missing-people"] },
      { name: "FAISS & Pinecone", relatedProjects: ["find-missing-people"] },
      { name: "OCR", relatedProjects: ["smart-goggles"] },
      { name: "NetworkX & Isolation Forest", relatedProjects: ["traceflow-ai"] },
    ],
  },
  {
    id: "fullstack-mobile",
    title: "Full-Stack & Mobile",
    subtitle: "Production APIs, web dashboards, mobile clients & data stores",
    accent: "violet",
    skills: [
      { name: "FastAPI", relatedProjects: ["find-missing-people", "livekit-voice-agent"] },
      { name: "React & Vite", relatedProjects: ["ai-avatar-counsellor", "find-missing-people"] },
      { name: "TypeScript", relatedProjects: ["ai-avatar-counsellor"] },
      { name: "PostgreSQL", relatedProjects: ["find-missing-people", "resolveloop-ai"] },
      { name: "Redis", relatedProjects: ["find-missing-people"] },
      { name: "Kotlin (Android)", relatedProjects: ["smart-goggles", "find-missing-people"] },
      { name: "Firebase Auth", relatedProjects: ["ai-avatar-counsellor", "find-missing-people"] },
    ],
  },
];
