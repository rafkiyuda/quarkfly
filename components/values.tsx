import { values } from "@/lib/site";
import { Reveal, SectionHead } from "./ui";

// TODO: confirm each row matches how Quarkfly works before launch.
const rows = [
  { topic: "Who you talk to", us: "The people designing and building your software", them: "An account manager who passes messages on" },
  { topic: "How you see progress", us: "A working build you can open every sprint", them: "Status reports and a demo near the end" },
  { topic: "What you pay for", us: "A written estimate broken down by feature", them: "A single figure that grows with change requests" },
  { topic: "Who owns the code", us: "You do, with documentation handed over", them: "Often unclear, or locked to the vendor" },
  { topic: "After launch", us: "Training, support and steady improvements", them: "A handover, then you are on your own" },
];

export function Values() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-x">
        <SectionHead
          index="01"
          label="Why Quarkfly"
          title="A small team that works like part of yours."
          intro="What changes when the people building your software are the people you talk to."
        />

        <Reveal>
          <div className="mt-16 overflow-hidden rounded-[28px] border hairline">
            <div className="hidden grid-cols-12 border-b hairline text-sm md:grid">
              <div className="col-span-3 px-8 py-5 text-muted" />
              <div className="col-span-5 flex items-center gap-3 bg-ink px-8 py-5 font-medium text-paper dark:bg-brand dark:text-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/bird.png" alt="" className="h-5 w-auto" />
                With Quarkfly
              </div>
              <div className="col-span-4 px-8 py-5 text-muted">Typical outsourcing</div>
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
