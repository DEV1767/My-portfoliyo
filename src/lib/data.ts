// src/lib/data.ts
// Single source of truth for all content extracted strictly from Shivam Chaudhary's updated résumé PDF.

export interface Profile {
  name: string;
  firstName: string;
  role: string;
  heroHeadline: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  resumeSummary: string;
  quote: string;
  github: string;
  linkedin: string;
  leetcode: string;
  portfolioUrl: string;
  resumePath: string;
  idNumber: string;
  dept: string;
  validTill: string;
}

export interface NavItem {
  id: string;
  label: string;
  index: string;
}

export type SkillFamily =
  | 'Languages & Libraries'
  | 'Generative & Agentic AI'
  | 'Backend Development'
  | 'Tools & Platforms';

export interface SkillElement {
  num: number;
  symbol: string;
  name: string;
  family: SkillFamily;
  isBrand: boolean;
  logoKey: string;
  projects: string[];
  accentColor?: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  kicker: string;
  date: string;
  description: string;
  features: string[];
  tech: string[];
  github?: string;
  liveUrl?: string;
  illustrativeUiType: 'rag-terminal' | 'ide-debugger' | 'event-dashboard';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  bullets: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  url?: string;
}

export interface AchievementItem {
  id: string;
  index: string;
  platform: string;
  label: string;
  caption: string;
  detail: string;
  metric: number;
  metricSuffix: string;
  metricLabel: string;
  logo: string;
  url?: string;
  badge?: string;
}

export const PROFILE: Profile = {
  name: 'Shivam Chaudhary',
  firstName: 'SHIVAM',
  role: 'Backend Developer | Generative AI & Agentic AI',
  heroHeadline: 'Backend & Agentic AI Developer.',
  email: 'Shivamchy076@gmail.com',
  phone: '+91 7667736039',
  phoneHref: 'tel:+917667736039',
  location: 'Shimoga, Karnataka / Kanpur, UP',
  resumeSummary:
    'AI & Machine Learning undergraduate and backend developer building RAG chatbots, AI agents, and REST APIs in Python and Node.js, with experience shipping live systems and evaluating LLM quality. Seeking a backend or GenAI developer role.',
  quote:
    'Building RAG chatbots, autonomous AI agents, and high-throughput REST APIs with measurable LLM evaluation quality.',
  github: 'https://github.com/DEV1767',
  linkedin: 'https://www.linkedin.com/in/shivam076/',
  leetcode: 'https://leetcode.com/u/Shivam_garg76/',
  portfolioUrl: 'https://my-portfoliyo-delta.vercel.app',
  resumePath: '/Shivam_Chaudhary_Resume.pdf',
  idNumber: 'SC-AIML-2024',
  dept: 'AI & Machine Learning',
  validTill: '2028',
};

export const NAV: NavItem[] = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'skills', label: 'Skills', index: '02' },
  { id: 'work', label: 'Work', index: '03' },
  { id: 'experience', label: 'Experience', index: '04' },
  { id: 'achievements', label: 'Achievements', index: '05' },
  { id: 'contact', label: 'Contact', index: '06' },
];

