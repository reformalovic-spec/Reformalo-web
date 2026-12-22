"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aiDemo } from "@/content/home";
import type { DemoMessage } from "@/content/home";
import { ease } from "@/lib/motion";

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function AiDemo() {
  const [scenarioId, setScenarioId] = useState<string>(aiDemo.scenarios[0].id);
  const [shown, setShown] = useState<DemoMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();

  const scenario =
    aiDemo.scenarios.find((s) => s.id === scenarioId) ?? aiDemo.scenarios[0];

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setShown([...scenario.messages]);
      setTyping(false);
      return;
    }

    let cancelled = false;
    (async () => {
      setShown([]);
      setTyping(false);
      for (const msg of scenario.messages) {
        if (cancelled) return;
        if (msg.from === "client") {
          await sleep(900);
          if (cancelled) return;
          setShown((s) => [...s, msg]);
        } else {
          setTyping(true);
          await sleep(1100);
          if (cancelled) return;
          setTyping(false);
          setShown((s) => [...s, { from: "bot", text: "" }]);
          for (let i = 1; i <= msg.text.length; i++) {
            if (cancelled) return;
            await sleep(15);
            setShown((s) => {
              const next = [...s];
              next[next.length - 1] = {
                from: "bot",
                text: msg.text.slice(0, i),
              };
              return next;
            });
          }
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [inView, scenario, reduce]);

  return (
    <section
      id="ia"
      aria-labelledby="titulo-ia"
      className="section-y border-t border-white/10"
    >
      <div className="container-x">
        <SectionHeading
          id="titulo-ia"
          eyebrow={aiDemo.eyebrow}
          title={aiDemo.title}
        />
        <Reveal delay={0.1}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ash">
            {aiDemo.description}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <Reveal className="flex flex-col rounded-3xl border border-white/15 p-7 sm:p-10">
            <div
              role="group"
              aria-label="Elige un ejemplo de automatización"
              className="flex flex-col"
            >
              {aiDemo.scenarios.map((s, i) => {
                const active = s.id === scenarioId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setScenarioId(s.id)}
                    className={`flex items-baseline gap-5 border-b border-white/10 py-5 text-left font-display text-[1.7rem] font-medium leading-tight tracking-[-0.025em] transition-colors duration-150 sm:text-4xl ${
                      active ? "text-brand-light" : "text-ash hover:text-paper"
                    }`}
                  >
                    <span aria-hidden className="text-sm tracking-normal">
                      0{i + 1}
                    </span>
                    {s.label}
                  </button>
                );
              })}
            </div>
            <ul className="ring-list mt-9 space-y-3.5">
              {aiDemo.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="mt-auto pt-9 text-sm text-ash">{aiDemo.note}</p>
          </Reveal>

          <div
            ref={ref}
            className="flex min-h-[32rem] flex-col overflow-hidden rounded-3xl border border-white/15 bg-panel"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
              <Logo className="h-12 w-12" />
              <div className="leading-tight">
                <p className="font-display text-lg font-medium">
                  {aiDemo.businessName}
                </p>
                <p className="flex items-center gap-1.5 text-xs text-ash">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-brand"
                  />
                  {aiDemo.status}
                </p>
              </div>
            </div>

            <div
              aria-hidden
              className="flex min-h-[22rem] flex-1 flex-col justify-end gap-2.5 overflow-hidden p-5 sm:p-7"
            >
              <AnimatePresence initial={false}>
                {shown.map((m, i) => (
                  <motion.div
                    key={`${scenario.id}-${i}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2, ease }}
                    style={{
                      transformOrigin:
                        m.from === "bot" ? "bottom right" : "bottom left",
                    }}
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[0.9375rem] leading-snug ${
                      m.from === "bot"
                        ? "self-end rounded-br-md bg-brand text-night"
                        : "self-start rounded-bl-md bg-white/10"
                    }`}
                  >
                    {m.text}
                  </motion.div>
                ))}
              </AnimatePresence>
              {typing && (
                <div className="flex w-16 items-center justify-center gap-1 self-end rounded-2xl rounded-br-md bg-brand px-3.5 py-3.5">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="animate-blink h-1.5 w-1.5 rounded-full bg-night"
                      style={{ animationDelay: `${d * 0.18}s` }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Transcripción completa para lectores de pantalla. */}
            <ol className="sr-only">
              {scenario.messages.map((m, i) => (
                <li key={i}>
                  {m.from === "bot" ? "Tu negocio" : "Cliente"}: {m.text}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
