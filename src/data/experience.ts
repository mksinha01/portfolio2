export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  badgeColor: string;
  summary: string;
  highlights: string[];
  events?: {
    name: string;
    detail: string;
  }[];
}

export interface AchievementItem {
  id: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
}

export const experienceTimeline: TimelineItem[] = [
  {
    id: "iit-ropar-fellow",
    period: "Aug – Sep 2026",
    role: "Summer Research Fellow — Vicharanashala Lab",
    organization: "Indian Institute of Technology (IIT) Ropar",
    location: "IIT Ropar (Summership 2026)",
    badgeColor: "bg-[#BAE6FD]",
    summary:
      "Selected for IIT Ropar's Summership 2026 at Vicharanashala Lab—combining Applied AI research coursework, full-stack MERN engineering, and open-source project contributions.",
    highlights: [
      "Selected for IIT Ropar's competitive Summership 2026 cohort.",
      "Pursued Applied AI and MERN stack engineering coursework at Vicharanashala Lab.",
      "Contributed directly to an active open-source research/engineering codebase.",
    ],
  },
  {
    id: "nit-raipur-intern",
    period: "Jul 2026",
    role: "Research Intern — THINK Lab",
    organization: "National Institute of Technology (NIT) Raipur",
    location: "Raipur, India",
    badgeColor: "bg-[#B5E5CF]",
    summary:
      "Conducted research automation and dataset engineering at THINK Lab, NIT Raipur—building an open-source bioastronautics dataset and automated LLM literature extraction pipelines.",
    highlights: [
      "Built an open-source bioastronautics dataset (Python, GitHub) from a systematic review of simulated-microgravity research.",
      "Designed n8n workflows integrating OpenAlex, Europe PMC, and Groq (Llama-3.3-70B) APIs to automate literature discovery and structured data extraction.",
    ],
  },
  {
    id: "nextronix-president",
    period: "2025 – Present",
    role: "President — Nextronix Robotics Club",
    organization: "Nextronix Robotics Club · Core Member, Programmers' Paradise",
    location: "CSVTU UTD, Bhilai",
    badgeColor: "bg-[#F6C846]",
    summary:
      "Leading the student robotics and IoT community at CSVTU UTD—running hands-on workshops for 100+ students, mentoring hardware/AI builds, and organizing large-scale robotics competitions.",
    highlights: [
      "Led technical workshops for 100+ students and organized campus hackathons.",
      "Serving as Core Member at Programmers' Paradise alongside leading Nextronix Robotics Club.",
      "Coordinated student project prototyping across embedded systems, IoT, and computer vision.",
    ],
    events: [
      {
        name: "KAUSHALYA 2.0 Robotics Festival",
        detail: "Festival planning and technical coordination for Robo Sumo, Robo Soccer, and Robo Hurdle.",
      },
      {
        name: "Arduino Basics Workshop",
        detail: "Hands-on embedded programming and sensor interfacing workshop for 100+ students.",
      },
      {
        name: "RoboWar & Robo Hurdle",
        detail: "Competitive combat robotics and obstacle-navigation challenge coordination.",
      },
      {
        name: "RC Car Racing & Hackathons",
        detail: "Track events and rapid hardware-software prototyping challenges.",
      },
    ],
  },
];

export const achievementsData: AchievementItem[] = [
  {
    id: "iit-ropar-summership",
    category: "Research Fellowship",
    title: "Summer Research Fellow — IIT Ropar (2026)",
    description:
      "Selected for IIT Ropar's Summership 2026 at Vicharanashala Lab, advancing Applied AI, MERN development, and open-source contributions.",
    tags: ["IIT Ropar", "Vicharanashala Lab", "Applied AI"],
  },
  {
    id: "nit-raipur-think-lab",
    category: "Research Internship",
    title: "Research Intern — THINK Lab, NIT Raipur (Jul 2026)",
    description:
      "Built an open-source simulated-microgravity bioastronautics dataset in Python and automated academic literature extraction with n8n + Groq Llama-3.3-70B.",
    tags: ["NIT Raipur", "Bioastronautics", "Groq + n8n"],
  },
  {
    id: "lenovo-leap-hackathon",
    category: "Hackathon Award",
    title: "7th Rank — Lenovo LEAP Hackathon (5+ Finalist)",
    description:
      "Finalist in 5+ hackathons and ranked 7th at Lenovo LEAP Hackathon with Find Missing People—an AI-powered face-recognition detection system.",
    tags: ["7th Rank", "Lenovo LEAP", "5+ Finalist"],
    image: "/images/achievements/lenovo-leap.jpg",
  },
  {
    id: "codenicely-traceflow",
    category: "Hackathon Showcase",
    title: "TraceFlow AI — CodeNicely Hackathon, Raipur (Aug 2026)",
    description:
      "Presented TraceFlow AI, a graph-based Anti-Money Laundering (AML) fraud detection system powered by NetworkX and Isolation Forest.",
    tags: ["TraceFlow AI", "NetworkX", "Isolation Forest"],
  },
  {
    id: "club-leadership",
    category: "Leadership",
    title: "President, Nextronix Robotics Club (2025–Present)",
    description:
      "Led technical workshops for 100+ students, hackathons, and KAUSHALYA 2.0 events (Robo Sumo, Robo Soccer, Robo Hurdle); Core Member, Programmers' Paradise.",
    tags: ["100+ Students", "KAUSHALYA 2.0", "Programmers' Paradise"],
  },
  {
    id: "cross-domain-builds",
    category: "Engineering Breadth",
    title: "12+ AI, Voice, Vision & Robotics Projects",
    description:
      "Shipped end-to-end systems spanning WebRTC voice agents (LiveKit/Pipecat), RAG agents, Drishti AI / Smart Goggles, and embedded hardware.",
    tags: ["Voice AI", "RAG Agents", "Robotics"],
  },
];
