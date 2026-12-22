import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { process } from "@/content/home";

// En escritorio cada paso baja un peldaño.
const stair = ["", "lg:pt-10", "lg:pt-20", "lg:pt-[7.5rem]"];

export function Process() {
  return (
    <section
      id="proceso"
      aria-labelledby="titulo-proceso"
      className="on-paper section-y bg-paper text-night"
    >
      <div className="container-x">
        <SectionHeading
          paper
          id="titulo-proceso"
          eyebrow={process.eyebrow}
          title={process.title}
          description={process.description}
        />

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {process.steps.map((step, i) => (
            <Reveal
              key={step.title}
              tag="li"
              delay={i * 0.08}
              className={stair[i]}
            >
              <div className="flex h-full flex-col rounded-[2rem] bg-white p-7">
                <span
                  aria-hidden
                  className="font-display text-7xl font-medium leading-none tracking-[-0.05em] text-brand"
                >
                  {i + 1}
                </span>
                <h3 className="mt-10 font-display text-[1.8rem] font-medium leading-tight tracking-[-0.025em]">
                  <span className="sr-only">Paso {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-soot">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
