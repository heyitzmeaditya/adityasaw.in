"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, Project } from "@/data/projects";
import Badge from "@/components/ui/Badge";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const total = projects.length;
  
  // Make section height massive (e.g. 400vh for 4 projects)
  const sectionHeight = `${total * 100}vh`;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section 
      ref={containerRef} 
      className="relative bg-[var(--background)]" 
      style={{ height: sectionHeight }}
      id="work"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center pt-20 pb-10 px-6 md:px-8">

        {/* ═══ Floating Project Icons ═══ */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
          {/* Terminal window — top-left */}
          <svg className="absolute top-[8%] left-[4%] w-20 h-20 opacity-[0.035]" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1">
            <rect x="2" y="3" width="20" height="18" rx="2" />
            <line x1="2" y1="7" x2="22" y2="7" />
            <circle cx="5" cy="5" r="0.7" fill="var(--accent)" />
            <circle cx="7.5" cy="5" r="0.7" fill="var(--accent)" />
            <circle cx="10" cy="5" r="0.7" fill="var(--accent)" />
            <polyline points="7 12 10 15 7 18" />
            <line x1="13" y1="18" x2="17" y2="18" />
          </svg>

          {/* Git branch — top-right */}
          <svg className="absolute top-[10%] right-[6%] w-16 h-16 opacity-[0.03]" viewBox="0 0 24 24" fill="none" stroke="var(--foreground)" strokeWidth="1.5" style={{ transform: "rotate(10deg)" }}>
            <circle cx="18" cy="18" r="3" />
            <circle cx="6" cy="6" r="3" />
            <circle cx="6" cy="18" r="3" />
            <path d="M 6 9 L 6 15" />
            <path d="M 18 15 C 18 12 14 9 6 9" />
          </svg>

          {/* Database cylinder — left center */}
          <svg className="absolute top-[45%] left-[3%] w-14 h-14 opacity-[0.03]" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="1.5" style={{ transform: "rotate(-8deg)" }}>
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M 3 5 L 3 19 C 3 20.66 7.03 22 12 22 C 16.97 22 21 20.66 21 19 L 21 5" />
            <path d="M 3 12 C 3 13.66 7.03 15 12 15 C 16.97 15 21 13.66 21 12" />
          </svg>

          {/* Rocket — bottom-right */}
          <svg className="absolute bottom-[12%] right-[8%] w-18 h-18 opacity-[0.03]" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" style={{ transform: "rotate(25deg)" }}>
            <path d="M 4.5 16.5 C 3 18 2.5 21.5 2.5 21.5 C 2.5 21.5 6 21 7.5 19.5 C 8.33 18.67 8.33 17.33 7.5 16.5 C 6.67 15.67 5.33 15.67 4.5 16.5" />
            <path d="M 12 15 L 9 12 C 10.5 7.5 14.5 4 19 2 C 19 6.5 16.5 10.5 12 15" />
            <path d="M 9 12 L 3 12 L 6 9" />
            <path d="M 12 15 L 12 21 L 15 18" />
          </svg>

          {/* Curly brace — bottom-left */}
          <span className="absolute bottom-[18%] left-[8%] text-6xl font-mono text-[var(--foreground)] opacity-[0.025]" style={{ transform: "rotate(12deg)" }}>
            {"{…}"}
          </span>
        </div>
        
        {/* Section Heading positioned normally at the top */}
        <div className="w-full max-w-7xl mb-8 md:mb-12 z-10 flex-shrink-0">
          <SectionHeading
            number="// 01"
            title="Selected Work"
            subtitle="Projects I've built — from real-time systems to enterprise platforms"
          />
        </div>

        {/* The Card Deck */}
        <div className="relative w-full max-w-7xl flex-1 flex justify-center items-center min-h-0 px-2 md:px-0">
          {projects.map((project, index) => (
            <ProjectCard 
              key={`card-${project.id}`} 
              project={project} 
              index={index} 
              total={total} 
              progress={scrollYProgress} 
            />
          ))}
        </div>
        
      </div>
    </section>
  );
}

