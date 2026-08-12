"use client";

import { useRef, useMemo, memo } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { personalInfo } from "@/data/social";

// ─────────────────────────────────────────────
// Chess pieces & board positions for scroll-driven game replay
// ─────────────────────────────────────────────
const PIECES: Record<string, string> = {
  K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙",
  k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟",
};

// Game sequence: Italian Game opening — move by move
const GAME_MOVES = [
  // Move 0: Starting position
  [
    ["r", "n", "b", "q", "k", "b", "n", "r"],
    ["p", "p", "p", "p", "p", "p", "p", "p"],
    [" ", " ", " ", " ", " ", " ", " ", " "],
    [" ", " ", " ", " ", " ", " ", " ", " "],
    [" ", " ", " ", " ", " ", " ", " ", " "],
    [" ", " ", " ", " ", " ", " ", " ", " "],
    ["P", "P", "P", "P", "P", "P", "P", "P"],
    ["R", "N", "B", "Q", "K", "B", "N", "R"],
  ],
  // Move 1: e4
  [
    ["r", "n", "b", "q", "k", "b", "n", "r"],
    ["p", "p", "p", "p", "p", "p", "p", "p"],
    [" ", " ", " ", " ", " ", " ", " ", " "],
    [" ", " ", " ", " ", " ", " ", " ", " "],
    [" ", " ", " ", " ", "P", " ", " ", " "],
    [" ", " ", " ", " ", " ", " ", " ", " "],
    ["P", "P", "P", "P", " ", "P", "P", "P"],
    ["R", "N", "B", "Q", "K", "B", "N", "R"],
  ],
  // Move 2: e5
  [
    ["r", "n", "b", "q", "k", "b", "n", "r"],
    ["p", "p", "p", "p", " ", "p", "p", "p"],
    [" ", " ", " ", " ", " ", " ", " ", " "],
    [" ", " ", " ", " ", "p", " ", " ", " "],
    [" ", " ", " ", " ", "P", " ", " ", " "],
    [" ", " ", " ", " ", " ", " ", " ", " "],
    ["P", "P", "P", "P", " ", "P", "P", "P"],
    ["R", "N", "B", "Q", "K", "B", "N", "R"],
  ],
  // Move 3: Nf3
  [
    ["r", "n", "b", "q", "k", "b", "n", "r"],
    ["p", "p", "p", "p", " ", "p", "p", "p"],
    [" ", " ", " ", " ", " ", " ", " ", " "],
    [" ", " ", " ", " ", "p", " ", " ", " "],
    [" ", " ", " ", " ", "P", " ", " ", " "],
    [" ", " ", " ", " ", " ", "N", " ", " "],
    ["P", "P", "P", "P", " ", "P", "P", "P"],
    ["R", " ", "B", "Q", "K", "B", "N", "R"],
  ],
  // Move 4: Nc6
  [
    ["r", " ", "b", "q", "k", "b", "n", "r"],
    ["p", "p", "p", "p", " ", "p", "p", "p"],
    [" ", " ", "n", " ", " ", " ", " ", " "],
    [" ", " ", " ", " ", "p", " ", " ", " "],
    [" ", " ", " ", " ", "P", " ", " ", " "],
    [" ", " ", " ", " ", " ", "N", " ", " "],
    ["P", "P", "P", "P", " ", "P", "P", "P"],
    ["R", " ", "B", "Q", "K", "B", "N", "R"],
  ],
  // Move 5: Bc4 (Italian Game!)
  [
    ["r", " ", "b", "q", "k", "b", "n", "r"],
    ["p", "p", "p", "p", " ", "p", "p", "p"],
    [" ", " ", "n", " ", " ", " ", " ", " "],
    [" ", " ", " ", " ", "p", " ", " ", " "],
    [" ", " ", "B", " ", "P", " ", " ", " "],
    [" ", " ", " ", " ", " ", "N", " ", " "],
    ["P", "P", "P", "P", " ", "P", "P", "P"],
    ["R", " ", "B", "Q", "K", " ", "N", "R"],
  ],
  // Move 6: Bc5
  [
    ["r", " ", "b", "q", "k", " ", "n", "r"],
    ["p", "p", "p", "p", " ", "p", "p", "p"],
    [" ", " ", "n", " ", " ", " ", " ", " "],
    [" ", " ", "b", " ", "p", " ", " ", " "],
    [" ", " ", "B", " ", "P", " ", " ", " "],
    [" ", " ", " ", " ", " ", "N", " ", " "],
    ["P", "P", "P", "P", " ", "P", "P", "P"],
    ["R", " ", "B", "Q", "K", " ", "N", "R"],
  ],
];

