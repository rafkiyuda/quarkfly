"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Label({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <div
      className={`mb-6 inline-flex items-center gap-2.5 text-sm font-medium ${
        tone === "light" ? "text-white/70" : "text-muted"
      }`}
    >
      <span className={`size-1.5 rounded-full ${tone === "light" ? "bg-cyan" : "bg-brand"}`} />
      {children}
    </div>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={`size-4 ${className}`} aria-hidden>
      <path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "ink" | "light" | "outline" | "outline-light" | "brand";
  className?: string;
};

export function Button({ href, children, variant = "ink", className = "" }: BtnProps) {
  const styles = {
    ink: "bg-ink text-white hover:bg-ink-2",
    brand: "bg-brand text-white hover:bg-brand-deep",
    light: "bg-white text-ink hover:bg-paper",
    outline: "border border-ink/15 text-ink hover:border-ink/40 bg-transparent",
    "outline-light": "border border-white/25 text-white hover:border-white/60",
  }[variant];
  return (
    <a
      href={href}
      className={`group inline-flex h-12 items-center gap-2.5 rounded-full px-6 text-[15px] font-medium transition-colors duration-300 ${styles} ${className}`}
    >
      {children}
      <Arrow className="transition-transform duration-300 group-hover:translate-x-0.5" />
    </a>
  );
}
