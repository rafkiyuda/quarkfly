"use client";

import { useEffect, useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { sections } from "@/lib/site";
import { useT } from "@/lib/i18n";
import { LangSwitch } from "./lang-switch";
import { Arrow } from "./ui";

export function Logo({ tone = "ink" }: { tone?: "ink" | "white" }) {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label="Quarkfly home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/bird.png" alt="" className="h-8 w-auto" />
      {tone === "ink" ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/wordmark-ink.png" alt="Quarkfly" className="h-[15px] w-auto dark:hidden" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/wordmark-white.png" alt="Quarkfly" className="hidden h-[15px] w-auto dark:block" />
        </>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/brand/wordmark-white.png" alt="Quarkfly" className="h-[15px] w-auto" />
      )}
    </a>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const t = useT().nav;
  const nav = sections.map((id) => ({ label: t[id], href: `#${id}` }));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "border-b hairline bg-paper/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-9 md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-[15px] text-ink/70 transition-colors hover:text-ink">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1.5 min-[380px]:gap-2.5">
          <LangSwitch />
          <ThemeToggle />
          <a
            href="#contact"
            className="group hidden h-10 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-brand hover:text-white sm:inline-flex"
          >
            {t.start} <Arrow className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border hairline md:hidden"
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-px w-4 bg-ink transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-4 bg-ink transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <div className="container-x pb-6 md:hidden">
          {[...nav, { label: t.contact, href: "#contact" }].map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b hairline py-4 text-2xl font-medium tracking-tight"
            >
              {n.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
