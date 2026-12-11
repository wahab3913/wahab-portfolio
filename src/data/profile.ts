// ─────────────────────────────────────────────────────────────
//  All portfolio content lives in this one file.
//  Edit text here; the page updates everywhere.
//  Fields marked "TODO" are placeholders for you to fill in.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Wahab Noor",
  title: "Senior Full Stack Engineer",
  tagline: "Product builder · React · Next.js · Node.js · TypeScript · AI",
  location: "Faisalabad, Pakistan",
  projectsBuilt: "50+",
  experienceYears: 5,
  careerStart: "November 2021",
  email: "wahabnoor315@gmail.com",
  linkedin: "https://www.linkedin.com/in/wahab-noor-b1b781224",
  // TODO: add your GitHub profile URL, or leave empty to hide the button.
  github: "",
  // Your photo (public/wahab.jpg). Replace the file to change it.
  photo: "/wahab.jpg",
  // TODO: put your CV at public/Wahab_Noor_CV.pdf and set this to "/Wahab_Noor_CV.pdf".
  cvUrl: "",
  languages: ["English (professional working proficiency)"],
  education: {
    degree: "Bachelor of Science in Computer Science (BSCS)",
    school: "Government College University Faisalabad (GCUF)",
    year: "2023",
  },
  summary:
    "Senior Full Stack Engineer with 5 years of professional experience taking products from first commit to paying users. Turns a product goal into architecture, ships the React and Next.js frontend, Node.js and NestJS services, data model, billing and AWS deployment, and keeps clients informed along the way. Recent work centres on AI products built with the OpenAI API, LangChain and LangGraph, delivered for clients in Australia, Peru and beyond.",
};

export const highlights = [
  { value: "5 yrs", label: "Professional experience" },
  { value: "~10K", label: "Users on the Monetiza fintech app" },
  { value: "99.5%", label: "Uptime, up from 94%" },
  { value: "−40%", label: "Deployment time with CI/CD" },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "Python", "SQL"] },
  { group: "Frontend", items: ["React", "Next.js", "Redux", "React Query", "Tailwind CSS"] },
  {
    group: "Backend & APIs",
    items: ["Node.js", "NestJS", "Express.js", "REST APIs", "GraphQL", "Microservices", "JWT / OAuth 2.0 / RBAC"],
  },
  { group: "Databases", items: ["PostgreSQL", "MongoDB", "Redis"] },
  {
    group: "AI & Integrations",
    items: ["OpenAI API", "LangChain", "LangGraph", "RAG pipelines", "Twilio voice", "Stripe"],
  },
  { group: "Cloud & DevOps", items: ["AWS (EC2, S3)", "Docker", "GitHub Actions", "CI/CD", "Git"] },
  { group: "Quality", items: ["Jest", "Code reviews", "ESLint", "Prettier"] },
];

export type Project = {
  name: string;
  subtitle: string;
  url?: string;
  stack: string[];
  points: string[];
  tag: "AI" | "SaaS" | "Fintech";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Monetiza",
    subtitle: "Fintech app for credit reporting and financial monitoring",
    url: "https://monetiza.pe",
    tag: "Fintech",
    featured: true,
    stack: ["Node.js"],
    points: [
      "Built the Node.js backend end to end for a Peruvian fintech mobile app.",
      "Managed a user base of nearly 10,000 users on the app.",
    ],
  },
  {
    name: "Grace AI",
    subtitle: "AI voice receptionist and booking SaaS",
    url: "https://graceai.com.au",
    tag: "AI",
    stack: ["React", "Node.js", "LangChain", "LangGraph", "OpenAI API", "Twilio", "Stripe"],
    points: [
      "Contributed to a 24/7 AI voice receptionist for trade businesses that handles calls, lead qualification and bookings.",
      "Implemented conversational flows for intent detection, availability checks and appointment confirmation; built billing, a searchable lead inbox and scheduling/CRM integrations.",
    ],
  },
  {
    name: "Vyral AI",
    subtitle: "Social media automation SaaS",
    tag: "SaaS",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "OpenAI API", "Stripe"],
    points: [
      "Built subscription SaaS features for Instagram and Facebook automation, including AI feedback loops that improved reply accuracy by 45%.",
      "Implemented Stripe billing with three pricing tiers.",
    ],
  },
  {
    name: "Noair Lab",
    subtitle: "AI research and capital intelligence platform",
    url: "https://noairlab.ai",
    tag: "AI",
    stack: ["React", "Next.js", "NestJS", "Node.js", "LangChain", "LangGraph", "OpenAI API"],
    points: [
      "Contributed to AI analysis pipelines over research, grant, patent and funding data.",
      "Built frontend dashboards and intelligence feeds, plus Next.js features and NestJS APIs.",
    ],
  },
  {
    name: "Balosys",
    subtitle: "AI-powered compliance platform",
    url: "https://balosys.com",
    tag: "AI",
    stack: ["Next.js", "Node.js", "OpenAI API", "Stripe"],
    points: [
      "Implemented plan-based chat quotas across three AI agents.",
      "Built Stripe subscription billing, including upgrades, plan changes and cancellations.",
    ],
  },
  {
    name: "AI Language Tutor",
    subtitle: "Voice-based language learning SaaS",
    tag: "AI",
    stack: ["React", "Node.js", "Google Speech-to-Text / Translation", "OpenAI API", "ElevenLabs"],
    points: ["Built real-time voice language learning for 10+ language pairs with speech output and subscription credits."],
  },
];

