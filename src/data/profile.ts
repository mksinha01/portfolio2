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
   * Drop your photo into `public/images/profile.jpg` and set this to
   * `"/images/profile.jpg"` to replace the geometric MKS monogram frame.
   */
  profileImage: string | null;
  resumePdfUrl: string;
  resumeFileName: string;
  education: {
    degree: string;
    institution: string;
    shortInstitution: string;
    department: string;
    cgpa: string;
    cgpaNote: string;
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
  title: "Generative AI Developer | AI Agents | Voice AI | Robotics",
  positioningTags: ["AI Engineer", "Agentic AI", "Voice AI", "Robotics"],
  heroHeadline: "Building the Future with Generative AI.",
  heroTagline: "Building Intelligent Systems That Connect AI With The Real World.",
  heroDescription:
    "I'm Manoj, a developer passionate about building intelligent applications using Generative AI, Large Language Models, autonomous agents, voice interfaces, and robotics. I enjoy transforming ideas into practical systems that solve real-world problems.",
  availability: "Open to AI Engineering Internships & Research Collaboration",
  location: "Bhilai, India",
  profileImage: null,
  resumePdfUrl: "/Manoj_Kumar_Sinha_Resume.pdf",
  resumeFileName: "Manoj_Kumar_Sinha_Resume.pdf",
  education: {
    degree: "B.Tech (Honors)",
    institution: "Chhattisgarh Swami Vivekanand Technical University (CSVTU), Bhilai",
    shortInstitution: "CSVTU, Bhilai",
    department: "University Teaching Department (UTD)",
    // Verify against your latest official transcript / resume PDF before publishing
    cgpa: "7.86",
    cgpaNote: "Latest reported CGPA",
  },
  leadershipRole: {
    role: "President",
    organization: "Nextronix Robotics Club",
    campus: "CSVTU UTD, Bhilai",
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
    eyebrow: "02 // ABOUT & ENGINEERING STORY",
    headline: "From Embedded Hardware & Robotics to Generative AI & Autonomous Agents.",
    paragraphs: [
      "My engineering path began with hands-on electronics, microcontrollers, and autonomous robots—wiring sensors on Arduino and Raspberry Pi to interact reliably with the physical world. Working close to hardware taught me latency constraints, reliability, and systems thinking from the ground up.",
      "That foundation naturally led me into Artificial Intelligence and Generative AI. Today, I focus on Large Language Models, LangChain and LangGraph agent workflows, Retrieval-Augmented Generation (RAG), real-time voice pipelines with Whisper and TTS, and edge computer vision with YOLO and OpenCV.",
      "What excites me most is bridging software intelligence with physical embodiment—whether it is wearable assistive vision for the visually impaired, locally hosted LLM assistants on Raspberry Pi, or multi-step AI automation workflows. Alongside building, I serve as President of the Nextronix Robotics Club at CSVTU UTD, mentoring peers and organizing technical robotics competitions and workshops.",
    ],
    focusAreas: [
      {
        title: "Generative AI & Agentic Systems",
        detail: "LLM orchestration, RAG pipelines, prompt engineering, and autonomous multi-step workflows.",
      },
      {
        title: "Real-Time Voice & Multimodal AI",
        detail: "Wake-word activation, Whisper STT, vision-language models (LLaVA/Gemini), and low-latency TTS.",
      },
      {
        title: "Edge Vision & Physical Robotics",
        detail: "Deploying YOLO, OpenCV, OCR, and local LLMs (Ollama) onto Raspberry Pi and embedded hardware.",
      },
    ],
  },
};

