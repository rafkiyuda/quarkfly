// Small illustrations for each service card. Sample labels only.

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
  const nodes = [
    { x: 50, y: 16, l: "Sales" },
    { x: 86, y: 50, l: "Finance" },
    { x: 50, y: 84, l: "HR" },
    { x: 14, y: 50, l: "Inventory" },
  ];
  return (
    <div className="relative h-full min-h-[220px] w-full">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
        {nodes.map((n) => (
          <line key={n.l} x1="50" y1="50" x2={n.x} y2={n.y} stroke="#215bf1" strokeWidth="0.5" strokeDasharray="1.5 1.5" className="animate-flow" />
        ))}
      </svg>
      <div className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-brand text-sm font-semibold text-white shadow-[0_16px_30px_-12px_rgba(33,91,241,0.7)]">
        ERP
      </div>
      {nodes.map((n) => (
        <div
          key={n.l}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border hairline bg-surface px-3 py-1.5 text-xs font-medium shadow-sm"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          {n.l}
        </div>
      ))}
    </div>
  );
}

export function DataVisual() {
  return (
    <div className="flex h-full min-h-[220px] w-full items-center gap-3 text-xs">
      <div className="space-y-2">
        {["POS", "Sheets", "CRM"].map((s) => (
          <div key={s} className="rounded-lg border hairline bg-surface px-3 py-2 font-medium">
            {s}
          </div>
        ))}
      </div>
      <svg viewBox="0 0 60 100" className="h-32 w-12 shrink-0" aria-hidden>
        {[18, 50, 82].map((y) => (
          <path key={y} d={`M0 ${y} C30 ${y} 30 50 60 50`} fill="none" stroke="#215bf1" strokeWidth="1.4" strokeDasharray="3 3" className="animate-flow" />
        ))}
      </svg>
      <div className="flex-1 rounded-xl bg-night p-3 text-white">
        <div className="text-white/60">Unified data</div>
        <div className="mt-2 flex h-16 items-end gap-1.5">
          {[40, 62, 48, 80, 66, 92].map((v, i) => (
            <span key={i} className="flex-1 rounded-sm bg-cyan/80" style={{ height: `${v}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function AiVisual() {
  const rows = [
    { l: "Invoice received", s: "done" },
    { l: "Details extracted", s: "done" },
    { l: "Matched to purchase order", s: "done" },
    { l: "Posted to finance", s: "run" },
  ];
  return (
    <div className="flex h-full min-h-[220px] w-full flex-col justify-center gap-2 text-xs">
      {rows.map((r) => (
        <div key={r.l} className="flex items-center gap-3 rounded-xl border hairline bg-surface px-3.5 py-2.5">
          {r.s === "done" ? (
            <span className="grid size-5 place-items-center rounded-full bg-brand text-white">
              <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
                <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          ) : (
            <span className="size-5 animate-spin rounded-full border-2 border-brand/20 border-t-brand" />
          )}
          <span className={r.s === "run" ? "text-muted" : "font-medium"}>{r.l}</span>
        </div>
      ))}
    </div>
  );
}

export function InfraVisual() {
  return (
    <div className="flex h-full min-h-[220px] w-full flex-col justify-center gap-2.5 text-xs">
      {["api-gateway", "app-server", "database", "backup"].map((s, i) => (
        <div key={s} className="flex items-center gap-3 rounded-xl bg-night px-3.5 py-3 text-white/80">
          <span className="flex gap-1">
            {[0, 1, 2].map((d) => (
              <span key={d} className="h-3 w-1 rounded-sm bg-surface/15" />
            ))}
          </span>
          <span className="font-mono">{s}</span>
          <span className="ml-auto size-2 animate-pulse-dot rounded-full bg-emerald-400" style={{ animationDelay: `${i * 0.4}s` }} />
        </div>
      ))}
    </div>
  );
}

export function IotVisual() {
  const tiles = [
    { l: "Cold room A", v: "3.8°C", p: "M0 20 L10 18 L20 21 L30 17 L40 19 L50 16 L60 18 L70 15 L80 17" },
    { l: "Humidity", v: "58%", p: "M0 14 L10 16 L20 12 L30 15 L40 11 L50 13 L60 10 L70 12 L80 9" },
    { l: "Line 2 output", v: "1,240/h", p: "M0 24 L10 20 L20 22 L30 14 L40 16 L50 10 L60 12 L70 6 L80 8" },
    { l: "Gate 3", v: "Closed", p: "M0 16 L20 16 L20 6 L45 6 L45 16 L80 16" },
  ];
  return (
    <div className="grid h-full w-full grid-cols-2 gap-3 md:grid-cols-4">
      {tiles.map((t) => (
        <div key={t.l} className="rounded-2xl border hairline bg-surface p-4">
          <div className="flex items-center gap-2 text-xs text-muted">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-emerald-500" />
            {t.l}
          </div>
          <div className="mt-2 text-2xl font-semibold tracking-tight">{t.v}</div>
          <svg viewBox="0 0 80 28" className="mt-3 h-7 w-full" preserveAspectRatio="none" aria-hidden>
            <path d={t.p} fill="none" stroke="#215bf1" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      ))}
    </div>
  );
}
