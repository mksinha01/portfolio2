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
    id: "generative-ai",
    title: "Generative AI",
    subtitle: "LLM orchestration, reasoning pipelines & agentic systems",
    accent: "blue",
    skills: [
      { name: "LLMs", relatedProjects: ["mh2-vecna", "sarus-lab-robot", "ai-class-test-checker"] },
      { name: "Prompt Engineering", relatedProjects: ["mh2-vecna", "ai-class-test-checker", "ai-youtube-shorts"] },
      { name: "LangChain", relatedProjects: ["mh2-vecna", "sarus-lab-robot"] },
      { name: "LangGraph", relatedProjects: ["mh2-vecna", "ai-class-test-checker"] },
      { name: "RAG", relatedProjects: ["sarus-lab-robot", "mh2-vecna"] },
      { name: "AI Agents", relatedProjects: ["mh2-vecna", "ai-class-test-checker"] },
    ],
  },
  {
    id: "voice-ai",
    title: "Voice AI",
    subtitle: "Speech recognition, synthesis & hands-free interaction",
    accent: "violet",
    skills: [
      { name: "Whisper", relatedProjects: ["mh2-vecna"] },
      { name: "Speech-to-Text", relatedProjects: ["mh2-vecna", "voice-controlled-rpi-robot"] },
      { name: "Text-to-Speech", relatedProjects: ["smart-goggles", "mh2-vecna", "ai-youtube-shorts"] },
      { name: "Voice Assistants", relatedProjects: ["mh2-vecna", "voice-controlled-rpi-robot"] },
      { name: "Real-Time Voice Interfaces", relatedProjects: ["mh2-vecna", "smart-goggles"] },
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning & Vision",
    subtitle: "Computer vision, detection & representation learning",
    accent: "blue",
    skills: [
      { name: "Machine Learning", relatedProjects: ["find-missing-people", "smart-goggles"] },
      { name: "Deep Learning", relatedProjects: ["smart-goggles", "find-missing-people"] },
      { name: "NLP", relatedProjects: ["mh2-vecna", "ai-class-test-checker"] },
      { name: "Computer Vision", relatedProjects: ["smart-goggles", "find-missing-people"] },
      { name: "YOLO", relatedProjects: ["smart-goggles"] },
      { name: "OpenCV", relatedProjects: ["smart-goggles", "find-missing-people"] },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core languages across AI backends, web & embedded firmware",
    accent: "violet",
    skills: [
      { name: "Python", relatedProjects: ["smart-goggles", "mh2-vecna", "sarus-lab-robot", "voice-controlled-rpi-robot", "ai-youtube-shorts"] },
      { name: "JavaScript", relatedProjects: ["find-missing-people"] },
      { name: "HTML", relatedProjects: ["find-missing-people"] },
      { name: "CSS", relatedProjects: ["find-missing-people"] },
    ],
  },
  {
    id: "backend-data",
    title: "Backend & Data",
    subtitle: "APIs, relational storage & low-latency caching",
    accent: "blue",
    skills: [
      { name: "FastAPI", relatedProjects: ["find-missing-people"] },
      { name: "REST APIs", relatedProjects: ["find-missing-people", "mh2-vecna", "ai-youtube-shorts"] },
      { name: "PostgreSQL", relatedProjects: ["find-missing-people"] },
      { name: "Redis", relatedProjects: ["find-missing-people"] },
    ],
  },
  {
    id: "hardware-robotics",
    title: "Hardware & Robotics",
    subtitle: "Edge compute boards, microcontrollers & actuation",
    accent: "violet",
    skills: [
      { name: "Raspberry Pi", relatedProjects: ["smart-goggles", "sarus-lab-robot", "voice-controlled-rpi-robot"] },
      { name: "Arduino", relatedProjects: ["line-following-robot"] },
      { name: "ESP32", relatedProjects: ["rc-drone-hybrid"] },
      { name: "Embedded Systems", relatedProjects: ["line-following-robot", "rc-drone-hybrid", "smart-goggles"] },
    ],
  },
  {
    id: "automation",
    title: "Automation",
    subtitle: "Visual agent pipelines & autonomous task orchestration",
    accent: "blue",
    skills: [
      { name: "n8n", relatedProjects: ["ai-class-test-checker"] },
      { name: "Make.com", relatedProjects: ["ai-class-test-checker"] },
      { name: "Workflow Automation", relatedProjects: ["ai-class-test-checker", "ai-youtube-shorts"] },
    ],
  },
  {
    id: "developer-tools",
    title: "Developer Tools",
    subtitle: "Local model serving, containers & engineering workflow",
    accent: "violet",
    skills: [
      { name: "Git", relatedProjects: ["smart-goggles", "mh2-vecna", "find-missing-people"] },
      { name: "GitHub", relatedProjects: ["smart-goggles", "mh2-vecna", "find-missing-people"] },
      { name: "Docker", relatedProjects: ["find-missing-people"] },
      { name: "Ollama", relatedProjects: ["mh2-vecna", "sarus-lab-robot"] },
      { name: "VS Code", relatedProjects: ["mh2-vecna", "smart-goggles", "find-missing-people"] },
    ],
  },
];

