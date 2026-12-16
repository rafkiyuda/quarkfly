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
    <div className={`mb-8 flex items-center gap-4 text-sm font-medium ${tone === "light" ? "text-white/80" : "text-ink/70"}`}>
      <span>{children}</span>
      <span className="h-px max-w-24 flex-1 bg-current opacity-30" />
    </div>
  );
}

export function SectionHead({
  index,
  label,
  title,
  intro,
  tone = "dark",
}: {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <Reveal>
      <div className={`grid gap-8 border-t pt-6 md:grid-cols-12 ${light ? "border-white/20" : "hairline"}`}>
        <div className={`flex gap-4 text-sm md:col-span-3 ${light ? "text-white/60" : "text-muted"}`}>
          <span className="font-mono">{index}</span>
          <span>{label}</span>
        </div>
        <div className="md:col-span-9">
          <h2 className="display max-w-4xl text-[clamp(36px,4.8vw,72px)]">{title}</h2>
          {intro && (
            <p className={`mt-6 max-w-xl text-lg leading-relaxed ${light ? "text-white/70" : "text-muted"}`}>{intro}</p>
          )}
        </div>
      </div>
    </Reveal>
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
    ink: "bg-ink text-paper hover:bg-brand hover:text-white",
    brand: "bg-brand text-white hover:bg-brand-deep",
    light: "bg-white text-[#0b0d12] hover:bg-white/90",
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
