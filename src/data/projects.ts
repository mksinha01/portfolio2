export type ProjectCategory =
  | "All"
  | "Generative AI & Agents"
  | "Voice AI"
  | "Computer Vision"
  | "Robotics & Embedded"
  | "Automation";

export interface ArchitectureStep {
  layer: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  tier: "flagship" | "engineering";
  categories: Exclude<ProjectCategory, "All">[];
  status: string;
  metricHighlight?: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: ArchitectureStep[];
  challenges: string[];
  stack: string[];
  imagePath: string | null;
  isRealPhoto?: boolean;
  gallery?: {
    src: string;
    caption: string;
  }[];
  visualVariant:
  | "smart-goggles"
  | "mh2-vecna"
  | "find-missing"
  | "test-checker"
  | "shorts-gen"
  | "line-follower"
  | "resolveloop-ai";
  githubUrl: string | null;
  demoUrl: string | null;
}

export const projectCategories: ProjectCategory[] = [
  "All",
  "Voice AI",
  "Computer Vision",
  "Generative AI & Agents",
  "Automation",
  "Robotics & Embedded",
];

export const projectsData: ProjectItem[] = [
  {
    slug: "smart-goggles",
    number: "01",
    title: "Drishti AI – Smart Goggles",
    tagline: "Vision assistant for visually impaired users combining real-time object detection, OCR & audio feedback",
    tier: "flagship",
    categories: ["Computer Vision", "Voice AI", "Robotics & Embedded"],
    status: "2025 – 2026",
    metricHighlight: "24/7 Foreground Service · Offline LocalTTS Safety Alerts",
    overview:
      "A voice-first assistive companion for visually impaired users built as an Android Native (Kotlin) foreground service paired with a LiveKit Voice Agent, on-device TensorFlow Lite (YOLOv8n) obstacle detection, OCR reading mode, FallDetector, and optional ESP32-CAM Wi-Fi MJPEG streaming.",
    problem:
      "Visually impaired individuals need continuous obstacle awareness, scene Q&A, navigation cues, and printed text reading without relying purely on heavy cloud round-trips or manual screen taps.",
    solution:
      "Built an Android Kotlin client with CameraX / ESP32-CAM MJPEG ingestion, on-device TFLite YOLOv8n detection + LocalTTS for immediate offline safety alerts, and a LiveKit WebRTC agent (`livekit-agents` with OpenAI, Sarvam, Silero, Google, and Groq plugins) for conversational scene Q&A and navigation.",
    architecture: [
      {
        layer: "01 / Capture",
        title: "CameraX / ESP32-CAM MJPEG",
        detail: "Streams phone camera frames or optional ESP32-CAM Wi-Fi hotspot video into the Android service.",
      },
      {
        layer: "02 / Edge Vision",
        title: "TFLite (YOLOv8n) + OCR",
        detail: "Runs on-device obstacle detection and text reading directly on Android with low-latency offline LocalTTS.",
      },
      {
        layer: "03 / Voice Agent",
        title: "LiveKit + Sarvam / Gemini / Groq",
        detail: "WebRTC voice channel handles conversational scene Q&A, navigation state switching, and multi-language queries.",
      },
      {
        layer: "04 / Safety",
        title: "FallDetector & AlertSender",
        detail: "Monitors fall triggers and dispatches location emergency alerts via SMS, WhatsApp, or Call.",
      },
    ],
    challenges: [
      "Splitting urgent offline safety narration (LocalTTS + TFLite) from conversational WebRTC voice turns so obstacles are announced without cloud delay.",
      "Managing Android foreground service lifecycle, mode switching (Assistive, Navigation, Reading), and optional ESP32-CAM MJPEG streams cleanly.",
    ],
    stack: ["Python", "Raspberry Pi", "YOLOv8", "OpenCV", "OCR", "TTS", "Kotlin (Android)", "LiveKit Agents", "TensorFlow Lite"],
    imagePath: "/images/projects/drishti-prototype.jpg",
    isRealPhoto: true,
    gallery: [
      {
        src: "/images/projects/drishti-prototype.jpg",
        caption: "ESP32-CAM Smart Glasses hardware prototype tested live with the Android companion app",
      },
      {
        src: "/images/projects/drishti-architecture.jpg",
        caption: "Two-Brain Architecture: Phone Reflex Brain (offline warnings) + Cloud Friend Brain + Caregiver Dashboard",
      },
      {
        src: "/images/projects/drishti-hackathon.jpg",
        caption: "Build table (T40 Neurax) during live prototyping and hardware integration",
      },
    ],
    visualVariant: "smart-goggles",
    githubUrl: "https://github.com/mksinha01/DRISHTI",
    demoUrl: null,
  },
  {
    slug: "ai-avatar-counsellor",
    number: "02",
    title: "AI Avatar Counsellor for Students",
    tagline: "Real-time voice avatar for career, academic and wellbeing guidance with context-aware LangChain memory",
    tier: "flagship",
    categories: ["Voice AI", "Generative AI & Agents"],
    status: "Live Demo · 2025–2026",
    metricHighlight: "Context-Aware LangChain Memory · Real-Time WebRTC Avatar",
    overview:
      "Full-stack student counseling platform built with React 18, TypeScript, LangChain, Pipecat, LiveKit WebRTC, Beyond Presence avatars, OpenCV, and n8n—delivering real-time career, academic, and wellbeing guidance with context-aware conversational memory.",
    problem:
      "Over 80% of struggling students hesitate to visit campus counseling centers due to stigma and scheduling friction, while plain text chatbots feel impersonal during sensitive discussions.",
    solution:
      "Built a browser-based counseling portal featuring specialized AI counselor personas over LiveKit WebRTC and Beyond Presence interactive avatars, backed by Firebase Authentication, React Query state management, and n8n automation.",
    architecture: [
      {
        layer: "01 / Frontend",
        title: "React 18 + TypeScript + shadcn/ui",
        detail: "Responsive Vite + Tailwind web app with persona selection and session controls.",
      },
      {
        layer: "02 / Auth",
        title: "Firebase Auth",
        detail: "Manages private student sign-in and session access boundaries.",
      },
      {
        layer: "03 / Avatar RTC",
        title: "LiveKit + Beyond Presence",
        detail: "Delivers sub-second bidirectional WebRTC audio and interactive video avatar rendering.",
      },
      {
        layer: "04 / Workflows",
        title: "n8n Automation",
        detail: "Handles ephemeral session lifecycle triggers without storing raw video/audio on disk.",
      },
    ],
    challenges: [
      "Synchronizing LiveKit WebRTC media tracks cleanly with Beyond Presence avatar state inside React.",
      "Designing ephemeral stream processing and ethical guardrails for sensitive student wellbeing conversations.",
    ],
    stack: ["LangChain", "Pipecat", "OpenCV", "LiveKit", "Beyond Presence", "React 18", "TypeScript", "Firebase", "n8n"],
    imagePath: "/images/projects/ai-avatar-counsellor.jpg",
    visualVariant: "mh2-vecna",
    githubUrl: "https://github.com/mksinha01/AI_AVATAR-XP",
    demoUrl: "https://ai-avatar-xp.vercel.app/",
  },
  {
    slug: "find-missing-people",
    number: "03",
    title: "Find Missing People",
    tagline: "Face-recognition system matching reported identities against CCTV streams with automated last-seen alerts",
    tier: "flagship",
    categories: ["Computer Vision", "Generative AI & Agents"],
    status: "2026 · 7th Rank, Lenovo LEAP",
    metricHighlight: "Microsecond FAISS IndexFlatIP Lookup · M-of-N Temporal Verification",
    overview:
      "Edge-native missing-person detection and CCTV surveillance network deploying SCRFD face detection, ArcFace embeddings, and ByteTrack tracking on edge nodes—paired with FAISS (`IndexFlatIP`) similarity search, FastAPI, PostgreSQL, Redis, React, and an Android (Kotlin) app.",
    problem:
      "Over 99% of urban CCTV footage goes unreviewed in real time, and streaming raw multi-camera RTSP video to cloud servers causes prohibitive bandwidth costs and single points of failure.",
    solution:
      "Designed an edge monitoring agent with a circular video ring buffer, M-of-N temporal verification to suppress false positives, an offline-first SQLite WAL queue, and a FastAPI + PostgreSQL + Redis + FAISS backend feeding a React dashboard and Jetpack Compose Android client.",
    architecture: [
      {
        layer: "01 / Edge Node",
        title: "SCRFD + ByteTrack + OpenCV",
        detail: "Subsamples RTSP/webcam feeds (1–2 FPS) with M-of-N temporal verification and SQLite WAL offline resilience.",
      },
      {
        layer: "02 / Biometrics",
        title: "ArcFace (InsightFace) + FAISS",
        detail: "Extracts ONNX facial embeddings and runs SIMD-accelerated `IndexFlatIP` dot-product matching in microseconds.",
      },
      {
        layer: "03 / Backend",
        title: "FastAPI + PostgreSQL + Redis",
        detail: "Coordinates case records, async match alerts, and TLS-encrypted edge-to-cloud ingestion.",
      },
      {
        layer: "04 / Clients",
        title: "React Web + Android Kotlin",
        detail: "Surfaces verified last-seen alerts across investigator web and mobile dashboards.",
      },
    ],
    challenges: [
      "Eliminating single-frame false positives across low-resolution CCTV feeds via M-of-N temporal verification.",
      "Guaranteeing zero lost detections during network outages using an offline-first SQLite WAL queue on edge PCs.",
    ],
    stack: ["Python", "OpenCV", "ArcFace", "FastAPI", "React", "PostgreSQL", "Pinecone", "SCRFD", "ByteTrack", "FAISS", "Redis", "PySide6", "Docker"],
    imagePath: "/images/projects/find-missing-edge-agent.jpg",
    isRealPhoto: true,
    gallery: [
      {
        src: "/images/projects/find-missing-edge-agent.jpg",
        caption: "FIND-MISSING-PEP PySide6 Edge Agent monitoring 4 live camera feeds with face bounding boxes & FPS/CPU telemetry",
      },
      {
        src: "/images/projects/find-missing-alert.jpg",
        caption: "Biometric Alert Inspector showing registered photo vs. live CCTV detection & temporal verification score",
      },
      {
        src: "/images/projects/find-missing-architecture.jpg",
        caption: "System Architecture: Kotlin App, FastAPI + PostgreSQL + Redis Cloud Backend, and SCRFD -> ByteTrack -> ArcFace -> FAISS Edge Pipeline",
      },
      {
        src: "/images/projects/find-missing-team.jpg",
        caption: "Team building and presenting FIND-MISSING-PEP at the Lenovo LEAP Hackathon (7th Rank)",
      },
    ],
    visualVariant: "find-missing",
    githubUrl: "https://github.com/mksinha01/FIND--MISSING-PEP",
    demoUrl: null,
  },
  {
    slug: "livekit-voice-agent",
    number: "04",
    title: "AI-Voice-Sales-Bot",
    tagline: "Built and Dockerised a real-time WebRTC voice agent supporting concurrent voice sessions",
    tier: "flagship",
    categories: ["Voice AI", "Generative AI & Agents"],
    status: "Built & Dockerised · 2025",
    metricHighlight: "4 Languages (EN / HI / TE / Hinglish) · Real-Time Data-Channel Transcripts",
    overview:
      "An interactive, low-latency, full-duplex conversational voice application that pitches SaaS products, handles objections, and classifies call outcomes across English, Hindi, Hinglish, and Telugu—powered by LiveKit, Google Gemini 2.0 Flash, Deepgram, Cartesia, Edge TTS, Silero VAD, LangChain, and FastAPI.",
    problem:
      "Traditional voice bots suffer from awkward turn pauses, lack live transcript visibility, and struggle to extract structured sales outcomes across multilingual customer calls.",
    solution:
      "Built a LiveKit WebRTC voice worker with Silero VAD, Deepgram STT, Cartesia / Edge TTS, and Gemini 2.0 Flash, streaming instant transcripts over WebRTC data channels while running LangChain post-call structured extraction into a FastAPI + SQLite dashboard.",
    architecture: [
      {
        layer: "01 / Transport",
        title: "LiveKit WebRTC + Silero VAD",
        detail: "Handles low-latency bidirectional audio rooms, interruption detection, and instant transcript data channels.",
      },
      {
        layer: "02 / Speech & LLM",
        title: "Deepgram + Gemini 2.0 Flash",
        detail: "Streams speech recognition into Gemini 2.0 Flash with Cartesia and Edge TTS synthesis.",
      },
      {
        layer: "03 / Intelligence",
        title: "LangChain Post-Call Parser",
        detail: "Extracts executive summaries, objections, next steps, and 6-tier sales status outcomes.",
      },
      {
        layer: "04 / Platform",
        title: "FastAPI + Docker + Caddy",
        detail: "Serves call history, audio playback, and custom SaaS prompt studio in Docker containers.",
      },
    ],
    challenges: [
      "Coordinating zero-polling WebRTC data-channel transcripts with full-duplex barge-in across 4 languages.",
      "Enforcing strict 6-class structured post-call sales outcome extraction with LangChain + Pydantic.",
    ],
    stack: ["LiveKit", "Pipecat", "ElevenLabs", "Docker", "WebRTC", "Deepgram", "Cartesia", "Gemini 2.0 Flash", "LangChain", "FastAPI"],
    imagePath: "/images/projects/livekit-voice-agent.jpg",
    visualVariant: "mh2-vecna",
    githubUrl: "https://github.com/mksinha01/AI-Voice-Sales-Bot",
    demoUrl: null,
  },
  {
    slug: "ai-class-test-checker",
    number: "05",
    title: "RAG Agent for Automated Test Evaluation",
    tagline: "Evaluated student answers against reference material using semantic retrieval and LLM-generated feedback",
    tier: "engineering",
    categories: ["Generative AI & Agents", "Automation"],
    status: "2025 – 2026",
    overview:
      "Retrieval-augmented AI agent built with LangChain, Python, Vector Databases, and n8n automation to evaluate student answers against reference course materials and generate contextual feedback.",
    problem:
      "Grading descriptive class assessments manually consumes significant instructor time and lacks consistent rubric-grounded explanations.",
    solution:
      "Combined semantic vector retrieval over reference materials with LangChain LLM assessment and n8n workflow triggers to automate answer checking and structured feedback.",
    architecture: [
      {
        layer: "01 / Retrieval",
        title: "Vector DB Semantic Search",
        detail: "Retrieves exact reference passages matching each exam question.",
      },
      {
        layer: "02 / Evaluation",
        title: "LangChain LLM Agent",
        detail: "Compares student answers against retrieved ground truth and grading rubrics.",
      },
      {
        layer: "03 / Automation",
        title: "Feedback & Score Report",
        detail: "Outputs contextual explanations and automated marks via n8n workflows.",
      },
    ],
    challenges: [
      "Grounding LLM scoring strictly in retrieved reference material to prevent hallucinated deductions.",
      "Enforcing structured feedback schemas across varied descriptive answer lengths.",
    ],
    stack: ["LangChain", "Python", "Vector DB", "LLMs", "RAG", "n8n"],
    imagePath: "/images/projects/rag-test-evaluator.jpg",
    visualVariant: "test-checker",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "traceflow-ai",
    number: "06",
    title: "TraceFlow AI – Graph-Based AML Fraud Detection",
    tagline: "Presented at CodeNicely Hackathon, Raipur (Aug 2026) · NetworkX + Isolation Forest",
    tier: "engineering",
    categories: ["Generative AI & Agents", "Automation"],
    status: "CodeNicely Hackathon · Aug 2026",
    overview:
      "Graph-based Anti-Money Laundering (AML) transaction anomaly detection system combining NetworkX transaction graph topology with Isolation Forest unsupervised anomaly scoring, presented at CodeNicely Hackathon in Raipur.",
    problem:
      "Illicit money-laundering rings split transactions across layered accounts and mule networks that evade simple single-transaction threshold rules.",
    solution:
      "Constructed directed transaction graphs with NetworkX to extract structural flow features and fed them into Isolation Forest models to flag suspicious cyclical and fan-out laundering patterns.",
    architecture: [
      {
        layer: "01 / Graph",
        title: "NetworkX Flow Graph",
        detail: "Models accounts and fund transfers as directed weighted graphs.",
      },
      {
        layer: "02 / Features",
        title: "Topological Centrality",
        detail: "Computes cycle, degree, and velocity metrics across multi-hop transfer chains.",
      },
      {
        layer: "03 / Scoring",
        title: "Isolation Forest Detector",
        detail: "Ranks anomalous transaction clusters for compliance investigation.",
      },
    ],
    challenges: [
      "Extracting discriminative multi-hop graph features without flagging legitimate high-volume merchant hubs.",
      "Designing clear visual traceability for flagged laundering rings during hackathon presentation.",
    ],
    stack: ["Python", "NetworkX", "Isolation Forest", "Scikit-learn", "Pandas"],
    imagePath: "/images/projects/traceflow-ai.jpg",
    visualVariant: "find-missing",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "ai-youtube-shorts",
    number: "07",
    title: "AI YouTube Shorts Generator",
    tagline: "Automated script-to-voiceover short-form content pipeline using OpenAI API & Edge/Neural TTS",
    tier: "engineering",
    categories: ["Automation", "Generative AI & Agents", "Voice AI"],
    status: "Automation Workflow",
    overview:
      "A Python content generation pipeline integrating OpenAI language models for concise scriptwriting with neural voice synthesis to automate short-form video narration production.",
    problem:
      "Producing frequent short-form educational or tech explainer videos requires repetitive scripting, pacing edits, and voiceover recording.",
    solution:
      "Automated topic-to-script generation via the OpenAI API, followed by automated voiceover rendering and Python media assembly.",
    architecture: [
      {
        layer: "01 / Scripting",
        title: "OpenAI API Prompt Chain",
        detail: "Generates tight hook-driven short-form scripts formatted for 60-second pacing.",
      },
      {
        layer: "02 / Voiceover",
        title: "Neural Speech Synthesis",
        detail: "Renders natural narration audio clips aligned to script segments.",
      },
      {
        layer: "03 / Assembly",
        title: "Python Automation Pipeline",
        detail: "Orchestrates asset generation and prepares final short-form output.",
      },
    ],
    challenges: [
      "Prompting concise scripts that fit strict short-form duration limits without losing clarity.",
      "Synchronizing generated narration timing cleanly across automated script chunks.",
    ],
    stack: ["OpenAI API", "Python", "TTS", "Automation"],
    imagePath: "/images/projects/youtube-shorts.jpg",
    visualVariant: "shorts-gen",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "line-following-robot",
    number: "08",
    title: "Line-Following Robot",
    tagline: "Autonomous Arduino mobile robot using IR sensor arrays & closed-loop motor control",
    tier: "engineering",
    categories: ["Robotics & Embedded"],
    status: "Hardware Build",
    overview:
      "An autonomous mobile robot built on Arduino using infrared reflectance sensors and motor driver control to accurately track predefined paths and sharp turns.",
    problem:
      "Achieving smooth autonomous path tracking on physical tracks requires rapid sensor polling and responsive differential motor correction without oscillation.",
    solution:
      "Implemented embedded C control logic on Arduino reading an IR sensor array to modulate left/right motor speeds through the motor driver in real time.",
    architecture: [
      {
        layer: "01 / Sensing",
        title: "IR Reflectance Array",
        detail: "Detects track contrast boundaries continuously at low latency.",
      },
      {
        layer: "02 / Control",
        title: "Arduino Embedded C Loop",
        detail: "Computes steering corrections from sensor state combinations.",
      },
      {
        layer: "03 / Drive",
        title: "Motor Driver & Chassis",
        detail: "Executes differential wheel speeds for stable cornering.",
      },
    ],
    challenges: [
      "Tuning sensor thresholds and motor PWM response across varying ambient lighting.",
      "Preventing overshooting on tight bends through responsive turning states.",
    ],
    stack: ["Arduino", "IR Sensors", "Motor Driver", "Embedded C"],
    imagePath: "/images/projects/line-follower.jpg",
    visualVariant: "line-follower",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "resolveloop-ai",
    number: "09",
    title: "ResolveLoop AI",
    tagline: "Routes customer feedback to the right team and emails the customer once a staff member confirms the fix.",
    tier: "engineering",
    categories: ["Generative AI & Agents", "Automation"],
    status: "Open source",
    overview:
      "A customer submits a rating and a message. ResolveLoop AI sends the ticket to a billing, technical support, or general support group in Telegram. Staff can reply there to close the ticket and send the customer a resolution note.",
    problem:
      "When feedback arrives through a form and support teams work in chat, requests can get lost between inboxes. Customers often have to ask whether anyone fixed the issue.",
    solution:
      "I connected the feedback form, team chats, and customer email through n8n. AI sorts incoming tickets, while authorized staff decide when a case is resolved.",
    architecture: [
      {
        layer: "01 / Intake",
        title: "Validate and protect feedback",
        detail: "A Vercel function validates submissions. n8n masks sensitive details and checks for duplicates in Supabase.",
      },
      {
        layer: "02 / Routing",
        title: "Classify the request",
        detail: "Jev classifies each message. Groq handles uncertain results or errors. If both models fail, the general team reviews the ticket.",
      },
      {
        layer: "03 / Resolution",
        title: "Confirm the fix in Telegram",
        detail: "A staff reply claims the ticket in PostgreSQL. The workflow emails the resolution via SMTP and confirms closure in chat.",
      },
    ],
    challenges: [
      "Preventing duplicate emails when two staff members resolve the same ticket at once.",
      "Recovering from delivery failures with a retry job that runs every five minutes.",
    ],
    stack: ["n8n", "OpenRouter", "Groq", "Supabase", "PostgreSQL", "Telegram", "Vercel"],
    imagePath: null,
    visualVariant: "resolveloop-ai",
    githubUrl: "https://github.com/mksinha01/ResolveLoop-AI",
    demoUrl: "https://resolveai-ashy.vercel.app/",
  },
];
