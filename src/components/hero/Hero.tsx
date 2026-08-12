"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import TechMarquee from "@/components/ui/TechMarquee";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ═══════════════════════════════════════════════════════
   CONSTANTS
   ═══════════════════════════════════════════════════════ */

const FRAME_SOURCES = [
  "/hero/1.png",
  "/hero/2.png",
  "/hero/3.png",
  "/hero/4.png",
  "/hero/5.png",
  "/hero/6.png",
  "/hero/7.png",
];
const FRAME_COUNT = FRAME_SOURCES.length;
const TECH_STACK = ["Python", "FastAPI", "React", "Node.js", "PostgreSQL"];
const HERO_HEIGHT = "600vh";
const DESC_TEXT = "I turn complex ideas into simple, scalable solutions.";

/* ═══════════════════════════════════════════════════════
   INJECTED CSS  (keyframes for shimmer, cursor, pulse)
   ═══════════════════════════════════════════════════════ */

const HERO_STYLES = `
@keyframes hero-shimmer {
  0%   { background-position: 200% center; }
  100% { background-position: -200% center; }
}
@keyframes hero-cursor-blink {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0; }
}
@keyframes hero-pulse-glow {
  0%, 100% { text-shadow: 0 0 20px rgba(255,77,36,0.2); }
  50%      { text-shadow: 0 0 50px rgba(255,77,36,0.45), 0 0 100px rgba(255,77,36,0.12); }
}
.hero-shimmer-text {
  background: linear-gradient(
    90deg,
    #ff4d24 0%, #ff8c42 25%, #ffb366 50%, #ff8c42 75%, #ff4d24 100%
  );
  background-size: 200% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: hero-shimmer 3.5s ease-in-out infinite;
}
.hero-cursor::after {
  content: '▎';
  animation: hero-cursor-blink 0.9s step-end infinite;
  color: var(--accent);
  font-weight: 200;
  margin-left: 1px;
  font-size: 0.9em;
}
.hero-accent-line {
  height: 1px;
  background: linear-gradient(to right, transparent 0%, var(--accent) 50%, transparent 100%);
  transform-origin: center center;
}
.hero-name-char,
.hero-name-char-2 {
  display: inline-block;
  will-change: transform, opacity;
}
.hero-desc-word {
  display: inline-block;
  margin-right: 0.28em;
}
`;

/* ═══════════════════════════════════════════════════════
   MATH HELPERS
   ═══════════════════════════════════════════════════════ */

function rangeMap(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  const t = Math.max(0, Math.min(1, (value - inMin) / (inMax - inMin)));
  return outMin + (outMax - outMin) * t;
}

function getFrameOpacity(index: number, progress: number): number {
  const spacing = 1 / (FRAME_COUNT - 1);
  const center = index * spacing;
  const dist = Math.abs(progress - center);
  if (dist >= spacing) return 0;
  const t = dist / spacing;
  return 1 - t * t * (3 - 2 * t); // smoothstep
}

/* ═══════════════════════════════════════════════════════
   NOISE SVG
   ═══════════════════════════════════════════════════════ */
const NOISE_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

/* ═══════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════ */

