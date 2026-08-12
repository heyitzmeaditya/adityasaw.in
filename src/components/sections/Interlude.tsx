"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const words = ["BUILD.", "BREAK.", "LEARN."];

export default function Interlude() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-48 lg:py-64 bg-[var(--background)] overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle background shift */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 0.06, 0]),
        }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-[var(--accent)] blur-[200px] rounded-full" />
      </motion.div>

      <div className="container relative z-10 flex flex-col items-center gap-4 md:gap-6">
        {words.map((word, i) => (
          <InterludeWord
            key={word}
            word={word}
            index={i}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}

function InterludeWord({
  word,
  index,
  scrollYProgress,
}: {
  word: string;
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const start = 0.15 + index * 0.15;
  const peak = start + 0.1;
  const end = peak + 0.15;

  const opacity = useTransform(
    scrollYProgress,
    [start, peak, end],
    [0.04, 0.5, 0.04]
  );
  const scale = useTransform(
    scrollYProgress,
    [start, peak, end],
    [0.95, 1, 0.95]
  );
  const y = useTransform(
    scrollYProgress,
    [start, peak, end],
    [20, 0, -20]
  );

  return (
    <motion.h2
      className="text-display text-[var(--foreground)] text-center select-none"
      style={{ opacity, scale, y }}
    >
      {word}
    </motion.h2>
  );
}
