"use client";

import { useState } from "react";
import { needs, site } from "@/lib/site";
import { Arrow, Label } from "./ui";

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
    <section id="contact" className="relative overflow-hidden bg-brand py-24 text-white md:py-32">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/bird-white.png" alt="" className="pointer-events-none absolute -left-24 bottom-[-10%] h-[90%] w-auto opacity-[0.06]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Label tone="light">Contact</Label>
          <h2 className="display text-[clamp(40px,5.4vw,80px)]">Tell us what you want to build.</h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-white/75">
            Share a little about your project. The first consultation is free, and you will talk directly with the
            people who would build it.
          </p>
          <div className="mt-12 space-y-4 text-lg">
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
          className="rounded-[28px] bg-white p-6 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.5)] md:p-10 lg:col-span-6 lg:col-start-7"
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
                      on ? "border-ink bg-ink text-white" : "hairline hover:border-ink/40"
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
              className="w-full resize-none rounded-2xl border hairline bg-paper/50 px-4 py-3 text-base outline-none transition-colors focus:border-brand focus:bg-white"
              placeholder="What problem should the software solve?"
            />
          </label>
          <button
            type="submit"
            className="group mt-7 inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-ink py-4 text-[15px] font-medium text-white transition-colors hover:bg-brand"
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
        className="h-12 w-full rounded-2xl border hairline bg-paper/50 px-4 text-base outline-none transition-colors focus:border-brand focus:bg-white"
      />
    </label>
  );
}
