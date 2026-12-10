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
  title: "Generative AI Developer — AI Agents, RAG & Computer Vision",
  positioningTags: ["Generative AI & LLMs", "AI Agents & RAG", "Computer Vision", "Real-Time Voice AI"],
  heroHeadline: "I build Generative AI agents, RAG pipelines & vision systems.",
  heroTagline:
    "B.Tech CSE (Data Science), CSVTU Bhilai · IIT Ropar Summership 2026 · Open to 6-month internships",
  heroDescription:
    "B.Tech CSE (Data Science) student at UTD, CSVTU Bhilai building LLM-powered applications, agentic RAG workflows, edge computer vision pipelines, and real-time multimodal voice interfaces. Completed IIT Ropar's Summership 2026 and Research Internship at NIT Raipur; President of Nextronix Robotics Club.",
  availability: "OPEN TO 6-MONTH INTERNSHIPS · IIT ROPAR SUMMERSHIP '26",
  location: "Bhilai, India",
  profileImage: null,
  resumePdfUrl: "/MKSINHA_RESUME.pdf",
  resumeFileName: "MKSINHA_RESUME.pdf",
  education: {
    degree: "B.Tech (Hons.) CSE — Data Science",
    institution: "Chhattisgarh Swami Vivekanand Technical University (CSVTU), Bhilai",
    shortInstitution: "CSVTU Bhilai",
    department: "University Teaching Department (UTD)",
    period: "2024 – 2028",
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
    linkedin: "https://www.linkedin.com/in/mksinnha/",
    linkedinHandle: "linkedin.com/in/mksinnha",
  },
  about: {
    eyebrow: "02 // my story",
    headline: "From Robotics & Hardware Labs to Generative AI, Agents & Edge Computer Vision.",
    paragraphs: [
      "I am a B.Tech (Hons.) CSE — Data Science student at UTD, CSVTU Bhilai (2024–2028) focused on Generative AI, autonomous agents, edge computer vision, and real-time voice interfaces. Working close to hardware and Android native services early on shaped how I think about latency, offline fallbacks, and reliability.",
      "In 2026, I completed IIT Ropar's Summership 2026 as a Summer Research Fellow at Vicharanashala Lab (Applied AI, MERN stack, and open-source work) and served as a Research Intern at THINK Lab, NIT Raipur—where I published an open-source simulated-microgravity bioastronautics dataset and automated literature extraction with n8n, OpenAlex, Europe PMC, and Groq (Llama-3.3-70B).",
      "My recent builds include Drishti (an Android Kotlin + LiveKit + TFLite YOLOv8n companion for the visually impaired), MindfulU / AI_AVATAR-XP (React + LiveKit + Beyond Presence avatars), FIND-MISSING-PEP (edge SCRFD + ArcFace + ByteTrack + FAISS surveillance, 7th at Lenovo LEAP Hackathon), a RAG Test Evaluator, TraceFlow AI, and a multilingual LiveKit AI Voice Sales Bot—alongside leading Nextronix Robotics Club.",
    ],
    focusAreas: [
      {
        title: "Generative AI & Agents",
        detail: "LLM orchestration, RAG pipelines, LangChain, LlamaIndex, Groq, Gemini & tool-calling agents.",
      },
      {
        title: "Computer Vision & Voice",
        detail: "On-device TFLite (YOLOv8n), SCRFD, ArcFace, ByteTrack, FAISS & LiveKit WebRTC agents.",
      },
      {
        title: "Full-Stack & Automation",
        detail: "FastAPI, React, TypeScript, Android Kotlin, PostgreSQL, Redis, Docker & n8n workflows.",
      },
    ],
  },
};
