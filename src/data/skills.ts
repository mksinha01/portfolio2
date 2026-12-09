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
    subtitle: "LLM orchestration, retrieval pipelines & tool-calling agents",
    accent: "blue",
    skills: [
      { name: "LangChain", relatedProjects: ["ai-avatar-counsellor", "ai-class-test-checker", "mh2-vecna"] },
      { name: "LlamaIndex", relatedProjects: ["ai-class-test-checker"] },
      { name: "RAG", relatedProjects: ["ai-class-test-checker", "sarus-lab-robot", "mh2-vecna"] },
      { name: "Tool-Calling Agents", relatedProjects: ["ai-avatar-counsellor", "mh2-vecna"] },
      { name: "Agno", relatedProjects: ["ai-class-test-checker"] },
      { name: "LangGraph", relatedProjects: ["mh2-vecna", "ai-class-test-checker"] },
      { name: "OpenAI / Gemini / Groq APIs", relatedProjects: ["mh2-vecna", "ai-youtube-shorts", "ai-class-test-checker"] },
      { name: "Hugging Face", relatedProjects: ["ai-class-test-checker", "smart-goggles"] },
      { name: "ChromaDB", relatedProjects: ["ai-class-test-checker"] },
    ],
  },
  {
    id: "voice-ai",
    title: "Voice AI",
    subtitle: "Real-time WebRTC audio pipelines, STT & neural synthesis",
    accent: "violet",
    skills: [
      { name: "LiveKit", relatedProjects: ["livekit-voice-agent"] },
      { name: "Pipecat", relatedProjects: ["livekit-voice-agent", "ai-avatar-counsellor"] },
      { name: "ElevenLabs", relatedProjects: ["livekit-voice-agent", "ai-youtube-shorts"] },
      { name: "WebRTC", relatedProjects: ["livekit-voice-agent", "ai-avatar-counsellor"] },
      { name: "Whisper", relatedProjects: ["mh2-vecna"] },
      { name: "Speech Recognition & TTS", relatedProjects: ["smart-goggles", "mh2-vecna", "voice-controlled-rpi-robot"] },
    ],
  },
  {
    id: "ml-vision",
    title: "ML & Computer Vision",
    subtitle: "Deep learning, object detection, embeddings & anomaly detection",
    accent: "blue",
    skills: [
      { name: "PyTorch", relatedProjects: ["smart-goggles", "find-missing-people"] },
      { name: "TensorFlow", relatedProjects: ["smart-goggles"] },
      { name: "Scikit-learn", relatedProjects: ["traceflow-ai"] },
      { name: "OpenCV", relatedProjects: ["smart-goggles", "find-missing-people", "ai-avatar-counsellor"] },
      { name: "YOLOv8", relatedProjects: ["smart-goggles"] },
      { name: "ArcFace", relatedProjects: ["find-missing-people"] },
      { name: "Pandas & NumPy", relatedProjects: ["traceflow-ai", "find-missing-people"] },
      { name: "NetworkX", relatedProjects: ["traceflow-ai"] },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    subtitle: "Languages for AI services, web apps & embedded systems",
    accent: "violet",
    skills: [
      { name: "Python", relatedProjects: ["smart-goggles", "ai-avatar-counsellor", "find-missing-people", "traceflow-ai", "mh2-vecna"] },
      { name: "C / C++", relatedProjects: ["line-following-robot", "rc-drone-hybrid"] },
      { name: "JavaScript", relatedProjects: ["find-missing-people"] },
      { name: "HTML & CSS", relatedProjects: ["find-missing-people"] },
    ],
  },
  {
    id: "automation-devops",
    title: "Automation & DevOps",
    subtitle: "Workflow orchestration, APIs, containers & cloud platforms",
    accent: "blue",
    skills: [
      { name: "n8n", relatedProjects: ["ai-class-test-checker"] },
      { name: "Docker", relatedProjects: ["livekit-voice-agent", "find-missing-people"] },
      { name: "REST APIs", relatedProjects: ["find-missing-people", "livekit-voice-agent", "ai-youtube-shorts"] },
      { name: "Slack & Instagram APIs", relatedProjects: ["ai-class-test-checker"] },
      { name: "Git / GitHub", relatedProjects: ["smart-goggles", "find-missing-people", "livekit-voice-agent"] },
      { name: "Azure & GCP", relatedProjects: ["livekit-voice-agent"] },
      { name: "Make.com", relatedProjects: ["ai-class-test-checker"] },
    ],
  },
  {
    id: "backend-data",
    title: "Backend & Vector Data",
    subtitle: "FastAPI microservices, relational stores & vector search",
    accent: "violet",
    skills: [
      { name: "FastAPI", relatedProjects: ["find-missing-people"] },
      { name: "React", relatedProjects: ["find-missing-people"] },
      { name: "PostgreSQL", relatedProjects: ["find-missing-people"] },
      { name: "Pinecone", relatedProjects: ["find-missing-people"] },
      { name: "Redis", relatedProjects: ["find-missing-people"] },
    ],
  },
  {
    id: "hardware-robotics",
    title: "Hardware & Robotics",
    subtitle: "Edge AI computers, microcontrollers & sensor actuation",
    accent: "blue",
    skills: [
      { name: "Raspberry Pi", relatedProjects: ["smart-goggles", "sarus-lab-robot", "voice-controlled-rpi-robot"] },
      { name: "Arduino", relatedProjects: ["line-following-robot"] },
      { name: "ESP32", relatedProjects: ["rc-drone-hybrid"] },
      { name: "Embedded Systems", relatedProjects: ["line-following-robot", "rc-drone-hybrid", "smart-goggles"] },
    ],
  },
  {
    id: "local-llm-tools",
    title: "Local AI & Tooling",
    subtitle: "On-device model serving & multimodal desktop integration",
    accent: "violet",
    skills: [
      { name: "Ollama", relatedProjects: ["mh2-vecna", "sarus-lab-robot"] },
      { name: "LLaVA", relatedProjects: ["mh2-vecna"] },
      { name: "OCR", relatedProjects: ["smart-goggles"] },
      { name: "VS Code", relatedProjects: ["mh2-vecna", "livekit-voice-agent"] },
    ],
  },
];
