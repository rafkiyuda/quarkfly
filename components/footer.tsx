"use client";

import { sections, site, socials } from "@/lib/site";
import { useT } from "@/lib/i18n";

export function Footer() {
  const all = useT();
  const t = all.footer;
  const nav = sections.map((id) => ({ label: all.nav[id], href: `#${id}` }));
  return (
    <footer className="bg-night pt-20 text-white">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/bird.png" alt="" className="h-12 w-auto" />
            <p className="mt-6 max-w-xs text-lg leading-relaxed text-white/70">{site.tagline}</p>
          </div>
          <FooterCol title={t.services} items={all.services.items.map((s) => ({ label: s.title, href: "#services" }))} />
          <FooterCol title={t.company} items={[...nav, { label: all.nav.contact, href: "#contact" }]} />
          <div className="md:col-span-2">
            <div className="mb-4 text-sm text-white/45">{t.touch}</div>
            <a href={`mailto:${site.email}`} className="text-white/85 hover:text-white">
              {site.email}
            </a>
            <p className="mt-2 text-white/55">{t.location}</p>
            <ul className="mt-6 space-y-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-white/85 transition-colors hover:text-white"
                  >
                    {s.label}
                    <svg viewBox="0 0 12 12" className="size-3 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden>
                      <path d="M3.5 8.5l5-5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/wordmark-white.png" alt="Quarkfly" className="mt-20 w-full opacity-95" />
        <div className="flex flex-col justify-between gap-3 border-t border-white/10 py-8 text-sm text-white/45 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span>{t.bottom}</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div className="md:col-span-2 md:col-start-auto">
      <div className="mb-4 text-sm text-white/45">{title}</div>
      <ul className="space-y-2.5">
        {items.map((i) => (
          <li key={i.label}>
            <a href={i.href} className="text-white/85 transition-colors hover:text-white">
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
