"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ScrollRevealTextProps {
  children: string;
  className?: string;
  as?: "p" | "h2" | "h3" | "span";
}

export default function ScrollRevealText({
  children,
  className = "",
  as: Component = "p",
}: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "start 0.25"],
  });

  const words = children.split(/\s+/);
  const MotionComponent = motion.create(Component);

  return (
    <div ref={containerRef} className={className}>
      <MotionComponent
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0 0.3em",
        }}
      >
        {words.map((word, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          return (
            <Word key={`${word}-${i}`} progress={scrollYProgress} range={[start, end]}>
              {word}
            </Word>
          );
        })}
      </MotionComponent>
    </div>
  );
}

interface WordProps {
  children: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}

function Word({ children, progress, range }: WordProps) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const color = useTransform(
    progress,
    range,
    ["rgb(102, 102, 102)", "rgb(240, 236, 230)"]
  );

  return (
    <motion.span
      style={{
        opacity,
        color,
        display: "inline-block",
        willChange: "opacity",
      }}
    >
      {children}
    </motion.span>
  );
}