export type Job = {
  role: string;
  company: string;
  place: string;
  start: string;
  end: string;
  points: string[];
};

export const experience: Job[] = [
  {
    role: "Software Engineer",
    company: "Sparkix Technologies",
    place: "Remote",
    start: "Dec 2023",
    end: "Nov 2026",
    points: [
      "Built AI features with LangChain, LangGraph and the OpenAI API for client SaaS products (Grace AI, Noair Lab, Balosys).",
      "Built React.js and Next.js interfaces that increased user engagement by 20% and reduced average page load time by 35%.",
      "Built Stripe subscription flows in Next.js and Node.js for Balosys, including plan changes, cancellations and plan-based usage limits.",
      "Developed 15+ REST API endpoints with Node.js and Express.js.",
      "Introduced Redis caching, reducing database query load by 30% and improving API response times.",
      "Deployed Dockerized applications to AWS EC2 through GitHub Actions CI/CD, cutting deployment time by 40%.",
    ],
  },
  {
    role: "MERN Stack Developer",
    company: "Coliseum Soft",
    place: "Faisalabad, Pakistan",
    start: "Aug 2023",
    end: "Dec 2023",
    points: [
      "Delivered 8 e-commerce features (filtering, carts, order tracking) for a platform serving 5,000+ active users.",
      "Resolved 20+ backend issues, improving uptime from 94% to 99.5% and reducing customer-reported errors by 60%.",
    ],
  },
  {
    role: "Junior Software Engineer",
    company: "BlocTech Solutions",
    place: "Faisalabad, Pakistan",
    start: "Jul 2022",
    end: "Jul 2023",
    points: [
      "Contributed 12+ MERN stack features to an e-commerce platform supporting 10,000+ monthly transactions.",
      "Fixed backend performance issues, reducing server downtime by 25%.",
      "Wrote Jest unit and integration tests, reaching 75% coverage on core service modules.",
    ],
  },
  {
    role: "MERN Stack Developer",
    company: "Tech Solutions",
    place: "Faisalabad, Pakistan",
    start: "Nov 2021",
    end: "Jun 2022",
    points: [
      "Built 10+ React dashboards and data visualization components for internal reporting.",
      "Created reusable Node.js and Express.js modules, reducing redundant code by 40%.",
    ],
  },
];

export const faqs = [
  {
    q: "What does Wahab Noor do?",
    a: "Wahab is a full stack engineer who builds web products end to end: React and Next.js frontends, Node.js and NestJS APIs, databases, Stripe billing and AWS deployment. Lately his work centres on AI products built with the OpenAI API, LangChain and LangGraph.",
  },
  {
    q: "Which tech stack does Wahab work with?",
    a: "Mainly TypeScript and JavaScript with React, Next.js, Node.js, NestJS and Express, on PostgreSQL, MongoDB and Redis, deployed with Docker, GitHub Actions and AWS. He also uses Python.",
  },
  {
    q: "What kind of products has he built?",
    a: "A fintech app in Peru with nearly 10,000 users, subscription SaaS products, AI voice agents, research-data analysis pipelines and e-commerce platforms, for clients in Australia, Peru and beyond.",
  },
  {
    q: "How can I get in touch with Wahab?",
    a: "Email or LinkedIn work best; both are in the profile card on this page.",
  },
];
