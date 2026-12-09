export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
  events: {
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
}

export const experienceTimeline: TimelineItem[] = [
  {
    id: "nextronix-president",
    period: "Leadership Tenure",
    role: "President — Nextronix Robotics Club",
    organization: "Nextronix Robotics Club",
    location: "CSVTU UTD, Bhilai",
    summary:
      "Leading the student robotics and IoT community at CSVTU UTD—bridging hands-on embedded prototyping, technical mentorship, and large-scale campus robotics events.",
    highlights: [
      "Leading and coordinating a cross-year student robotics and IoT engineering community.",
      "Organizing hands-on technical workshops, hardware build sessions, and robotics competitions.",
      "Supporting student teams on embedded systems, sensor integration, and project prototyping.",
      "Coordinating event logistics, technical rulebooks, and collaborative team execution.",
    ],
    events: [
      {
        name: "KAUSHALYA 2.0 Robotics Festival",
        detail: "Festival planning and technical coordination for Robo Sumo, Robo Soccer, and Robo Hurdle.",
      },
      {
        name: "Arduino Basics Workshop",
        detail: "Hands-on foundational embedded programming and sensor interfacing workshop for students.",
      },
      {
        name: "RoboWar & Robo Hurdle",
        detail: "Competitive combat robotics and obstacle-navigation challenge coordination.",
      },
      {
        name: "RC Car Racing & Robotics Hackathons",
        detail: "Track events and rapid hardware-software prototyping activities.",
      },
    ],
  },
];

export const achievementsData: AchievementItem[] = [
  {
    id: "club-leadership",
    category: "Leadership",
    title: "President, Nextronix Robotics Club (CSVTU UTD)",
    description:
      "Directed student robotics and IoT initiatives, coordinated engineering teams, and fostered hands-on technical culture across the department.",
    tags: ["Community Leadership", "Mentorship", "Team Coordination"],
  },
  {
    id: "kaushalya-2",
    category: "Event Engineering",
    title: "KAUSHALYA 2.0 Robotics Festival Planning",
    description:
      "Planned and supported multi-event robotics competitions at KAUSHALYA 2.0 including Robo Sumo, Robo Soccer, and Robo Hurdle.",
    tags: ["Robo Sumo", "Robo Soccer", "Robo Hurdle"],
  },
  {
    id: "technical-workshops",
    category: "Technical Events",
    title: "Workshops, Competitions & Robotics Hackathons",
    description:
      "Organized and facilitated practical campus engineering events including Arduino Basics Workshop, RC Car Racing, RoboWar, Robo Hurdle, and hackathon activities.",
    tags: ["Arduino Workshop", "RoboWar", "RC Car Racing"],
  },
  {
    id: "cross-domain-builds",
    category: "Engineering Breadth",
    title: "Multi-Domain AI & Robotics Prototyping",
    description:
      "Built and architected projects spanning Generative AI assistants, computer vision accessibility hardware, local edge LLMs, surveillance concepts, and workflow agents.",
    tags: ["GenAI", "Computer Vision", "Voice AI", "Embedded"],
  },
  {
    id: "research-interests",
    category: "Research Direction",
    title: "Focus on Embodied & Agentic AI Systems",
    description:
      "Actively exploring how Large Language Models, autonomous agents, and computer vision can operate reliably on edge hardware and solve real-world problems.",
    tags: ["LLMs", "Intelligent Agents", "Real-World AI"],
  },
];

