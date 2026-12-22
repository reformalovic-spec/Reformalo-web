import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { plans } from "@/content/home";

export function Plans() {
  return (
    <section id="planes" aria-labelledby="titulo-planes" className="section-y">
      <div className="container-x">
        <SectionHeading
          index="06"
          id="titulo-planes"
          eyebrow={plans.eyebrow}
          title={plans.title}
          description={plans.description}
        />

        <div className="mt-16 grid gap-4 lg:mt-20 lg:grid-cols-2">
          {plans.cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.1}>
              <article
                className={`flex h-full flex-col rounded-3xl border p-7 sm:p-10 ${
                  i === 0 ? "border-brand bg-panel" : "border-white/15"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="label text-ash">{card.kicker}</p>
                  <p
                    className={`label rounded-full px-3 py-1.5 !text-xs ${
                      i === 0 ? "bg-brand text-night" : "border border-white/25"
                    }`}
                  >
                    {card.cadence}
                  </p>
                </div>
                <h3 className="mt-10 font-display text-[clamp(2.4rem,4.4vw,4rem)] font-medium leading-none tracking-[-0.04em]">
                  {card.title}
                </h3>
                <p className="mt-5 text-lg text-ash">{card.text}</p>
                <ul className="slash-list mt-8 space-y-3.5 border-t border-white/10 pt-8">
                  {card.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-col items-center gap-5 text-center">
          <Button href="/contacto" size="lg" arrow>
            {plans.cta}
          </Button>
          {/* TODO: mostrar precios cuando estén confirmados. */}
          <p className="text-ash">{plans.priceNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
