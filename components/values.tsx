"use client";

import { useT } from "@/lib/i18n";
import { Reveal, SectionHead } from "./ui";

export function Values() {
  const t = useT().why;
  const { rows, values } = t;
  return (
    <section className="py-24 md:py-36">
      <div className="container-x">
        <SectionHead
          index="01"
          label={t.label}
          title={t.title}
          intro={t.intro}
        />

        <Reveal>
          <div className="mt-16 overflow-hidden rounded-[28px] border hairline">
            <div className="hidden grid-cols-12 border-b hairline text-sm md:grid">
              <div className="col-span-3 px-8 py-5 text-muted" />
              <div className="col-span-5 flex items-center gap-3 bg-ink px-8 py-5 font-medium text-paper dark:bg-brand dark:text-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/bird.png" alt="" className="h-5 w-auto" />
                {t.us}
              </div>
              <div className="col-span-4 px-8 py-5 text-muted">{t.them}</div>
            </div>
            {rows.map((r) => (
              <div key={r.topic} className="grid border-b hairline last:border-b-0 md:grid-cols-12">
                <div className="px-6 pb-1 pt-6 font-medium md:col-span-3 md:px-8 md:py-7">{r.topic}</div>
                <div className="flex gap-3 px-6 py-2 md:col-span-5 md:bg-ink/[0.035] dark:md:bg-brand/[0.08] md:px-8 md:py-7">
                  <Tick />
                  <span className="text-lg leading-snug">{r.us}</span>
                </div>
                <div className="flex gap-3 px-6 pb-6 pt-1 text-muted md:col-span-4 md:px-8 md:py-7">
                  <span className="mt-2.5 h-px w-3.5 shrink-0 bg-current opacity-60" aria-hidden />
                  <span className="leading-snug md:text-lg">{r.them}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={0.06 * i}>
              <div className="border-t-2 border-ink pt-6">
                <h3 className="text-xl font-semibold tracking-tight">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 20 20" className="mt-1 size-5 shrink-0 text-brand dark:text-cyan" aria-hidden>
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.14" />
      <path d="M6 10.3 8.6 13 14 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
