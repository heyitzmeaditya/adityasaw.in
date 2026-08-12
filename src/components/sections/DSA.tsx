"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/motion/MagneticButton";
import { socialLinks } from "@/data/social";

export default function DSA() {
  const leetcodeUrl = socialLinks.find((link) => link.id === "leetcode")?.url || "#";
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Generate grid of cells for the problem-solving visual
  const cells = useMemo(() => {
    return Array.from({ length: 120 }, (_, i) => ({
      id: i,
      active: isMounted ? Math.random() > 0.35 : false,
      difficulty: isMounted ? (Math.random() > 0.7 ? "hard" : Math.random() > 0.4 ? "medium" : "easy") : "easy",
    }));
  }, [isMounted]);

  const difficultyColors = {
    easy: "bg-emerald-500",
    medium: "bg-amber-500",
    hard: "bg-red-500",
  };

  return (
    <section className="section bg-[var(--background-alt)]" id="dsa">
      <div className="container" ref={ref}>
        <SectionHeading
          number="// 04"
          title="Engineering Mindset"
          subtitle="Problem solving isn't a separate skill — it's how I think about code"
        />

        {/* Editorial statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
          className="max-w-3xl mb-16 md:mb-24"
        >
          <p className="text-statement text-[var(--foreground-dim)]">
            I don&apos;t just build interfaces.
            <br />
            I think about what happens underneath.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Visual Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
            className="relative"
          >
            <div className="grid grid-cols-12 gap-1.5">
              {cells.map((cell) => (
                <motion.div
                  key={cell.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={
                    isInView
                      ? {
                          opacity: cell.active ? 1 : 0.1,
                          scale: 1,
                        }
                      : {}
                  }
                  transition={{
                    duration: 0.4,
                    delay: 0.3 + cell.id * 0.008,
                    ease: [0.16, 1, 0.3, 1] as const,
                  }}
                  className={`aspect-square rounded-sm ${
                    cell.active
                      ? `${difficultyColors[cell.difficulty as keyof typeof difficultyColors]} opacity-60`
                      : "bg-[var(--border)]"
                  }`}
                  title={cell.active ? `${cell.difficulty}` : ""}
                />
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-8 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-emerald-500 opacity-60" />
                <span className="text-small text-[var(--muted)]">Easy</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-amber-500 opacity-60" />
                <span className="text-small text-[var(--muted)]">Medium</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-red-500 opacity-60" />
                <span className="text-small text-[var(--muted)]">Hard</span>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <div className="flex flex-col gap-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
            >
              <h3 className="text-subheading text-[var(--foreground)] mb-4">
                DSA &amp; Problem Solving
              </h3>
              <p className="text-body text-[var(--muted-light)] leading-relaxed">
                I approach problems with a structured, algorithmic mindset. From optimizing
                database queries to designing efficient API architectures, strong fundamentals
                in data structures and algorithms inform every engineering decision I make.
              </p>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
              className="flex flex-col gap-4"
            >
              <h4 className="text-label">Certifications</h4>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                  <span className="text-body text-[var(--foreground-dim)]">
                    DSA-Self Paced — GeeksforGeeks
                  </span>
                  <span className="text-small text-[var(--muted)]">Apr 2025</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                  <span className="text-body text-[var(--foreground-dim)]">
                    Anthropic AI — Claude 101, Code in Action, AI Fluency
                  </span>
                  <span className="text-small text-[var(--muted)]">Mar 2026</span>
                </div>
              </div>
            </motion.div>

            {/* LeetCode Link — prominent */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
            >
              <MagneticButton
                as="a"
                href={leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full text-body font-medium bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20 hover:bg-[var(--accent)]/20 transition-colors duration-300"
              >
                <span>View My LeetCode Profile</span>
                <ExternalLink size={16} />
              </MagneticButton>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
