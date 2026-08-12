// ─────────────────────────────────────────────
// Motion System — Centralized animation config
// ─────────────────────────────────────────────

export const ease = {
  default: [0.25, 0.1, 0.25, 1] as const,
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  smooth: [0.4, 0, 0.2, 1] as const,
  dramatic: [0.77, 0, 0.175, 1] as const,
};

export const duration = {
  fast: 0.3,
  normal: 0.6,
  slow: 0.9,
  slower: 1.2,
  glacial: 1.8,
};

export const spring = {
  default: { type: "spring" as const, stiffness: 100, damping: 30 },
  snappy: { type: "spring" as const, stiffness: 400, damping: 40 },
  gentle: { type: "spring" as const, stiffness: 50, damping: 20 },
  magnetic: { type: "spring" as const, stiffness: 150, damping: 15, mass: 0.1 },
};

export const transition = {
  fast: { duration: duration.fast, ease: ease.default },
  normal: { duration: duration.normal, ease: ease.out },
  slow: { duration: duration.slow, ease: ease.out },
  slower: { duration: duration.slower, ease: ease.out },
  scrollReveal: { duration: 0.8, ease: ease.out },
  hero: { duration: 1.2, ease: ease.dramatic },
};

export const stagger = {
  fast: 0.03,
  normal: 0.05,
  slow: 0.08,
  slower: 0.12,
};

// Reusable animation variants
export const variants = {
  fadeUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  fadeDown: {
    hidden: { opacity: 0, y: -40 },
    visible: { opacity: 1, y: 0 },
  },
  fadeLeft: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  },
  fadeRight: {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  },
  clipReveal: {
    hidden: { clipPath: "inset(100% 0% 0% 0%)" },
    visible: { clipPath: "inset(0% 0% 0% 0%)" },
  },
  slideUp: {
    hidden: { y: "100%" },
    visible: { y: "0%" },
  },
  letterReveal: {
    hidden: { y: "100%", opacity: 0 },
    visible: { y: "0%", opacity: 1 },
  },
};

// Container variant for staggering children
export const containerVariant = (delayChildren = 0, staggerChildren = stagger.normal) => ({
  hidden: {},
  visible: {
    transition: {
      delayChildren,
      staggerChildren,
    },
  },
});
