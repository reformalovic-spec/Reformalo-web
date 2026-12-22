"use client";

import { useId, useState } from "react";

type Item = { q: string; a: string };

/** Acordeón accesible: botones con aria-expanded y paneles con role="region". */
export function Accordion({ items }: { items: readonly Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map((item, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                id={`${id}-btn`}
                aria-expanded={isOpen}
                aria-controls={`${id}-panel`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-xl font-medium tracking-tight transition-colors duration-150 hover:text-brand-light sm:py-7 sm:text-[1.7rem] sm:leading-tight"
              >
                <span>{item.q}</span>
                <span
                  aria-hidden
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border text-xl leading-none transition-[transform,background-color,color] duration-200 ease-out ${
                    isOpen
                      ? "rotate-45 border-brand bg-brand text-night"
                      : "border-white/25"
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={`${id}-panel`}
              role="region"
              aria-labelledby={`${id}-btn`}
              className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out ${
                isOpen
                  ? "visible grid-rows-[1fr] opacity-100"
                  : "invisible grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-8 text-base leading-relaxed text-ash sm:text-lg">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
