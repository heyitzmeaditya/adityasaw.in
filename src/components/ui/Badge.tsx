"use client";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent";
  className?: string;
}

const variants = {
  default:
    "bg-[var(--surface)] text-[var(--foreground-dim)] border border-[var(--border)] hover:border-[var(--border-light)] transition-colors duration-300",
  accent:
    "bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20 hover:bg-[var(--accent)]/15 transition-colors duration-300",
};

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center px-4 py-2 rounded-full text-small font-medium tracking-[0.04em] leading-none ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
