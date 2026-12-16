"use client";

import { useEffect, useState } from "react";
import { useT } from "@/lib/i18n";

type Theme = "light" | "dark";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const t = useT().nav;

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage can be unavailable; the choice still applies to this visit */
    }
  }

  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? t.toLight : t.toDark}
      title={dark ? t.toLight : t.toDark}
      className="relative grid size-10 place-items-center overflow-hidden rounded-full border hairline text-ink transition-colors hover:border-ink/40"
    >
      <svg
        viewBox="0 0 24 24"
        className={`absolute size-[18px] transition-all duration-500 ${dark ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
        aria-hidden
      >
        <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return (
            <line
              key={i}
              x1={12 + Math.cos(a) * 7}
              y1={12 + Math.sin(a) * 7}
              x2={12 + Math.cos(a) * 9.2}
              y2={12 + Math.sin(a) * 9.2}
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          );
        })}
      </svg>
      <svg
        viewBox="0 0 24 24"
        className={`absolute size-[18px] transition-all duration-500 ${dark ? "-translate-y-6 opacity-0" : "translate-y-0 opacity-100"}`}
        aria-hidden
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
