"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GitFork, ExternalLink, Mail, Code2, FileText, ArrowUp } from "lucide-react";
import { socialLinks, personalInfo } from "@/data/social";

const iconMap: Record<string, any> = {
  Github: GitFork,
  Linkedin: ExternalLink,
  Mail,
  Code2,
  FileText,
};

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={ref} className="relative bg-[var(--background)] border-t border-[var(--border)] overflow-hidden">
      {/* Large Name */}
      <div className="container py-20 md:py-32">
        <motion.div style={{ x, opacity }} className="mb-16 md:mb-20">
          <h2 className="text-display text-[var(--foreground)] opacity-[0.06] select-none leading-[0.85]">
            ADITYA
            <br />
            SAW
          </h2>
          <p className="text-label text-[var(--muted)] mt-4 tracking-[0.2em]">
            FULL STACK DEVELOPER
          </p>
        </motion.div>

        {/* Links & Info */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          {/* Social Links */}
          <div className="flex flex-wrap gap-8">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <a
                  key={link.id}
                  href={link.url}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-2 text-body text-[var(--muted)] hover:text-[var(--accent)] transition-colors duration-300"
                >
                  {Icon && <Icon size={16} />}
                  <span className="tracking-[0.05em]">{link.label}</span>
                </a>
              );
            })}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-body text-[var(--muted)] hover:text-[var(--accent)] transition-colors duration-300"
            >
              <FileText size={16} />
              <span className="tracking-[0.05em]">Resume</span>
            </a>
          </div>

          {/* Right column */}
          <div className="flex flex-col items-start md:items-end gap-4">
            {/* Back to top */}
            <button
              onClick={handleBackToTop}
              className="flex items-center gap-2 text-small text-[var(--muted)] hover:text-[var(--accent)] transition-colors duration-300 group"
            >
              <span className="tracking-[0.1em] uppercase">Back to top</span>
              <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform duration-300" />
            </button>

            {/* Copyright */}
            <div className="text-small text-[var(--muted)] tracking-[0.05em]">
              <p>© {new Date().getFullYear()} {personalInfo.name}</p>
              <p className="mt-1 opacity-60">Built with Next.js</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gradient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[var(--accent)] opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />
    </footer>
  );
}
