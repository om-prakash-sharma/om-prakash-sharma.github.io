import { projects } from "./projects";

export const personalInfo = {
  name: "Om Prakash Sharma",
  eyebrow: "Engineering Manager | Distributed Systems, DevOps & AI Agents",
  titleHighlight: "Om Prakash Sharma",
  titlePrefix: "Hi, I’m ",
  description:
    "Engineering Manager with 11+ years of experience building backend systems, microservices, and web apps. I lead teams at JioStar while staying hands-on with code, infra, and AI tools.",
  chips: [
    "Engineering Manager",
    "Distributed Systems",
    "Microservices",
    "AI Agents",
    "Google ADK",
    "Vertex AI",
    "Claude",
    "Python",
    "Node.js",
    "JavaScript",
    "TypeScript",
    "React",
    "Angular",
    "Docker",
    "Kubernetes",
    "Nginx",
    "GCP",
    "AWS",
    "PostgreSQL",
    "MongoDB",
    "Redis"
  ],
  stats: [
    { value: "11+", label: "Years Experience" },
    { value: `${projects.length}+`, label: "Projects Built" },
    { value: "20+", label: "Technologies" },
    { value: "100%", label: "Ownership" }
  ],
  aboutText:
    "I've been building software for over 11 years across media, billing, and HR. Currently working as an Engineering Manager at JioStar (earlier Technical Lead at Habilelabs). Most of my day goes into leading delivery, designing APIs and microservices, handling auth (Azure Entra ID SSO/RBAC), and managing deployments with Docker, Kubernetes, and Nginx across GCP, AWS, and on-prem Linux servers. Recently, I've also been building practical AI tools with Python, FastAPI, Google ADK, Vertex AI, and Claude.",
  contactSubtext:
    "Always happy to talk about Engineering Management, backend architecture, DevOps, or AI projects.",
  footerText: `© ${new Date().getFullYear()} Om Prakash Sharma`
};

export const navLinks = [
  "home",
  "projects",
  "experience",
  "about"
];

export const skills = [
  ["AI & Agents", "Google ADK, Vertex AI, Gemini, Claude Tool Calling, RAG, ChromaDB"],
  ["Architecture", "Distributed Systems, Microservices, Modular Monolith, Multi-Tenant, Event-Driven Systems"],
  ["DevOps & Infra", "GCP, AWS, Docker, Kubernetes, Docker Swarm, Nginx (Reverse Proxy & Load Balancing), CI/CD, Jenkins, Linux"],
  ["Backend", "Python, FastAPI, Node.js, Express.js, NestJS, GraphQL, REST APIs, Streams"],
  ["Frontend", "JavaScript, TypeScript, React, Angular, Ionic, PWA"],
  ["Database", "PostgreSQL, MongoDB, MSSQL, Redis"],
  ["Communication", "WebSocket, SSE, Redis Pub/Sub, gRPC"],
  ["Security", "Azure Entra ID, OAuth2, RBAC, JWT, Rate Limiting, Encryption"]
];

export const tech = [
  "Python",
  "Node.js",
  "JavaScript",
  "TypeScript",
  "FastAPI",
  "React",
  "Angular",
  "Docker",
  "Kubernetes",
  "Nginx",
  "GCP",
  "AWS",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Linux"
];

export const notes = [
  { title: "AI Agents — Google ADK & Tool Calling", date: "2026" },
  { title: "Nginx — Reverse Proxy & Load Balancing", date: "2026" },
  { title: "Node.js — Streams", date: "2026" },
  { title: "System Design — Notification System", date: "2026" }
];

export const repos = [
  { name: "invoice-automation", stars: 12 },
  { name: "mlms-portal", stars: 10 },
  { name: "rpa-scripts", stars: 8 },
  { name: "node-streams-demo", stars: 6 }
];

export const experiences = [
  {
    period: "May 2023 — Present",
    role: "Engineering Manager",
    highlight: "Current Role",
    place: "JioStar India Pvt. Ltd.",
    desc: "Leading teams and delivery for internal billing, HR, vendor, and media portals. I work on microservices architecture, Azure Entra ID SSO/RBAC, and deployments using Docker, Kubernetes, and Nginx across GCP, AWS, and on-prem Linux servers—plus moving old workloads off AWS to cut cloud bills and building AI email/document extraction tools."
  },
  {
    period: "Jan 2022 — May 2023",
    role: "Technical Lead",
    highlight: "",
    place: "Habilelabs Pvt. Ltd.",
    desc: "Led dev teams, handled architecture calls, built backend APIs in Node.js and JavaScript/TypeScript, and managed end-to-end releases."
  },
  {
    period: "Jun 2019 — Dec 2021",
    role: "Associate Technical Lead",
    highlight: "",
    place: "Habilelabs Pvt. Ltd.",
    desc: "Worked with cross-functional teams, improved backend performance, and helped maintain code and architecture quality."
  },
  {
    period: "Jun 2017 — May 2019",
    role: "Senior Software Engineer",
    highlight: "",
    place: "Habilelabs Pvt. Ltd.",
    desc: "Built REST APIs, handled database work, and mentored junior developers."
  },
  {
    period: "Jun 2016 — May 2017",
    role: "Web Developer",
    highlight: "",
    place: "Habilelabs Pvt. Ltd.",
    desc: "Built web apps, managed databases, and integrated frontend with backend APIs."
  },
  {
    period: "Jun 2015 — May 2016",
    role: "Android Developer",
    highlight: "",
    place: "Habilelabs Pvt. Ltd.",
    desc: "Started my career building native Android apps with a focus on smooth UI and performance."
  },
  {
    period: "Jun 2014 — May 2015",
    role: "Internship",
    highlight: "",
    place: "Genx Soft Pvt. Ltd.",
    desc: "Built native Android mobile apps and learned the basics of production app development."
  },
  {
    period: "July 2011 — June 2015",
    role: "Undergraduate",
    highlight: "",
    place: "GIT Jaipur",
    desc: "B.Tech in Computer Science and Technology. Built an Expense Tracking mobile app and a Centralized Data Sharing project."
  }
];