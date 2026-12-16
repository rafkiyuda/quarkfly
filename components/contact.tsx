"use client";

import { useState } from "react";
import { needs, site } from "@/lib/site";
import { Arrow } from "./ui";

export function Contact() {
  const [picked, setPicked] = useState<string[]>([]);
  const [opened, setOpened] = useState(false);

  const toggle = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Name: ${f.get("name")}`,
      `Company: ${f.get("company") || "-"}`,
      `Email: ${f.get("email")}`,
      `Looking for: ${picked.join(", ") || "-"}`,
      "",
      String(f.get("message") || ""),
    ].join("\n");
    // TODO: swap for a real form endpoint (e.g. an API route or form service).
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `New project enquiry from ${f.get("name")}`,
    )}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-brand dark:bg-[#0c2a7a] py-24 text-white md:py-32">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/bird-white.png" alt="" className="pointer-events-none absolute -left-24 bottom-[-10%] h-[90%] w-auto opacity-[0.06]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex gap-4 border-t border-white/25 pt-6 text-sm text-white/65">
            <span className="font-mono">05</span>
            <span>Contact</span>
          </div>
          <h2 className="display mt-8 text-[clamp(40px,5.4vw,80px)]">Tell us what you want to build.</h2>
          <ol className="mt-12 space-y-0">
            {nextSteps.map((n, i) => (
              <li key={n.title} className="grid grid-cols-[auto_1fr] gap-5 border-t border-white/15 py-5">
                <span className="grid size-8 place-items-center rounded-full border border-white/30 font-mono text-xs">
                  {i + 1}
                </span>
                <div>
                  <div className="font-medium">{n.title}</div>
                  <p className="mt-1 leading-relaxed text-white/70">{n.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 space-y-3 text-lg">
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:underline">
              <span className="text-white/55">Email</span> {site.email}
            </a>
            {site.whatsapp && (
              <a href={`https://wa.me/${site.whatsapp}`} className="flex items-center gap-3 hover:underline">
                <span className="text-white/55">WhatsApp</span> +{site.whatsapp}
              </a>
            )}
          </div>
        </div>

        <form
          onSubmit={submit}
          className="self-start rounded-[28px] bg-card p-6 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.5)] md:p-10 lg:col-span-6 lg:col-start-7"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="name" label="Your name" required />
            <Field name="company" label="Company" />
            <Field name="email" label="Email" type="email" required className="sm:col-span-2" />
          </div>
          <fieldset className="mt-7">
            <legend className="mb-3 text-sm font-medium text-muted">What do you need?</legend>
            <div className="flex flex-wrap gap-2">
              {needs.map((n) => {
                const on = picked.includes(n);
                return (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(n)}
                    className={`h-10 rounded-full border px-4 text-sm transition-colors ${
                      on ? "border-ink bg-ink text-paper" : "hairline hover:border-ink/40"
                    }`}
                  >
                    {n}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <label className="mt-7 block">
            <span className="mb-2 block text-sm font-medium text-muted">Tell us about the project</span>
            <textarea
              name="message"
              rows={4}
              className="w-full resize-none rounded-2xl border hairline bg-paper/50 px-4 py-3 text-base outline-none transition-colors focus:border-brand focus:bg-surface"
              placeholder="What problem should the software solve?"
            />
          </label>
          <button
            type="submit"
            className="group mt-7 inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-ink py-4 text-[15px] font-medium text-paper transition-colors hover:bg-brand hover:text-white"
          >
            Send enquiry <Arrow className="transition-transform group-hover:translate-x-0.5" />
          </button>
          <p className="mt-4 text-center text-sm text-muted" aria-live="polite">
            {opened
              ? `Your email app should open with the message. If it does not, write to ${site.email}.`
              : "We read every message ourselves."}
          </p>
        </form>
      </div>
    </section>
  );
}

const nextSteps = [
  { title: "Send us a short note", body: "A few lines about the problem is enough to start." },
  { title: "Free consultation", body: "We talk it through with you and ask the questions that shape the scope." },
  { title: "Written estimate", body: "You get the scope and cost in writing before any work begins." },
];

function Field({
  name,
  label,
  type = "text",
  required,
  className = "",
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm font-medium text-muted">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="h-12 w-full rounded-2xl border hairline bg-paper/50 px-4 text-base outline-none transition-colors focus:border-brand focus:bg-surface"
      />
    </label>
  );
}
