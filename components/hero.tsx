import { capabilities } from "@/lib/site";
import { ParticleBird } from "./particle-bird";
import { Button, Reveal } from "./ui";

export function Hero() {
  return (
    <section id="top" className="relative pt-[72px]">
      <div className="container-x grid items-center gap-6 pb-10 pt-10 md:pt-16 lg:grid-cols-12 lg:gap-0 lg:pb-16">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border hairline bg-card px-3.5 py-1.5 text-sm text-muted">
              <span className="size-1.5 animate-pulse-dot rounded-full bg-brand" />
              Software house for growing businesses
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="display text-balance text-[clamp(46px,6.4vw,96px)]">
              Software built for the way your business works.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-[34rem] text-lg leading-relaxed text-muted md:text-xl">
              Custom web, mobile and desktop software, ERP systems, data platforms and AI automation. One
              focused team, from the first conversation to launch day and beyond.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="#contact">Start a project</Button>
              <Button href="#services" variant="outline">
                Explore services
              </Button>
            </div>
            <p className="mt-6 text-sm text-faint">Free consultation, written estimate before any work starts.</p>
          </Reveal>
        </div>
        <div className="relative h-[380px] sm:h-[460px] lg:col-span-5 lg:h-[600px]">
          <Orbits />
          <ParticleBird className="absolute inset-0 size-full" />
        </div>
      </div>

      <div className="border-y hairline bg-card/60">
        <div className="container-x flex items-center gap-8 py-5">
          <span className="hidden shrink-0 text-sm text-muted md:block">What we build</span>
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
