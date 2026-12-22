"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { process } from "@/content/home";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 55%"],
  });

  return (
    <section
      id="proceso"
      aria-labelledby="titulo-proceso"
      className="on-paper section-y bg-paper text-night"
    >
      <div className="container-x">
        <SectionHeading
          paper
          index="05"
          id="titulo-proceso"
          eyebrow={process.eyebrow}
          title={process.title}
          description={process.description}
        />

        <div ref={ref} className="mt-16 lg:mt-20">
          <div aria-hidden className="h-0.5 bg-night/15">
            <motion.div
              style={{ scaleX: scrollYProgress }}
              className="h-full origin-left bg-night"
            />
          </div>
          <ol className="mt-10 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {process.steps.map((step, i) => (
              <Reveal key={step.title} tag="li" delay={i * 0.08}>
                <span
                  aria-hidden
                  className="grid h-12 w-12 place-items-center rounded-full bg-night font-mono text-sm text-brand-light"
                >
                  0{i + 1}
                </span>
                <h3 className="mt-7 font-display text-[2rem] font-medium leading-tight tracking-[-0.025em]">
                  <span className="sr-only">Paso {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-soot">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