const MOVE_NOTATIONS = [
  "Starting Position",
  "1. e4",
  "1... e5",
  "2. Nf3",
  "2... Nc6",
  "3. Bc4",
  "3... Bc5 — Italian Game",
];

const STATS = [
  { value: "2000+", label: "Blitz Rating", color: "#f59e0b" },
  { value: "5", label: "Gold Medals", color: "#ff4d24" },
  { value: "North Zone", label: "Championship", color: "#3b82f6" },
  { value: "LPU", label: "University Rep", color: "#10b981" },
];

export default function Chess() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Which move to show (0–6) based on scroll
  const moveIndex = useTransform(scrollYProgress, [0, 1], [0, GAME_MOVES.length - 1]);

  // Board 3D tilt
  const boardRotateX = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [12, 0, 0, -6]);
  const boardRotateY = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [-8, 0, 0, 4]);

  return (
    <section
      ref={containerRef}
      className="relative bg-[var(--background)]"
      style={{ height: "400vh" }}
      id="chess"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">

        {/* ═══ Ambient Background ═══ */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full opacity-[0.06]"
            style={{ background: "radial-gradient(circle, var(--accent), transparent 65%)" }}
          />
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage: `
                linear-gradient(var(--border-light) 1px, transparent 1px),
                linear-gradient(90deg, var(--border-light) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          />

          {/* ═══ Floating Chess Piece Silhouettes ═══ */}
          {/* Knight — top-left */}
          <svg className="absolute top-[8%] left-[5%] w-32 h-32 opacity-[0.04] text-[var(--accent)]" viewBox="0 0 45 45" style={{ transform: "rotate(-15deg)" }}>
            <path fill="currentColor" d="M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18" />
            <path fill="currentColor" d="M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10" />
          </svg>

          {/* Queen — top-right */}
          <svg className="absolute top-[12%] right-[8%] w-24 h-24 opacity-[0.035] text-[var(--foreground)]" viewBox="0 0 45 45" style={{ transform: "rotate(10deg)" }}>
            <g fill="currentColor">
              <circle cx="6" cy="12" r="2.75" />
              <circle cx="14" cy="9" r="2.75" />
              <circle cx="22.5" cy="8" r="2.75" />
              <circle cx="31" cy="9" r="2.75" />
              <circle cx="39" cy="12" r="2.75" />
              <path d="M 9,26 C 17.5,24.5 30,24.5 36,26 L 38.5,13.5 L 31,25 L 30.7,10.9 L 25.5,24.5 L 22.5,10 L 19.5,24.5 L 14.3,10.9 L 14,25 L 6.5,13.5 L 9,26 z" />
              <path d="M 9,26 C 9,28 10.5,28.5 15.5,29.5 C 20.5,30.5 25,30 30,29.5 C 36,29 36,25 36,26" />
              <path d="M 9,29 C 9,31 15,32.5 22.5,33 C 30,32.5 36,31 36,29" />
              <path d="M 6.5,14 C 9,18 22.5,27 22.5,27 C 22.5,27 36,18 38.5,14" fill="none" stroke="currentColor" strokeWidth="1" />
            </g>
          </svg>

          {/* Pawn — bottom-left */}
          <svg className="absolute bottom-[15%] left-[10%] w-20 h-20 opacity-[0.03] text-[var(--muted)]" viewBox="0 0 45 45" style={{ transform: "rotate(8deg)" }}>
            <path fill="currentColor" d="M 22.5,9 C 19.79,9 17.609,11.18 17.609,13.9 C 17.609,15.36 18.27,16.66 19.3,17.53 C 17.31,18.96 16,20.98 16,23.5 C 16,27.09 18.91,30 22.5,30 C 26.09,30 29,27.09 29,23.5 C 29,20.98 27.69,18.96 25.7,17.53 C 26.73,16.66 27.39,15.36 27.39,13.9 C 27.39,11.18 25.21,9 22.5,9 z M 14,32 L 31,32 L 31,36 C 31,36 27.5,39 22.5,39 C 17.5,39 14,36 14,36 L 14,32 z" />
          </svg>

          {/* Rook — right side */}
          <svg className="absolute top-[45%] right-[3%] w-28 h-28 opacity-[0.03] text-[var(--foreground)]" viewBox="0 0 45 45" style={{ transform: "rotate(-20deg)" }}>
            <path fill="currentColor" d="M 9,39 L 36,39 L 36,36 L 9,36 L 9,39 z M 12,36 L 12,32 L 33,32 L 33,36 L 12,36 z M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14 L 11,14 z M 34,14 L 31,17 L 14,17 L 11,14 M 31,17 L 31,29.5 L 14,29.5 L 14,17 L 31,17 z M 31,29.5 L 33,31.5 L 12,31.5 L 14,29.5" />
          </svg>

          {/* Bishop — bottom-right */}
          <svg className="absolute bottom-[20%] right-[12%] w-22 h-22 opacity-[0.035] text-[var(--accent)]" viewBox="0 0 45 45" style={{ transform: "rotate(12deg)" }}>
            <g fill="currentColor">
              <path d="M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.646,38.99 6.677,38.97 6,38 C 7.354,36.06 9,36 9,36 z" />
              <path d="M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 33,24.5 33.5,14.5 22.5,10.5 C 11.5,14.5 12,24.5 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 z" />
              <circle cx="22.5" cy="8" r="2.5" />
            </g>
          </svg>

          {/* King — left center */}
          <svg className="absolute top-[35%] left-[3%] w-26 h-26 opacity-[0.03] text-[var(--muted)]" viewBox="0 0 45 45" style={{ transform: "rotate(-25deg)" }}>
            <g fill="currentColor">
              <path d="M 22.5,11.63 L 22.5,6" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              <path d="M 20,8 L 25,8" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              <path d="M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25" />
              <path d="M 12.5,37 C 18,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 12.5,30 12.5,30 L 12.5,37" />
            </g>
          </svg>
        </div>

        {/* ═══ Content ═══ */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-8 flex flex-col items-center gap-10 lg:gap-14">

          {/* Section Heading — centered */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <span className="text-xs font-semibold tracking-[0.3em] text-[var(--accent)] uppercase block mb-4">
              // Beyond Code
            </span>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-[var(--foreground)] tracking-tighter leading-none">
              Strategy Beyond Code
            </h2>
          </motion.div>

          {/* ═══ Centered Chessboard + Side Info ═══ */}
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 w-full justify-center">

            {/* Left stats column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:flex flex-col gap-4 w-[160px]"
            >
              {STATS.slice(0, 2).map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border)] text-center hover:border-opacity-60 transition-all duration-300 hover:shadow-lg"
                >
                  <p className="text-3xl font-black leading-none mb-1" style={{ color: stat.color }}>{stat.value}</p>
                  <p className="text-[10px] font-semibold text-[var(--muted)] uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {/* ═══ THE BOARD ═══ */}
            <div style={{ perspective: "1200px" }} className="flex-shrink-0">
              <motion.div
                style={{ rotateX: boardRotateX, rotateY: boardRotateY }}
                className="relative"
              >
                {/* Board shadow */}
                <div className="absolute -inset-6 rounded-3xl bg-black/40 blur-3xl -z-10" />

                {/* Outer frame */}
                <div className="relative p-3 md:p-4 rounded-2xl bg-[#654321] border border-[#8B6914]/50 shadow-[0_50px_100px_rgba(0,0,0,0.5)]">

                  {/* Move notation display */}
                  <MoveNotation progress={scrollYProgress} />

                  {/* Board grid */}
                  <div className="rounded-lg overflow-hidden">
                    <div className="grid grid-cols-8 grid-rows-8 w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] md:w-[380px] md:h-[380px] lg:w-[420px] lg:h-[420px]">
                      {Array.from({ length: 64 }, (_, i) => (
                        <ChessSquare
                          key={i}
                          cellIndex={i}
                          progress={moveIndex}
                          isInView={isInView}
                        />
                      ))}
                    </div>
                  </div>

                  {/* File labels */}
                  <div className="flex justify-around mt-2 px-1">
                    {["a", "b", "c", "d", "e", "f", "g", "h"].map((f) => (
                      <span key={f} className="text-[10px] md:text-xs font-mono text-[#d4a76a] uppercase">{f}</span>
                    ))}
                  </div>
                </div>

                {/* Rank labels */}
                <div className="absolute -left-6 top-3 md:top-4 bottom-8 flex flex-col justify-around py-1">
                  {[8, 7, 6, 5, 4, 3, 2, 1].map((r) => (
                    <span key={r} className="text-[10px] md:text-xs font-mono text-[var(--muted)]">{r}</span>
                  ))}
                </div>

                {/* ═══ Rating Badge ═══ */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  className="absolute -top-5 -right-5 md:-top-7 md:-right-7 px-4 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--accent)]/30 shadow-xl backdrop-blur-sm"
                >
                  <p className="text-base md:text-lg font-black text-[var(--accent)] leading-none">{personalInfo.chess.rating}</p>
                  <p className="text-[9px] font-semibold text-[var(--muted)] uppercase tracking-widest mt-0.5">Chess.com</p>
                </motion.div>

                {/* ═══ Medal Badge ═══ */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 1.4 }}
                  className="absolute -bottom-5 -left-5 md:-bottom-7 md:-left-7 px-4 py-2.5 rounded-xl bg-[var(--surface)] border border-[#f59e0b]/30 shadow-xl backdrop-blur-sm"
                >
                  <p className="text-base md:text-lg font-black text-[#f59e0b] leading-none">5 Gold Medals</p>
                  <p className="text-[9px] font-semibold text-[var(--muted)] uppercase tracking-widest mt-0.5">University</p>
                </motion.div>
              </motion.div>
            </div>

            {/* Right stats column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:flex flex-col gap-4 w-[160px]"
            >
              {STATS.slice(2, 4).map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border)] text-center hover:border-opacity-60 transition-all duration-300 hover:shadow-lg"
                >
                  <p className="text-3xl font-black leading-none mb-1" style={{ color: stat.color }}>{stat.value}</p>
                  <p className="text-[10px] font-semibold text-[var(--muted)] uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Mobile stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full lg:hidden">
            {STATS.map((stat) => (
              <div key={stat.label} className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-center">
                <p className="text-xl font-black leading-none mb-0.5" style={{ color: stat.color }}>{stat.value}</p>
                <p className="text-[9px] font-semibold text-[var(--muted)] uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* ═══ Bottom Text ═══ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl"
          >
            <p className="text-lg md:text-xl text-[var(--muted-light)] leading-relaxed">
              <span className="text-[var(--accent)] font-semibold">{personalInfo.chess.achievement}</span>.
              The same pattern recognition and strategic planning that makes a strong chess player
              translates directly into <span className="text-[var(--foreground)] font-medium">debugging complex systems</span> and{" "}
              <span className="text-[var(--foreground)] font-medium">architecting clean solutions</span>.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// MoveNotation — shows current move as user scrolls
// ─────────────────────────────────────────────
function MoveNotation({ progress }: { progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  return (
    <div className="flex items-center justify-between mb-2 px-1">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
        <span className="text-[10px] md:text-xs font-mono text-[#d4a76a] uppercase tracking-wider">Live Game</span>
      </div>
      <div className="flex items-center gap-2">
        {MOVE_NOTATIONS.map((notation, i) => (
          <MoveLabel key={i} index={i} notation={notation} progress={progress} />
        ))}
      </div>
    </div>
  );
}

function MoveLabel({ index, notation, progress }: {
  index: number;
  notation: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const total = GAME_MOVES.length;
  const opacity = useTransform(progress, (p) => {
    const currentMove = Math.round(p * (total - 1));
    return currentMove === index ? 1 : 0;
  });

  return (
    <motion.span
      style={{ opacity, position: index === 0 ? "relative" : "absolute" }}
      className="text-[10px] md:text-xs font-mono text-[var(--foreground)] font-bold"
    >
      {notation}
    </motion.span>
  );
}

// ─────────────────────────────────────────────
// ChessSquare — individual square with scroll-driven piece
// ─────────────────────────────────────────────

const ChessSquare = memo(function ChessSquare({
  cellIndex,
  progress,
  isInView,
}: {
  cellIndex: number;
  progress: any;
  isInView: boolean;
}) {
  const row = Math.floor(cellIndex / 8);
  const col = cellIndex % 8;
  const isDark = (row + col) % 2 === 1;
  const staggerDelay = 0.15 + cellIndex * 0.006;

  // Get the piece for this square based on the current move index
  const piece = useTransform(progress, (moveIdx) => {
    const idx = Math.round(moveIdx as number);
    const clampedIdx = Math.max(0, Math.min(idx, GAME_MOVES.length - 1));
    return GAME_MOVES[clampedIdx][row][col];
  });

  // Check if piece changed from previous move (for animation highlight)
  const isHighlighted = useTransform(progress, (moveIdx) => {
    const idx = Math.round(moveIdx as number);
    const clampedIdx = Math.max(0, Math.min(idx, GAME_MOVES.length - 1));
    if (clampedIdx === 0) return false;
    const prevIdx = clampedIdx - 1;
    const currentPiece = GAME_MOVES[clampedIdx][row][col];
    const prevPiece = GAME_MOVES[prevIdx][row][col];
    return currentPiece !== prevPiece;
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.3, delay: staggerDelay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex items-center justify-center group/sq cursor-pointer transition-all duration-200 ${
        isDark
          ? "bg-[#b58863] hover:bg-[#c9975e]"
          : "bg-[#f0d9b5] hover:bg-[#f5e6cd]"
      }`}
    >
      {/* Move highlight glow */}
      <motion.div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          opacity: useTransform(isHighlighted, (v) => (v ? 1 : 0)),
          backgroundColor: "rgba(255, 255, 0, 0.25)",
        }}
      />

      {/* The piece */}
      <PieceRenderer piece={piece} row={row} />
    </motion.div>
  );
});

