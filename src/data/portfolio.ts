export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: "AI & Agents" | "Security & RAG";
  highlights: string[];
  tech: string[];
  githubUrl: string;
  status: string;
}

export interface CareerGoal {
  title: string;
  subtitle: string;
  description: string;
  tag: string;
}

export interface SkillGroup {
  title: string;
  badge: string;
  description: string;
  items: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
  content: string[];
}

export const PROFILE = {
  name: "Aaditya Shukla",
  shortName: "Aaditya",
  headline: "1st-Year B.Tech CSE Student & Aspiring AI/ML Engineer",
  badge: "B.Tech CSE '30 • ABES • Exploring AI & Systems",
  bio: "First-year Computer Science undergraduate at ABES Engineering College, building a strong foundation in C++, Python, and Data Structures while exploring multi-agent AI systems and applied machine learning. Driven by curiosity, clean engineering, and long-term technical depth.",
  location: "India",
  education: {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "ABES Engineering College",
    period: "2026 – 2030 (1st Year)",
  },
  email: "aadityashukla377@gmail.com",
  github: "https://github.com/aaditya-cse",
  linkedin: "https://www.linkedin.com/in/aadityashukla377",
};

export const CAREER_GOALS: CareerGoal[] = [
  {
    title: "IISc Bangalore (M.Tech / Research)",
    subtitle: "Graduate Research in AI & Systems",
    description:
      "Targeting a top rank in GATE CSE & GATE DA to pursue advanced research in machine learning, intelligent systems, and core computer science at IISc Bangalore.",
    tag: "Research & Academia",
  },
  {
    title: "Intelligence Bureau (IB Tech)",
    subtitle: "ACIO-II / Tech via GATE & Interview",
    description:
      "Aspiring to contribute to national technical intelligence and cybersecurity infrastructure by qualifying through GATE CSE/DA and technical interviews.",
    tag: "National Tech Service",
  },
  {
    title: "Product & AI Engineering",
    subtitle: "High-Impact Software & ML Roles",
    description:
      "Building production-grade AI applications, sharpening algorithmic problem-solving, and shipping open-source projects toward top product and AI engineering teams.",
    tag: "Industry & Engineering",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "agentops-bi-studio",
    title: "AgentOps BI Studio",
    subtitle: "Autonomous 5-Agent LangGraph Swarm & AutoML Intelligence",
    description:
      "A deterministic, self-healing 5-agent swarm orchestrated with LangGraph that turns messy e-commerce tabular datasets into boardroom-grade business intelligence—featuring pure-NumPy AutoML clustering, predictive trend forecasting, and unit-economics modeling in ~1.1 seconds.",
    category: "AI & Agents",
    highlights: [
      "5-Agent LangGraph Swarm",
      "32/32 Pytest Passing",
      "OWASP AST Sandbox",
      "WCAG 2.1 AA",
    ],
    tech: ["Python 3.12", "LangGraph", "Groq LPU", "Flask 3.1+", "NumPy", "Pytest"],
    githubUrl:
      "https://github.com/aaditya-cse/Ecommerce-_Segementation_and_Sales_Performance_Project",
    status: "Open Source",
  },
  {
    id: "trusthire-ai",
    title: "TrustHire AI Enterprise",
    subtitle: "Autonomous 5-Agent Recruitment Security Swarm",
    description:
      "Zero-trust recruitment intelligence system designed to protect students from fake internships, lookalike corporate domains, upfront fee scams, and messaging redirection—powered by sub-50ms embedded vector RAG and multi-agent risk reporting.",
    category: "Security & RAG",
    highlights: [
      "Sub-50ms Vector RAG",
      "30/30 Unit Assertions",
      "Vercel Serverless Ready",
    ],
    tech: ["Python", "LangGraph", "Embedded Vector RAG", "Flask", "Vercel", "Pytest"],
    githubUrl: "https://github.com/aaditya-cse/trusthire-ai",
    status: "Open Source",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Currently Learning & Building",
    badge: "Active Foundations",
    description:
      "Core languages and engineering habits I am actively practicing right now in my first year.",
    items: [
      "C++ & Data Structures",
      "Python Programming",
      "Git & GitHub",
      "HTML, CSS & Tailwind",
      "Next.js & TypeScript Basics",
      "Problem Solving & Logic",
    ],
  },
  {
    title: "Future Skills to Master — AI & Data",
    badge: "Learning Next",
    description:
      "Tools and domains on my learning path as I grow toward AI/ML engineering and data science.",
    items: [
      "NumPy & Pandas",
      "Scikit-Learn & Classical ML",
      "PyTorch & Deep Learning",
      "LangGraph & Multi-Agent AI",
      "Vector Databases & RAG",
      "SQL & Data Analytics",
    ],
  },
  {
    title: "Future Skills to Master — Core CS & Systems",
    badge: "Learning Next",
    description:
      "Foundational computer science and backend engineering subjects I plan to master across my degree.",
    items: [
      "Operating Systems & DBMS",
      "Computer Networks",
      "Probability, Stats & Linear Algebra",
      "FastAPI / Flask Backends",
      "Docker & Cloud Deployment",
      "System Design",
    ],
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "deterministic-langgraph-swarms",
    title: "Avoiding LLM Math Hallucinations in Multi-Agent BI Swarms",
    excerpt:
      "Lessons from exploring AgentOps BI Studio: why separating deterministic NumPy/Python computation from LLM reasoning makes agentic analytics reliable.",
    date: "Dec 2026",
    readTime: "4 min read",
    tag: "AI Agents",
    content: [
      "When building analytics workflows with large language models, one of the earliest failure modes is arithmetic hallucination: an LLM summarizing a revenue table often invents percentages or miscalculates totals.",
      "In AgentOps BI Studio, the key architectural lesson is separating deterministic computation from language synthesis. Pure NumPy and Python handle data hygiene scoring, clustering, and unit-economics calculations inside a restricted AST sandbox.",
      "Once verified numbers are produced, the agent swarm formats insights and recommendations around grounded metrics rather than raw guesswork—resulting in fast, testable, and reproducible outputs.",
    ],
  },
  {
    slug: "zero-trust-recruitment-rag",
    title: "How Sub-50ms Embedded Vector RAG Helps Flag Internship Scams",
    excerpt:
      "Exploring how domain auditing, monetary-fraud pattern extraction, and lightweight vector retrieval work together in TrustHire AI.",
    date: "Nov 2026",
    readTime: "5 min read",
    tag: "Security & RAG",
    content: [
      "First-year and second-year college students are frequent targets of fake internship offers—ranging from lookalike corporate domains to upfront 'training kit' fees.",
      "TrustHire AI approaches this as a multi-stage verification problem: inspecting sender domains, detecting high-risk payment or Telegram redirection patterns, and matching offer text against known scam signatures using embedded vector RAG.",
      "Keeping the vector retrieval lightweight and embedded allows sub-50ms lookups without heavy external infrastructure, making it practical for serverless deployments.",
    ],
  },
  {
    slug: "first-year-cse-mindset",
    title: "Starting B.Tech CSE: Why Foundations Come Before Hype",
    excerpt:
      "Reflections as a 1st-year CSE student on balancing curiosity for modern AI agents with the patience needed to master C++, DSA, and math.",
    date: "Nov 2026",
    readTime: "3 min read",
    tag: "Learning",
    content: [
      "It is tempting in your first year of engineering to jump straight into every new AI framework. While exploring modern tools sparks excitement, long-term engineering depth comes from fundamentals.",
      "Right now, my focus is on building rock-solid habits in C++, Data Structures & Algorithms, Python, and mathematics—while using projects as a playground to see how real systems fit together.",
      "Every complex ML or systems architecture eventually boils down to clean logic, data structures, and disciplined problem solving.",
    ],
  },
];
