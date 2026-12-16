import { values } from "@/lib/site";
import { Label, Reveal } from "./ui";

export function Values() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <Label>Why Quarkfly</Label>
          <h2 className="display text-[clamp(36px,4.6vw,68px)]">
            A focused team, so you talk directly to the people building your product.
          </h2>
        </Reveal>
        <div className="lg:col-span-5 lg:col-start-8">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={0.06 * i}>
              <div className="border-t hairline py-8 first:border-t-0 first:pt-2 lg:first:pt-4">
                <h3 className="text-2xl font-semibold tracking-tight">{v.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-muted">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
