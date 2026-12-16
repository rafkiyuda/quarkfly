import { clients, stack, testimonials } from "@/lib/site";
import { Label, Reveal } from "./ui";

export function Proof() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        {clients.length > 0 && (
          <div className="mb-24">
            <Label>Trusted by</Label>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border hairline bg-ink/10 md:grid-cols-4">
              {clients.map((c) => (
                <div key={c.name} className="grid h-28 place-items-center bg-card px-6 text-lg font-semibold text-ink/70">
                  {c.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.logo} alt={c.name} className="max-h-10 w-auto opacity-80" />
                  ) : (
                    c.name
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {testimonials.length > 0 && (
          <div className="mb-24 grid gap-4 md:grid-cols-2">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-[28px] border hairline bg-card p-9">
                <blockquote className="text-xl leading-relaxed">{t.quote}</blockquote>
                <figcaption className="mt-8 text-sm">
                  <span className="font-semibold">{t.name}</span>
                  <span className="text-muted"> · {t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-4">
            <Label>Technology</Label>
            <h2 className="display text-[clamp(32px,3.6vw,52px)]">Modern, proven tools.</h2>
            <p className="mt-5 max-w-sm leading-relaxed text-muted">
              We pick the stack that fits your project and your team, not the trend of the month.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="flex flex-wrap gap-2.5">
              {stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border hairline bg-card px-5 py-2.5 text-[15px] font-medium transition-colors duration-300 hover:border-brand hover:text-brand"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
