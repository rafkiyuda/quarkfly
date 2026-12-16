"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { faqs } from "@/lib/site";
import { Button, Reveal } from "./ui";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="container-x grid gap-12 border-t hairline pt-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <div className="flex gap-4 text-sm text-muted">
                <span className="font-mono">04</span>
                <span>FAQ</span>
              </div>
              <h2 className="display mt-8 text-[clamp(34px,3.8vw,56px)]">Questions we hear often.</h2>
              <div className="mt-10 hidden rounded-[24px] bg-night p-7 text-white lg:block dark:border dark:border-white/10 dark:bg-card">
                <p className="text-lg font-medium">Something else on your mind?</p>
                <p className="mt-2 leading-relaxed opacity-70">Ask us directly. The first conversation is free.</p>
                <div className="mt-6">
                  <Button href="#contact" variant="brand">
                    Ask a question
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="border-b hairline">
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpen(on ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-7 text-left text-[clamp(18px,1.6vw,22px)] font-medium tracking-tight"
                >
                  <span className="flex gap-5">
                    <span className={`mt-1 font-mono text-sm transition-colors ${on ? "text-brand dark:text-cyan" : "text-faint"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {f.q}
                  </span>
                  <span
                    className={`relative grid size-10 shrink-0 place-items-center rounded-full border transition-colors ${
                      on ? "border-ink bg-ink text-paper" : "hairline"
                    }`}
                  >
                    <span className="absolute h-px w-3.5 bg-current" />
                    <span className={`absolute h-3.5 w-px bg-current transition-transform duration-300 ${on ? "rotate-90 opacity-0" : ""}`} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-8 pl-10 text-lg leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