// ─────────────────────────────────────────────
// PieceRenderer — renders the chess piece character
// ─────────────────────────────────────────────
const PieceRenderer = memo(function PieceRenderer({ piece, row }: {
  piece: any;
  row: number;
}) {
  const display = useTransform(piece, (p) => {
    const char = p as string;
    return char !== " " ? (PIECES[char] || "") : "";
  });

  const opacity = useTransform(piece, (p) => (p as string) !== " " ? 1 : 0);
  const scale = useTransform(piece, (p) => (p as string) !== " " ? 1 : 0.5);

  // Determine color based on piece case
  const color = useTransform(piece, (p) => {
    const char = p as string;
    if (char === " ") return "#000";
    return char === char.toLowerCase() ? "#2d2016" : "#ffefd5";
  });

  const textShadow = useTransform(piece, (p) => {
    const char = p as string;
    if (char === " ") return "none";
    return char === char.toUpperCase()
      ? "0 2px 6px rgba(0,0,0,0.4)"
      : "none";
  });

  return (
    <motion.span
      style={{ opacity, scale, color, textShadow }}
      className="text-xl md:text-2xl lg:text-3xl select-none z-20 relative transition-transform duration-200 group-hover/sq:scale-125 group-hover/sq:-translate-y-1"
    >
      <motion.span>{display}</motion.span>
    </motion.span>
  );
});
