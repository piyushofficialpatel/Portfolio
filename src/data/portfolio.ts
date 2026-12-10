export type BentoCategory = "All" | "About" | "Work" | "Research";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Research" | "Systems" | "Healthcare AI";
  badge: string;
  accent: string;
  summary: string;
  highlights: string[];
  tech: string[];
  links: { label: string; url: string }[];
  metrics: { label: string; value: string }[];
}

export interface PublicationItem {
  id: string;
  title: string;
  authors: string;
  venue: string;
  status: "Accepted" | "Under Review";
  year: string;
  summary: string;
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  org: string;
  role: string;
  period: string;
  supervisor: string;
  impact: string;
  details: string[];
}

export interface StackIconItem {
  id: string;
  name: string;
  short: string;
  category: string;
  color: string;
  bg: string;
  note: string;
}

export interface PolaroidItem {
  id: string;
  caption: string;
  subcaption: string;
  tag: string;
  rotate: number;
  variant: "avatar" | "gotham" | "dubai" | "triquetra";
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  category: string;
  note: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  date: string;
  readTime: string;
  summary: string;
  body: string[];
  tags: string[];
}

export const PROFILE = {
  name: "Piyush Patel",
  handle: "@piyushofficialpatel",
  role: "UG AI Researcher",
  headline: "I turn ML research ideas into calibrated, accessible systems.",
  bio: "Undergraduate researcher in Electrical Engineering at MMMUT (CGPA 8.6). Research collaborator with Dubai Future Foundation & University of Birmingham Dubai—building multilingual medical SLMs, calibrated decision models (RLCB), and human-centered AI interfaces.",
  location: "India · IST (UTC+5:30)",
  university: "Madan Mohan Malaviya University of Technology",
  degree: "B.Tech — Electrical Engineering (Aug 2025 – Aug 2029)",
  cgpa: "8.6 (1st Year)",
  schooling: "Class 12: 83.0% · Class 10: 87.2% (2023)",
  email: "ppiyush0005@gmail.com",
  availability: "Open to AI Research & ML Engineering Collaborations",
  links: {
    github: "https://github.com/piyushofficialpatel",
    linkedin: "https://www.linkedin.com/in/piyush-patel-751b2a368/",
    scholar: "https://scholar.google.com/citations?user=xgbKJGIAAAAJ&hl=en",
    alphaxiv: "https://www.alphaxiv.org/@piyush-patel-2",
    twitter: "https://x.com/anonymousnoj5",
    openreview: "https://openreview.net/profile?id=%7EPiyush_Patel1",
    email: "mailto:ppiyush0005@gmail.com",
    resumePdf: "/Piyush_Patel_CV.pdf",
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "qwen-jev",
    title: "QWEN-JEV",
    subtitle: "Calibrated Single-Pass Decision Model via Custom 2D Attention RLCB",
    category: "Research",
    badge: "477.89M Params · RLCB",
    accent: "#a78bfa",
    summary:
      "Architected a 477.89M-parameter decision model on a truncated 20-layer Qwen3-0.6B backbone featuring a custom 2D block-causal attention mask, rank-8 LoRA adapters, and a 7.36M-parameter head for single-pass evaluation across Choice, Noul, and Score primitives.",
    highlights: [
      "Custom 2D block-causal attention mask on truncated 20-layer Qwen3-0.6B backbone",
      "Trained via SFT (30K samples) + Reinforcement Learning for Calibrated Decisions (RLCB, 12K samples)",
      "Optimized probability calibration across Choice, Noul, and Score primitives in a single forward pass",
      "Open-sourced all model weights and training datasets on Hugging Face and GitHub",
    ],
    tech: ["PyTorch", "Qwen3-0.6B", "LoRA (PEFT)", "RLCB", "2D Attention", "Hugging Face"],
    links: [{ label: "GitHub", url: "https://github.com/piyushofficialpatel" }],
    metrics: [
      { label: "Parameters", value: "477.89M" },
      { label: "SFT + RLCB", value: "42K samples" },
      { label: "Head Size", value: "7.36M" },
    ],
  },
  {
    id: "kamal",
    title: "KAMAL",
    subtitle: "Preliminary Conversational Symptom-Assistance System",
    category: "Healthcare AI",
    badge: "Top 100 Global · Dubai Future Solutions",
    accent: "#34d399",
    summary:
      "Selected as one of only 100 projects worldwide for Dubai Future Solutions — Prototypes for Humanity (from 1,200 universities across 120 countries). End-to-end multilingual symptom assistant automating patient onboarding and clinical intake.",
    highlights: [
      "Built with Next.js & Groq API for low-latency, context-aware multi-turn symptom assessments",
      "Integrated Whisper for hands-free voice input and real-time UI translation across 4 languages (English, Hindi, Bengali, Arabic)",
      "Built SQLite backend with medical document analysis and automated email reports via Resend",
      "Showcased in Dubai as 1 of 100 global Prototypes for Humanity selections",
    ],
    tech: ["Next.js", "Groq API", "Whisper", "SQLite", "Resend", "Multilingual NLP"],
    links: [{ label: "GitHub", url: "https://github.com/piyushofficialpatel" }],
    metrics: [
      { label: "Global Selection", value: "Top 100 / 1,200 Univs" },
      { label: "Languages", value: "4 (EN/HI/BN/AR)" },
      { label: "Voice Input", value: "Whisper" },
    ],
  },
  {
    id: "medaidlm",
    title: "MedAidLM & MedAidDialog",
    subtitle: "Quantized Multilingual Medical SLMs via LoRA SFT + GRPO",
    category: "Research",
    badge: "DFF × UoB Dubai",
    accent: "#38bdf8",
    summary:
      "Developed quantized small language models using LoRA-based SFT and optional GRPO optimization to run preliminary medical consultations without high-end compute—serving 600M+ underserved native speakers.",
    highlights: [
      "LoRA-based SFT + GRPO reinforcement learning on quantized SLMs for edge/low-compute deployment",
      "Introduced MedAidDialog multilingual multi-turn medical dialogue corpus",
      "Directly targets preliminary clinical guidance in native languages for rural communities",
    ],
    tech: ["PEFT", "TRL (GRPO)", "Quantized SLMs", "PyTorch", "Ollama"],
    links: [{ label: "GitHub", url: "https://github.com/piyushofficialpatel" }],
    metrics: [
      { label: "Target Reach", value: "600M+ speakers" },
      { label: "Optimization", value: "LoRA + GRPO" },
      { label: "Compute", value: "Low-resource" },
    ],
  },
  {
    id: "indicmeddialog",
    title: "IndicMedDialog",
    subtitle: "Parallel Multi-Turn Medical Dialogue Dataset Across 9 Indic Languages",
    category: "Systems",
    badge: "Accepted · BioNLP@ACL2026",
    accent: "#f5c451",
    summary:
      "Architected and curated a parallel multi-turn medical dialogue dataset spanning English and 9 Indic languages (Hindi, Bengali, Marathi, Tamil, and more) across 12 disease categories.",
    highlights: [
      "Covers English + 9 Indic languages across 12 distinct disease categories",
      "Powers localized multi-turn diagnostic screening in underserved rural regions",
      "Accepted at BioNLP@ACL2026 with University of Birmingham Dubai",
    ],
    tech: ["NLP", "Dataset Engineering", "Indic Languages", "Evals", "Python"],
    links: [{ label: "GitHub", url: "https://github.com/piyushofficialpatel" }],
    metrics: [
      { label: "Languages", value: "EN + 9 Indic" },
      { label: "Diseases", value: "12 categories" },
      { label: "Venue", value: "ACL 2026" },
    ],
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: "medaid-1",
    title: "MedAidDialog1: A Multilingual Multi-Turn Medical Dialogue Dataset for Accessible Healthcare",
    authors: "Shubham Kumar Nigam, Suparnojit Sarkar, Piyush Patel",
    venue: "MeLLM@ACL2026",
    status: "Accepted",
    year: "2026",
    summary:
      "Multilingual multi-turn medical dialogue benchmark and fine-tuned small language models enabling accessible preliminary healthcare triage.",
    tags: ["ACL 2026", "MeLLM", "Multilingual SLMs"],
  },
  {
    id: "indicmed",
    title: "IndicMedDialog: A Parallel Multi-Turn Medical Dialogue Dataset for Accessible Healthcare in Indic Languages",
    authors: "Shubham Kumar Nigam, Suparnojit Sarkar, Piyush Patel",
    venue: "BioNLP@ACL2026",
    status: "Accepted",
    year: "2026",
    summary:
      "Parallel clinical dialogue corpus across English and 9 Indic languages spanning 12 disease categories for low-resource medical screening.",
    tags: ["ACL 2026", "BioNLP", "9 Indic Languages"],
  },
  {
    id: "medaid-2",
    title: "MedAidDialog2: A Multilingual Multi-Turn Medical Dialogue Dataset for Accessible Healthcare",
    authors: "Shubham Kumar Nigam, Piyush Patel, Suparnojit Sarkar, Ritabrata Mandal, Sauleh Eetemadi",
    venue: "EACL@2027",
    status: "Under Review",
    year: "2027",
    summary:
      "Expanded multilingual multi-turn clinical dialogue benchmark with GRPO-aligned lightweight medical reasoning evaluation.",
    tags: ["EACL 2027", "Under Review", "GRPO"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "dff-uob",
    org: "Dubai Future Foundation (DFF) × University of Birmingham Dubai",
    role: "Researcher Collaborator",
    period: "Apr 2026 – Aug 2026",
    supervisor: "Dr. Shubham Kumar Nigam, Sauleh Eetemadi",
    impact: "Serving 600M+ people lacking healthcare access via native-language quantized SLMs.",
    details: [
      "Developed MedAidLM via LoRA-based SFT with optional GRPO optimization on quantized small language models.",
      "Introduced multilingual multi-turn medical dialogue dataset MedAidDialog for low-compute deployment.",
    ],
  },
  {
    id: "uob-dubai",
    org: "University of Birmingham Dubai",
    role: "Research Intern",
    period: "Nov 2025 – Mar 2026",
    supervisor: "Dr. Shubham Kumar Nigam",
    impact: "Bridged preliminary medical screening gaps across English and 9 Indic languages.",
    details: [
      "Architected and curated IndicMedDialog across 12 disease categories (Hindi, Bengali, Marathi, Tamil & more).",
      "Engineered a localized multi-turn diagnostic framework for underserved, low-resource rural regions.",
    ],
  },
];

export const AWARDS = [
  {
    title: "Dubai Future Solutions — Prototypes for Humanity",
    detail: "Selected as 1 of 100 projects worldwide (1,200 universities, 120 countries) to showcase KAMAL in Dubai.",
    year: "2026",
  },
  {
    title: "Hackstorm 2025 — Top 50 / 2,500+ Teams",
    detail: "Collaborated in Team INVICTUS securing top-50 placement in the College-Level Round.",
    year: "2025",
  },
];

export const STACK_ICONS: StackIconItem[] = [
  { id: "pytorch", name: "PyTorch", short: "PT", category: "Deep Learning", color: "#ee4c2c", bg: "#2b1613", note: "Custom 2D attention & LoRA training" },
  { id: "hf", name: "Hugging Face", short: "HF", category: "Models & Datasets", color: "#ffd21e", bg: "#26210c", note: "Open-sourced QWEN-JEV & corpora" },
  { id: "python", name: "Python", short: "PY", category: "Language", color: "#4b8bbe", bg: "#11202c", note: "Primary ML & eval pipeline language" },
  { id: "trl", name: "TRL / GRPO", short: "RL", category: "Alignment", color: "#a78bfa", bg: "#1f1833", note: "GRPO & RLCB probability calibration" },
  { id: "peft", name: "PEFT / LoRA", short: "LR", category: "Fine-Tuning", color: "#38bdf8", bg: "#102430", note: "Rank-8 adapters on quantized SLMs" },
  { id: "nextjs", name: "Next.js", short: "NX", category: "Frontend", color: "#ffffff", bg: "#17191f", note: "KAMAL UI & interactive web apps" },
  { id: "groq", name: "Groq API", short: "GQ", category: "Inference", color: "#f97316", bg: "#2a170c", note: "Sub-second clinical dialogue" },
  { id: "fastapi", name: "FastAPI", short: "FA", category: "Backend", color: "#009688", bg: "#0c2421", note: "Model serving & clinical APIs" },
  { id: "langchain", name: "LangChain", short: "LC", category: "RAG / Agents", color: "#34d399", bg: "#0f261e", note: "Multi-turn RAG & eval workflows" },
  { id: "ollama", name: "Ollama", short: "OL", category: "Local SLMs", color: "#e5e7eb", bg: "#1e2028", note: "Local quantized model inference" },
  { id: "c", name: "C", short: "C", category: "Systems", color: "#60a5fa", bg: "#121f33", note: "Low-level systems foundations" },
  { id: "tf", name: "TensorFlow", short: "TF", category: "ML Framework", color: "#ff6f00", bg: "#29180b", note: "Neural architectures & Keras" },
  { id: "claude", name: "Claude Code", short: "CC", category: "AI Tooling", color: "#d97757", bg: "#291812", note: "Agentic research & coding workflow" },
  { id: "colab", name: "Colab / Kaggle", short: "CG", category: "Compute", color: "#f59e0b", bg: "#291e0b", note: "GPU experimentation & benchmarks" },
];

export const POLAROIDS: PolaroidItem[] = [
  {
    id: "me",
    caption: "that's me",
    subcaption: "Piyush Patel · UG AI Researcher",
    tag: "MMMUT '29",
    rotate: -2.5,
    variant: "avatar",
  },
  {
    id: "dubai",
    caption: "Dubai Future Solutions",
    subcaption: "Top 100 / 1,200 Univs · KAMAL",
    tag: "Prototype for Humanity",
    rotate: 2.2,
    variant: "dubai",
  },
  {
    id: "gotham",
    caption: "Night Shift Mode",
    subcaption: "\"The night is darkest just before the dawn.\"",
    tag: "Wayne Tech Lab",
    rotate: -1.6,
    variant: "gotham",
  },
  {
    id: "windenburg",
    caption: "Sic Mundus Creatus Est",
    subcaption: "Past · Present · Future are connected",
    tag: "33-Year Cycle",
    rotate: 1.8,
    variant: "triquetra",
  },
];

export const TRIQUETRA_ERAS = [
  {
    era: "Past · 2025",
    label: "Foundations & Systems",
    color: "#94a3b8",
    title: "MMMUT, Hackstorm & IndicMedDialog",
    detail:
      "Started B.Tech in Electrical Engineering (8.6 CGPA), ranked Top 50/2,500+ in Hackstorm 2025, and joined University of Birmingham Dubai to curate IndicMedDialog across 9 Indic languages.",
  },
  {
    era: "Present · 2026",
    label: "Calibrated Models & Global Impact",
    color: "#f5c451",
    title: "ACL 2026 Papers, QWEN-JEV & Dubai",
    detail:
      "2 papers accepted at ACL 2026 (MeLLM & BioNLP), collaborated with Dubai Future Foundation on MedAidLM (GRPO), trained QWEN-JEV (RLCB), and selected Top 100 globally for KAMAL.",
  },
  {
    era: "Future · 2027+",
    label: "The Cycle Continues",
    color: "#38bdf8",
    title: "EACL 2027 & Open Calibrated AI",
    detail:
      "MedAidDialog2 under review at EACL@2027—pushing small, calibrated, trustworthy AI systems that run on everyday hardware for underserved communities.",
  },
];

export const BOOKS_READ: BookItem[] = [
  {
    id: "kite-runner",
    title: "The Kite Runner",
    author: "Khaled Hosseini",
    category: "Fiction",
    note: "Loyalty, guilt, and redemption across decades in Afghanistan.",
  },
  {
    id: "alchemist",
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    note: "Listening to curiosity and staying committed to one's personal journey.",
  },
  {
    id: "thousand-splendid-suns",
    title: "A Thousand Splendid Suns",
    author: "Khaled Hosseini",
    category: "Fiction",
    note: "Quiet resilience, sacrifice, and companionship against immense hardship.",
  },
  {
    id: "annihilation-of-caste",
    title: "Annihilation of Caste",
    author: "B. R. Ambedkar",
    category: "Social Thought",
    note: "Sharp philosophical critique of social hierarchy and the case for equality.",
  },
  {
    id: "crime-and-punishment",
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    category: "Classic",
    note: "A deep psychological portrait of conscience, alienation, and morality.",
  },
  {
    id: "diary-of-a-young-girl",
    title: "The Diary of a Young Girl",
    author: "Anne Frank",
    category: "Memoir",
    note: "Honest reflections on humanity, hope, and everyday courage in wartime.",
  },
  {
    id: "and-the-mountains-echoed",
    title: "And the Mountains Echoed",
    author: "Khaled Hosseini",
    category: "Fiction",
    note: "Interwoven lives shaped by family, memory, and the choices we inherit.",
  },
  {
    id: "mans-search-for-meaning",
    title: "Man's Search for Meaning",
    author: "Viktor E. Frankl",
    category: "Philosophy",
    note: "Finding purpose and inner freedom even in the hardest human circumstances.",
  },
  {
    id: "the-blue-umbrella",
    title: "The Blue Umbrella",
    author: "Ruskin Bond",
    category: "Fiction",
    note: "A gentle mountain story about envy, kindness, and letting go.",
  },
];

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: "building-this-desk-portfolio",
    title: "Building This Interactive Desk Portfolio",
    date: "Dec 2026",
    readTime: "2 min read",
    summary:
      "A small note on designing a tactile 3D room, CRT workstation, and desk objects instead of a standard scroll page.",
    body: [
      "I wanted this portfolio to feel like walking up to a real desk rather than reading a static template.",
      "Scrolling moves from the lit CRT monitor into a top-down workspace where everything is interactive: insert the SD card into the PC to browse publications, projects, and awards, open the Field Notes notebook, check the watch, play a track on the earbuds, or launch the little Batman flight game.",
      "Built with Next.js, Tailwind CSS, Framer Motion, and lightweight Web Audio synthesis so every click feels physical and fast.",
    ],
    tags: ["Portfolio", "Next.js", "Interactive UI"],
  },
];
