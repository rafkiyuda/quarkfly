"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { languages, useLang, useT } from "@/lib/i18n";

export function LangSwitch() {
  const { lang, setLang } = useLang();
  const t = useT().nav;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = languages.find((l) => l.code === lang) ?? languages[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.language}: ${current.name}`}
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 items-center gap-1.5 rounded-full border hairline px-3 text-[13px] max-[379px]:px-2.5 font-medium text-ink transition-colors hover:border-ink/40"
      >
        <svg viewBox="0 0 16 16" className="size-[15px] opacity-70 max-[379px]:hidden" aria-hidden>
          <circle cx="8" cy="8" r="6.3" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M1.8 8h12.4M8 1.7c1.8 1.8 2.6 3.9 2.6 6.3S9.8 12.5 8 14.3C6.2 12.5 5.4 10.4 5.4 8S6.2 3.5 8 1.7Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="min-w-[1.4em] text-center">{current.short}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={t.language}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-12 z-50 w-48 origin-top-right overflow-hidden rounded-2xl border hairline bg-card p-1.5 shadow-[0_24px_48px_-24px_rgba(11,13,18,0.35)]"
          >
            {languages.map((l) => {
              const on = l.code === lang;
              return (
                <li key={l.code} role="option" aria-selected={on}>
                  <button
                    type="button"
                    lang={l.html}
                    onClick={() => {
                      setLang(l.code);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                      on ? "bg-ink/[0.06] font-medium text-ink" : "text-ink/75 hover:bg-ink/[0.04] hover:text-ink"
                    }`}
                  >
                    {l.name}
                    <span className="font-mono text-[11px] text-faint">{l.short === "中文" ? "ZH" : l.short}</span>
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
