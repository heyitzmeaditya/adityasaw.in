"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GitFork, ExternalLink as LinkIcon, Mail, Code2, ArrowUpRight, FileText } from "lucide-react";
import { socialLinks, personalInfo } from "@/data/social";
import MagneticButton from "@/components/motion/MagneticButton";
import TextReveal from "@/components/motion/TextReveal";
import BurstModel from "@/components/canvas/BurstModel";

const iconMap: Record<string, any> = {
  Github: GitFork,
  Linkedin: LinkIcon,
  Mail,
  Code2,
  FileText,
};

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  
  // Performance safeguard
  const isInView = useInView(ref, { margin: "0px 0px 200px 0px" });

  const allLinks = [
    ...socialLinks,
    {
      id: "resume",
      label: "Resume",
      url: "/resume.pdf",
      icon: "FileText",
      external: true,
    },
  ];

  return (
    <section className="section-large bg-[var(--background)] relative overflow-hidden" id="contact" ref={ref}>
      {/* 3D Burst - Unmounts when out of view */}
      {isInView && <BurstModel />}

      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[var(--accent)] opacity-[0.03] blur-[200px] rounded-full pointer-events-none" />

      <div className="container relative z-10">
        {/* Large Typography */}
        <div className="text-center mb-12 md:mb-16">
          <TextReveal as="h2" className="text-display mb-4">
            LET&apos;S BUILD
          </TextReveal>
          <TextReveal as="h2" className="text-display" delay={0.3}>
            SOMETHING
          </TextReveal>
          <TextReveal as="h2" className="text-display gradient-text" delay={0.6}>
            USEFUL.
          </TextReveal>
        </div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9, ease: [0.16, 1, 0.3, 1] as const }}
          className="text-center mb-16 md:mb-24"
        >
          <p className="text-body-lg text-[var(--muted-light)] max-w-lg mx-auto">
            Have a project, opportunity, or idea?
            <br />
            Let&apos;s talk.
          </p>
        </motion.div>

        {/* Contact Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.0, ease: [0.16, 1, 0.3, 1] as const }}
          className="max-w-2xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {allLinks.map((link, i) => {
              const Icon = iconMap[link.icon];
              return (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 1.1 + i * 0.08,
                    ease: [0.16, 1, 0.3, 1] as const,
                  }}
                >
                  <MagneticButton
                    as="a"
                    href={link.url}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between w-full p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]/30 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3">
                      {Icon && (
                        <Icon
                          size={18}
                          className="text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors duration-300"
                        />
                      )}
                      <span className="text-body font-medium text-[var(--foreground-dim)] group-hover:text-[var(--foreground)] transition-colors duration-300">
                        {link.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-[var(--muted)] group-hover:text-[var(--accent)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </MagneticButton>
                </motion.div>
              );
            })}
          </div>

          {/* Direct Email */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 1.5, ease: [0.16, 1, 0.3, 1] as const }}
            className="text-center mt-16"
          >
            <p className="text-body text-[var(--muted)] mb-3">Or write directly to</p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-xl text-[var(--foreground)] hover:text-[var(--accent)] transition-colors duration-300 font-medium"
            >
              {personalInfo.email}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
