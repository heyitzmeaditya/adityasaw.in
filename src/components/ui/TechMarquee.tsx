"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const technologies = [
  { name: "React", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Next.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", invert: true },
  { name: "TypeScript", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "Node.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "Express", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg", invert: true },
  { name: "Python", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "FastAPI", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },
  { name: "PostgreSQL", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "MongoDB", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
  { name: "Redis", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg" },
  { name: "Docker", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { name: "AWS", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", invert: true },
  { name: "Tailwind CSS", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Git", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
];

export default function TechMarquee() {
  return (
    <div className="relative w-full overflow-hidden py-4 z-20">
      
      {/* Edge Gradients for fade effect */}
      <div className="absolute top-0 left-0 w-32 md:w-64 h-full bg-gradient-to-r from-[var(--background)] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 md:w-64 h-full bg-gradient-to-l from-[var(--background)] to-transparent z-10 pointer-events-none" />

      {/* Marquee Container */}
      <div className="flex w-max">
        <motion.div
          className="flex items-center gap-16 md:gap-24 pr-16 md:pr-24"
          animate={{ x: "-50%" }}
          transition={{
            duration: 30, // Control speed here
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* Render the list twice to create a seamless infinite loop */}
          {[...technologies, ...technologies].map((tech, index) => (
            <div 
              key={`${tech.name}-${index}`} 
              className="flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0 cursor-pointer"
            >
              <Image 
                src={tech.url} 
                alt={tech.name} 
                width={60} 
                height={60} 
                className={`w-12 h-12 md:w-16 md:h-16 object-contain ${tech.invert ? 'dark:invert' : ''}`}
                unoptimized // Use unoptimized for external SVGs to avoid layout shifts and Next.js optimization issues
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