function ProjectCard({ 
  project, 
  index, 
  total, 
  progress 
}: { 
  project: Project; 
  index: number; 
  total: number; 
  progress: MotionValue<number>;
}) {
  const chunk = 1 / (total - 1); // For 4 items, chunks are 0.333
  
  // At what progress does this card start sliding IN?
  const slideInStart = (index - 1) * chunk;
  const slideInEnd = index * chunk;

  // At what progress does this card start sliding OUT / pushing back?
  const slideOutStart = index * chunk;

  // 1. SLIDE IN Y (From bottom to center)
  // The first card is always at 0%
  const yInput = [slideInStart, slideInEnd];
  const yOutput = ["150%", "0%"];
  const y = useTransform(progress, yInput, yOutput);
  const finalY = index === 0 ? "0%" : y;

  // 2. PUSH BACK SCALE
  // Card gets smaller as subsequent cards slide over it
  const scale = useTransform(progress, (p) => {
    if (index === total - 1) return 1; // Last card never scales down
    if (p <= slideOutStart) return 1; // Not yet covered
    
    // Calculate how many chunks past our active zone we are
    const chunksPast = (p - slideOutStart) / chunk;
    // Scale drops by 0.04 per card stacked on top
    return 1 - (chunksPast * 0.04);
  });

  // 3. PUSH BACK Y (Slightly move up when pushed back)
  const yOffset = useTransform(progress, (p) => {
    if (index === total - 1) return "0px";
    if (p <= slideOutStart) return "0px";
    const chunksPast = (p - slideOutStart) / chunk;
    return `-${chunksPast * 40}px`;
  });

  // 4. DARK OVERLAY (Creates 3D shadow depth)
  const overlayOpacity = useTransform(progress, (p) => {
    if (index === total - 1) return 0;
    if (p <= slideOutStart) return 0;
    
    const chunksPast = (p - slideOutStart) / chunk;
    // Max darkness 0.8
    return Math.min(chunksPast * 0.5, 0.8);
  });

  return (
    <motion.div
      style={{ 
        y: finalY, 
        scale, 
        marginTop: yOffset,
        transformOrigin: "top center",
        willChange: "transform"
      }}
      className="absolute top-0 left-0 w-full h-full max-h-[700px] rounded-[2rem] overflow-hidden shadow-2xl bg-[var(--surface)] border border-[var(--border)] flex flex-col lg:flex-row shadow-[0_30px_60px_rgba(0,0,0,0.4)]"
    >
      
      {/* 3D Depth Shadow Overlay (Darkens when pushed back) */}
      <motion.div 
        className="absolute inset-0 bg-black z-50 pointer-events-none"
        style={{ opacity: overlayOpacity }}
      />

      {/* LEFT SIDE: Visual Content */}
      <div className="relative w-full lg:w-[45%] h-[40%] lg:h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-[var(--border)]">
        {/* Vibrant Gradient background */}
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background: `linear-gradient(135deg, ${project.color}40, ${project.color}10, var(--surface))`,
          }}
        />
        <div
          className="absolute inset-0 opacity-50 mix-blend-overlay transition-transform duration-700 hover:scale-110"
          style={{
            background: `radial-gradient(circle at center, ${project.color} 0%, transparent 70%)`,
          }}
        />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage: `
              linear-gradient(var(--border-light) 1px, transparent 1px),
              linear-gradient(90deg, var(--border-light) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Large project number */}
        <div className="absolute top-6 left-6 lg:top-8 lg:left-8">
          <span
            className="text-7xl lg:text-9xl font-black opacity-[0.15] tracking-tighter"
            style={{ color: project.color }}
          >
            {project.number}
          </span>
        </div>

        {/* Center title watermark */}
        <div className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none">
          <h3
            className="text-3xl md:text-5xl lg:text-6xl font-bold text-center tracking-tight opacity-20"
            style={{ color: project.color }}
          >
            {project.title}
          </h3>
        </div>
      </div>

      {/* RIGHT SIDE: Text Content */}
      <div className="relative w-full lg:w-[55%] h-[60%] lg:h-full p-6 md:p-12 lg:p-16 flex flex-col justify-between overflow-y-auto bg-[var(--surface-light)] custom-scrollbar">
        
        {/* Top: Category & Subtitle */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <span className="text-lg font-bold text-[var(--accent)] tracking-widest">{project.number}</span>
            <span className="w-10 h-px bg-[var(--border)]" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[var(--foreground-dim)] uppercase">{project.category}</span>
          </div>
          <h3 className="text-4xl md:text-6xl lg:text-7xl font-black text-[var(--foreground)] tracking-tighter leading-none">
            {project.title}
          </h3>
          <p className="text-lg lg:text-2xl text-[var(--foreground-dim)] font-light leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        <hr className="border-[var(--border)] w-16 my-2" />

        {/* Features Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-xs font-semibold tracking-[0.3em] text-[var(--foreground-dim)] uppercase">
            Core Architecture
          </h4>
          <ul className="flex flex-col gap-3">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 md:gap-4 text-sm md:text-base lg:text-lg text-[var(--muted-light)] leading-relaxed">
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 flex-shrink-0 opacity-80" />
                <span className="font-light">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-col gap-4">
          <h4 className="text-xs font-semibold tracking-[0.3em] text-[var(--foreground-dim)] uppercase">
            Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span 
                key={tech} 
                className="px-3 py-1.5 rounded-md text-xs lg:text-sm font-medium bg-[var(--surface)] text-[var(--foreground-dim)] border border-[var(--border)] shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Link */}
        {project.github && (
          <div className="mt-2 pt-6 border-t border-[var(--border)]">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-xs lg:text-sm font-bold text-[var(--foreground)] hover:text-[var(--accent)] transition-colors duration-300 group/link uppercase tracking-[0.2em]"
            >
              <span>Explore Codebase</span>
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
              />
            </a>
          </div>
        )}

      </div>

    </motion.div>
  );
}
