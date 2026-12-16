import {
  siDocker,
  siFirebase,
  siFlutter,
  siGo,
  siGooglecloud,
  siKotlin,
  siLaravel,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siSwift,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";
import { clients, stack, testimonials } from "@/lib/site";
import { Reveal, SectionHead } from "./ui";

const icons: Record<string, SimpleIcon> = {
  React: siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  Vue: siVuedotjs,
  Flutter: siFlutter,
  Kotlin: siKotlin,
  Swift: siSwift,
  "Node.js": siNodedotjs,
  Laravel: siLaravel,
  Go: siGo,
  Python: siPython,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  Docker: siDocker,
  "Google Cloud": siGooglecloud,
  Firebase: siFirebase,
};

export function Proof() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-x">
        {clients.length > 0 && (
          <div className="mb-24">
            <div className="mb-8 text-sm text-muted">Trusted by</div>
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

        <SectionHead
          index="03"
          label="Technology"
          title="Proven tools, picked for your project."
          intro="We choose the stack that suits your product and the team who will look after it, not the trend of the month."
        />

        <Reveal>
          <div className="mt-14 grid grid-cols-4 gap-px overflow-hidden rounded-[28px] border hairline bg-ink/10 lg:grid-cols-8">
            {stack.map((name) => {
              const icon = icons[name];
              return (
                <div
                  key={name}
                  className="group relative flex aspect-square flex-col items-center justify-center gap-2 bg-paper px-1 transition-colors duration-300 hover:bg-card sm:gap-3"
                  style={{ ["--brand-hex" as string]: icon ? `#${icon.hex}` : undefined }}
                >
                  {icon && (
                    <svg
                      viewBox="0 0 24 24"
                      role="img"
                      aria-label={name}
                      className="size-6 fill-ink/55 sm:size-8 transition-all duration-300 group-hover:scale-110 group-hover:fill-[var(--brand-hex)] dark:group-hover:fill-ink"
                    >
                      <path d={icon.path} />
                    </svg>
                  )}
                  <span className="text-center text-[10px] leading-tight text-muted sm:text-xs transition-colors group-hover:text-ink">{name}</span>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
