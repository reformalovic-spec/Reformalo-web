"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { problem } from "@/content/home";

function Word({
  word,
  accent,
  range,
  progress,
}: {
  word: string;
  accent: boolean;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span
      style={{ opacity: reduce ? 1 : opacity }}
      className={accent ? "text-brand-light" : undefined}
    >
      {word}{" "}
    </motion.span>
  );
}

/** Texto grande que se ilumina palabra a palabra con el scroll. */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 45%"],
  });
  const words = [
    ...problem.description.split(" ").map((word) => ({ word, accent: false })),
    ...problem.solution.title.split(" ").map((word) => ({ word, accent: true })),
  ];

  return (
    <section
      aria-label={problem.eyebrow}
      className="section-y border-t border-white/10"
    >
      <div className="container-x">
        <p className="label text-ash">
          <span aria-hidden>(02) </span>
          {problem.eyebrow}
        </p>
        <p
          ref={ref}
          className="mt-8 max-w-6xl font-display text-[clamp(2rem,4.8vw,4.3rem)] leading-[1.1] tracking-[-0.03em]"
        >
          {words.map(({ word, accent }, i) => (
            <Word
              key={i}
              word={word}
              accent={accent}
              progress={scrollYProgress}
              range={[i / words.length, Math.min(1, (i + 4) / words.length)]}
            />
          ))}
        </p>
      </div>
    </section>
  );
}
