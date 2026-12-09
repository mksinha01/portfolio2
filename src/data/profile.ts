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
  /**
   * Uses the extracted transparent front portrait by default inside the circular badge.
   */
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
    cgpaNote: string;
  };
  leadershipRole: {
    role: string;
    organization: string;
    campus: string;
  };
  contact: {
    phone: string;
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
  positioningTags: ["Gen AI & Agents", "Voice AI (LiveKit/Pipecat)", "Computer Vision", "Robotics"],
  heroHeadline: "Building Intelligent Systems That Connect AI With The Real World.",
  heroTagline: "Building production-style Gen AI, real-time voice agents, and computer vision products.",
  heroDescription:
    "B.Tech CSE (Data Science) student building production-style Gen AI and computer vision products: real-time voice agents, RAG-based AI agents, and face-recognition and object-detection systems. Summer Research Fellow at IIT Ropar, former Research Intern at NIT Raipur, and President of Nextronix Robotics Club.",
  availability: "IIT Ropar Fellow '26 · Ex-NIT Raipur Intern · Open to AI Roles",
  location: "Bhilai, India",
  profileImage: "/images/portrait/angle-front.webp",
  resumePdfUrl: "/Manoj_Kumar_Sinha_Resume.pdf",
  resumeFileName: "Manoj_Kumar_Sinha_Resume.pdf",
  education: {
    degree: "B.Tech (Hons.) CSE — Data Science",
    institution: "Chhattisgarh Swami Vivekanand Technical University (CSVTU), Bhilai",
    shortInstitution: "UTD, CSVTU Bhilai",
    department: "University Teaching Department (UTD)",
    period: "2024 – 2028",
    cgpa: "7.86",
    cgpaNote: "CGPA (5th sem)",
  },
  leadershipRole: {
    role: "President",
    organization: "Nextronix Robotics Club",
    campus: "CSVTU UTD, Bhilai (2025 – Present)",
  },
  contact: {
    phone: "+91-6267835219",
    email: "mksinha77756@gmail.com",
    collegeEmail: "manoj.300012824032@csvtu.ac.in",
    github: "https://github.com/mksinha01",
    githubHandle: "github.com/mksinha01",
    linkedin: "https://www.linkedin.com/in/mksinnha/",
    linkedinHandle: "linkedin.com/in/mksinnha",
  },
  about: {
    eyebrow: "02 // my story",
    headline: "From Robotics & Hardware Labs to Research Fellowships & Real-Time Gen AI Systems.",
    paragraphs: [
      "I am a B.Tech (Hons.) CSE — Data Science student at UTD, CSVTU Bhilai (2024–2028) building practical Generative AI, voice AI, computer vision, and robotics products. My journey started in hardware and embedded systems—wiring sensors on Arduino and Raspberry Pi—which shaped how I engineer reliable low-latency software today.",
      "In 2026, I was selected as a Summer Research Fellow at Vicharanashala Lab, IIT Ropar (Summership 2026) and worked as a Research Intern at THINK Lab, NIT Raipur—where I built an open-source bioastronautics dataset and designed n8n + Groq (Llama-3.3-70B) literature extraction workflows integrating OpenAlex and Europe PMC.",
      "Across hackathons and independent builds, I ship real-time voice agents with LiveKit, Pipecat, and ElevenLabs, RAG evaluation agents, assistive vision wearables (Drishti AI / Smart Goggles), and face-recognition surveillance pipelines (7th at Lenovo LEAP Hackathon)—while serving as President of Nextronix Robotics Club and Core Member of Programmers' Paradise.",
    ],
    focusAreas: [
      {
        title: "Gen AI & Agentic Workflows",
        detail: "LangChain, LlamaIndex, LangGraph, RAG, Agno, tool-calling agents & n8n/Groq automation.",
      },
      {
        title: "Real-Time Voice AI",
        detail: "WebRTC voice agents built with LiveKit, Pipecat audio pipelines, Whisper STT & ElevenLabs TTS.",
      },
      {
        title: "Computer Vision & Robotics",
        detail: "YOLOv8, OpenCV, OCR, ArcFace embeddings, Raspberry Pi, Arduino & embedded prototypes.",
      },
    ],
  },
};
