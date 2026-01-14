import { ContactInfo, Experience, Project, SkillCategory } from "./types";

export const CONTACT_INFO: ContactInfo = {
  email: "amaanrkhan9@gmail.com",
  phone: "+91 7869048146",
  location: "Indore, India",
  linkedin: "https://www.linkedin.com/in/amaan11/",
  github: "https://github.com/bornengineer",
  leetcode: "https://leetcode.com/u/amaankhan11",
  x: "https://x.com/say_mak",
};

export const SIGNAL_PILLS = [
  "5+ Production Platforms Shipped",
  "Built fintech-grade React apps used by 100K+ monthly users",
  "Production-ready React + Next.js systems",
  "Strong focus on performance, UX, and scalability",
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Frontend Engineering",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Material UI",
      "D3.js",
      "React Query",
    ],
  },
  {
    title: "Backend Engineering",
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "TypeORM",
      "REST APIs",
      "JWT Authentication",
    ],
  },
  {
    title: "Web3 / Blockchain",
    skills: [
      "Smart Contracts",
      "ERC Standards",
      "MetaMask",
      "Remix",
      "Multichain Integrations",
      "Tokens",
    ],
  },
  {
    title: "Developer Tools & Cloud",
    skills: [
      "Git",
      "GitHub Actions",
      "Docker",
      "AWS S3",
      "AWS EC2",
      "AWS Lambda",
      "AWS CloudWatch",
      "Postman",
      "Linux",
      "Figma",
    ],
  },
  {
    title: "Languages & Core",
    skills: [
      "JavaScript",
      "TypeScript",
      "SQL",
      "C++",
      "Data Structures",
      "System Design",
      "OOP",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "blinkplanet",
    title: "BlinkPlanet",
    subtitle: "Multichain NFT Marketplace",
    tech: [
      "React",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Redux Toolkit",
      "AWS",
      "MetaMask",
    ],
    tags: ["Full-Stack", "Web3", "Marketplace", "Scalability"],
    isFeatured: true,
    problem:
      "NFT platforms struggled with scalability, high transaction failures, and limited multichain support.",
    solution:
      "Built a multichain NFT marketplace supporting auctions, fixed-price sales, and offers with optimized blockchain transaction flows.",
    impact:
      "Enabled trading across 5+ blockchains, processed $1M+ in NFT volume, reduced transaction failures from 12% to 3%, and improved user trust by 45%.",
  },
  {
    id: "alfred-capital",
    title: "Alfred Capital",
    subtitle: "Real-Time Copy Trading Platform",
    tech: ["React", "TypeScript", "D3.js", "WebSockets", "React Query"],
    tags: ["Frontend", "FinTech", "Real-Time", "Data Visualization"],
    problem:
      "Users lacked real-time visibility into portfolio performance and trading activity.",
    solution:
      "Implemented real-time P&L dashboards, WebSocket-based updates, and optimized data-fetching strategies.",
    impact:
      "Delivered sub-second trading updates for 500+ portfolios, reduced API latency by 60%, and onboarded 1,000+ users in 3 months.",
  },

  // -------- PLACEHOLDER PROJECTS (You can fill later) --------

  {
    id: "ai-chat-bot",
    title: "AI Support Agent",
    subtitle: "AI support agent for a live chat widget",
    tech: ["React", "Node.js", "OpenAI", "Redis", "PostgreSQL"],
    tags: ["Frontend", "Backend", "Database", "AI", "Chat"],
    problem:
      "Users lacked real-time visibility into store performance and customer satisfaction.",
    solution:
      "Implemented AI-powered chatbots using OpenAI, Redis for caching, and PostgreSQL for data storage.",
    impact:
      "Reduced response time by 50%, improved customer satisfaction by 30%, and reduced support tickets by 20%.",
    githubUrl: "https://github.com/bornengineer/ai-support-agent",
    liveUrl: "https://ai-live-chat-agent.netlify.app/",
  },
  {
    id: "techmash",
    title: "TechMash",
    subtitle: "Ranking languages based on the ratings they get from users",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Redux Toolkit"],
    tags: ["Frontend", "Backend", "Database"],
    problem:
      "Wanted to create a platform where users can rate languages based on their experience",
    solution:
      "Built a platform where users can rate languages based on their experience, just like Facemash from The Social Network movie.",
    impact:
      "Users can rate languages based on their experience, and the platform will rank them based on the ratings they get from users.",
    githubUrl: "https://github.com/bornengineer/techmash",
    liveUrl: "https://techmash.onrender.com/",
  },
  // {
  //   id: "project-placeholder-3",
  //   title: "Project Name Placeholder",
  //   subtitle: "Short one-line description",
  //   tech: ["Node.js", "PostgreSQL"],
  //   tags: ["Backend"],
  //   problem: "PLACEHOLDER_PROBLEM_STATEMENT",
  //   solution: "PLACEHOLDER_SOLUTION_APPROACH",
  //   impact: "PLACEHOLDER_IMPACT_METRICS",
  //   githubUrl: "PLACEHOLDER_GITHUB_URL",
  //   liveUrl: "PLACEHOLDER_LIVE_URL",
  // },
];

export const EXPERIENCE: Experience[] = [
  {
    id: "deqode",
    role: "Solution / R&D Engineer",
    company: "Deqode Solutions Pvt. Ltd.",
    period: "02/2023 – Present",
    type: "Full-Time",
    highlights: [
      "Delivered 5+ production-grade platforms across frontend, backend, and Web3 stacks serving 10,000+ active users.",
      "Engineered server-rendered corporate website using Next.js and Strapi, improving page load speed by 40% and SEO by 60%.",
      "Architected secure backend APIs with JWT authentication, TypeORM, and PostgreSQL supporting 50,000+ daily transactions.",
      "Led frontend development using React, TypeScript, Redux Toolkit, and MUI, building 30+ reusable components.",
      "Integrated Web3 workflows with smart contracts and MetaMask, processing $500K+ in on-chain transactions.",
      "Reduced onboarding time by 40% through documentation and technical mentorship for 15+ engineers.",
    ],
  },
  {
    id: "omr-global",
    role: "Web Development Intern",
    company: "OMR Global",
    period: "01/2022 – 04/2022",
    type: "Internship",
    highlights: [
      "Optimized internal business applications for 3 teams (20+ users), improving workflow efficiency by 30%.",
      "Built responsive UI components using React, HTML, CSS, and Material UI with 95%+ cross-browser compatibility.",
      "Integrated 8+ REST API endpoints and resolved 15+ UI defects, ensuring smooth client–server data flow.",
      "Maintained high delivery standards with a 90%+ code review approval rate.",
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Technology — Computer Science Engineering",
  university: "Rustamji Institute of Technology",
  cgpa: "8.4 / 10",
  period: "07/2019 – 06/2023",
};
