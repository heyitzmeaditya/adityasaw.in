// ─────────────────────────────────────────────
// Projects Data — Source of truth
// ─────────────────────────────────────────────

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  category: string;
  github?: string;
  demo?: string;
  features: string[];
  color: string;
}

export const projects: Project[] = [
  {
    id: "enterprise-crm",
    number: "01",
    title: "Enterprise CRM",
    subtitle: "Full-Stack CRM System",
    description:
      "A full-stack CRM system for managing customers, leads, and sales with role-based access control.",
    technologies: [
      "React.js",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "JWT",
      "Docker",
      "REST APIs",
    ],
    category: "Full Stack",
    github: "https://github.com/heyitzmeaditya",
    features: [
      "Built JWT-based authentication with role-based access control",
      "Designed responsive dashboards with real-time filtering and pagination",
      "Implemented PostgreSQL schemas with optimized SQL queries",
      "Integrated Redis caching for high-performance data retrieval",
    ],
    color: "#ff4d24",
  },
  {
    id: "nexuschat",
    number: "02",
    title: "NexusChat",
    subtitle: "Real-Time Communication Platform",
    description:
      "A real-time chat application with WebSocket messaging, secure auth, and optimized data handling.",
    technologies: [
      "Socket.IO",
      "Express.js",
      "JWT",
      "bcrypt",
      "MongoDB",
      "Redis",
      "Node.js",
    ],
    category: "Backend",
    github: "https://github.com/heyitzmeaditya",
    features: [
      "Built real-time messaging layer with Socket.IO WebSockets",
      "Implemented JWT authentication with bcrypt password hashing",
      "Designed MongoDB schemas for scalable chat data persistence",
      "Integrated Redis for session management and caching",
    ],
    color: "#3b82f6",
  },
  {
    id: "insightvault",
    number: "03",
    title: "InsightVault",
    subtitle: "AI-Powered Secure Notes",
    description:
      "An AI-powered notes platform with intelligent content management and encrypted storage.",
    technologies: [
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Redis",
      "REST APIs",
      "AI Integration",
    ],
    category: "Full Stack",
    github: "https://github.com/heyitzmeaditya",
    features: [
      "Integrated AI capabilities for intelligent note management",
      "Built end-to-end JWT authentication and authorization",
      "Designed RESTful API architecture with Express.js",
      "Optimized performance with Redis caching layer",
    ],
    color: "#8b5cf6",
  },
  {
    id: "shrinkify",
    number: "04",
    title: "Shrinkify",
    subtitle: "High-Performance URL Shortener",
    description:
      "A URL shortening service with analytics, Redis caching, and optimized redirect speeds.",
    technologies: ["Node.js", "Express", "MongoDB", "Redis"],
    category: "Backend",
    github: "https://github.com/heyitzmeaditya",
    features: [
      "Engineered high-speed URL redirects with Redis cache",
      "Designed collision-free short code generation algorithm",
      "Built analytics and click tracking system",
      "Implemented rate limiting for abuse prevention",
    ],
    color: "#10b981",
  },
];
