"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const statementPhrases = [
  "I build scalable web applications,",
  "backend systems,",
  "and digital experiences.",
];

const philosophyLines = [
  "Clean APIs.",
  "Reliable systems.",
  "Thoughtful interactions.",
];

/* Spring config for silky-smooth scroll dampening */
const SPRING_CONFIG = { stiffness: 80, damping: 30, restDelta: 0.001 };

export default function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  /* Smooth the raw scroll progress so everything glides */
  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);

  return (
    <section className="section-large bg-[var(--background)]" id="intro" ref={ref}>
      <div className="container max-w-5xl mx-auto">
        {/* Editorial statement — each phrase activates on scroll */}
        <div className="mb-20 md:mb-32">
          {statementPhrases.map((phrase, i) => {
            const start = 0.05 + i * 0.12;
            const end = start + 0.15;
            return (
              <PhraseReveal
                key={i}
                phrase={phrase}
                scrollYProgress={smoothProgress}
                start={start}
                end={end}
              />
            );
          })}
        </div>

        {/* Engineering philosophy bridge */}
        <div className="max-w-2xl">
          <motion.p
            className="text-label text-[var(--accent)] mb-8 tracking-[0.2em]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            ENGINEERING PHILOSOPHY
          </motion.p>
          <div className="flex flex-col gap-2">
            {philosophyLines.map((line, i) => (
              <motion.p
                key={line}
                className="text-statement text-[var(--foreground-dim)]"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.15,
                  ease: [0.16, 1, 0.3, 1] as const,
                }}
              >
                {line}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PhraseReveal({
  phrase,
  scrollYProgress,
  start,
  end,
}: {
  phrase: string;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  start: number;
  end: number;
}) {
  const words = phrase.split(" ");
  const step = (end - start) / words.length;

  return (
    <h2 className="text-section-heading text-[var(--foreground)] leading-[1.2] md:leading-[1.15] flex flex-wrap gap-x-[0.25em]">
      {words.map((word, i) => {
        const wordStart = start + i * step;
        const wordEnd = wordStart + step;
        return (
          <WordReveal
            key={i}
            word={word}
            scrollYProgress={scrollYProgress}
            start={wordStart}
            end={wordEnd}
          />
        );
      })}
    </h2>
  );
}

function WordReveal({
  word,
  scrollYProgress,
  start,
  end,
}: {
  word: string;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  start: number;
  end: number;
}) {
  const rawOpacity = useTransform(scrollYProgress, [start, end], [0.15, 1]);
  const rawY = useTransform(scrollYProgress, [start, end], [10, 0]);

  /* Per-word spring dampening for extra buttery smoothness */
  const opacity = useSpring(rawOpacity, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  return (
    <motion.span style={{ opacity, y, display: "inline-block" }}>
      {word}
    </motion.span>
  );
}
