"use client";

import { ReactNode, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  once?: boolean;
  mode?: "word" | "character";
}

export default function TextReveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "h2",
  once = true,
  mode = "word",
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: 0.3 });

  const items = mode === "character" ? children.split("") : children.split(/\s+/);

  return (
    <Tag ref={ref as React.RefObject<HTMLHeadingElement>} className={className}>
      <motion.span
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: {
            transition: {
              delayChildren: delay,
              staggerChildren: mode === "character" ? 0.02 : 0.04,
            },
          },
        }}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: mode === "character" ? "0" : "0 0.25em",
        }}
      >
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            style={{ overflow: "hidden", display: "inline-block" }}
          >
            <motion.span
              variants={{
                hidden: {
                  y: "110%",
                  rotateX: -80,
                },
                visible: {
                  y: "0%",
                  rotateX: 0,
                  transition: {
                    duration: 0.7,
                    ease: [0.16, 1, 0.3, 1] as const,
                  },
                },
              }}
              style={{
                display: "inline-block",
                willChange: "transform",
              }}
            >
              {item === " " ? "\u00A0" : item}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
