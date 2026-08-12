"use client";

import { useRef, ReactNode } from "react";
import { motion, useInView } from "framer-motion";

interface MaskRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: React.ElementType;
}

export default function MaskReveal({
  children,
  delay = 0,
  className = "",
  as: Component = "div",
}: MaskRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const ComponentToUse: any = Component;

  return (
    <ComponentToUse ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%" }}
        animate={isInView ? { y: "0%" } : { y: "100%" }}
        transition={{
          duration: 0.8,
          delay: delay,
          ease: [0.16, 1, 0.3, 1], // Highly optimized premium easing
        }}
        style={{ willChange: "transform" }}
      >
        {children}
      </motion.div>
    </ComponentToUse>
  );
}
