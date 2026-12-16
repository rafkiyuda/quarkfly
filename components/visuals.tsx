"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Small product screens for each service card. Names and figures are samples.

// Counts up while the element is on screen, so each screen plays a short loop.
function useTick(count: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-60px" });
  const reduce = useReducedMotion();
  const [t, setT] = useState(reduce ? count - 1 : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setT((x) => (x + 1) % count), ms);
    return () => clearInterval(id);
  }, [inView, reduce, count, ms]);
  return [ref, t] as const;
}

// An app window that runs off the edge of the card, like a cropped screenshot.
function Screen({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute overflow-hidden rounded-xl border hairline bg-surface text-[11px] shadow-[0_24px_50px_-28px_rgba(11,13,18,0.45)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b hairline px-3 py-2.5">
        <span className="size-2 rounded-full bg-ink/10" />
        <span className="size-2 rounded-full bg-ink/10" />
        <span className="size-2 rounded-full bg-ink/10" />
        <span className="ml-3 truncate text-[10px] text-faint">{title}</span>
      </div>
      {children}
    </div>
  );
}


export function SoftwareVisual() {
  return (
    <div className="relative h-full min-h-[300px] w-full">
      <div className="absolute left-0 top-6 w-[86%] overflow-hidden rounded-2xl border hairline bg-surface shadow-[0_30px_60px_-30px_rgba(11,13,18,0.35)]">
        <div className="flex items-center gap-1.5 border-b hairline px-4 py-3">
          <span className="size-2.5 rounded-full bg-ink/10" />
          <span className="size-2.5 rounded-full bg-ink/10" />
          <span className="size-2.5 rounded-full bg-ink/10" />
          <span className="ml-4 h-5 w-48 rounded-md bg-paper" />
        </div>
        <div className="grid grid-cols-[110px_1fr] text-[11px]">
          <div className="space-y-2.5 border-r hairline bg-paper/60 p-4 text-muted">
            <div className="mb-4 flex items-center gap-2 font-semibold text-ink">
              <span className="size-3.5 rounded bg-brand" /> Operations
            </div>
            <div className="font-medium text-ink">Overview</div>
            <div>Orders</div>
            <div>Inventory</div>
            <div>Customers</div>
            <div>Reports</div>
          </div>
          <div className="p-5">
            <div className="flex items-baseline justify-between">
              <span className="text-[13px] font-semibold">This week</span>
              <span className="text-faint">Last 7 days</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2.5">
              {[
                ["Revenue", "48.2M", "+12%"],
                ["Orders", "326", "+8%"],
                ["Low stock", "9 items", ""],
              ].map(([k, v, d]) => (
                <div key={k} className="rounded-lg border hairline p-2.5">
                  <div className="text-faint">{k}</div>
                  <div className="mt-0.5 text-[15px] font-semibold tracking-tight">{v}</div>
                  {d && <div className="text-[10px] font-medium text-emerald-600">{d}</div>}
                </div>
              ))}
            </div>
            <svg viewBox="0 0 300 90" className="mt-4 w-full" aria-hidden>
              <defs>
                <linearGradient id="sv-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#215bf1" stopOpacity="0.18" />
                  <stop offset="1" stopColor="#215bf1" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[20, 45, 70].map((y) => (
                <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#0b0d12" strokeOpacity="0.06" />
              ))}
              <path d="M0 70 C30 64 45 52 70 56 S120 34 150 40 S205 18 230 26 S275 8 300 12 L300 90 L0 90Z" fill="url(#sv-fill)" />
              <path d="M0 70 C30 64 45 52 70 56 S120 34 150 40 S205 18 230 26 S275 8 300 12" fill="none" stroke="#215bf1" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 w-[34%] max-w-[170px] rounded-[26px] bg-night p-1.5 shadow-[0_30px_60px_-20px_rgba(11,13,18,0.45)]">
        <div className="rounded-[21px] bg-surface p-3 text-[10px]">
          <div className="mx-auto mb-3 h-3 w-12 rounded-full bg-night" />
          <div className="text-[12px] font-semibold">Good morning, Sinta</div>
          <div className="text-faint">Attendance</div>
          <div className="my-3 rounded-xl bg-brand p-2.5 text-white">
            <div className="opacity-75">Checked in</div>
            <div className="text-[15px] font-semibold">08:02</div>
          </div>
          {[
            ["Overtime", "3 h"],
            ["Leave left", "7 days"],
            ["Payslip", "View"],
          ].map(([a, b]) => (
            <div key={a} className="flex justify-between border-b hairline py-1.5 last:border-0">
              <span className="text-muted">{a}</span>
              <span className="font-semibold">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ErpVisual() {
  const stages = ["Confirmed", "Picked", "Invoiced", "Shipped"];
  const [ref, t] = useTick(stages.length, 1600);
  const lines = [
    ["Rice 5 kg", "120", "In stock", "Rp 8.4M"],
    ["Cooking oil 2 L", "80", "In stock", "Rp 2.9M"],
    ["Sugar 1 kg", "60", "Low", "Rp 1.1M"],
  ];
  return (
    <div ref={ref} className="absolute inset-0">
      <Screen title="Sales order SO-0412" className="left-5 right-[-3%] top-5">
        <div className="flex items-center justify-between px-4 pt-3.5">
          <div>
            <div className="text-[13px] font-semibold">Toko Sumber Rejeki</div>
            <div className="text-faint">Delivery to Bandung branch</div>
          </div>
        </div>
        <div className="mt-2 border-t hairline px-4 py-1">
          {lines.map((l) => (
            <div key={l[0]} className="grid grid-cols-[1.6fr_.6fr_.9fr_1fr] items-center border-b hairline py-2 last:border-0">
              <span className="truncate">{l[0]}</span>
              <span className="text-muted">{l[1]}</span>
              <span className={l[2] === "Low" ? "text-amber-600 dark:text-amber-400" : "text-emerald-600 dark:text-emerald-400"}>{l[2]}</span>
              <span className="text-right font-medium">{l[3]}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-1.5 border-t hairline bg-paper/50 px-4 py-3">
          {stages.map((st, i) => (
            <span
              key={st}
              className={`rounded-full px-2 py-1 text-[10px] transition-colors duration-500 ${
                i <= t ? "bg-brand text-white" : "bg-ink/5 text-faint"
              }`}
            >
              {st}
            </span>
          ))}
        </div>
      </Screen>
      <AnimatePresence>
        {t >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.35 }}
            className="absolute right-3 top-14 flex items-center gap-2 rounded-lg bg-night px-3 py-2 text-[10px] text-white shadow-lg"
          >
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Invoice sent to Finance, stock updated
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function DataVisual() {
  const [ref, t] = useTick(6, 1300);
  const weeks = [
    [34, 18, 12],
    [38, 20, 14],
    [31, 24, 15],
    [42, 26, 18],
    [45, 30, 22],
    [48, 34, 25],
  ];
  const max = 110;
  const colors = ["bg-brand", "bg-cyan", "bg-iris/70"];
  return (
    <div ref={ref} className="absolute inset-0">
      <Screen title="Sales by channel" className="left-5 right-[-4%] top-5 bottom-[-12%]">
        <div className="px-4 pt-3.5">
          <div className="text-faint">Last 6 weeks</div>
          <div className="text-[18px] font-semibold tracking-tight">Rp 1.28B</div>
          <div className="mt-1 flex gap-3 text-[10px] text-muted">
            {["Store", "Online", "Marketplace"].map((x, i) => (
              <span key={x} className="flex items-center gap-1">
                <span className={`size-2 rounded-sm ${colors[i]}`} /> {x}
              </span>
            ))}
          </div>
        </div>
        <div className="relative mx-4 mt-3 flex h-[92px] items-end gap-2.5 border-b hairline">
          {weeks.map((w, i) => (
            <div key={i} className="relative flex flex-1 flex-col-reverse overflow-hidden rounded-t-[3px]" style={{ height: `${(w[0] + w[1] + w[2]) / max * 100}%` }}>
              {w.map((v, k) => (
                <span key={k} className={`${colors[k]} transition-opacity duration-300 ${t === i ? "opacity-100" : "opacity-55"}`} style={{ height: `${(v / (w[0] + w[1] + w[2])) * 100}%` }} />
              ))}
            </div>
          ))}
          <motion.div
            className="pointer-events-none absolute -top-3 -translate-x-1/2 whitespace-nowrap rounded-md bg-night px-2 py-1 text-[10px] text-white shadow"
            animate={{ left: `${Math.min(80, Math.max(16, ((t + 0.5) / weeks.length) * 100))}%` }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            Wk {t + 1}: Rp {(weeks[t][0] + weeks[t][1] + weeks[t][2]) * 3}M
          </motion.div>
        </div>
        <div className="px-4 py-2.5 text-[10px] text-faint">Synced from POS, spreadsheets and CRM</div>
      </Screen>
    </div>
  );
}

export function AiVisual() {
  const fields = [
    ["Supplier", "CV Maju Bersama"],
    ["Invoice no.", "INV/2026/0381"],
    ["Due date", "30 Dec 2026"],
    ["Total", "Rp 14,750,000"],
  ];
  const [ref, t] = useTick(fields.length + 2, 900);
  return (
    <div ref={ref} className="absolute inset-0">
      <div className="absolute left-5 top-6 h-[78%] w-[42%] -rotate-3 rounded-md bg-white p-3 shadow-[0_18px_40px_-20px_rgba(11,13,18,0.5)]">
        <div className="h-2 w-12 rounded-sm bg-[#0b0d12]/70" />
        <div className="mt-1 h-1 w-16 rounded-sm bg-[#0b0d12]/20" />
        <div className="mt-3 space-y-1.5">
          {[90, 70, 80, 60, 85, 75, 50].map((w, i) => (
            <div key={i} className={`h-1 rounded-sm ${t > 0 && i === (t % 4) + 1 ? "bg-brand/60" : "bg-[#0b0d12]/12"}`} style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="mt-3 ml-auto h-2.5 w-14 rounded-sm bg-[#0b0d12]/60" />
        <motion.div
          className="absolute inset-x-2 h-6 rounded border border-brand bg-brand/10"
          animate={{ top: `${18 + (t % 5) * 14}%` }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <Screen title="Read from invoice" className="bottom-[-10%] left-[44%] right-[-10%] top-10">
        <div className="space-y-2 p-3">
          {fields.map(([k, v], i) => (
            <div key={k} className="rounded-md border hairline px-2.5 py-1.5">
              <div className="text-[9px] text-faint">{k}</div>
              <div className={`h-4 font-medium transition-opacity duration-300 ${i < t ? "opacity-100" : "opacity-0"}`}>{v}</div>
            </div>
          ))}
        </div>
      </Screen>
    </div>
  );
}

export function InfraVisual() {
  const log = [
    ["text-muted", "$ deploy production"],
    ["text-emerald-600 dark:text-emerald-400", "✓ build finished in 42s"],
    ["text-emerald-600 dark:text-emerald-400", "✓ 128 tests passed"],
    ["text-emerald-600 dark:text-emerald-400", "✓ database backed up"],
    ["text-brand dark:text-cyan", "→ rolling out to 3 servers"],
    ["text-emerald-600 dark:text-emerald-400", "✓ live, no downtime"],
  ];
  const [ref, t] = useTick(log.length + 2, 700);
  return (
    <div ref={ref} className="absolute inset-0">
      <Screen title="deploy · main" className="bottom-[-8%] left-5 right-5 top-5">
        <div className="space-y-1.5 p-4 font-mono text-[10.5px]">
          {log.map(([c, l], i) => (
            <div key={l} className={`${c} transition-opacity duration-200 ${i <= t ? "opacity-100" : "opacity-0"}`}>
              {l}
            </div>
          ))}
        </div>
        <div className="mx-4 flex items-center justify-between border-t hairline pt-2.5 text-[10px] text-faint">
          <span>Uptime, 30 days</span>
          <span className="font-medium text-ink">99.98%</span>
        </div>
        <div className="mx-4 mt-1.5 flex gap-[2px]">
          {Array.from({ length: 30 }, (_, i) => (
            <span key={i} className={`h-4 flex-1 rounded-[1px] ${i === 17 ? "bg-amber-400" : "bg-emerald-500/70"}`} />
          ))}
        </div>
      </Screen>
    </div>
  );
}

export function IotVisual() {
  const [ref, t] = useTick(4, 1800);
  const sensors = [
    { x: 12, y: 36, l: "Cold room A", v: t === 2 ? "6.1°C" : "3.8°C", warn: t === 2 },
    { x: 44, y: 36, l: "Line 2", v: "1,240/h" },
    { x: 72, y: 36, l: "Gate 3", v: t === 3 ? "Open" : "Closed" },
    { x: 12, y: 74, l: "Humidity", v: "58%" },
    { x: 58, y: 74, l: "Forklift 4", v: "Bay 7" },
  ];
  return (
    <div ref={ref} className="grid w-full gap-3 md:grid-cols-[1.6fr_1fr]">
      <div className="relative h-[220px] overflow-hidden rounded-2xl border hairline bg-surface">
        <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute inset-0 size-full text-ink" aria-hidden>
          <g fill="none" stroke="currentColor" strokeOpacity="0.14" strokeWidth="0.3">
            <rect x="4" y="9" width="92" height="48" rx="1" />
            <rect x="6" y="12" width="22" height="18" rx="0.6" />
            <path d="M32 12v18M56 12v18M60 12h34v18H60zM6 35h40v19H6zM52 35h42v19H52z" />
          </g>
          <g fill="currentColor" fillOpacity="0.05">
            <rect x="6" y="12" width="22" height="18" />
          </g>
        </svg>
        <div className="absolute left-3 top-1.5 text-[10px] text-faint">Warehouse, Cikarang</div>
        {sensors.map((s) => (
          <div key={s.l} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
            <span className={`relative block size-2.5 rounded-full ${s.warn ? "bg-amber-500" : "bg-emerald-500"}`}>
              <span className={`absolute inset-0 animate-ping rounded-full ${s.warn ? "bg-amber-500" : "bg-emerald-500"} opacity-40`} />
            </span>
            <div className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md border hairline bg-paper/90 px-2 py-1 text-[10px] backdrop-blur">
              <span className="text-muted">{s.l}</span> <span className="font-semibold">{s.v}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2 text-[11px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={t === 2 ? "warn" : "ok"}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`rounded-xl px-3.5 py-3 ${t === 2 ? "bg-amber-500/15 text-amber-800 dark:text-amber-300" : "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"}`}
          >
            <div className="font-semibold">{t === 2 ? "Cold room A above 5°C" : "All sensors normal"}</div>
            <div className="mt-0.5 opacity-80">{t === 2 ? "Alert sent to the shift lead" : "48 devices reporting"}</div>
          </motion.div>
        </AnimatePresence>
        {[
          ["Today's output", "9,860 units"],
          ["Energy use", "412 kWh"],
          ["Doors opened", "37 times"],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between rounded-xl border hairline bg-surface px-3.5 py-2.5">
            <span className="text-muted">{k}</span>
            <span className="font-semibold">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
