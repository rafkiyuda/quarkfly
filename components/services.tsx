"use client";

import { useT } from "@/lib/i18n";
import type { Service } from "@/lib/i18n/en";
import { Label, Reveal } from "./ui";
import { AiVisual, DataVisual, ErpVisual, InfraVisual, IotVisual, SoftwareVisual } from "./visuals";

const visuals: Record<string, React.ReactNode> = {
  software: <SoftwareVisual />,
  erp: <ErpVisual />,
  data: <DataVisual />,
  ai: <AiVisual />,
  infra: <InfraVisual />,
  iot: <IotVisual />,
};

const layout: Record<string, string> = {
  software: "md:col-span-6 lg:col-span-4 lg:row-span-1",
  erp: "md:col-span-3 lg:col-span-2",
  data: "md:col-span-3 lg:col-span-2",
  ai: "md:col-span-3 lg:col-span-2",
  infra: "md:col-span-3 lg:col-span-2",
  iot: "md:col-span-6",
};

export function Services() {
  const t = useT().services;
  const services = t.items;
  return (
    <section id="services" className="py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Label>{t.label}</Label>
            <h2 className="display text-[clamp(38px,5.4vw,80px)]">{t.title}</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-lg leading-relaxed text-muted">
              {t.intro}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-6">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 0.06} className={layout[s.id]}>
              <Card s={s} wide={s.id === "software" || s.id === "iot"} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ s, wide }: { s: Service; wide: boolean }) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-[28px] border hairline bg-card transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_30px_60px_-36px_rgba(11,13,18,0.35)] ${
        s.id === "software" ? "lg:flex-row-reverse" : ""
      }`}
    >
      <div
        className={`relative m-2 flex items-center justify-center overflow-hidden rounded-[22px] bg-paper p-4 sm:p-6 ${
          s.id === "software" ? "lg:w-[58%]" : ""
        } ${s.id === "iot" ? "" : s.id === "software" ? "min-h-[220px] sm:min-h-[240px]" : s.id === "erp" ? "min-h-[290px]" : "min-h-[260px]"}`}
      >
        {visuals[s.id]}
      </div>
      <div className={`flex flex-1 flex-col p-7 pt-5 ${wide ? "md:p-9" : ""} ${s.id === "software" ? "lg:justify-end" : ""}`}>
        <h3 className={`font-semibold tracking-tight ${wide ? "text-3xl md:text-4xl" : "text-2xl"}`}>{s.title}</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted">{s.body}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {s.points.map((p) => (
            <span key={p} className="rounded-full border hairline px-3 py-1 text-[13px] text-ink/70">
              {p}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
