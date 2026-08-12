"use client";

import Reveal from "@/components/motion/Reveal";
import MaskReveal from "@/components/motion/MaskReveal";

interface SectionHeadingProps {
  number?: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  number,
  title,
  subtitle,
  className = "",
  align = "left",
}: SectionHeadingProps) {
  return (
    <Reveal className={`mb-16 md:mb-24 ${align === "center" ? "text-center" : ""} ${className}`}>
      <div className={`flex flex-col gap-4 ${align === "center" ? "items-center" : "items-start"}`}>
        {number && (
          <span className="text-label text-[var(--accent)]">
            {number}
          </span>
        )}
        <MaskReveal>
          <h2 className="text-heading text-[var(--foreground)]">
            {title}
          </h2>
        </MaskReveal>
        {subtitle && (
          <p className="text-body-lg text-[var(--muted)] max-w-xl mt-2">
            {subtitle}
          </p>
        )}
      </div>
    </Reveal>
  );
}
