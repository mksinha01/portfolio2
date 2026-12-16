export interface ProfileData {
  name: string;
  shortName: string;
  brandMark: string;
  title: string;
  positioningTags: string[];
  heroHeadline: string;
  heroTagline: string;
  heroDescription: string;
  availability: string;
  location: string;
  profileImage: string | null;
  resumePdfUrl: string;
  resumeFileName: string;
  education: {
    degree: string;
    institution: string;
    shortInstitution: string;
    department: string;
    period: string;
    cgpa: string;
  };
  leadershipRole: {
    role: string;
    organization: string;
    campus: string;
  };
  contact: {
    email: string;
    collegeEmail: string;
    github: string;
    githubHandle: string;
    linkedin: string;
    linkedinHandle: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    focusAreas: {
      title: string;
      detail: string;
    }[];
  };
}

export const profileData: ProfileData = {
  name: "Manoj Kumar Sinha",
  shortName: "Manoj",
  brandMark: "MKS.",
  title: "Gen AI & Agentic AI Developer | Voice Agents | LLM Automation",
  positioningTags: ["Gen AI & Agents", "RAG & LLMs", "Voice Agents", "Computer Vision"],
  heroHeadline: "I build Generative AI agents, RAG & vision systems.",
  heroTagline:
    "B.Tech (Hons.) CSE (Data Science), CSVTU Bhilai (CGPA: 8.1/10) · IIT Ropar Summership 2026 · NIT Raipur Research Intern",
  heroDescription:
    "B.Tech CSE (Data Science) student building production-style Gen AI and computer vision products: real-time voice agents, RAG-based AI agents, and face-recognition and object-detection systems for real-world use.",
  availability: "GEN AI & AGENTIC AI DEVELOPER · IIT ROPAR SUMMERSHIP '26",
  location: "Bhilai, India",
  profileImage: null,
  resumePdfUrl: "/MKSINHA_RESUME.pdf?v=1ca2fe35",
  resumeFileName: "MKSINHA_RESUME.pdf",
  education: {
    degree: "B.Tech (Hons.) CSE — Data Science",
    institution: "Chhattisgarh Swami Vivekanand Technical University (UTD), Bhilai",
    shortInstitution: "CSVTU Bhilai",
    department: "University Teaching Department (UTD)",
    period: "2024 – 2028",
    cgpa: "8.1 / 10",
  },
  leadershipRole: {
    role: "President",
    organization: "Nextronix Robotics Club",
    campus: "CSVTU UTD, Bhilai (2025 – Present)",
  },
  contact: {
    email: "mksinha77756@gmail.com",
    collegeEmail: "manoj.300012824032@csvtu.ac.in",
    github: "https://github.com/mksinha01",
    githubHandle: "github.com/mksinha01",
    linkedin: "https://www.linkedin.com/in/mksinha01",
    linkedinHandle: "linkedin.com/in/mksinha01",
  },
  about: {
    eyebrow: "02 // my story",
    headline: "From Robotics & Hardware Labs to Gen AI, Agentic Workflows & Edge Vision.",
    paragraphs: [
      "I am a B.Tech (Hons.) CSE — Data Science student at UTD, CSVTU Bhilai (2024–2028, CGPA: 8.1/10) building production-style Gen AI and computer vision products: real-time voice agents, RAG-based AI agents, and face-recognition and object-detection systems for real-world use.",
      "In 2026, I served as a Summer Research Fellow at Vicharanashala Lab, IIT Ropar (Aug – Sep 2026, Summership 2026)—pursuing coursework in Applied AI and the MERN stack while contributing to an open-source project—and as a Research Intern at THINK Lab, NIT Raipur (Jul 2026), building an open-source bioastronautics dataset from simulated-microgravity research and automating literature discovery with n8n, OpenAlex, Europe PMC, and Groq (Llama-3.3-70B).",
      "My projects include Find Missing People (2026, 7th at Lenovo LEAP Hackathon), AI Avatar Counsellor for Students (MindfulU), Drishti AI – Smart Goggles, a RAG Agent for Automated Test Evaluation, AI-Voice-Sales-Bot, and TraceFlow AI (presented at CodeNicely Hackathon, Raipur)—alongside leading workshops for 100+ students and hackathons as President of Nextronix Robotics Club.",
    ],
    focusAreas: [
      {
        title: "Gen AI & Agents",
        detail: "LangChain, LlamaIndex, RAG, tool-calling agents, Agno, OpenAI / Gemini / Groq APIs, Hugging Face & ChromaDB.",
      },
      {
        title: "Voice AI & Vision",
        detail: "LiveKit, Pipecat, ElevenLabs, WebRTC, OpenCV, YOLOv8, ArcFace, SCRFD, FAISS & Pinecone.",
      },
      {
        title: "Automation & DevOps",
        detail: "n8n, Docker, REST APIs, FastAPI, React, PostgreSQL, Slack & Instagram Graph APIs, Azure & GCP.",
      },
    ],
  },
};
