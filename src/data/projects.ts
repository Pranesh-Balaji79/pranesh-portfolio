export type ProjectVisualKind = "voice" | "agri" | "scheme";

export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  tags: string[];
  visual: ProjectVisualKind;
  /** Set to the repository URL once it is public. Leave null to link to the GitHub profile. */
  githubUrl: string | null;
  /** Set only when a verified live URL exists. Leave null to hide the button. */
  liveUrl: string | null;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "RescueVoice",
    category: "Voice AI / LLMs / Real-Time Communication",
    description:
      "An interruption-aware real-time voice AI agent designed to make voice interactions more natural, responsive and context-aware.",
    features: [
      "Real-time interruption detection",
      "Cancellation of outdated responses",
      "Rejection of stale tool results",
      "Intelligent context management",
      "Improved responsiveness in LLM-powered voice systems",
    ],
    tags: ["Voice AI", "LLMs", "Real-Time Communication"],
    visual: "voice",
    githubUrl: null,
    liveUrl: null,
  },
  {
    number: "02",
    title: "AgriFlow",
    category: "AI Agents / Smart Agriculture",
    description:
      "An AI-powered agricultural platform designed to reduce farmers' waiting time and information gaps through slot booking and real-time queue tracking.",
    features: [
      "Slot booking",
      "Real-time queue tracking",
      "Least-congested procurement centre recommendations",
      "Logistics tracking",
      "Payment monitoring",
      "AI agent recommending procurement centres or direct marketplaces",
    ],
    tags: ["Artificial Intelligence", "AI Agents", "Smart Agriculture"],
    visual: "agri",
    githubUrl: null,
    liveUrl: null,
  },
  {
    number: "03",
    title: "SchemeConnect",
    category: "Artificial Intelligence / Web Development",
    description:
      "A centralized platform that helps Tamil Nadu students discover government schemes and scholarships based on their eligibility.",
    features: [
      "Eligibility-based scheme discovery",
      "Organized government scheme information",
      "ConnectAI assistant",
      "Interactive, student-friendly AI guidance",
    ],
    tags: ["Artificial Intelligence", "ConnectAI", "Web Development"],
    visual: "scheme",
    githubUrl: null,
    liveUrl: null,
  },
];