export const SKILL_GROUPS: SkillElement[] = [
  // Languages & Libraries (01 - 07)
  { num: 1, symbol: 'Py', name: 'Python', family: 'Languages & Libraries', isBrand: true, logoKey: 'python', projects: ['Campus AI Assistant', 'AI Commander V3'], accentColor: '#3776AB' },
  { num: 2, symbol: 'Js', name: 'JavaScript', family: 'Languages & Libraries', isBrand: true, logoKey: 'javascript', projects: ['Indalnova', 'EventHub', 'AI Commander'], accentColor: '#F7DF1E' },
  { num: 3, symbol: 'Jv', name: 'Java', family: 'Languages & Libraries', isBrand: true, logoKey: 'java', projects: ['DSA / Core'], accentColor: '#007396' },
  { num: 4, symbol: 'C', name: 'C', family: 'Languages & Libraries', isBrand: true, logoKey: 'c', projects: ['Systems Programming'], accentColor: '#A8B9CC' },
  { num: 5, symbol: 'Sq', name: 'SQL', family: 'Languages & Libraries', isBrand: true, logoKey: 'sql', projects: ['Database Schemas'], accentColor: '#00618A' },
  { num: 6, symbol: 'Np', name: 'NumPy', family: 'Languages & Libraries', isBrand: true, logoKey: 'numpy', projects: ['RAG & ML Pipelines'], accentColor: '#4DABCF' },
  { num: 7, symbol: 'Pd', name: 'Pandas', family: 'Languages & Libraries', isBrand: true, logoKey: 'pandas', projects: ['Data & Eval Pipelines'], accentColor: '#150458' },

  // Generative & Agentic AI (08 - 19)
  { num: 8, symbol: 'Lc', name: 'LangChain', family: 'Generative & Agentic AI', isBrand: true, logoKey: 'langchain', projects: ['Campus AI Assistant'], accentColor: '#1C3C3C' },
  { num: 9, symbol: 'Lg', name: 'LangGraph', family: 'Generative & Agentic AI', isBrand: true, logoKey: 'langgraph', projects: ['AI Commander'], accentColor: '#2B2B2B' },
  { num: 10, symbol: 'Hr', name: 'Hybrid RAG (Qdrant + BM25)', family: 'Generative & Agentic AI', isBrand: true, logoKey: 'qdrant', projects: ['Campus AI Assistant'], accentColor: '#DC382D' },
  { num: 11, symbol: 'Ce', name: 'Cross-Encoder Reranking', family: 'Generative & Agentic AI', isBrand: true, logoKey: 'huggingface', projects: ['Campus AI Assistant'], accentColor: '#FFD21E' },
  { num: 12, symbol: 'De', name: 'RAG Evaluation (DeepEval)', family: 'Generative & Agentic AI', isBrand: true, logoKey: 'deepeval', projects: ['Campus AI Assistant'], accentColor: '#8B5CF6' },
  { num: 13, symbol: 'Mc', name: 'MCP', family: 'Generative & Agentic AI', isBrand: true, logoKey: 'mcp', projects: ['AI Commander V3'], accentColor: '#06B6D4' },
  { num: 14, symbol: 'Pe', name: 'Prompt Engineering', family: 'Generative & Agentic AI', isBrand: true, logoKey: 'prompt', projects: ['Campus AI Assistant'], accentColor: '#10B981' },
  { num: 15, symbol: 'Gr', name: 'Guardrails', family: 'Generative & Agentic AI', isBrand: true, logoKey: 'guardrails', projects: ['Campus AI Assistant'], accentColor: '#EF4444' },
  { num: 16, symbol: 'Ls', name: 'LangSmith', family: 'Generative & Agentic AI', isBrand: true, logoKey: 'langsmith', projects: ['Agent Tracing'], accentColor: '#FF6B6B' },
  { num: 17, symbol: 'Gq', name: 'Groq', family: 'Generative & Agentic AI', isBrand: true, logoKey: 'groq', projects: ['Campus AI Assistant'], accentColor: '#F55036' },
  { num: 18, symbol: 'Or', name: 'OpenRouter', family: 'Generative & Agentic AI', isBrand: true, logoKey: 'openrouter', projects: ['Multi-LLM Routing'], accentColor: '#6366F1' },
  { num: 19, symbol: 'Ga', name: 'Google AI', family: 'Generative & Agentic AI', isBrand: true, logoKey: 'googleai', projects: ['Agentic Workflows'], accentColor: '#4285F4' },

  // Backend Development (20 - 27)
  { num: 20, symbol: 'Nd', name: 'Node.js', family: 'Backend Development', isBrand: true, logoKey: 'nodejs', projects: ['EventHub', 'AI Commander', 'Indalnova'], accentColor: '#339933' },
  { num: 21, symbol: 'Ex', name: 'Express.js', family: 'Backend Development', isBrand: true, logoKey: 'express', projects: ['EventHub', 'AI Commander', 'Indalnova'], accentColor: '#000000' },
  { num: 22, symbol: 'Fa', name: 'FastAPI', family: 'Backend Development', isBrand: true, logoKey: 'fastapi', projects: ['Campus AI Assistant', 'AI Commander V3'], accentColor: '#009688' },
  { num: 23, symbol: 'Mg', name: 'MongoDB', family: 'Backend Development', isBrand: true, logoKey: 'mongodb', projects: ['EventHub', 'AI Commander', 'Indalnova'], accentColor: '#47A248' },
  { num: 24, symbol: 'Mo', name: 'Mongoose', family: 'Backend Development', isBrand: true, logoKey: 'mongoose', projects: ['EventHub'], accentColor: '#880000' },
  { num: 25, symbol: 'Rd', name: 'Redis', family: 'Backend Development', isBrand: true, logoKey: 'redis', projects: ['EventHub'], accentColor: '#DC382D' },
  { num: 26, symbol: 'Jw', name: 'JWT', family: 'Backend Development', isBrand: true, logoKey: 'jwt', projects: ['EventHub'], accentColor: '#D63AFF' },
  { num: 27, symbol: 'Rs', name: 'REST APIs', family: 'Backend Development', isBrand: true, logoKey: 'rest', projects: ['All Backend Systems'], accentColor: '#38BDF8' },

  // Tools & Platforms (28 - 31)
  { num: 28, symbol: 'Gt', name: 'Git', family: 'Tools & Platforms', isBrand: true, logoKey: 'git', projects: ['All Projects'], accentColor: '#F05032' },
  { num: 29, symbol: 'Gh', name: 'GitHub', family: 'Tools & Platforms', isBrand: true, logoKey: 'github', projects: ['All Repositories'], accentColor: '#181717' },
  { num: 30, symbol: 'Pm', name: 'Postman', family: 'Tools & Platforms', isBrand: true, logoKey: 'postman', projects: ['API Testing'], accentColor: '#FF6C37' },
  { num: 31, symbol: 'Dk', name: 'Docker', family: 'Tools & Platforms', isBrand: true, logoKey: 'docker', projects: ['Containerized Deploys'], accentColor: '#2496ED' },
];

