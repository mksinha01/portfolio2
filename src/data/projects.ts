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
    title: "Smart Goggles – Blind Vision Assistant",
    tagline: "Wearable edge computer vision & OCR audio guide for visually impaired navigation",
    tier: "flagship",
    categories: ["Computer Vision", "Voice AI", "Robotics & Embedded"],
    status: "Hardware Prototype",
    overview:
      "An assistive wearable vision system built on Raspberry Pi combining real-time YOLO object detection, OpenCV frame preprocessing, optical character recognition (OCR), and speech synthesis to translate visual surroundings into spoken audio cues.",
    problem:
      "Visually impaired individuals face daily barriers navigating unfamiliar indoor and outdoor spaces, identifying nearby obstacles, and reading printed signage or labels independently without bulky or cloud-dependent hardware.",
    solution:
      "Engineered a wearable Raspberry Pi vision pipeline that captures live camera frames, runs YOLOv5/YOLOv8 object detection alongside OCR text extraction, filters redundant detections, and delivers concise real-time Text-to-Speech (TTS) audio feedback.",
    architecture: [
      {
        layer: "01 / Capture",
        title: "Camera Module + OpenCV",
        detail: "Captures live wearer POV frames with adaptive resizing and frame-rate throttling for edge thermal stability.",
      },
      {
        layer: "02 / Perception",
        title: "YOLOv5 / YOLOv8 + OCR",
        detail: "Detects obstacles and everyday objects in real time while extracting readable text from signs and documents.",
      },
      {
        layer: "03 / Filtering",
        title: "Scene Priority Logic",
        detail: "Deduplicates repeated detections and prioritizes urgent proximity objects before spoken narration.",
      },
      {
        layer: "04 / Output",
        title: "Offline TTS Audio Feedback",
        detail: "Converts concise scene summaries and OCR text into clear spoken cues through wearable audio output.",
      },
    ],
    challenges: [
      "Balancing inference latency and memory constraints while running computer vision models on Raspberry Pi edge hardware.",
      "Preventing repetitive audio clutter so the wearer hears meaningful spatial updates rather than constant frame-by-frame alerts.",
      "Handling variable lighting and motion blur during mobile camera capture before OCR and detection.",
    ],
    stack: ["Python", "Raspberry Pi", "YOLOv5/YOLOv8", "OpenCV", "OCR", "TTS"],
    imagePath: null,
    visualVariant: "smart-goggles",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "mh2-vecna",
    number: "02",
    title: "MH2 / Vecna – AI Desktop Assistant",
    tagline: "Wake-word multimodal voice assistant bridging Whisper, Ollama, Gemini & LLaVA",
    tier: "flagship",
    categories: ["Generative AI & Agents", "Voice AI"],
    status: "Active Development",
    overview:
      "A voice-activated multimodal desktop assistant capable of hands-free wake-word detection, natural speech transcription, screen/visual context understanding via LLaVA, hybrid local-and-cloud LLM reasoning (Ollama + Gemini), and spoken responses.",
    problem:
      "Standard text chat interfaces require constant context switching, while typical voice assistants lack visual screen awareness, flexible local LLM privacy, and extensible developer workflows.",
    solution:
      "Designed a modular Python voice loop integrating wake-word listening, Whisper Speech-to-Text, intelligent routing between local Ollama models and Gemini/LLaVA multimodal models, and responsive TTS output.",
    architecture: [
      {
        layer: "01 / Trigger",
        title: "Wake-Word & Audio Capture",
        detail: "Continuously monitors microphone stream locally and activates capture cleanly upon wake-word detection.",
      },
      {
        layer: "02 / Speech",
        title: "Whisper STT Engine",
        detail: "Transcribes spoken commands accurately into structured natural-language queries.",
      },
      {
        layer: "03 / Reasoning",
        title: "Ollama + Gemini + LLaVA",
        detail: "Routes text and visual/screen context across local Ollama LLMs, Gemini API, and LLaVA multimodal vision.",
      },
      {
        layer: "04 / Response",
        title: "Action Execution & TTS",
        detail: "Synthesizes concise spoken replies via Text-to-Speech while executing desktop assistant tasks.",
      },
    ],
    challenges: [
      "Minimizing end-to-end turn latency across wake-word capture, Whisper transcription, LLM generation, and TTS playback.",
      "Coordinating multimodal context payloads cleanly between local models (Ollama/LLaVA) and cloud APIs (Gemini).",
      "Handling microphone state transitions so assistant speech does not re-trigger wake-word listening.",
    ],
    stack: ["Python", "Whisper", "Ollama", "Gemini API", "LLaVA", "TTS"],
    imagePath: null,
    visualVariant: "mh2-vecna",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "find-missing-people",
    number: "03",
    title: "Find Missing People – AI Surveillance Concept",
    tagline: "Proposed face-embedding search architecture matching missing-person queries across CCTV streams",
    tier: "flagship",
    categories: ["Computer Vision", "Generative AI & Agents"],
    status: "Concept / In Development",
    overview:
      "A proposed full-stack computer vision search system designed to index facial embeddings from CCTV video feeds and match reported missing-person photographs with timestamped candidate alerts.",
    problem:
      "Manual review of hours of multi-camera CCTV footage during missing-person investigations is slow, error-prone, and severely delays critical early search response.",
    solution:
      "Architected a decoupled backend pipeline using OpenCV frame sampling, ArcFace facial embeddings, vector similarity indexing, FastAPI endpoints, Redis queuing, PostgreSQL metadata persistence, and a React investigator dashboard.",
    architecture: [
      {
        layer: "01 / Ingestion",
        title: "CCTV Stream & OpenCV",
        detail: "Samples video frames, detects candidate faces, and normalizes alignment before embedding extraction.",
      },
      {
        layer: "02 / Embeddings",
        title: "ArcFace Vectorization",
        detail: "Generates high-dimensional facial embeddings and stores/queries similarity vectors in Pinecone.",
      },
      {
        layer: "03 / Backend",
        title: "FastAPI + Redis + PostgreSQL",
        detail: "Coordinates async matching jobs via Redis, persists case records in PostgreSQL, and exposes REST endpoints.",
      },
      {
        layer: "04 / Review UI",
        title: "React Operator Dashboard",
        detail: "Presents ranked candidate matches with camera timestamps for human verification before action.",
      },
    ],
    challenges: [
      "Maintaining embedding matching reliability across low-resolution surveillance angles, occlusion, and lighting shifts.",
      "Designing a queue-backed FastAPI + Redis ingestion pipeline capable of processing multiple camera feeds asynchronously.",
      "Building human-in-the-loop verification thresholds to reduce false-positive matches in sensitive investigations.",
    ],
    stack: ["FastAPI", "React", "PostgreSQL", "Redis", "OpenCV", "ArcFace", "Pinecone"],
    imagePath: null,
    visualVariant: "find-missing",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "sarus-lab-robot",
    number: "04",
    title: "Sarus – AI Lab Assistant Robot",
    tagline: "Raspberry Pi 4 robotics platform running locally hosted LLMs via Ollama",
    tier: "engineering",
    categories: ["Robotics & Embedded", "Generative AI & Agents"],
    status: "Prototype / Exploration",
    overview:
      "An intelligent robotics lab assistant built on Raspberry Pi 4 that explores running locally hosted language models via Ollama directly on edge hardware to answer lab queries and assist makers without constant cloud reliance.",
    problem:
      "Hardware and robotics labs often need quick reference support for pinouts, components, and safety checklists in environments where offline privacy or intermittent connectivity matters.",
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
        detail: "Hosts quantized open-weight language models locally for offline lab reasoning.",
      },
      {
        layer: "03 / Interface",
        title: "Python Robot Bridge",
        detail: "Connects user interaction, prompt context, and hardware state responses.",
      },
    ],
    challenges: [
      "Managing RAM and CPU thermal headroom when running quantized LLMs locally on Raspberry Pi 4.",
      "Keeping prompt templates compact so local model inference remains responsive.",
    ],
    stack: ["Raspberry Pi 4", "Python", "LLMs", "Ollama"],
    imagePath: null,
    visualVariant: "sarus-robot",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "voice-controlled-rpi-robot",
    number: "05",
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
      "Built a speech recognition command parser on Raspberry Pi that validates recognized directional/action intents and translates them into GPIO motor driver signals.",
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
        detail: "Drives chassis motors smoothly according to validated directional instructions.",
      },
    ],
    challenges: [
      "Filtering ambient room noise so unintended speech does not trigger motor actuation.",
      "Implementing clean stop safeguards when command recognition confidence is low.",
    ],
    stack: ["Python", "Raspberry Pi", "Speech Recognition", "Robotics"],
    imagePath: null,
    visualVariant: "voice-robot",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "ai-class-test-checker",
    number: "06",
    title: "AI Class Test Checker Agent",
    tagline: "Automated n8n + LLM workflow for rubric-guided student answer evaluation",
    tier: "engineering",
    categories: ["Automation", "Generative AI & Agents"],
    status: "Automation Concept",
    overview:
      "An AI workflow automation system built with n8n and Large Language Models to evaluate student test responses against structured instructor rubrics and generate feedback.",
    problem:
      "Grading descriptive class assessments manually consumes significant instructor time and delays actionable feedback for students.",
    solution:
      "Designed an automated n8n agent workflow that ingests submissions, evaluates answers step-by-step against predefined rubric criteria using LLMs, and outputs structured scores and explanations.",
    architecture: [
      {
        layer: "01 / Trigger",
        title: "n8n Submission Webhook",
        detail: "Receives student response batches and matching question rubrics.",
      },
      {
        layer: "02 / Evaluation",
        title: "LLM Grading Agent",
        detail: "Scores answers against key rubric points and drafts constructive feedback.",
      },
      {
        layer: "03 / Output",
        title: "Structured Grade Report",
        detail: "Logs marks, justifications, and flagged edge cases for instructor review.",
      },
    ],
    challenges: [
      "Enforcing consistent rubric adherence and structured JSON scoring outputs across varied student phrasing.",
      "Flagging ambiguous or borderline answers for human educator review rather than silent auto-grading.",
    ],
    stack: ["n8n", "LLMs", "AI Agents", "Automation"],
    imagePath: null,
    visualVariant: "test-checker",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "ai-youtube-shorts",
    number: "07",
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
      "Automated topic-to-script generation via the OpenAI API, followed by expressive voiceover rendering through ElevenLabs and Python media pipeline assembly.",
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
      "Prompting concise scripts that fit strict short-form duration limits without losing technical clarity.",
      "Synchronizing generated narration timing cleanly across automated script chunks.",
    ],
    stack: ["OpenAI API", "ElevenLabs", "Python", "Automation"],
    imagePath: null,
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
        detail: "Executes differential wheel speeds for stable cornering and straight runs.",
      },
    ],
    challenges: [
      "Tuning sensor thresholds and motor PWM response across varying ambient lighting and track curvature.",
      "Preventing overshooting on tight bends through responsive turning states.",
    ],
    stack: ["Arduino", "IR Sensors", "Motor Driver", "Embedded C"],
    imagePath: null,
    visualVariant: "line-follower",
    githubUrl: null,
    demoUrl: null,
  },
  {
    slug: "rc-drone-hybrid",
    number: "09",
    title: "RC-Drone Hybrid Vehicle",
    tagline: "Experimental all-terrain robotics concept combining ground & aerial mobility",
    tier: "engineering",
    categories: ["Robotics & Embedded"],
    status: "Experimental Concept",
    overview:
      "An experimental robotics architecture exploring a hybrid platform that merges remote-controlled ground vehicle traversal with drone-inspired propulsion and embedded electronics.",
    problem:
      "Conventional ground rovers struggle with steep obstacles while multi-rotor drones consume high battery power during continuous hovering over long missions.",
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
      "Managing weight-to-thrust trade-offs when combining ground wheels/drive components with aerial rotors.",
      "Designing safe mode switching and power isolation between ground and flight subsystems.",
    ],
    stack: ["Robotics", "Embedded Systems", "Electronics"],
    imagePath: null,
    visualVariant: "rc-drone",
    githubUrl: null,
    demoUrl: null,
  },
];

