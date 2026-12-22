"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Emphasis } from "@/components/ui/Emphasis";
import { problem } from "@/content/home";

const bar = "rounded-full bg-white/15";

// Ilustraciones decorativas, una por tarjeta y en el mismo orden.
const art: ReactNode[] = [
  // Resultados de búsqueda
  <div key="buscar" className="w-full space-y-3 text-xs">
    <div className="mb-5 flex items-center justify-between rounded-full border border-white/25 px-4 py-2.5">
      <span>cerca de mí</span>
      <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
    </div>
    {["w-3/4", "w-1/2", "w-2/3"].map((width, i) => (
      <div
        key={width}
        className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 ${
          i === 0 ? "border-brand" : "border-white/10"
        }`}
      >
        <span className={i === 0 ? "text-brand-light" : "text-ash"}>
          #{i + 1}
        </span>
        <span
          className={`h-1.5 ${width} ${i === 0 ? "rounded-full bg-brand" : bar}`}
        />
      </div>
    ))}
  </div>,
  // Pregunta a una IA
  <div key="ia" className="relative h-full w-full text-[0.8125rem] leading-7">
    <p>
      <span className="text-brand-light">&gt; </span>¿Qué negocio me
      recomiendas?
    </p>
    <p className="text-ash">
      <span className="text-brand-light">&gt; </span>buscando cerca de ti
      <span className="animate-blink">…</span>
    </p>
    <svg
      viewBox="0 0 40 40"
      className="absolute bottom-0 right-0 h-20 w-20 animate-pulse fill-brand"
    >
      <path d="M20 0c2 12 8 18 20 20-12 2-18 8-20 20-2-12-8-18-20-20C12 18 18 12 20 0z" />
    </svg>
  </div>,
  // Mensaje a las 22:00
  <div key="hora" className="w-full">
    <p className="font-display text-[5.5rem] font-medium leading-none tracking-[-0.05em]">
      22<span className="animate-blink text-brand">:</span>00
    </p>
    <div className="mt-6 flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-sm bg-white/10 px-4 py-4">
      {[0, 1, 2].map((d) => (
        <span
          key={d}
          className="animate-blink h-2 w-2 rounded-full bg-paper"
          style={{ animationDelay: `${d * 0.18}s` }}
        />
      ))}
    </div>
  </div>,
  // Encontrar: punto en el mapa
  <svg key="mapa" viewBox="0 0 240 180" className="h-full w-full" fill="none">
    <path
      d="M0 40 240 20M0 120l240 30M60 0 40 180M180 0l20 180M0 80l240-6"
      className="stroke-white/15"
    />
    <circle cx="120" cy="78" r="58" className="stroke-brand/30" />
    <circle
      cx="120"
      cy="78"
      r="36"
      className="animate-pulse fill-brand/20 stroke-brand/60"
    />
    <path
      d="M120 98c-12-14-18-22-18-31a18 18 0 1 1 36 0c0 9-6 17-18 31z"
      className="fill-brand"
    />
    <circle cx="120" cy="67" r="6" className="fill-night" />
  </svg>,
  // Elegir: una web clara
  <div
    key="web"
    className="w-full overflow-hidden rounded-lg border border-white/20"
  >
    <div className="flex gap-1.5 border-b border-white/20 px-3 py-2.5">
      <span className="h-2 w-2 rounded-full bg-brand" />
      <span className="h-2 w-2 rounded-full bg-white/20" />
      <span className="h-2 w-2 rounded-full bg-white/20" />
    </div>
    <div className="grid grid-cols-[1.2fr_1fr] gap-4 p-4">
      <div className="space-y-2.5 py-1">
        <div className="h-3 rounded-full bg-paper" />
        <div className="h-3 w-2/3 rounded-full bg-paper" />
        <div className={`h-1.5 ${bar}`} />
        <div className="h-6 w-20 rounded-full bg-brand" />
      </div>
      <div className="rounded-md bg-white/10" />
    </div>
  </div>,
  // Contestar: todo conectado
  <svg key="red" viewBox="0 0 240 180" className="h-full w-full" fill="none">
    <path
      d="M120 90 44 40M120 90l76-50M120 90 44 140M120 90l76 50"
      className="stroke-white/25"
    />
    <circle cx="120" cy="90" r="20" className="animate-pulse fill-brand" />
    {[
      [44, 40, "WhatsApp"],
      [196, 40, "Reseñas"],
      [44, 140, "Citas"],
      [196, 140, "Google"],
    ].map(([x, y, label]) => (
      <g key={label}>
        <circle cx={x} cy={y} r="11" className="fill-night stroke-paper" />
        <text
          x={x}
          y={Number(y) + (Number(y) < 90 ? -19 : 28)}
          textAnchor="middle"
          className="fill-ash text-[10px]"
        >
          {label}
        </text>
      </g>
    ))}
  </svg>,
];

const cards = [
  ...problem.cards.map((c) => ({ ...c, tag: "El reto" })),
  ...problem.solution.items.map((c) => ({
    title: c.verb,
    text: c.text,
    tag: "La solución",
  })),
];

/**
 * Tarjetas en horizontal. En escritorio la sección se queda fija y avanzan
 * con el scroll; en móvil o con movimiento reducido se deslizan con el dedo.
 */
export function Challenges() {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, (v) => -v * distance);

  useEffect(() => {
    const mq = window.matchMedia(
      "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
    );
    const measure = () => {
      if (!track.current || !viewport.current) return;
      setDistance(
        mq.matches
          ? Math.max(
              0,
              track.current.scrollWidth - viewport.current.clientWidth,
            )
          : 0,
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (viewport.current) observer.observe(viewport.current);
    mq.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      mq.removeEventListener("change", measure);
    };
  }, []);

  const pinned = distance > 0;

  return (
    <section
      ref={section}
      aria-labelledby="titulo-retos"
      className="border-t border-white/10"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div
        className={
          pinned
            ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-24"
            : "section-y"
        }
      >
        <div className="container-x">
          <p className="label text-ash">Del reto a la solución</p>
          <h2
            id="titulo-retos"
            className="h-display mt-4 text-[clamp(2.4rem,4.7vw,4.5rem)]"
          >
            <Emphasis text={problem.title} />
          </h2>
        </div>

        <div
          ref={viewport}
          className={`mt-10 ${
            pinned ? "" : "no-scrollbar snap-x snap-mandatory overflow-x-auto"
          }`}
        >
          <motion.ul
            ref={track}
            style={{ x }}
            className="flex w-max gap-4 px-5 sm:px-8 lg:px-14"
          >
            {cards.map((card, i) => (
              <li
                key={card.title}
                className="flex w-[19.5rem] shrink-0 snap-center flex-col rounded-3xl border border-white/10 bg-panel p-5 sm:w-[23rem] sm:p-6"
              >
                <div className="label flex justify-between !text-xs text-ash">
                  <span
                    className={`rounded-full px-3 py-1 ${
                      i < problem.cards.length
                        ? "border border-white/25"
                        : "bg-brand text-night"
                    }`}
                  >
                    {card.tag}
                  </span>
                </div>
                <div
                  aria-hidden
                  className="mt-5 flex h-56 items-center overflow-hidden rounded-2xl border border-white/10 bg-night p-5"
                >
                  {art[i]}
                </div>
                <h3 className="mt-6 font-display text-[1.7rem] font-medium leading-tight tracking-[-0.025em]">
                  {card.title}
                </h3>
                <p className="mt-2.5 leading-relaxed text-ash">{card.text}</p>
              </li>
            ))}
          </motion.ul>
        </div>

        {pinned && (
          <div className="container-x mt-8" aria-hidden>
            <div className="h-0.5 bg-white/10">
              <motion.div
                style={{ scaleX: scrollYProgress }}
                className="h-full origin-left bg-brand"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