export const PROJECTS: Project[] = [
  {
    id: 'campus-ai-assistant',
    index: '01',
    title: 'Campus AI Assistant — College Support RAG Chatbot',
    kicker: 'End-to-End Hybrid RAG · Hugging Face Spaces',
    date: 'Live',
    description:
      'Built and deployed an end-to-end RAG chatbot (Hugging Face Spaces) for admissions, fees, and placement queries using hybrid retrieval (Qdrant + BM25, RRF), cross-encoder re-ranking, and streaming via FastAPI and Gradio.',
    features: [
      'Hybrid retrieval (Qdrant + BM25, RRF), cross-encoder re-ranking, and streaming responses via FastAPI and Gradio.',
      'Evaluated with DeepEval: re-ranking raised contextual precision from 0.72 to 0.83; full pipeline scored 0.89 precision, 1.00 faithfulness, and 1.00 answer relevancy.',
      'Ran safety evals (toxicity, PII, prompt leakage, scope adherence); live deployment averages ~2.3s chat latency.',
    ],
    tech: ['Python', 'LangChain', 'Qdrant', 'BM25', 'Cross-Encoder', 'Hugging Face', 'Groq', 'FastAPI', 'Gradio', 'DeepEval'],
    github: 'https://github.com/DEV1767',
    illustrativeUiType: 'rag-terminal',
  },
  {
    id: 'ai-commander',
    index: '02',
    title: 'AI Commander — VS Code Agent',
    kicker: 'Autonomous IDE Debugger',
    date: '08/2026 – Present',
    description:
      'Built a TypeScript VS Code extension with a Node.js/Express backend and LangGraph agent that captures terminal errors and generates LLM-powered debugging guidance in the IDE, backed by MongoDB.',
    features: [
      'TypeScript VS Code extension + Node.js/Express backend + LangGraph agent capturing terminal errors for real-time IDE debugging.',
      'Added authentication, context-aware error analysis, and a frontend dashboard showing AI-generated explanations, risk levels, and prevention tips (V2).',
      'Developing V3: a FastAPI agent backend with MCP for direct log access from hosted applications and autonomous debugging.',
    ],
    tech: ['IDE Extension API', 'Node.js', 'Express.js', 'MongoDB', 'FastAPI', 'LangGraph', 'LLM APIs'],
    github: 'https://github.com/DEV1767/Ai-Commander',
    illustrativeUiType: 'ide-debugger',
  },
  {
    id: 'eventhub',
    index: '03',
    title: 'EventHub — College Event Management Platform (Live)',
    kicker: 'Production Platform · 1,000+ Concurrent Users',
    date: '03/2026 – 08/2026',
    description:
      'Architected a role-based backend (MVC, JWT auth, Joi-validated REST APIs) for events, teams, and scheduling, serving 1,000+ concurrent users in production.',
    features: [
      'Role-based backend (MVC, JWT auth, Joi-validated REST APIs) serving 1,000+ concurrent users in production.',
      'Cut database fetch latency from ~700ms to ~100ms (85% faster) with Redis caching; added rate limiting and centralized validation middleware.',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Redis', 'JWT', 'Joi'],
    github: 'https://github.com/DEV1767/eventhub-backend',
    liveUrl: 'https://eduhub-eta-coral.vercel.app/index.html',
    illustrativeUiType: 'event-dashboard',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'indalnova',
    role: 'Freelance Web Developer',
    company: 'Indalnova',
    location: 'Remote / Kanpur, UP',
    period: '08/2025 – Present',
    type: 'Freelance',
    bullets: [
      'Designed and built a full-stack skincare e-commerce site (HTML, CSS, JavaScript, Node.js, Express.js, MongoDB, Supabase) with dynamic product listings and order management as sole developer.',
      'Maintain a stable, incident-free production site by resolving 10–15 client-reported bugs and change requests per quarter for a live storefront (10–15 orders/month).',
      'Own client communication, scoping, deployment, and monitoring for this live system.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Supabase'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'jnnce',
    degree: 'Bachelor of Engineering — Artificial Intelligence & Machine Learning',
    institution: 'Jawaharlal Nehru New College of Engineering',
    location: 'Shimoga, Karnataka',
    period: '09/2024 – Present',
    details:
      'AI & Machine Learning undergraduate focusing on backend engineering, RAG pipelines, agentic AI workflows, and LLM evaluation.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'tcs-hackathon',
    index: '01 / 04',
    platform: 'TCS Hackathon',
    label: 'TCS Hackathon @ JNNCE',
    caption: '1st Place Winner',
    detail: '1st Place, TCS Hackathon (organised by TCS at JNNCE).',
    metric: 1,
    metricSuffix: 'st',
    metricLabel: 'Place Award',
    logo: 'tcs',
    badge: '1st Prize',
  },
  {
    id: 'bug-bounty',
    index: '02 / 04',
    platform: 'Mysterio 6.0',
    label: 'Bug Bounty Event',
    caption: '2nd Place Winner',
    detail: '2nd Place, Mysterio 6.0 Bug Bounty for identifying and exploiting live security vulnerabilities.',
    metric: 2,
    metricSuffix: 'nd',
    metricLabel: 'Place Award',
    logo: 'mysterio',
  },
  {
    id: 'hackathons',
    index: '03 / 04',
    platform: 'Hackathons & Contests',
    label: 'Competitive Engineering',
    caption: '5 Hackathons Competed',
    detail: "Participated in 5 hackathons, including SIH, IGNITRON 2K25, and Alva's Hackathon.",
    metric: 5,
    metricSuffix: '+',
    metricLabel: 'Hackathons',
    logo: 'hackathon',
  },
  {
    id: 'leetcode',
    index: '04 / 04',
    platform: 'LeetCode',
    label: 'Algorithmic Problem Solving',
    caption: 'Active Practice',
    detail: 'Actively solving Data Structures and Algorithms problems on LeetCode.',
    metric: 10,
    metricSuffix: '+',
    metricLabel: 'Problems Solved',
    logo: 'leetcode',
    url: 'https://leetcode.com/u/Shivam_garg76/',
  },
];
