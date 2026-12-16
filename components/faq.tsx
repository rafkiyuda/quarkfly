import { faqs } from "@/lib/site";
import { Label, Reveal } from "./ui";

export function Faq() {
  return (
    <section id="faq" className="border-t hairline py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <Label>FAQ</Label>
          <h2 className="display text-[clamp(32px,3.6vw,52px)]">Questions we hear often.</h2>
        </Reveal>
        <div className="lg:col-span-7 lg:col-start-6">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b hairline py-6 first:pt-0 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-medium tracking-tight">
                {f.q}
                <span className="relative grid size-9 shrink-0 place-items-center rounded-full border hairline transition-colors group-open:border-brand group-open:bg-brand">
                  <span className="absolute h-px w-3.5 bg-ink group-open:bg-white" />
                  <span className="absolute h-3.5 w-px bg-ink transition-transform duration-300 group-open:rotate-90 group-open:bg-white" />
                </span>
              </summary>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
