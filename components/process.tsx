"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { steps } from "@/lib/site";
import { Button, Reveal } from "./ui";

const mocks = [Scope, Wireframes, Board, Checks, Launch];

export function Process() {
  return (
    <section id="process" className="relative bg-night text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]"
      />
      <Desktop />
      <Mobile />
    </section>
  );
}

function Intro({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="mb-5 text-sm text-white/50">How a project runs</p>
      <h2 className="display text-[clamp(36px,4.2vw,64px)]">You see the work at every step.</h2>
      <p className="mt-5 max-w-sm leading-relaxed text-white/60">
        Five stages, and each one ends with something you can open, try and sign off before we move on.
      </p>
    </div>
  );
}

// Desktop: the section pins while you scroll, and each stretch of scrolling
// moves the story on to the next step. Clicking a step jumps there.
function Desktop() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length)));
    setActive((a) => (a === i ? a : i));
  });

  function jump(i: number) {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const run = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / steps.length) * run, behavior: "smooth" });
  }

  const Mock = mocks[active];
  return (
    <div ref={ref} className="relative hidden lg:block" style={{ height: `${steps.length * 75 + 100}vh` }}>
      <div className="sticky top-0 flex h-screen items-center pt-[72px]">
        <div className="container-x grid w-full grid-cols-12 items-center gap-10">
          <div className="col-span-4">
            <Intro />
            <ol className="relative mt-10">
              <span className="absolute bottom-3 left-[11px] top-3 w-px bg-white/10" aria-hidden />
              <motion.span
                className="absolute left-[11px] top-3 w-px origin-top bg-gradient-to-b from-cyan via-brand to-iris"
                style={{ height: fill, maxHeight: "calc(100% - 24px)" }}
                aria-hidden
              />
              {steps.map((s, i) => {
                const on = i === active;
                const done = i < active;
                return (
                  <li key={s.title}>
                    <button
                      type="button"
                      onClick={() => jump(i)}
                      aria-current={on ? "step" : undefined}
                      className={`relative flex w-full items-center gap-5 py-2.5 text-left transition-colors duration-300 ${
                        on ? "text-white" : done ? "text-white/55 hover:text-white/80" : "text-white/35 hover:text-white/70"
                      }`}
                    >
                      <span
                        className={`relative z-10 grid size-6 shrink-0 place-items-center rounded-full border font-mono text-[10px] transition-all duration-300 ${
                          on ? "scale-110 border-white bg-white text-night" : done ? "border-brand bg-brand text-white" : "border-white/25 bg-night"
                        }`}
                      >
                        {i + 1}
                      </span>
                      <span className={`font-semibold tracking-tight transition-all duration-300 ${on ? "text-2xl" : "text-lg"}`}>
                        {s.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="col-span-8">
            <div className="relative h-[min(560px,calc(100vh-180px))] overflow-hidden rounded-[28px] border border-white/10 bg-night-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 flex flex-col p-8"
                >
                  <div className="mb-5 flex items-start justify-between gap-6">
                    <p className="max-w-md leading-relaxed text-white/65">{steps[active].body}</p>
                    <span className="shrink-0 font-mono text-sm text-white/35">
                      0{active + 1} / 0{steps.length}
                    </span>
                  </div>
                  <div className="relative min-h-0 flex-1">
                    <Mock />
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-sm text-white/45">You get</span>
                    <span className="rounded-full bg-white px-4 py-2 text-sm font-medium text-[#0b0d12]">
                      {steps[active].output}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-sm text-white/40">Keep scrolling to follow the project</span>
              <Button href="#contact" variant="light">
                Book a free consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Phones: the steps simply follow one another down the page.
function Mobile() {
  return (
    <div className="container-x relative py-24 lg:hidden">
      <Reveal>
        <Intro />
      </Reveal>
      <ol className="mt-14 space-y-14">
        {steps.map((s, i) => {
          const Mock = mocks[i];
          return (
            <li key={s.title}>
              <Reveal>
                <div className="flex items-center gap-4">
                  <span className="grid size-7 place-items-center rounded-full border border-white/30 font-mono text-xs">{i + 1}</span>
                  <h3 className="text-2xl font-semibold tracking-tight">{s.title}</h3>
                </div>
                <p className="mt-3 leading-relaxed text-white/60">{s.body}</p>
                <div className="mt-5 h-[300px] overflow-hidden rounded-[22px] border border-white/10 bg-night-2 p-4">
                  <Mock />
                </div>
                <div className="mt-3 text-sm text-white/45">
                  You get: <span className="text-white">{s.output}</span>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
      <div className="mt-14">
        <Button href="#contact" variant="light">
          Book a free consultation
        </Button>
      </div>
    </div>
  );
}

function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-3 truncate font-mono text-xs text-white/40">{title}</span>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}

const rise = (i: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.15 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
});

function Scope() {
  const rows = [
    ["Order and stock dashboard", "Must have", "3 wk"],
    ["Sales app for field staff", "Must have", "4 wk"],
    ["Invoices from orders", "Should have", "2 wk"],
    ["Monthly reports by email", "Later", "1 wk"],
  ];
  return (
    <Window title="scope-and-estimate.pdf">
      <div className="mb-4 text-lg font-semibold">Scope, phase 1</div>
      <div className="divide-y divide-white/10 text-sm">
        {rows.map((r, i) => (
          <motion.div key={r[0]} {...rise(i)} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 py-3">
            <span className="truncate text-white/85">{r[0]}</span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs ${
                r[1] === "Must have" ? "bg-brand/25 text-[#9bb8ff]" : r[1] === "Later" ? "bg-white/5 text-white/45" : "bg-cyan/15 text-cyan"
              }`}
            >
              {r[1]}
            </span>
            <span className="w-10 text-right font-mono text-white/55">{r[2]}</span>
          </motion.div>
        ))}
      </div>
    </Window>
  );
}

function Wireframes() {
  return (
    <div className="relative flex h-full items-center justify-center gap-4 sm:gap-6">
      {[0, 1, 2].map((p) => (
        <motion.div
          key={p}
          {...rise(p)}
          className={`h-full max-h-[300px] w-[30%] max-w-[150px] rounded-[22px] border border-white/15 bg-white/[0.04] p-3 ${p === 1 ? "sm:-translate-y-4" : ""}`}
        >
          <div className="mx-auto mb-3 h-1.5 w-8 rounded-full bg-white/15" />
          <div className="mb-3 h-16 rounded-lg bg-white/10" />
          <div className="space-y-2">
            <div className="h-2 w-4/5 rounded bg-white/15" />
            <div className="h-2 w-3/5 rounded bg-white/10" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="h-10 rounded-md bg-white/[0.07]" />
            <div className={`h-10 rounded-md ${p === 1 ? "bg-brand/60" : "bg-white/[0.07]"}`} />
          </div>
          <div className="mt-3 h-7 rounded-full bg-white/10" />
        </motion.div>
      ))}
      <motion.div
        {...rise(4)}
        className="absolute right-0 top-2 max-w-[210px] rounded-2xl rounded-tr-sm bg-white px-4 py-3 text-sm text-[#0b0d12] shadow-xl sm:right-4"
      >
        <div className="mb-1 text-xs font-medium text-[#5d626d]">Your note</div>
        Can the order button sit higher on the screen?
      </motion.div>
    </div>
  );
}

function Board() {
  const cols = [
    { name: "To do", items: ["Export to Excel", "Staff roles"] },
    { name: "In progress", items: ["Stock alerts", "Order search"] },
    { name: "Done", items: ["Login", "Product list", "Order form"] },
  ];
  return (
    <Window title="sprint 3 board">
      <div className="grid grid-cols-3 gap-3">
        {cols.map((c, ci) => (
          <div key={c.name}>
            <div className="mb-3 flex items-center justify-between text-xs text-white/50">
              {c.name} <span className="font-mono">{c.items.length}</span>
            </div>
            <div className="space-y-2">
              {c.items.map((it, i) => (
                <motion.div
                  key={it}
                  {...rise(ci * 2 + i)}
                  className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm ${
                    ci === 2 ? "border-white/5 bg-white/[0.03] text-white/45 line-through" : ci === 1 ? "border-brand/40 bg-brand/15 text-white" : "border-white/10 bg-white/[0.05] text-white/80"
                  }`}
                >
                  {it}
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Window>
  );
}

function Checks() {
  const tests = [
    "Orders save with the right stock count",
    "Invoices match the order totals",
    "Works on the warehouse tablets",
    "Staff can only see their own branch",
    "Handles 500 orders a day",
  ];
  return (
    <Window title="test run, release 1.0">
      <div className="space-y-2.5">
        {tests.map((t, i) => (
          <motion.div key={t} {...rise(i)} className="flex items-center gap-3 text-sm">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#1f9d6b]/25 text-[#5fd3a2]">
              <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
                <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="text-white/80">{t}</span>
          </motion.div>
        ))}
      </div>
    </Window>
  );
}

function Launch() {
  return (
    <div className="grid h-full gap-4 sm:grid-cols-5">
      <motion.div {...rise(0)} className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-brand to-iris p-6 sm:col-span-3">
        <div className="text-sm text-white/70">Release</div>
        <div>
          <div className="display text-5xl sm:text-6xl">v1.0</div>
          <div className="mt-2 text-white/80">Live for every branch</div>
        </div>
      </motion.div>
      <div className="hidden flex-col gap-4 sm:col-span-2 sm:flex">
        <motion.div {...rise(1)} className="flex-1 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <div className="text-sm text-white/45">Team trained</div>
          <div className="mt-2 text-3xl font-semibold">24 staff</div>
        </motion.div>
        <motion.div {...rise(2)} className="flex-1 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <div className="text-sm text-white/45">Request from your team</div>
          <div className="mt-2 text-sm leading-relaxed text-white/80">Add a weekly stock report</div>
          <div className="mt-2 text-xs text-cyan">Planned for next update</div>
        </motion.div>
      </div>
    </div>
  );
}
