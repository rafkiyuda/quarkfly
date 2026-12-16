import { site } from "@/lib/site";
import { Label, Reveal } from "./ui";

export function Story() {
  return (
    <section className="relative overflow-hidden bg-brand text-white dark:bg-[#0c2a7a]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/bird-white.png"
        alt=""
        className="pointer-events-none absolute -right-16 top-1/2 h-[120%] w-auto -translate-y-1/2 opacity-[0.07] md:right-[4%]"
      />
      <Dots />
      <div className="container-x relative grid gap-12 py-24 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Reveal>
            <Label tone="light">Why the name</Label>
            <p className="display text-[clamp(34px,5.2vw,76px)] !leading-[1.02]">
              A quark is the smallest building block of matter. To fly is to go as far as you want.
            </p>
          </Reveal>
        </div>
        <div className="flex flex-col justify-end lg:col-span-4">
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-white/80">
              That is how we build software. Small, well-made pieces that hold together as your business grows,
              with room to take it further than you planned.
            </p>
            <p className="mt-8 border-t border-white/20 pt-6 text-sm font-medium text-white/90">{site.tagline}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Dots() {
  const pts = Array.from({ length: 34 }, (_, i) => {
    const t = i / 33;
    return { x: 4 + t * 92, y: 88 - Math.sin(t * Math.PI * 0.9) * 60 - t * 14, r: 0.25 + t * 0.55 };
  });
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full" aria-hidden>
      {pts.map((p, i) => (
        <ellipse key={i} cx={p.x} cy={p.y} rx={p.r * 0.5} ry={p.r} fill="white" opacity={0.12 + (i / 33) * 0.3} />
      ))}
    </svg>
  );
}
