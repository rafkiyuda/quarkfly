"use client";

import { useT } from "@/lib/i18n";
import { ParticleBird } from "./particle-bird";
import { Button, Reveal } from "./ui";

export function Hero() {
  const t = useT().hero;
  const capabilities = t.capabilities;
  return (
    <section id="top" className="relative pt-[72px]">
      <div className="container-x grid items-center gap-2 pb-12 pt-2 sm:pt-6 md:pt-10 lg:grid-cols-12 lg:gap-0 lg:pb-16 lg:pt-16">
        <div className="relative z-10 lg:col-span-7">
          <Reveal>
            <h1 className="display text-balance text-[clamp(40px,11.5vw,56px)] sm:text-[clamp(52px,6.4vw,96px)]">
              {t.title}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-muted sm:mt-8 sm:text-lg md:text-xl">
              {t.body}
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-8 grid gap-3 sm:mt-10 sm:flex sm:flex-wrap">
              <Button href="#contact" className="justify-center">{t.primary}</Button>
              <Button href="#services" variant="outline" className="justify-center">
                {t.secondary}
              </Button>
            </div>
            <p className="mt-5 text-center text-sm text-faint sm:mt-6 sm:text-left">{t.note}</p>
          </Reveal>
        </div>
        {/* On phones and tablets the bird leads the page, above the headline. */}
        <div className="relative -mx-4 order-first h-[clamp(200px,30vh,260px)] sm:mx-0 sm:h-[340px] lg:order-none lg:col-span-5 lg:h-[600px]">
          <Orbits />
          <ParticleBird className="absolute inset-0 size-full" />
        </div>
      </div>

      <div className="border-y hairline bg-card/60">
        <div className="container-x flex items-center gap-8 py-5">
          <span className="hidden shrink-0 text-sm text-muted md:block">{t.marquee}</span>
          <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-marquee flex w-max gap-10">
              {[...capabilities, ...capabilities].map((c, i) => (
                <span key={i} className="flex items-center gap-10 whitespace-nowrap text-[15px] font-medium text-ink/80">
                  {c}
                  <span className="size-1 rounded-full bg-brand/60" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Orbits() {
  return (
    <svg viewBox="0 0 600 600" className="absolute inset-0 size-full text-ink/[0.07]" aria-hidden>
      <ellipse cx="300" cy="300" rx="280" ry="120" fill="none" stroke="currentColor" transform="rotate(-28 300 300)" />
      <ellipse cx="300" cy="300" rx="280" ry="120" fill="none" stroke="currentColor" transform="rotate(32 300 300)" />
      <circle cx="300" cy="300" r="250" fill="none" stroke="currentColor" strokeDasharray="2 6" />
    </svg>
  );
}
