// ─────────────────────────────────────────────
// Social Links — Centralized configuration
// ─────────────────────────────────────────────

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  icon: string;  // Lucide icon name
  external: boolean;
}

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/heyitzmeaditya",
    icon: "Github",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/heyitzmeaditya/",
    icon: "Linkedin",
    external: true,
  },
  {
    id: "email",
    label: "Email",
    url: "mailto:adityasaw407@gmail.com",
    icon: "Mail",
    external: false,
  },
  {
    id: "leetcode",
    label: "LeetCode",
    url: "https://leetcode.com/u/aditya_100_/",
    icon: "Code2",
    external: true,
  },
];

export const personalInfo = {
  name: "Aditya Saw",
  firstName: "Aditya",
  lastName: "Saw",
  title: "Full Stack Developer",
  email: "adityasaw407@gmail.com",
  phone: "+91-8789791896",
  location: "India",
  tagline: "I build scalable web applications, backend systems, and digital experiences with modern technologies.",
  education: {
    university: "Lovely Professional University",
    degree: "Bachelor of Technology — Computer Science and Engineering",
    cgpa: "7.94",
    period: "August 2022 — July 2026",
    location: "Punjab, India",
  },
  certifications: [
    {
      title: "Anthropic AI Certifications",
      details: "Claude 101, Claude Code in Action, AI Fluency",
      date: "March 2026",
    },
    {
      title: "DSA-Self Paced",
      details: "GeeksforGeeks",
      date: "April 2025",
    },
  ],
  chess: {
    rating: "2000+ Blitz",
    achievement: "Represented LPU in All India University Chess Championship (North Zone)",
    medals: "5 Gold Medals across multiple university chess tournaments",
    year: "2024-2025",
  },
};
