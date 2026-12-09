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
  overview: string;
  problem: string;
  solution: string;
  architecture: ArchitectureStep[];
  challenges: string[];
  stack: string[];
  /**
   * Drop a real screenshot at `public/images/projects/<slug>.png` and set
   * `imagePath: "/images/projects/<slug>.png"` to override the SVG schematic.
   */
  imagePath: string | null;
  visualVariant:
    | "smart-goggles"
    | "mh2-vecna"
    | "find-missing"
    | "sarus-robot"
    | "voice-robot"
    | "test-checker"
    | "shorts-gen"
    | "line-follower"
    | "rc-drone";
  /** Replace `null` with your actual GitHub repository URL when ready */
  githubUrl: string | null;
  /** Replace `null` with your actual live demo or video walkthrough URL when ready */
  demoUrl: string | null;
}

export const projectCategories: ProjectCategory[] = [
  "All",
  "Generative AI & Agents",
  "Voice AI",
  "Computer Vision",
  "Robotics & Embedded",
  "Automation",
];

export const projectsData: ProjectItem[] = [
  {
    slug: "smart-goggles",
    number: "01",
    title: "Drishti AI – Blind Vision Assistant / Smart Goggles",
    tagline: "Wearable edge computer vision & OCR audio guide for visually impaired navigation (2025 – 2026)",
    tier: "flagship",
    categories: ["Computer Vision", "Voice AI", "Robotics & Embedded"],
    status: "Hardware Prototype · 2025–2026",
    overview:
      "AI-powered wearable vision assistant for visually impaired users built on Raspberry Pi, combining real-time YOLOv8 object detection, OpenCV preprocessing, optical character recognition (OCR), and audio TTS feedback to describe surroundings.",
    problem:
      "Visually impaired individuals face daily barriers navigating unfamiliar indoor and outdoor spaces, identifying nearby obstacles, and reading printed signage or labels independently without bulky or cloud-dependent hardware.",
    solution:
      "Engineered a wearable Raspberry Pi vision pipeline that captures live camera frames, runs YOLOv8 object detection alongside OCR text extraction, filters redundant detections, and delivers concise real-time Text-to-Speech (TTS) audio feedback.",
    architecture: [
      {
        layer: "01 / Capture",
        title: "Camera Module + OpenCV",
        detail: "Captures live wearer POV frames with adaptive resizing and frame-rate throttling for edge thermal stability.",
      },
      {
        layer: "02 / Perception",
        title: "YOLOv8 + OCR",
        detail: "Detects obstacles and everyday objects in real time while extracting readable text from signs and documents.",
      },
      {
        layer: "03 / Filtering",
        title: "Scene Priority Logic",
        detail: "Deduplicates repeated detections and prioritizes urgent proximity objects before spoken narration.",
      },
      {
        layer: "04 / Output",
        title: "Audio TTS Feedback",
        detail: "Converts concise scene summaries and OCR text into clear spoken cues to improve environmental awareness.",
      },
    ],
    challenges: [
      "Balancing inference latency and memory constraints while running computer vision models on Raspberry Pi edge hardware.",
      "Preventing repetitive audio clutter so the wearer hears meaningful spatial updates rather than constant frame-by-frame alerts.",
      "Handling variable lighting and motion blur during mobile camera capture before OCR and detection.",
    ],
    stack: ["Python", "Raspberry Pi", "YOLOv8", "OpenCV", "OCR", "TTS"],
    imagePath: "/images/projects/smart-goggles.jpg",
    visualVariant: "smart-goggles",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "ai-avatar-counsellor",
    number: "02",
    title: "AI Avatar Counsellor for Students",
    tagline: "Real-time AI voice & vision avatar for career, academic, and wellbeing guidance (2025 – 2026)",
    tier: "flagship",
    categories: ["Generative AI & Agents", "Voice AI", "Computer Vision"],
    status: "Built · 2025–2026",
    overview:
      "Real-time AI voice avatar built with LangChain, Pipecat, and OpenCV for student career, academic, and wellbeing guidance—integrating low-latency Pipecat voice pipelines with LangChain conversational memory.",
    problem:
      "Students often hesitate or lack immediate access to personalized academic, career, and wellbeing guidance, while text-only chatbots feel impersonal and forget multi-turn context.",
    solution:
      "Integrated Pipecat real-time audio pipelines with LangChain memory and OpenCV visual awareness so students can hold natural, context-aware spoken sessions with an interactive AI avatar.",
    architecture: [
      {
        layer: "01 / Perception",
        title: "Pipecat Audio + OpenCV",
        detail: "Streams real-time voice input and camera presence cues into the session pipeline.",
      },
      {
        layer: "02 / Memory",
        title: "LangChain Context",
        detail: "Maintains structured student profile and multi-turn conversation history across sessions.",
      },
      {
        layer: "03 / Reasoning",
        title: "Guidance Agent",
        detail: "Generates empathetic, structured academic, career, and wellbeing guidance.",
      },
      {
        layer: "04 / Avatar",
        title: "Synchronized Voice Output",
        detail: "Delivers low-latency spoken responses driven by the Pipecat pipeline.",
      },
    ],
    challenges: [
      "Keeping conversational turn latency low across audio streaming, LLM reasoning, and avatar response.",
      "Preserving long-horizon student context in LangChain memory without drifting off-topic.",
    ],
    stack: ["LangChain", "Pipecat", "OpenCV", "Python", "Voice AI"],
    imagePath: "/images/projects/ai-avatar-counsellor.jpg",
    visualVariant: "mh2-vecna",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "find-missing-people",
    number: "03",
    title: "Find Missing People – AI-Powered Detection System",
    tagline: "7th Rank at Lenovo LEAP Hackathon · Face-recognition tracking across CCTV streams (2026)",
    tier: "flagship",
    categories: ["Computer Vision", "Generative AI & Agents"],
    status: "7th Rank · Lenovo LEAP Hackathon 2026",
    overview:
      "Face-recognition-based missing person tracking system matching reported identities against CCTV streams using ArcFace facial embeddings, real-time OpenCV detection, Pinecone vector search, and automated last-seen alerts.",
    problem:
      "Manual review of hours of multi-camera CCTV footage during missing-person investigations is slow, error-prone, and severely delays critical early search response.",
    solution:
      "Architected a full-stack pipeline using OpenCV frame sampling, ArcFace facial embeddings, Pinecone vector similarity indexing, FastAPI endpoints, PostgreSQL case records, and a React dashboard with automated last-seen alerts.",
    architecture: [
      {
        layer: "01 / Ingestion",
        title: "CCTV Stream & OpenCV",
        detail: "Samples video frames, detects candidate faces, and normalizes alignment before embedding extraction.",
      },
      {
        layer: "02 / Embeddings",
        title: "ArcFace + Pinecone",
        detail: "Generates 512-D ArcFace embeddings and queries vector similarity in real time.",
      },
      {
        layer: "03 / Backend",
        title: "FastAPI + PostgreSQL",
        detail: "Coordinates matching jobs, stores reported cases, and fires automated last-seen alerts.",
      },
      {
        layer: "04 / Review UI",
        title: "React Operator Dashboard",
        detail: "Presents ranked candidate matches with camera timestamps for human verification.",
      },
    ],
    challenges: [
      "Maintaining embedding matching reliability across low-resolution surveillance angles, occlusion, and lighting shifts.",
      "Building fast similarity lookup with low false-positive alert thresholds.",
    ],
    stack: ["Python", "OpenCV", "ArcFace", "FastAPI", "React", "PostgreSQL", "Pinecone"],
    imagePath: "/images/projects/find-missing-people.jpg",
    visualVariant: "find-missing",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "livekit-voice-agent",
    number: "04",
    title: "LiveKit Voice Agent",
    tagline: "Dockerised WebRTC real-time voice AI agent with Pipecat & ElevenLabs TTS (2025)",
    tier: "engineering",
    categories: ["Voice AI", "Generative AI & Agents"],
    status: "Built & Dockerised · 2025",
    overview:
      "Real-time voice AI agent built using WebRTC communication through LiveKit, Pipecat audio pipelines, and ElevenLabs TTS—containerized with Docker for scalable concurrent voice sessions.",
    problem:
      "Standard HTTP request/response voice bots suffer from awkward turn pauses and break down under concurrent multi-user audio sessions.",
    solution:
      "Connected LiveKit WebRTC rooms with Pipecat streaming audio pipelines and ElevenLabs neural TTS inside Docker containers to support responsive concurrent voice sessions.",
    architecture: [
      {
        layer: "01 / Transport",
        title: "LiveKit WebRTC",
        detail: "Handles ultra-low-latency bidirectional audio rooms and concurrent user connections.",
      },
      {
        layer: "02 / Pipeline",
        title: "Pipecat Audio Graph",
        detail: "Streams VAD, speech recognition, LLM turns, and interruption handling.",
      },
      {
        layer: "03 / Synthesis",
        title: "ElevenLabs TTS + Docker",
        detail: "Streams natural voice audio back over WebRTC inside reproducible Docker containers.",
      },
    ],
    challenges: [
      "Handling full-duplex voice barge-in/interruptions smoothly over WebRTC.",
      "Packaging audio workers cleanly in Docker for concurrent session isolation.",
    ],
    stack: ["LiveKit", "Pipecat", "ElevenLabs", "Docker", "WebRTC"],
    imagePath: "/images/projects/livekit-voice-agent.jpg",
    visualVariant: "mh2-vecna",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "ai-class-test-checker",
    number: "05",
    title: "RAG-Based AI Agent for Automated Test Evaluation",
    tagline: "Retrieval-augmented AI agent evaluating student answers against reference materials (2025 – 2026)",
    tier: "engineering",
    categories: ["Generative AI & Agents", "Automation"],
    status: "Built · 2025–2026",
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
    stack: ["LangChain", "Python", "RAG", "Vector Database", "LLMs", "n8n"],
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
    slug: "mh2-vecna",
    number: "07",
    title: "MH2 / Vecna – AI Desktop Assistant",
    tagline: "Wake-word multimodal voice assistant bridging Whisper, Ollama, Gemini & LLaVA",
    tier: "engineering",
    categories: ["Generative AI & Agents", "Voice AI"],
    status: "Active Development",
    overview:
      "A voice-activated multimodal desktop assistant capable of hands-free wake-word detection, Whisper speech transcription, visual screen understanding via LLaVA, hybrid local/cloud LLM reasoning (Ollama + Gemini), and spoken TTS replies.",
    problem:
      "Standard text chat interfaces require constant context switching, while typical voice assistants lack screen awareness and local LLM privacy.",
    solution:
      "Designed a modular Python voice loop integrating wake-word listening, Whisper STT, routing between local Ollama/LLaVA models and Gemini API, and TTS audio responses.",
    architecture: [
      {
        layer: "01 / Trigger",
        title: "Wake-Word & Whisper STT",
        detail: "Monitors microphone locally and transcribes spoken commands.",
      },
      {
        layer: "02 / Reasoning",
        title: "Ollama + Gemini + LLaVA",
        detail: "Routes text and screen/visual context across local and cloud models.",
      },
      {
        layer: "03 / Response",
        title: "Desktop Action & TTS",
        detail: "Executes assistant commands and speaks concise answers.",
      },
    ],
    challenges: [
      "Minimizing end-to-end turn latency across wake-word capture, Whisper STT, LLM generation, and TTS.",
      "Coordinating multimodal context cleanly between local Ollama/LLaVA and Gemini API.",
    ],
    stack: ["Python", "Whisper", "Ollama", "Gemini API", "LLaVA", "TTS"],
    imagePath: "/images/projects/mh2-vecna.jpg",
    visualVariant: "mh2-vecna",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "sarus-lab-robot",
    number: "08",
    title: "Sarus – AI Lab Assistant Robot",
    tagline: "Raspberry Pi 4 robotics platform running locally hosted LLMs via Ollama",
    tier: "engineering",
    categories: ["Robotics & Embedded", "Generative AI & Agents"],
    status: "Prototype / Exploration",
    overview:
      "An intelligent robotics lab assistant built on Raspberry Pi 4 that explores running locally hosted language models via Ollama directly on edge hardware to answer lab queries without constant cloud reliance.",
    problem:
      "Hardware and robotics labs often need quick reference support for pinouts, components, and safety checklists in environments where offline privacy matters.",
    solution:
      "Integrated lightweight local LLM serving with Ollama on Raspberry Pi 4 and Python orchestration to create an interactive physical lab companion.",
    architecture: [
      {
        layer: "01 / Edge Host",
        title: "Raspberry Pi 4 Compute",
        detail: "Serves as the self-contained robot controller and local inference host.",
      },
      {
        layer: "02 / Local LLM",
        title: "Ollama Runtime",
        detail: "Hosts quantized open-weight language models locally for offline reasoning.",
      },
      {
        layer: "03 / Interface",
        title: "Python Robot Bridge",
        detail: "Connects user interaction, prompt context, and hardware state responses.",
      },
    ],
    challenges: [
      "Managing RAM and CPU thermal headroom when running quantized LLMs locally on Raspberry Pi 4.",
      "Keeping prompt templates compact so local inference remains responsive.",
    ],
    stack: ["Raspberry Pi 4", "Python", "LLMs", "Ollama"],
    imagePath: "/images/projects/sarus-robot.jpg",
    visualVariant: "sarus-robot",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "voice-controlled-rpi-robot",
    number: "09",
    title: "Voice-Controlled Raspberry Pi Robot",
    tagline: "Spoken-command robotic actuation pipeline on Raspberry Pi",
    tier: "engineering",
    categories: ["Voice AI", "Robotics & Embedded"],
    status: "Hardware Build",
    overview:
      "A robotic platform that maps natural spoken voice commands into safe, deterministic hardware movement and motor actuation via Python on Raspberry Pi.",
    problem:
      "Controlling mobile hardware platforms typically requires handheld RC transmitters or manual GUI consoles, limiting hands-free operation in lab testing.",
    solution:
      "Built a speech recognition command parser on Raspberry Pi that validates recognized directional intents and translates them into GPIO motor driver signals.",
    architecture: [
      {
        layer: "01 / Audio Input",
        title: "Speech Recognition",
        detail: "Captures spoken commands and parses core navigation intents.",
      },
      {
        layer: "02 / Command Guard",
        title: "Python Intent Mapper",
        detail: "Validates recognized commands against safe movement states and timeouts.",
      },
      {
        layer: "03 / Actuation",
        title: "Raspberry Pi GPIO & Motors",
        detail: "Drives chassis motors smoothly according to validated instructions.",
      },
    ],
    challenges: [
      "Filtering ambient room noise so unintended speech does not trigger motor actuation.",
      "Implementing clean stop safeguards when command recognition confidence is low.",
    ],
    stack: ["Python", "Raspberry Pi", "Speech Recognition", "Robotics"],
    imagePath: "/images/projects/voice-robot.jpg",
    visualVariant: "voice-robot",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "ai-youtube-shorts",
    number: "10",
    title: "AI YouTube Shorts Generator",
    tagline: "Automated script-to-voiceover short-form content pipeline using OpenAI API & ElevenLabs",
    tier: "engineering",
    categories: ["Automation", "Generative AI & Agents", "Voice AI"],
    status: "Automation Workflow",
    overview:
      "A Python content generation pipeline integrating OpenAI language models for concise scriptwriting with ElevenLabs neural voice synthesis to automate short-form video narration production.",
    problem:
      "Producing frequent short-form educational or tech explainer videos requires repetitive scripting, pacing edits, and voiceover recording.",
    solution:
      "Automated topic-to-script generation via the OpenAI API, followed by expressive voiceover rendering through ElevenLabs and Python media assembly.",
    architecture: [
      {
        layer: "01 / Scripting",
        title: "OpenAI API Prompt Chain",
        detail: "Generates tight hook-driven short-form scripts formatted for 60-second pacing.",
      },
      {
        layer: "02 / Voiceover",
        title: "ElevenLabs Speech Synthesis",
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
    stack: ["OpenAI API", "ElevenLabs", "Python", "Automation"],
    imagePath: "/images/projects/youtube-shorts.jpg",
    visualVariant: "shorts-gen",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "line-following-robot",
    number: "11",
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
    slug: "rc-drone-hybrid",
    number: "12",
    title: "RC-Drone Hybrid Vehicle",
    tagline: "Experimental all-terrain robotics concept combining ground & aerial mobility",
    tier: "engineering",
    categories: ["Robotics & Embedded"],
    status: "Experimental Concept",
    overview:
      "An experimental robotics architecture exploring a hybrid platform that merges remote-controlled ground vehicle traversal with drone-inspired propulsion and embedded electronics.",
    problem:
      "Conventional ground rovers struggle with steep obstacles while multi-rotor drones consume high battery power during continuous hovering.",
    solution:
      "Explored an all-terrain hybrid frame and embedded control layout combining ground drive efficiency with auxiliary aerial/hybrid actuation concepts.",
    architecture: [
      {
        layer: "01 / Control",
        title: "Embedded Flight/Drive Controller",
        detail: "Coordinates radio receiver channels across ground and aerial actuator modes.",
      },
      {
        layer: "02 / Power",
        title: "Power Distribution & ESCs",
        detail: "Balances high-current propulsion demands with chassis drive electronics.",
      },
      {
        layer: "03 / Airframe",
        title: "Hybrid Mechanical Layout",
        detail: "Integrates lightweight structural framing for dual-mode mobility exploration.",
      },
    ],
    challenges: [
      "Managing weight-to-thrust trade-offs when combining ground drive components with aerial rotors.",
      "Designing safe mode switching and power isolation between ground and flight subsystems.",
    ],
    stack: ["Robotics", "Embedded Systems", "Electronics"],
    imagePath: null,
    visualVariant: "rc-drone",
    githubUrl: null,
    demoUrl: null,
  },
];