export default function Hero() {
  /* ─── Refs ──────────────────────────────────────── */
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const frameWrappersRef = useRef<(HTMLDivElement | null)[]>([]);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  // Typography
  const act1Ref = useRef<HTMLDivElement>(null);
  const act2Ref = useRef<HTMLDivElement>(null);
  const act2WordRefs = useRef<(HTMLDivElement | null)[]>([]);
  const act3TechRef = useRef<HTMLDivElement>(null);
  const act3TechItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const act3FinalRef = useRef<HTMLDivElement>(null);
  const act3WordRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Effects & UI
  const warmGlowRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const bottomFadeRef = useRef<HTMLDivElement>(null);
  const accentLineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  // Flags
  const entranceDone = useRef(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Auto-play (idle frame cycling)
  const autoPlayActive = useRef(false);
  const autoPlayTimerRef = useRef<any>(null);
  const idleTimerRef = useRef<any>(null);
  const currentAutoFrame = useRef(0);

  /* ─── Reduced motion ────────────────────────────── */
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mql.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  /* ═══════════════════════════════════════════════════
     SCENE UPDATER  —  called every scroll tick
     ═══════════════════════════════════════════════════ */
  const updateScene = useCallback((p: number) => {
    /* ── Frame crossfade ── */
    frameWrappersRef.current.forEach((wrapper, i) => {
      if (!wrapper) return;
      wrapper.style.opacity = String(getFrameOpacity(i, p));
    });

    /* ── Portrait subtle movement ── */
    if (imageContainerRef.current) {
      const s = 1 + Math.sin(p * Math.PI) * 0.025;
      const tx = Math.sin(p * Math.PI * 1.5) * -6;
      const ty = Math.sin(p * Math.PI) * -4;
      imageContainerRef.current.style.transform = `scale(${s}) translate3d(${tx}px,${ty}px,0)`;
    }

    /* ── ACT 1 EXIT ── (cinematic tilt-fall) */
    if (act1Ref.current) {
      if (p < 0.14) {
        act1Ref.current.style.opacity = "1";
        act1Ref.current.style.transform =
          "perspective(1200px) rotateX(0deg) translate3d(0,0,0) scale(1)";
      } else if (p < 0.26) {
        const t = rangeMap(p, 0.14, 0.26, 0, 1);
        const e = t * t; // accelerating exit
        act1Ref.current.style.opacity = String(1 - e);
        act1Ref.current.style.transform = `perspective(1200px) rotateX(${-e * 4}deg) translate3d(0,${-e * 100}px,0) scale(${1 - e * 0.04})`;
      } else {
        act1Ref.current.style.opacity = "0";
      }
    }

    /* ── ACT 2 CONTAINER ── */
    if (act2Ref.current) {
      if (p < 0.26) {
        act2Ref.current.style.opacity = "0";
      } else if (p < 0.35) {
        act2Ref.current.style.opacity = String(rangeMap(p, 0.26, 0.35, 0, 1));
        act2Ref.current.style.transform = "translate3d(0,0,0) scale(1)";
        act2Ref.current.style.filter = "none";
      } else if (p < 0.60) {
        act2Ref.current.style.opacity = "1";
        // BLINK PULSE during Frame 3 (0.428 to 0.571)
        let scale = 1;
        if (p > 0.45 && p < 0.55) {
          const pulse = Math.sin(rangeMap(p, 0.45, 0.55, 0, Math.PI));
          scale = 1 + pulse * 0.15; // Pop up to 1.15 scale
          act2Ref.current.style.filter = `blur(${pulse * 2}px) brightness(${1 + pulse * 0.5})`; // Glitchy flash
        } else {
          act2Ref.current.style.filter = "none";
        }
        act2Ref.current.style.transform = `translate3d(0,0,0) scale(${scale})`;
      } else if (p < 0.70) {
        const t = rangeMap(p, 0.60, 0.70, 0, 1);
        act2Ref.current.style.opacity = String(1 - t);
        act2Ref.current.style.transform = `translate3d(0,${-t * 50}px,0) scale(${1 + t * 0.1})`;
        act2Ref.current.style.filter = "none";
      } else {
        act2Ref.current.style.opacity = "0";
      }
    }

    /* ── ACT 2 WORDS (clip-path rise from bottom) ── */
    act2WordRefs.current.forEach((word, i) => {
      if (!word) return;
      const ws = 0.28 + i * 0.03;
      const we = ws + 0.06;
      if (p < ws) {
        word.style.clipPath = "inset(100% 0 0 0)";
        word.style.transform = "translate3d(0,35px,0)";
      } else if (p < we) {
        const t = rangeMap(p, ws, we, 0, 1);
        const e = 1 - Math.pow(1 - t, 3); // cubic ease-out
        word.style.clipPath = `inset(${100 * (1 - e)}% 0 0 0)`;
        word.style.transform = `translate3d(0,${35 * (1 - e)}px,0)`;
      } else {
        word.style.clipPath = "inset(0 0 0 0)";
        word.style.transform = "translate3d(0,0,0)";
      }
    });

    /* ── ACT 3A TECH CONTAINER ── */
    if (act3TechRef.current) {
      if (p < 0.68) {
        act3TechRef.current.style.opacity = "0";
      } else if (p < 0.72) {
        act3TechRef.current.style.opacity = String(rangeMap(p, 0.68, 0.72, 0, 1));
        act3TechRef.current.style.transform = "translate3d(0,0,0)";
      } else if (p < 0.86) {
        act3TechRef.current.style.opacity = "1";
        act3TechRef.current.style.transform = "translate3d(0,0,0)";
      } else if (p < 0.92) {
        const t = rangeMap(p, 0.86, 0.92, 0, 1);
        act3TechRef.current.style.opacity = String(1 - t);
        act3TechRef.current.style.transform = `translate3d(0,${-t * 50}px,0)`;
      } else {
        act3TechRef.current.style.opacity = "0";
      }
    }

    /* ── ACT 3A TECH ITEMS (clip-path wipe from left) ── */
    act3TechItemRefs.current.forEach((item, i) => {
      if (!item) return;
      const is = 0.70 + i * 0.022;
      const ie = is + 0.03;
      if (p < is) {
        item.style.clipPath = "inset(0 100% 0 0)";
      } else if (p < ie) {
        const t = rangeMap(p, is, ie, 0, 1);
        const e = 1 - Math.pow(1 - t, 2);
        item.style.clipPath = `inset(0 ${100 * (1 - e)}% 0 0)`;
      } else {
        item.style.clipPath = "inset(0 0 0 0)";
      }
    });

    /* ── ACT 3B FINAL CONTAINER ── */
    if (act3FinalRef.current) {
      if (p < 0.88) {
        act3FinalRef.current.style.opacity = "0";
      } else if (p < 0.92) {
        act3FinalRef.current.style.opacity = String(rangeMap(p, 0.88, 0.92, 0, 1));
      } else {
        act3FinalRef.current.style.opacity = "1";
      }
    }

    /* ── ACT 3B FINAL WORDS (clip-path wipe + scale) ── */
    act3WordRefs.current.forEach((word, i) => {
      if (!word) return;
      const ws = 0.89 + i * 0.03;
      const we = ws + 0.04;
      if (p < ws) {
        word.style.clipPath = "inset(0 100% 0 0)";
        word.style.transform = "translate3d(-15px,0,0) scale(0.96)";
      } else if (p < we) {
        const t = rangeMap(p, ws, we, 0, 1);
        const e = 1 - Math.pow(1 - t, 3);
        word.style.clipPath = `inset(0 ${100 * (1 - e)}% 0 0)`;
        word.style.transform = `translate3d(${-15 * (1 - e)}px,0,0) scale(${0.96 + 0.04 * e})`;
      } else {
        word.style.clipPath = "inset(0 0 0 0)";
        word.style.transform = "translate3d(0,0,0) scale(1)";
      }
    });

    /* ── WARM GLOW ── */
    if (warmGlowRef.current) {
      let g = 0;
      if (p > 0.32 && p < 0.55)
        g = p < 0.40 ? rangeMap(p, 0.32, 0.40, 0, 0.07) : rangeMap(p, 0.40, 0.55, 0.07, 0);
      else if (p > 0.80)
        g = rangeMap(p, 0.80, 0.95, 0, 0.10);
      warmGlowRef.current.style.opacity = String(g);
    }

    /* ── BOTTOM FADE ── */
    if (bottomFadeRef.current) {
      const h = p > 0.88 ? rangeMap(p, 0.88, 1.0, 30, 70) : 30;
      bottomFadeRef.current.style.height = `${h}%`;
    }

    /* ── PROGRESS LINE ── */
    if (progressLineRef.current) {
      progressLineRef.current.style.width = `${p * 100}%`;
      progressLineRef.current.style.opacity = String(p > 0.02 && p < 0.96 ? 0.5 : 0);
    }

    /* ── SCROLL INDICATOR ── */
    if (scrollIndicatorRef.current) {
      let o = 0;
      if (p < 0.03) o = 1;
      else if (p < 0.08) o = rangeMap(p, 0.03, 0.08, 1, 0);
      else if (p > 0.90) o = rangeMap(p, 0.90, 0.96, 0, 1);
      scrollIndicatorRef.current.style.opacity = String(o);
    }
  }, []);

  /* ═══════════════════════════════════════════════════
     ENTRANCE ANIMATION  —  dramatic character reveals
     ═══════════════════════════════════════════════════ */
  useEffect(() => {
    if (reducedMotion) {
      entranceDone.current = true;
      return;
    }

    const root = stickyRef.current;
    if (!root) return;

    const tl = gsap.timeline({
      delay: 0.15,
      defaults: { ease: "expo.out" },
      onComplete: () => {
        entranceDone.current = true;
      },
    });

    /* 1 · Typewriter label */
    const labelChars = root.querySelectorAll(".hero-label-char");
    tl.to(labelChars, {
      opacity: 1,
      stagger: 0.04,
      duration: 0.01,
      ease: "none",
    });

    /* 2 · Name "ADITYA" — masked character cascade */
    const nameChars1 = root.querySelectorAll(".hero-name-char");
    gsap.set(nameChars1, { y: "120%", opacity: 0, rotateX: -60, transformPerspective: 800 });
    tl.to(
      nameChars1,
      {
        y: "0%",
        opacity: 1,
        rotateX: 0,
        stagger: 0.04,
        duration: 1,
      },
      "-=0.25"
    );

    /* 3 · Name "SAW" — same treatment, overlapped */
    const nameChars2 = root.querySelectorAll(".hero-name-char-2");
    gsap.set(nameChars2, { y: "120%", opacity: 0, rotateX: -60, transformPerspective: 800 });
    tl.to(
      nameChars2,
      {
        y: "0%",
        opacity: 1,
        rotateX: 0,
        stagger: 0.04,
        duration: 1,
      },
      "-=0.8"
    );

    /* 4 · Accent line draws from left */
    if (accentLineRef.current) {
      gsap.set(accentLineRef.current, { scaleX: 0 });
      tl.to(accentLineRef.current, { scaleX: 1, duration: 0.8, ease: "power2.out" }, "-=0.6");
    }

    /* 5 · Subtitle slides up */
    const subtitle = root.querySelector(".hero-subtitle");
    if (subtitle) {
      gsap.set(subtitle, { y: 18, opacity: 0 });
      tl.to(subtitle, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, "-=0.4");
    }

    /* 6 · Description — word-by-word reveal */
    const descWords = root.querySelectorAll(".hero-desc-word");
    gsap.set(descWords, { opacity: 0, y: 10 });
    tl.to(
      descWords,
      {
        opacity: 1,
        y: 0,
        stagger: 0.018,
        duration: 0.35,
        ease: "power2.out",
      },
      "-=0.3"
    );

    /* 7 · Tech stack subtle fade */
    const tech = root.querySelector(".hero-tech");
    if (tech) {
      gsap.set(tech, { opacity: 0, y: 8 });
      tl.to(tech, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.15");
    }

    /* 8 · Scroll indicator */
    if (scrollIndicatorRef.current) {
      gsap.set(scrollIndicatorRef.current, { opacity: 0, y: 12 });
      tl.to(
        scrollIndicatorRef.current,
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        "-=0.1"
      );
    }

    return () => {
      tl.kill();
    };
  }, [reducedMotion]);

  /* ═══════════════════════════════════════════════════
     SCROLL-DRIVEN ANIMATION  (with lerp smoothing)
     ═══════════════════════════════════════════════════ */
  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    /* Lerp state — lives outside React render cycle */
    const lerpState = { current: 0, target: 0 };
    const LERP_FACTOR = 0.08; // lower = smoother/slower
    let rafId: number | null = null;

    const tick = () => {
      const diff = lerpState.target - lerpState.current;
      if (Math.abs(diff) > 0.0001) {
        lerpState.current += diff * LERP_FACTOR;
        updateScene(lerpState.current);
      }
      rafId = requestAnimationFrame(tick);
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          // Cancel auto-play when user scrolls
          if (autoPlayActive.current) {
            autoPlayActive.current = false;
            clearInterval(autoPlayTimerRef.current);
            // Kill any running crossfade tweens
            frameWrappersRef.current.forEach((w) => {
              if (w) gsap.killTweensOf(w);
            });
          }
          if (!entranceDone.current && self.progress < 0.01) return;
          entranceDone.current = true;
          lerpState.target = self.progress;
        },
      });
    }, containerRef);

    /* Start the smoothing loop */
    rafId = requestAnimationFrame(tick);

    return () => {
      ctx.revert();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, updateScene]);

  /* ═══════════════════════════════════════════════════
     AUTO-PLAY  —  idle frame cycling (images only)
     Starts after 3s idle, cycles every 2.5s.
     Stops on any user interaction, restarts after
     4s idle if still within the hero viewport.
     ═══════════════════════════════════════════════════ */
  useEffect(() => {
    if (reducedMotion) return;

    const CYCLE_INTERVAL = 2500;   // ms between frames
    const CROSSFADE_DURATION = 1.2; // seconds
    const INITIAL_DELAY = 3000;    // wait after entrance
    const IDLE_RESTART = 4000;     // restart after idle

    const startAutoPlay = () => {
      // Only auto-play within hero viewport
      const heroH = containerRef.current?.offsetHeight || 0;
      if (window.scrollY > heroH * 0.15) return;

      autoPlayActive.current = true;
      currentAutoFrame.current = 0;

      autoPlayTimerRef.current = setInterval(() => {
        if (!autoPlayActive.current) return;

        currentAutoFrame.current =
          (currentAutoFrame.current + 1) % FRAME_COUNT;
        const target = currentAutoFrame.current;

        frameWrappersRef.current.forEach((wrapper, i) => {
          if (!wrapper) return;
          gsap.to(wrapper, {
            opacity: i === target ? 1 : 0,
            duration: CROSSFADE_DURATION,
            ease: "power2.inOut",
            overwrite: true,
          });
        });

        // Subtle portrait drift during auto-play
        if (imageContainerRef.current) {
          const angle = (target / FRAME_COUNT) * Math.PI * 2;
          gsap.to(imageContainerRef.current, {
            x: Math.sin(angle) * -5,
            y: Math.cos(angle) * -3,
            scale: 1 + Math.sin(angle) * 0.015,
            duration: CROSSFADE_DURATION,
            ease: "power2.inOut",
            overwrite: true,
          });
        }
      }, CYCLE_INTERVAL);
    };

    const stopAutoPlay = () => {
      if (!autoPlayActive.current) return;
      autoPlayActive.current = false;
      clearInterval(autoPlayTimerRef.current);
      frameWrappersRef.current.forEach((w) => {
        if (w) gsap.killTweensOf(w);
      });
      if (imageContainerRef.current) gsap.killTweensOf(imageContainerRef.current);
    };

    const resetIdleTimer = () => {
      stopAutoPlay();
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(startAutoPlay, IDLE_RESTART);
    };

    // Initial start after entrance animation
    const initialTimer = setTimeout(startAutoPlay, INITIAL_DELAY);

    // Listen for user interaction to pause auto-play
    const events = ["wheel", "touchstart", "keydown"] as const;
    events.forEach((evt) =>
      window.addEventListener(evt, resetIdleTimer, { passive: true })
    );

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(idleTimerRef.current);
      clearInterval(autoPlayTimerRef.current);
      stopAutoPlay();
      events.forEach((evt) =>
        window.removeEventListener(evt, resetIdleTimer)
      );
    };
  }, [reducedMotion]);

  /* ═══════════════════════════════════════════════════
     PRELOAD REMAINING FRAMES
     ═══════════════════════════════════════════════════ */
  useEffect(() => {
    const timer = setTimeout(() => {
      FRAME_SOURCES.slice(1).forEach((src) => {
        const img = new window.Image();
        img.src = src;
      });
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  /* ═══════════════════════════════════════════════════
     REDUCED MOTION: Static fallback
     ═══════════════════════════════════════════════════ */
  if (reducedMotion) {
    return (
      <section className="relative h-screen bg-[var(--background)] overflow-hidden" id="hero">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/hero/7.png"
            alt=""
            fill
            sizes="100vw"
            quality={90}
            priority
            style={{ objectFit: "cover", objectPosition: "60% center" }}
          />
          <div className="absolute bottom-0 left-0 right-0 h-[35%] bg-gradient-to-t from-[var(--background)] to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-[1400px] mx-auto w-full px-8 md:px-12 lg:px-16">
            <div className="w-full md:w-[48%]">
              <span className="text-[0.7rem] font-mono tracking-[0.25em] text-[var(--accent)] block mb-6">
                DIGITAL BUILDER
              </span>
              <h1 className="text-[clamp(3rem,10vw,8rem)] leading-[0.85] font-black tracking-tighter text-[var(--foreground)] mb-2">
                ADITYA
              </h1>
              <h1 className="text-[clamp(3rem,10vw,8rem)] leading-[0.85] font-black tracking-tighter text-[var(--foreground)] mb-8">
                SAW
              </h1>
              <h2 className="text-[clamp(0.8rem,1.2vw,1rem)] text-[var(--foreground-dim)] font-light tracking-[0.12em] uppercase mb-6">
                Full Stack Developer
              </h2>
              <p className="max-w-[14em] leading-[1.15] text-[clamp(1.8rem,3.5vw,2.5rem)] font-medium tracking-tight text-[var(--muted-light)] mb-8">
                {DESC_TEXT}
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ═══════════════════════════════════════════════════
     MAIN CINEMATIC HERO RENDER
     ═══════════════════════════════════════════════════ */
  return (
    <>
      {/* Injected CSS keyframes */}
      <style dangerouslySetInnerHTML={{ __html: HERO_STYLES }} />

      <section
        ref={containerRef}
        className="relative bg-[var(--background)]"
        style={{ height: HERO_HEIGHT }}
        id="hero"
      >
        {/* ─── Sticky Viewport ─── */}
        <div ref={stickyRef} className="sticky top-0 h-screen w-full overflow-hidden">
          {/* ═══ LAYER 1: Background ═══ */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Grain */}
            <div
              className="absolute inset-0 opacity-[0.035] mix-blend-overlay z-[2]"
              style={{ backgroundImage: NOISE_SVG }}
            />
            {/* Warm glow */}
            <div
              ref={warmGlowRef}
              className="absolute inset-0 z-[1]"
              style={{
                background:
                  "radial-gradient(ellipse at 62% 40%, rgba(255,150,50,0.5), transparent 55%)",
                opacity: 0,
                willChange: "opacity",
              }}
            />
            {/* Grid */}
            <div
              className="absolute inset-0 opacity-[0.015]"
              style={{
                backgroundImage: `linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px)`,
                backgroundSize: "80px 80px",
              }}
            />
            {/* Accent haze */}
            <div
              className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full opacity-[0.03]"
              style={{ background: "radial-gradient(circle,var(--accent),transparent 65%)" }}
            />
          </div>

          {/* ═══ LAYER 2: Portrait ═══ */}
          <div
            ref={imageContainerRef}
            className="absolute inset-0 z-[3]"
            style={{ willChange: "transform" }}
            aria-hidden="true"
          >
            {/* Bottom fade */}
            <div
              ref={bottomFadeRef}
              className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
              style={{
                height: "30%",
                background: "linear-gradient(to top,var(--background) 0%,transparent 100%)",
              }}
            />
            {/* Left text-readability gradient */}
            <div
              className="absolute top-0 bottom-0 left-0 w-[48%] z-10 pointer-events-none hidden md:block"
              style={{
                background:
                  "linear-gradient(to right,var(--background) 0%,rgba(10,10,10,0.75) 45%,transparent 100%)",
              }}
            />
            {/* 7 Frames */}
            {FRAME_SOURCES.map((src, i) => (
              <div
                key={src}
                ref={(el) => {
                  frameWrappersRef.current[i] = el;
                }}
                className="absolute inset-0"
                style={{ opacity: i === 0 ? 1 : 0, willChange: "opacity" }}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="100vw"
                  quality={90}
                  priority={i === 0}
                  style={{ objectFit: "cover", objectPosition: "60% center" }}
                />
              </div>
            ))}
          </div>

          {/* ═══ LAYER 3: Typography ═══ */}
          <div className="absolute inset-0 z-[5] pointer-events-none">
            <div className="h-full w-full max-w-[1400px] mx-auto px-8 md:px-12 lg:px-16 relative">
              {/* ─────── ACT 1: Introduction ─────── */}
              <div
                ref={act1Ref}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] md:w-[60%] flex flex-col items-center text-center"
                style={{ willChange: "transform, opacity" }}
              >
                {/* Typewriter label */}
                <div className="mb-12 md:mb-16 whitespace-nowrap">
                  <span className="text-[0.7rem] font-mono tracking-[0.25em] text-[var(--accent)] uppercase">
                    {"FULL STACK DEVELOPER".split("").map((ch, i) => (
                      <span
                        key={i}
                        className="hero-label-char inline-block"
                        style={{ opacity: 0 }}
                      >
                        {ch === " " ? "\u00A0" : ch}
                      </span>
                    ))}
                    <span className="hero-cursor inline-block" />
                  </span>
                </div>

                {/* ADITYA — masked character cascade */}
                <div className="overflow-hidden mb-6 md:mb-8">
                  <h1 className="text-[clamp(3.5rem,11vw,9rem)] leading-[0.85] font-black tracking-tighter text-[var(--foreground)]">
                    {"ADITYA".split("").map((ch, i) => (
                      <span key={i} className="hero-name-char" style={{ opacity: 0 }}>
                        {ch}
                      </span>
                    ))}
                  </h1>
                </div>

                {/* SAW — masked character cascade */}
                <div className="overflow-hidden mb-14 md:mb-20">
                  <h1 className="text-[clamp(3.5rem,11vw,9rem)] leading-[0.85] font-black tracking-tighter text-[var(--foreground)]">
                    {"SAW".split("").map((ch, i) => (
                      <span key={i} className="hero-name-char-2" style={{ opacity: 0 }}>
                        {ch}
                      </span>
                    ))}
                  </h1>
                </div>

                {/* Accent line */}
                <div
                  ref={accentLineRef}
                  className="hero-accent-line w-[100px] md:w-[140px] mb-12 md:mb-16"
                  style={{ transform: "scaleX(0)" }}
                />



                {/* Description — word-by-word */}
                <p className="max-w-[14em] leading-[1.15] text-[clamp(1.2rem,3.5vw,2.5rem)] font-medium tracking-tight text-[var(--muted-light)] mb-14 md:mb-20 flex flex-wrap justify-center gap-x-2 mx-auto">
                  {DESC_TEXT.split(" ").map((word, i) => (
                    <span key={i} className="hero-desc-word inline-block mx-0 mr-0" style={{ opacity: 0 }}>
                      {word}
                    </span>
                  ))}
                </p>

                {/* Tech stack pills */}
                <div className="hero-tech flex flex-wrap justify-center gap-3 mt-4">
                  {TECH_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="text-[0.72rem] md:text-[0.8rem] font-mono tracking-[0.1em] text-[var(--accent)] border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1.5 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* ─────── ACT 2: BUILD. SHIP. REPEAT. ─────── */}
              <div
                ref={act2Ref}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center w-full"
                style={{ opacity: 0, willChange: "transform, opacity, filter" }}
              >
                {["BUILD.", "SHIP.", "REPEAT."].map((word, i) => (
                  <div
                    key={word}
                    ref={(el) => {
                      act2WordRefs.current[i] = el;
                    }}
                    className="text-[clamp(2.8rem,7.5vw,7rem)] font-black tracking-tight leading-[1.08] text-[var(--foreground)]"
                    style={{
                      clipPath: "inset(100% 0 0 0)",
                      willChange: "clip-path, transform",
                    }}
                  >
                    {word}
                  </div>
                ))}
                {/* Accent line + label */}
                <div className="mt-8 flex flex-col items-center gap-4">
                  <div className="w-[2px] h-10 bg-[var(--accent)]" />
                  <p className="text-[0.68rem] font-mono tracking-[0.25em] text-[var(--accent)] uppercase">
                    The developer loop
                  </p>
                </div>
              </div>

              {/* ─────── ACT 3A: Tech Identity ─────── */}
              <div
                ref={act3TechRef}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center w-full"
                style={{ opacity: 0, willChange: "transform, opacity" }}
              >
                {/* Label with accent line */}
                <div className="flex flex-col items-center gap-3 mb-7">
                  <div className="w-[1px] h-6 bg-[var(--accent)]" />
                  <span className="text-[0.72rem] font-mono tracking-[0.3em] text-[var(--accent)] uppercase">
                    Tech Stack
                  </span>
                </div>
                {/* Tech items */}
                <div className="space-y-1 flex flex-col items-center">
                  {TECH_STACK.map((tech, i) => (
                    <div
                      key={tech}
                      ref={(el) => {
                        act3TechItemRefs.current[i] = el;
                      }}
                      className="text-[clamp(3.5rem,7vw,6.5rem)] font-black tracking-tighter text-[var(--foreground)] uppercase transition-colors duration-300 hover:text-[var(--accent)]"
                      style={{ clipPath: "inset(0 0 100% 0)", willChange: "clip-path" }}
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </div>

              {/* ─────── ACT 3B: Final Statement ─────── */}
              <div
                ref={act3FinalRef}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center w-full"
                style={{ opacity: 0, willChange: "transform, opacity" }}
              >
                {["I BUILD", "DIGITAL", "EXPERIENCES."].map((line, i) => (
                  <div
                    key={line}
                    ref={(el) => {
                      act3WordRefs.current[i] = el;
                    }}
                    className={`text-[clamp(2.4rem,7vw,6.5rem)] font-black tracking-tight leading-[1.05] ${
                      i === 2
                        ? "hero-shimmer-text"
                        : "text-[var(--foreground)]"
                    }`}
                    style={{
                      clipPath: "inset(100% 0 0 0)",
                      willChange: "clip-path, transform",
                      ...(i === 2 ? { animation: "hero-pulse-glow 3s ease-in-out infinite" } : {}),
                    }}
                  >
                    {line}
                  </div>
                ))}
                {/* Sub-label */}
                <div className="mt-5 flex items-center gap-3">
                  <div className="w-8 h-[1px] bg-[var(--accent)]" />
                  <p className="text-[0.62rem] font-mono tracking-[0.25em] text-[var(--muted)] uppercase">
                    Full Stack Developer
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ═══ Progress Line ═══ */}
          <div
            ref={progressLineRef}
            className="absolute bottom-0 left-0 h-[2px] z-30"
            style={{
              width: "0%",
              opacity: 0,
              background: "linear-gradient(to right, var(--accent), rgba(255,77,36,0.3))",
              willChange: "width",
            }}
          />

          {/* ═══ Scroll & Tech Indicator ═══ */}
          <div
            ref={scrollIndicatorRef}
            className="absolute bottom-4 left-0 w-full flex flex-col items-center gap-2 z-20"
            style={{ opacity: 0 }}
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-[0.62rem] text-[var(--muted)] tracking-[0.2em] uppercase font-mono">
                Scroll to explore
              </span>
              <div className="animate-bounce">
                <ArrowDown size={14} className="text-[var(--muted)]" />
              </div>
            </div>
            
            {/* The infinite scrolling tech logos */}
            <div className="w-full mt-2">
              <TechMarquee />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
