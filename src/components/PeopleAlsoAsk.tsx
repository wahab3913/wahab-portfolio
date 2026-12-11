"use client";
import { useState } from "react";
import { faqs } from "@/data/profile";
import { ChevronIcon } from "./Icons";
import Reveal from "./Reveal";

export default function PeopleAlsoAsk({ delay }: { delay: number }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Reveal as="section" delay={Math.min(delay, 120)}>
      <h2 className="text-xl font-semibold tracking-tight">People also ask</h2>
      <div className="mt-3 divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-4 text-left text-[0.98rem] font-medium transition hover:text-[var(--link)]"
              >
                {f.q}
                <ChevronIcon className={`h-5 w-5 shrink-0 text-[var(--muted)] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <div className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="pb-4 text-[0.95rem] leading-relaxed text-[var(--muted)]">{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}
