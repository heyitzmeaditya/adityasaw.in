"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { experiences } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";

// ─────────────────────────────────────────────
// Phase color palette
// ─────────────────────────────────────────────
const phaseColors = [
  "#ff4d24", // 01 — Fiery Red
  "#3b82f6", // 02 — Electric Blue
  "#10b981", // 03 — Emerald Green
  "#a855f7", // 04 — Deep Violet
  "#f59e0b", // 05 — Warm Amber
];

const phaseTech: string[][] = [
  ["Python", "FastAPI", "PostgreSQL", "REST APIs", "Microservices"],
  ["FastAPI", "REST APIs", "CMS", "Authentication", "Modules"],
  ["PostgreSQL", "SQL", "Schema Design", "Third-party APIs", "Validation"],
  ["Postman", "API Testing", "Debugging", "UAT", "Production"],
  ["Git", "GitHub", "Azure DevOps", "Agile", "CI/CD"],
];

// ─────────────────────────────────────────────
// Shared visibility hook — clamps properly
// ─────────────────────────────────────────────
function usePhaseVisibility(
  index: number,
  total: number,
  progress: MotionValue<number>
) {
  const chunkSize = 1 / total;
  const start = index * chunkSize;
  const end = (index + 1) * chunkSize;
  const margin = chunkSize * 0.15; // 15% fade zone

  const opacity = useTransform(progress, (p) => {
    // Completely outside our range
    if (p < start - margin || p > end + margin) return 0;
    // Fading in
    if (p < start + margin) {
      if (index === 0) return 1; // First phase starts visible
      return Math.max(0, (p - start) / margin);
    }
    // Fully visible
    if (p <= end - margin) return 1;
    // Fading out
    if (index === total - 1) return 1; // Last phase stays visible
    return Math.max(0, 1 - (p - (end - margin)) / margin);
  });

  return opacity;
}

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);

  const experience = experiences[0];
  const totalPhases = experience.phases.length;

  const sectionHeight = `${(totalPhases + 1) * 100}vh`;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={containerRef}
      className="relative bg-[var(--background)]"
      style={{ height: sectionHeight }}
      id="experience"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* ═══ Animated background gradient per phase ═══ */}
        {phaseColors.map((color, i) => (
          <PhaseGlow key={i} color={color} index={i} total={totalPhases} progress={scrollYProgress} />
        ))}

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(var(--border-light) 1px, transparent 1px),
              linear-gradient(90deg, var(--border-light) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E")',
          }}
        />

        {/* ═══ Floating Code Symbols ═══ */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          {/* Curly braces — top-left */}
          <span className="absolute top-[10%] left-[6%] text-7xl font-mono text-[var(--accent)] opacity-[0.04]" style={{ transform: "rotate(-12deg)" }}>
            {"{"}
          </span>
          <span className="absolute bottom-[12%] right-[7%] text-7xl font-mono text-[var(--accent)] opacity-[0.04]" style={{ transform: "rotate(15deg)" }}>
            {"}"}
          </span>

          {/* Angle brackets — top-right */}
          <span className="absolute top-[15%] right-[10%] text-6xl font-mono text-[var(--foreground)] opacity-[0.03]" style={{ transform: "rotate(8deg)" }}>
            {"</>"}
          </span>

          {/* Function arrow — left center */}
          <span className="absolute top-[45%] left-[4%] text-5xl font-mono text-[var(--muted)] opacity-[0.035]" style={{ transform: "rotate(-20deg)" }}>
            {"=>"}
          </span>

          {/* Terminal prompt — bottom-left */}
          <span className="absolute bottom-[18%] left-[12%] text-4xl font-mono text-[var(--foreground)] opacity-[0.03]" style={{ transform: "rotate(5deg)" }}>
            {"$_"}
          </span>

          {/* Semicolons — right center */}
          <span className="absolute top-[55%] right-[4%] text-8xl font-mono text-[var(--muted)] opacity-[0.025]" style={{ transform: "rotate(-10deg)" }}>
            {";"}
          </span>

          {/* Hash/comment — top center */}
          <span className="absolute top-[5%] left-[40%] text-5xl font-mono text-[var(--accent)] opacity-[0.03]" style={{ transform: "rotate(6deg)" }}>
            {"//"}
          </span>

          {/* Pipe operator — bottom right */}
          <span className="absolute bottom-[8%] right-[25%] text-6xl font-mono text-[var(--foreground)] opacity-[0.025]" style={{ transform: "rotate(-8deg)" }}>
            {"|>"}
          </span>
        </div>

        {/* ═══ Content Layer ═══ */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 md:px-8 lg:px-12 pt-20 pb-10">

          {/* Top: Section heading + Company */}
          <div className="w-full max-w-7xl flex-shrink-0 flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 md:mb-12">
            <SectionHeading
              number="// 02"
              title="Experience"
              subtitle="Where I've applied my engineering skills in production"
            />
            <div className="flex flex-col gap-2 lg:text-right flex-shrink-0">
              <h3 className="text-2xl md:text-3xl font-bold text-[var(--foreground)] tracking-tight">
                {experience.company}
              </h3>
              <p className="text-lg text-[var(--accent)] font-medium">
                {experience.role}
              </p>
              <p className="text-sm font-semibold tracking-widest uppercase text-[var(--muted)]">
                {experience.period} <span className="mx-2">•</span> {experience.location}
              </p>
            </div>
          </div>

          {/* ═══ Main Phase Content — centered card ═══ */}
          <div className="w-full max-w-7xl flex-1 flex items-center justify-center min-h-0 px-2 md:px-0">
            <div className="w-full rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/40 backdrop-blur-sm shadow-[0_30px_60px_rgba(0,0,0,0.3)] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-[80px_1fr_1fr] gap-0 w-full items-stretch">

                {/* Column 1: Vertical Timeline */}
                <div className="hidden lg:flex flex-col items-center justify-center gap-0 py-16 border-r border-[var(--border)]">
                  {experience.phases.map((_, i) => (
                    <TimelineDot key={i} index={i} total={totalPhases} progress={scrollYProgress} />
                  ))}
                </div>

                {/* Column 2: Phase Number + Title */}
                <div className="relative flex flex-col justify-center min-h-[200px] md:min-h-[300px] lg:min-h-[400px] p-6 md:p-14 lg:p-16 border-b lg:border-b-0 lg:border-r border-[var(--border)]">
                  {experience.phases.map((phase, i) => (
                    <PhaseTitle key={i} phase={phase} index={i} total={totalPhases} progress={scrollYProgress} />
                  ))}
                </div>

                {/* Column 3: Objectives + Tech */}
                <div className="relative flex flex-col justify-center min-h-[300px] md:min-h-[350px] lg:min-h-[400px] p-6 md:p-14 lg:p-16">
                  {experience.phases.map((phase, i) => (
                    <PhaseContent key={i} phase={phase} index={i} total={totalPhases} progress={scrollYProgress} />
                  ))}
                </div>

              </div>
            </div>
          </div>

          {/* ═══ Bottom: Journey Progress Bar ═══ */}
          <div className="w-full max-w-7xl flex-shrink-0 pt-6 px-4 md:px-0">
            <JourneyBar progress={scrollYProgress} total={totalPhases} phases={experience.phases} />
          </div>

        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// PhaseGlow — Animated background gradient per phase
// ─────────────────────────────────────────────
function PhaseGlow({
  color,
  index,
  total,
  progress,
}: {
  color: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const opacity = usePhaseVisibility(index, total, progress);

  return (
    <motion.div
      className="absolute inset-0 pointer-events-none"
      style={{
        opacity,
        background: `radial-gradient(ellipse at 20% 50%, ${color}18 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, ${color}10 0%, transparent 50%)`,
      }}
    />
  );
}

// ─────────────────────────────────────────────
// TimelineDot — Vertical progress indicator
// ─────────────────────────────────────────────
function TimelineDot({
  index,
  total,
  progress,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const chunkSize = 1 / total;
  const phaseStart = index * chunkSize;
  const phaseEnd = (index + 1) * chunkSize;

  const dotScale = useTransform(progress, (p) => {
    if (p >= phaseStart && p < phaseEnd) return 1;
    return 0.6;
  });

  const dotOpacity = useTransform(progress, (p) => {
    if (p >= phaseStart && p < phaseEnd) return 1;
    if (p >= phaseEnd) return 0.3;
    return 0.15;
  });

  const lineFill = useTransform(progress, (p) => {
    if (p < phaseStart) return "0%";
    if (p >= phaseEnd) return "100%";
    return `${((p - phaseStart) / chunkSize) * 100}%`;
  });

  const glowScale = useTransform(progress, (p) =>
    p >= phaseStart && p < phaseEnd ? 1 : 0
  );

  const color = phaseColors[index];

  return (
    <div className="flex flex-col items-center flex-1">
      <motion.div
        className="relative z-10 flex items-center justify-center"
        style={{ scale: dotScale, opacity: dotOpacity }}
      >
        <div
          className="w-4 h-4 rounded-full border-2"
          style={{ borderColor: color, backgroundColor: `${color}30` }}
        />
        <motion.div
          className="absolute w-8 h-8 rounded-full"
          style={{ backgroundColor: `${color}15`, scale: glowScale }}
        />
      </motion.div>

      {index < total - 1 && (
        <div className="relative w-px flex-1 bg-[var(--border)] overflow-hidden my-1">
          <motion.div
            className="absolute top-0 left-0 w-full"
            style={{ height: lineFill, backgroundColor: color }}
          />
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// PhaseTitle — Crossfading phase number & title
// ─────────────────────────────────────────────
function PhaseTitle({
  phase,
  index,
  total,
  progress,
}: {
  phase: { id: string; title: string };
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const opacity = usePhaseVisibility(index, total, progress);

  const chunkSize = 1 / total;
  const start = index * chunkSize;
  const end = (index + 1) * chunkSize;
  const margin = chunkSize * 0.15;

  const y = useTransform(progress, (p) => {
    if (p < start) return 60;
    if (p < start + margin) {
      if (index === 0) return 0;
      return 60 * (1 - (p - start) / margin);
    }
    if (p <= end - margin) return 0;
    if (index === total - 1) return 0;
    return -60 * ((p - (end - margin)) / margin);
  });

  const color = phaseColors[index];

  return (
    <motion.div
      className="absolute inset-0 flex flex-col justify-center pointer-events-none"
      style={{ opacity, y, willChange: "transform, opacity" }}
    >
      {/* Massive phase number watermark */}
      <span
        className="text-[100px] md:text-[160px] lg:text-[200px] font-black leading-none tracking-tighter opacity-[0.08] absolute top-1/2 -translate-y-1/2 -left-2 md:-left-4 select-none"
        style={{ color }}
      >
        0{index + 1}
      </span>

      {/* Phase badge */}
      <div className="relative z-10 flex items-center gap-4 mb-6">
        <span
          className="inline-block py-1.5 px-4 rounded-full border text-xs font-bold tracking-[0.2em] uppercase"
          style={{
            borderColor: `${color}50`,
            backgroundColor: `${color}15`,
            color,
          }}
        >
          {phase.id}
        </span>
        <div className="h-px flex-1 max-w-[60px]" style={{ backgroundColor: `${color}30` }} />
      </div>

      {/* Phase title */}
      <h3 className="relative z-10 text-3xl md:text-5xl lg:text-6xl font-black text-[var(--foreground)] tracking-tighter leading-[1.05]">
        {phase.title}
      </h3>
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// PhaseContent — Crossfading objectives + tech
// ─────────────────────────────────────────────
function PhaseContent({
  phase,
  index,
  total,
  progress,
}: {
  phase: { id: string; title: string; points: string[] };
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const opacity = usePhaseVisibility(index, total, progress);

  const chunkSize = 1 / total;
  const start = index * chunkSize;
  const end = (index + 1) * chunkSize;
  const margin = chunkSize * 0.2;

  const x = useTransform(progress, (p) => {
    if (p < start) return 40;
    if (p < start + margin) {
      if (index === 0) return 0;
      return 40 * (1 - (p - start) / margin);
    }
    if (p <= end - margin) return 0;
    if (index === total - 1) return 0;
    return -40 * ((p - (end - margin)) / margin);
  });

  const color = phaseColors[index];
  const techs = phaseTech[index] || [];

  return (
    <motion.div
      className="absolute inset-0 flex flex-col justify-center gap-8 pointer-events-none"
      style={{ opacity, x, willChange: "transform, opacity" }}
    >
      {/* Objectives */}
      <div className="flex flex-col gap-5 pointer-events-auto">
        <h4 className="text-xs font-semibold tracking-[0.3em] text-[var(--muted)] uppercase">
          Key Objectives
        </h4>

        <div className="flex flex-col gap-3 md:gap-4">
          {phase.points.map((point, i) => (
            <div
              key={i}
              className="group flex items-start gap-3 md:gap-4 p-4 md:p-5 rounded-2xl border border-[var(--border)] transition-all duration-300 hover:bg-[var(--surface)] backdrop-blur-sm"
              style={{ backgroundColor: "rgba(26, 26, 26, 0.6)" }}
            >
              <div
                className="w-2 h-2 rounded-full mt-2 flex-shrink-0 opacity-60 group-hover:opacity-100 transition-all duration-300"
                style={{ backgroundColor: color }}
              />
              <p className="text-sm md:text-base lg:text-lg text-[var(--foreground-dim)] leading-relaxed font-light group-hover:text-[var(--foreground)] transition-colors duration-300">
                {point}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Tech tags */}
      <div className="flex flex-col gap-3 pointer-events-auto">
        <h4 className="text-xs font-semibold tracking-[0.3em] text-[var(--muted)] uppercase">
          Technologies
        </h4>
        <div className="flex flex-wrap gap-2">
          {techs.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors duration-300"
              style={{
                backgroundColor: `${color}08`,
                borderColor: `${color}20`,
                color: `${color}cc`,
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// JourneyBar — Horizontal progress with phase markers
// ─────────────────────────────────────────────
function JourneyBar({
  progress,
  total,
  phases,
}: {
  progress: MotionValue<number>;
  total: number;
  phases: { id: string; title: string; points: string[] }[];
}) {
  const progressWidth = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <div className="flex flex-col gap-4">
      {/* Progress track */}
      <div className="relative h-[2px] bg-[var(--border)] rounded-full overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 h-full rounded-full"
          style={{
            width: progressWidth,
            background: `linear-gradient(90deg, ${phaseColors[0]}, ${phaseColors[1]}, ${phaseColors[2]}, ${phaseColors[3]}, ${phaseColors[4]})`,
          }}
        />
      </div>

      {/* Phase labels */}
      <div className="flex justify-between">
        {phases.map((phase, i) => (
          <PhaseLabel key={i} index={i} total={total} progress={progress} label={phase.title} />
        ))}
      </div>
    </div>
  );
}

function PhaseLabel({
  index,
  total,
  progress,
  label,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  label: string;
}) {
  const chunkSize = 1 / total;
  const phaseStart = index * chunkSize;
  const phaseEnd = (index + 1) * chunkSize;

  const labelOpacity = useTransform(progress, (p) => {
    if (p >= phaseStart && p < phaseEnd) return 1;
    return 0.3;
  });

  const color = phaseColors[index];
  const shortLabel = label.length > 18 ? label.slice(0, 16) + "…" : label;

  return (
    <motion.div
      className="flex items-center gap-2 text-xs font-medium transition-colors duration-300"
      style={{ opacity: labelOpacity, color }}
    >
      <span className="font-bold">0{index + 1}</span>
      <span className="hidden md:inline text-[var(--muted)] font-normal">{shortLabel}</span>
    </motion.div>
  );
}
