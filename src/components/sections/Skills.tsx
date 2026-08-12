"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { skillCategories } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";

type SkillCategory = {
  id: string;
  title: string;
  description: string;
  skills: string[];
};

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const total = skillCategories.length;
  
  // massive scroll height based on number of categories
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
      id="skills"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center pt-20 pb-10 px-6 md:px-8">
        
        {/* Section Heading positioned normally at the top */}
        <div className="w-full max-w-7xl mb-8 md:mb-12 z-10 flex-shrink-0">
          <SectionHeading
            number="// 03"
            title="What I Build With"
            subtitle="Technologies organized by domain — not a random skills dump"
          />
        </div>

        {/* The Card Deck */}
        <div className="relative w-full max-w-7xl flex-1 flex justify-center items-center min-h-0 px-2 md:px-0">
          {skillCategories.map((category, index) => (
            <SkillCard 
              key={`skill-card-${category.id}`} 
              category={category as SkillCategory} 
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

const getSkillLogo = (skill: string) => {
  const s = skill.toLowerCase();
  if (s.includes('react')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg";
  if (s.includes('next')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg";
  if (s.includes('type')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg";
  if (s.includes('java')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg";
  if (s.includes('html')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg";
  if (s.includes('css')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg";
  if (s.includes('tail')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg";
  if (s.includes('node')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg";
  if (s.includes('express')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg";
  if (s.includes('nest')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg";
  if (s.includes('python')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg";
  if (s.includes('django')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg";
  if (s.includes('fast')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg";
  if (s.includes('postgre')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg";
  if (s.includes('mongo')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg";
  if (s.includes('redis')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg";
  if (s.includes('mysql')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg";
  if (s.includes('docker')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg";
  if (s.includes('aws')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg";
  if (s.includes('git')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg";
  if (s.includes('linux')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg";
  if (s.includes('c++')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg";
  if (s.includes('c')) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg";
  
  return null;
};

const categoryGlowColors = [
  "#3b82f6", // Blue
  "#10b981", // Emerald
  "#f97316", // Orange
  "#8b5cf6", // Violet
  "#ec4899", // Pink
];

function SkillCard({ 
  category, 
  index, 
  total, 
  progress 
}: { 
  category: SkillCategory; 
  index: number; 
  total: number; 
  progress: MotionValue<number>;
}) {
  const chunk = 1 / (total - 1); 
  
  const slideInStart = (index - 1) * chunk;
  const slideInEnd = index * chunk;

  const slideOutStart = index * chunk;

  // 1. SLIDE IN Y
  const yInput = [slideInStart, slideInEnd];
  const yOutput = ["150%", "0%"];
  const y = useTransform(progress, yInput, yOutput);
  const finalY = index === 0 ? "0%" : y;

  // 2. PUSH BACK SCALE
  const scale = useTransform(progress, (p) => {
    if (index === total - 1) return 1; 
    if (p <= slideOutStart) return 1; 
    
    const chunksPast = (p - slideOutStart) / chunk;
    return 1 - (chunksPast * 0.04);
  });

  // 3. PUSH BACK Y 
  const yOffset = useTransform(progress, (p) => {
    if (index === total - 1) return "0px";
    if (p <= slideOutStart) return "0px";
    const chunksPast = (p - slideOutStart) / chunk;
    return `-${chunksPast * 40}px`;
  });

  // 4. DARK OVERLAY
  const overlayOpacity = useTransform(progress, (p) => {
    if (index === total - 1) return 0;
    if (p <= slideOutStart) return 0;
    
    const chunksPast = (p - slideOutStart) / chunk;
    return Math.min(chunksPast * 0.5, 0.8);
  });

  const glowColor = categoryGlowColors[index % categoryGlowColors.length];

  return (
    <motion.div
      style={{ 
        y: finalY, 
        scale, 
        marginTop: yOffset,
        transformOrigin: "top center" 
      }}
      className="absolute top-0 left-0 w-full h-full max-h-[700px] rounded-[2rem] overflow-hidden shadow-2xl bg-[var(--surface)] border border-[var(--border)] flex flex-col lg:flex-row shadow-[0_30px_60px_rgba(0,0,0,0.4)]"
    >
      {/* 3D Depth Shadow Overlay */}
      <motion.div 
        className="absolute inset-0 bg-black z-50 pointer-events-none"
        style={{ opacity: overlayOpacity }}
      />

      {/* LEFT SIDE: Category Info */}
      <div className="relative w-full lg:w-[45%] h-[35%] lg:h-full p-4 md:p-10 lg:p-20 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[var(--border)] bg-[var(--background)] overflow-hidden group/card">
        
        {/* Subtle Background Glow based on category index */}
        <div 
          className="absolute inset-0 opacity-[0.15] transition-opacity duration-700 group-hover/card:opacity-40"
          style={{ 
            background: `radial-gradient(circle at top left, ${glowColor}, transparent 70%)` 
          }}
        />

        {/* Abstract Noise/Texture Overlay matching Projects section */}
        <div 
          className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none" 
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} 
        />
        
        <h3 className="text-4xl md:text-6xl lg:text-7xl font-black text-[var(--foreground)] tracking-tighter mb-4 lg:mb-8 relative z-10 leading-none">
          {category.title}
        </h3>
        <p className="text-lg lg:text-2xl text-[var(--foreground-dim)] font-light leading-relaxed max-w-md relative z-10">
          {category.description}
        </p>

        {/* Large faint watermark number matching theme */}
        <div className="absolute -bottom-12 -right-6 opacity-[0.03] pointer-events-none">
          <span className="text-[250px] font-black leading-none text-[var(--foreground)]">
            0{index + 1}
          </span>
        </div>
      </div>

      {/* RIGHT SIDE: Vertical Skills List */}
      <div className="relative w-full lg:w-[55%] h-[65%] lg:h-full p-4 md:p-8 lg:p-20 overflow-y-auto custom-scrollbar bg-[var(--background)]">
        
        <div className="flex flex-col gap-6 md:gap-10 h-full">
          
          <div className="flex items-center gap-6">
            <span className="text-sm font-semibold tracking-[0.3em] text-[var(--accent)] uppercase">Technology Stack</span>
            <div className="h-px bg-[var(--border)] flex-1" />
          </div>

          <div className="flex flex-col gap-6 lg:gap-8 mt-2">
            {category.skills.map((skill) => {
              const logo = getSkillLogo(skill);
              const invertClass = (skill.includes('Next') || skill.includes('Express') || skill.includes('AWS') || skill.includes('Git') || skill.includes('Linux') || skill.includes('C++') || skill.includes('C')) ? 'dark:invert' : '';
              
              return (
                <div 
                  key={skill} 
                  className="group relative flex items-center gap-4 md:gap-8 px-4 md:px-8 py-4 md:py-6 rounded-2xl bg-[var(--surface-light)] border border-[var(--border)] hover:border-[var(--accent)]/50 transition-all duration-300 hover:shadow-2xl overflow-hidden"
                >
                  {/* Subtle hover background sweep */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)]/10 to-transparent translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                  
                  {logo ? (
                    <img 
                      src={logo} 
                      alt={skill} 
                      className={`w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 object-contain relative z-10 transition-transform duration-300 group-hover:scale-110 ${invertClass}`}
                    />
                  ) : (
                    <div className="w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-full bg-[var(--border)] flex items-center justify-center relative z-10">
                      <span className="text-lg md:text-xl font-bold text-[var(--foreground)]">{skill.charAt(0)}</span>
                    </div>
                  )}
                  
                  <span className="text-xl md:text-2xl lg:text-4xl font-bold text-[var(--foreground-dim)] group-hover:text-[var(--foreground)] tracking-tight transition-colors duration-300 relative z-10">
                    {skill}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </motion.div>
  );
}
