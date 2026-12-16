import { mission, site, vision } from "@/lib/site";
import { Label, Reveal } from "./ui";

export function About() {
  return (
    <section id="about" className="bg-paper-2 py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Label>About us</Label>
            <p className="max-w-sm text-lg leading-relaxed text-muted">
              {site.name} is a software house based in {site.location}. We design and build software for
              businesses of every size, across every industry.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="text-sm font-medium text-brand">Our vision</div>
            <p className="display mt-4 text-[clamp(28px,3.4vw,50px)] !leading-[1.08]">{vision}</p>
          </Reveal>
        </div>

        <div className="mt-20 border-t hairline pt-10">
          <div className="mb-8 text-sm font-medium text-brand">Our mission</div>
          <div className="grid gap-px overflow-hidden rounded-[28px] border hairline bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {mission.map((m, i) => (
              <Reveal key={m.title} delay={(i % 4) * 0.05} className="h-full">
                <div className="flex h-full flex-col bg-card p-7 transition-colors duration-300 hover:bg-white">
                  <MissionMark i={i} />
                  <h3 className="mt-8 text-lg font-semibold tracking-tight">{m.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{m.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// A small cluster of dots that grows with each item: the quark motif.
function MissionMark({ i }: { i: number }) {
  const n = i + 1;
  return (
    <svg viewBox="0 0 40 20" className="h-5 w-10" aria-hidden>
      {Array.from({ length: n }, (_, k) => (
        <circle key={k} cx={3 + (k % 4) * 9} cy={k < 4 ? 5 : 15} r="2.6" fill={k === n - 1 ? "#215bf1" : "#0b0d12"} fillOpacity={k === n - 1 ? 1 : 0.18} />
      ))}
    </svg>
  );
}
