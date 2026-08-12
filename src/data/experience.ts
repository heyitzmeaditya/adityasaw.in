// ─────────────────────────────────────────────
// Experience Data — Source of truth
// ─────────────────────────────────────────────

export interface Experience {
  id: string;
  number: string;
  company: string;
  role: string;
  period: string;
  location: string;
  phases: {
    id: string;
    title: string;
    points: string[];
  }[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: "ksolves",
    number: "01",
    company: "KSolves India Private Limited",
    role: "Full Stack Developer Intern",
    period: "Feb 2026 — Aug 2026",
    location: "Noida, India",
    phases: [
      {
        id: "Phase 01",
        title: "Platform & Backend Development",
        points: [
          "Contributed to the development and enhancement of an enterprise Market Research Platform using Python, FastAPI, PostgreSQL, and RESTful APIs.",
          "Worked within a microservices architecture, developing backend services and understanding the platform's application workflows."
        ]
      },
      {
        id: "Phase 02",
        title: "API & Module Development",
        points: [
          "Designed, developed, and maintained 20+ RESTful API endpoints for different business requirements.",
          "Worked on key modules including CMS, My Library, Shopping Cart, Promo Code Management, User Authentication, and Report Management."
        ]
      },
      {
        id: "Phase 03",
        title: "Database & Application Logic",
        points: [
          "Designed relational database schemas and wrote SQL queries using PostgreSQL for application data management.",
          "Integrated third-party services and implemented business logic, input validation, and exception handling."
        ]
      },
      {
        id: "Phase 04",
        title: "Testing, Debugging & Production Support",
        points: [
          "Performed API testing and debugging using Postman and investigated issues across Development, Testing, and UAT environments.",
          "Worked on resolving production issues, contributing to application stability and performance."
        ]
      },
      {
        id: "Phase 05",
        title: "Agile Collaboration & Delivery",
        points: [
          "Collaborated with cross-functional teams using Git, GitHub, and Azure DevOps in an Agile development environment.",
          "Participated in feature development, code reviews, sprint planning, deployments, and continuous application enhancements."
        ]
      }
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "REST APIs",
      "Microservices",
      "SQL",
      "Postman",
      "Git",
      "GitHub",
      "Azure DevOps",
      "Agile"
    ],
  },
];
