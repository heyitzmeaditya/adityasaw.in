// ─────────────────────────────────────────────
// Skills Data — Organized by category
// ─────────────────────────────────────────────

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Building responsive, interactive user interfaces",
    skills: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Designing scalable server-side systems and APIs",
    skills: ["Python", "FastAPI", "Node.js", "Express.js", "REST APIs", "Microservices"],
  },
  {
    id: "database",
    title: "Database & Infrastructure",
    description: "Data modeling, storage, and cloud deployment",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Azure", "Docker"],
  },
  {
    id: "engineering",
    title: "Engineering",
    description: "Core engineering practices and methodologies",
    skills: [
      "Git",
      "GitHub",
      "JWT / RBAC",
      "API Integration",
      "Database Design",
      "Agile / Scrum",
      "Postman",
    ],
  },
  {
    id: "problem-solving",
    title: "Problem Solving",
    description: "Algorithmic thinking and competitive programming",
    skills: ["Data Structures", "Algorithms", "C++", "OOPS", "SQL", "LeetCode", "GeeksforGeeks"],
  },
];
