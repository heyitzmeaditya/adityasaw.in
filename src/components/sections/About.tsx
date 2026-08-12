"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ScrollRevealText from "@/components/motion/ScrollRevealText";
import GlobeModel from "@/components/canvas/GlobeModel";
import { personalInfo } from "@/data/social";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="section bg-[var(--background)] relative overflow-hidden" id="about" ref={ref}>
      {/* ═══ Floating Geometric Shapes ═══ */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {/* Circle outline — top-left */}
        <svg className="absolute top-[8%] left-[6%] w-28 h-28 opacity-[0.035]" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="var(--accent)" strokeWidth="1" strokeDasharray="6 4" />
        </svg>

        {/* Triangle — top-right */}
        <svg className="absolute top-[12%] right-[8%] w-20 h-20 opacity-[0.03]" viewBox="0 0 100 100" style={{ transform: "rotate(15deg)" }}>
          <polygon points="50,5 95,90 5,90" fill="none" stroke="var(--foreground)" strokeWidth="1.5" />
        </svg>

        {/* Hexagon — left center */}
        <svg className="absolute top-[40%] left-[3%] w-24 h-24 opacity-[0.03]" viewBox="0 0 100 100" style={{ transform: "rotate(-10deg)" }}>
          <polygon points="50,2 93,25 93,75 50,98 7,75 7,25" fill="none" stroke="var(--muted)" strokeWidth="1.5" />
        </svg>

        {/* Dotted circle — bottom-left */}
        <svg className="absolute bottom-[15%] left-[10%] w-16 h-16 opacity-[0.04]" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 6" />
        </svg>

        {/* Cross/plus — right center */}
        <svg className="absolute top-[55%] right-[5%] w-16 h-16 opacity-[0.035]" viewBox="0 0 100 100" style={{ transform: "rotate(20deg)" }}>
          <line x1="50" y1="15" x2="50" y2="85" stroke="var(--foreground)" strokeWidth="2" />
          <line x1="15" y1="50" x2="85" y2="50" stroke="var(--foreground)" strokeWidth="2" />
        </svg>

        {/* Diamond — bottom-right */}
        <svg className="absolute bottom-[20%] right-[12%] w-20 h-20 opacity-[0.03]" viewBox="0 0 100 100" style={{ transform: "rotate(0deg)" }}>
          <polygon points="50,5 95,50 50,95 5,50" fill="none" stroke="var(--muted)" strokeWidth="1.5" />
        </svg>

        {/* Small dots cluster — top center */}
        <svg className="absolute top-[6%] left-[35%] w-32 h-12 opacity-[0.04]" viewBox="0 0 120 40">
          <circle cx="10" cy="20" r="2" fill="var(--accent)" />
          <circle cx="30" cy="10" r="1.5" fill="var(--accent)" />
          <circle cx="50" cy="25" r="2.5" fill="var(--accent)" />
          <circle cx="70" cy="15" r="1.5" fill="var(--accent)" />
          <circle cx="90" cy="20" r="2" fill="var(--accent)" />
          <circle cx="110" cy="12" r="1.5" fill="var(--accent)" />
        </svg>
      </div>
      {/* 3D Globe - Unmounts when out of view */}
      {isInView && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-30 md:opacity-100 pointer-events-none">
          <GlobeModel />
        </div>
      )}

      <div className="container relative z-10">
        {/* Large Narrative */}
        <div className="max-w-4xl mx-auto mb-24 md:mb-36">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
            className="text-label text-[var(--accent)] block mb-10"
          >
            // 05 — HOW I THINK
          </motion.span>

          <ScrollRevealText
            className="text-section-heading font-light leading-[1.2]"
            as="h2"
          >
            I like understanding how things work underneath.
          </ScrollRevealText>

          <div className="mt-16">
            <ScrollRevealText
              className="text-statement text-[var(--foreground-dim)] leading-[1.4]"
              as="p"
            >
              From interfaces to APIs, from databases to distributed systems, I enjoy understanding the systems behind the screen.
            </ScrollRevealText>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
            className="p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-light)] transition-colors duration-300"
          >
            <span className="text-label text-[var(--accent)] block mb-4">
              Education
            </span>
            <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">
              {personalInfo.education.university}
            </h3>
            <p className="text-body text-[var(--foreground-dim)] mb-4">
              {personalInfo.education.degree}
            </p>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-[var(--foreground)]">
                {personalInfo.education.cgpa}
              </span>
              <span className="text-small text-[var(--muted)] tracking-[0.05em] uppercase">
                CGPA
              </span>
            </div>
            <p className="text-small text-[var(--muted)] mt-3">
              {personalInfo.education.period}
            </p>
          </motion.div>

          {/* Currently Exploring */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
            className="p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-light)] transition-colors duration-300"
          >
            <span className="text-label text-[var(--accent)] block mb-4">
              Currently Exploring
            </span>
            <h3 className="text-lg font-semibold text-[var(--foreground)] mb-4">
              What&apos;s Next
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                "Advanced Backend Architecture",
                "System Design",
                "Cloud & Scalable Infrastructure",
                "Modern React / Next.js",
              ].map((interest) => (
                <li
                  key={interest}
                  className="text-body text-[var(--muted-light)] flex items-center gap-3"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] flex-shrink-0" />
                  {interest}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Career Direction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
            className="p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-light)] transition-colors duration-300"
          >
            <span className="text-label text-[var(--accent)] block mb-4">
              Direction
            </span>
            <h3 className="text-lg font-semibold text-[var(--foreground)] mb-4">
              Where I&apos;m Headed
            </h3>
            <p className="text-body text-[var(--muted-light)] leading-relaxed">
              I&apos;m looking to join a team where I can contribute to meaningful products,
              work on challenging engineering problems, and continue growing as a full-stack
              developer. I thrive in collaborative environments where good engineering
              practices matter.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
