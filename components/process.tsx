"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { steps } from "@/lib/site";
import { Button, Reveal } from "./ui";

const DURATION = 6500;

export function Process() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = inView && !paused && !reduce;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), DURATION);
    return () => clearTimeout(t);
  }, [active, running]);

  return (
    <section ref={ref} id="process" className="relative overflow-hidden bg-night py-24 text-white md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]"
      />
      <div className="container-x relative">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="mb-6 text-sm text-white/50">How a project runs</p>
              <h2 className="display max-w-3xl text-[clamp(38px,5vw,72px)]">
                You see the work at every step.
              </h2>
            </div>
            <p className="max-w-sm text-lg leading-relaxed text-white/60">
              Five stages, and each one ends with something you can open, try and sign off before we move on.
            </p>
          </div>
        </Reveal>

        <div
          className="mt-16 grid gap-6 lg:grid-cols-12 lg:gap-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <ol className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0" role="tablist">
            {steps.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title} className="shrink-0 lg:border-t lg:border-white/10 lg:last:border-b">
                  <button
                    role="tab"
                    aria-selected={on}
                    aria-controls="process-panel"
                    onClick={() => setActive(i)}
                    className={`group relative w-full rounded-full border px-5 py-3 text-left transition-colors lg:rounded-none lg:border-0 lg:px-0 lg:py-6 ${
                      on ? "border-white/40 text-white" : "border-white/10 text-white/45 hover:text-white/80"
                    }`}
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="hidden font-mono text-xs text-white/35 lg:inline">0{i + 1}</span>
                      <span className="whitespace-nowrap text-base font-medium lg:text-2xl lg:font-semibold lg:tracking-tight">
                        {s.title}
                      </span>
                    </div>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                          className="hidden overflow-hidden lg:block"
                        >
                          <p className="pl-10 pt-3 leading-relaxed text-white/60">{s.body}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {on && (
                      <span className="absolute inset-x-0 bottom-0 hidden h-px overflow-hidden bg-white/10 lg:block">
                        <motion.span
                          key={`${active}-${running}`}
                          className="block h-full origin-left bg-gradient-to-r from-cyan to-brand"
                          initial={{ scaleX: running ? 0 : 1 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: running ? DURATION / 1000 : 0, ease: "linear" }}
                        />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="lg:col-span-8">
            <p className="mb-5 leading-relaxed text-white/65 lg:hidden">{steps[active].body}</p>
            <div
              id="process-panel"
              role="tabpanel"
              className="relative h-[400px] overflow-hidden rounded-[28px] border border-white/10 bg-night-2 sm:h-[460px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 p-5 sm:p-8"
                >
                  {[<Scope key="0" />, <Wireframes key="1" />, <Board key="2" />, <Checks key="3" />, <Launch key="4" />][active]}
                </motion.div>
              </AnimatePresence>
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between sm:bottom-8 sm:left-8 sm:right-8">
                <span className="text-sm text-white/45">You get</span>
                <span className="rounded-full bg-white px-4 py-2 text-sm font-medium text-[#0b0d12]">
                  {steps[active].output}
                </span>
              </div>
            </div>
            <div className="mt-8 lg:hidden">
              <Button href="#contact" variant="light">
                Book a free consultation
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-14 hidden lg:block">
          <Button href="#contact" variant="light">
            Book a free consultation
          </Button>
        </div>
      </div>
    </section>
  );
}

function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="h-[calc(100%-64px)] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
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
    <div className="relative flex h-[calc(100%-64px)] items-center justify-center gap-4 sm:gap-6">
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
    <div className="grid h-[calc(100%-64px)] gap-4 sm:grid-cols-5">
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
