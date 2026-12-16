"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { mission, site, vision } from "@/lib/site";
import { Reveal, SectionHead } from "./ui";

export function About() {
  return (
    <section id="about" className="bg-paper-2 py-24 md:py-36">
      <div className="container-x">
        <SectionHead index="02" label="About us" title="Where we are headed." />
        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <p className="max-w-xs leading-relaxed text-muted">
              {site.name} is a software house based in {site.location}, building software for businesses of
              every size and industry.
            </p>
          </Reveal>
          <div className="md:col-span-9">
            <div className="mb-5 text-sm font-medium text-brand dark:text-cyan">Our vision</div>
            <Vision text={vision} />
          </div>
        </div>
        <Mission />
      </div>
    </section>
  );
}

function Vision({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="display text-[clamp(28px,3.4vw,52px)] !leading-[1.1]">
      {words.map((w, i) =>
        reduce ? (
          <span key={i}>{w} </span>
        ) : (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
        ),
      )}
    </p>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{" "}
    </motion.span>
  );
}

function Mission() {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);

  function go(dir: 1 | -1) {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  function onScroll() {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAt(max <= 0 ? 0 : el.scrollLeft / max);
  }

  return (
    <div className="mt-24">
      <div className="mb-8 flex items-end justify-between gap-6">
        <div>
          <div className="mb-3 text-sm font-medium text-brand dark:text-cyan">Our mission</div>
          <h3 className="text-[clamp(24px,2.4vw,34px)] font-semibold tracking-tight">Eight commitments behind every project.</h3>
        </div>
        <div className="flex shrink-0 gap-2">
          <NavBtn label="Previous" onClick={() => go(-1)} disabled={at <= 0.01} flip />
          <NavBtn label="Next" onClick={() => go(1)} disabled={at >= 0.99} />
        </div>
      </div>
      <div
        ref={track}
        onScroll={onScroll}
        tabIndex={0}
        aria-label="Our mission"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className="-mx-[clamp(20px,4vw,40px)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(20px,4vw,40px)] scroll-px-[clamp(20px,4vw,40px)] pb-4 outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {mission.map((m, i) => (
          <article
            key={m.title}
            data-card
            className="group flex min-h-[320px] w-[78vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-[24px] border hairline bg-card p-7 transition-colors duration-500 hover:border-transparent hover:bg-brand hover:text-white"
          >
            <div className="flex items-start justify-between">
              <span className="text-[64px] font-semibold leading-none tracking-[-0.05em] text-ink/10 transition-colors duration-500 group-hover:text-white/25">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Orbit i={i} />
            </div>
            <div>
              <h4 className="text-xl font-semibold tracking-tight">{m.title}</h4>
              <p className="mt-3 leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/80">{m.body}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 h-px overflow-hidden bg-ink/10">
        <div className="h-full bg-ink/60 transition-[width] duration-300" style={{ width: `${Math.max(12, at * 100)}%` }} />
      </div>
    </div>
  );
}

function Orbit({ i }: { i: number }) {
  const a = (i * 45 * Math.PI) / 180;
  return (
    <svg viewBox="0 0 44 44" className="size-11 text-ink/30 transition-colors duration-500 group-hover:text-white/60" aria-hidden>
      <circle cx="22" cy="22" r="17" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="22" cy="22" r="3" fill="currentColor" />
      <circle cx={22 + Math.cos(a) * 17} cy={22 + Math.sin(a) * 17} r="3.4" className="fill-brand group-hover:fill-white" />
    </svg>
  );
}

function NavBtn({ label, onClick, disabled, flip }: { label: string; onClick: () => void; disabled?: boolean; flip?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="grid size-12 place-items-center rounded-full border hairline transition-colors hover:border-ink hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-30"
    >
      <svg viewBox="0 0 16 16" className={`size-4 ${flip ? "rotate-180" : ""}`} aria-hidden>
        <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
