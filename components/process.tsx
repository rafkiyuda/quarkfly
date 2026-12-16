import { steps } from "@/lib/site";
import { Button, Label, Reveal } from "./ui";

export function Process() {
  return (
    <section id="process" className="bg-ink py-24 text-white md:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <Label tone="light">How we work</Label>
              <h2 className="display text-[clamp(38px,5vw,72px)]">Clear steps. No surprises.</h2>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-white/65">
                You always know what is being built, what it costs and what comes next. Every stage ends with
                something you can see and use.
              </p>
              <div className="mt-10">
                <Button href="#contact" variant="light">
                  Book a free consultation
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
        <ol className="relative lg:col-span-6 lg:col-start-7">
          <span className="absolute bottom-6 left-[11px] top-6 w-px bg-gradient-to-b from-cyan via-brand to-iris opacity-60" aria-hidden />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={0.04 * i}>
              <li className="relative pb-14 pl-14 last:pb-0">
                <span className="absolute left-0 top-1.5 grid size-6 place-items-center rounded-full border border-white/25 bg-ink">
                  <span className="size-2 rounded-full bg-cyan" />
                </span>
                <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-white/65">{s.body}</p>
                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-sm text-white/85">
                  <span className="text-white/45">You get</span> {s.output}
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
