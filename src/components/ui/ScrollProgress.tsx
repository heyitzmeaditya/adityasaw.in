"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const sectionIds = [
  "hero",
  "intro",
  "work",
  "experience",
  "skills",
  "dsa",
  "about",
  "chess",
  "contact",
];

export default function ScrollProgress() {
  const [currentSection, setCurrentSection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      // Show after scrolling past hero
      setIsVisible(scrollY > vh * 0.5);

      // Find current section
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= vh * 0.5) {
            setCurrentSection(i);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-8 right-8 z-50 hidden md:flex items-center gap-2"
        >
          <span className="text-xs font-mono text-[var(--accent)] tabular-nums tracking-wider">
            {String(currentSection + 1).padStart(2, "0")}
          </span>
          <span className="text-xs font-mono text-[var(--muted)]">/</span>
          <span className="text-xs font-mono text-[var(--muted)] tabular-nums tracking-wider">
            {String(sectionIds.length).padStart(2, "0")}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
