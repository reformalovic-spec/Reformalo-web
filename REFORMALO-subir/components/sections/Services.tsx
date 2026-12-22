import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/content/home";

export function Services() {
  return (
    <section
      id="servicios"
      aria-labelledby="titulo-servicios"
      className="section-y"
    >
      <div className="container-x">
        <SectionHeading
          id="titulo-servicios"
          eyebrow={services.eyebrow}
          title={services.title}
          description={services.description}
        />

        <ul className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16">
          {services.cards.map((card, i) => {
            const main = i === 0;
            return (
              <Reveal
                key={card.slug}
                tag="li"
                delay={main ? 0 : ((i - 1) % 2) * 0.08}
                className={main ? "sm:col-span-2" : undefined}
              >
                <div
                  className={`group relative flex h-full flex-col rounded-[2rem] p-6 transition-colors duration-200 sm:p-10 ${
                    main
                      ? "on-blue bg-brand text-night"
                      : "border border-white/10 bg-panel hover:border-brand"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3
                      className={`max-w-3xl font-display font-medium leading-[1.02] tracking-[-0.035em] ${
                        main
                          ? "text-[2.3rem] sm:text-6xl"
                          : "text-[1.6rem] sm:text-[2.6rem]"
                      }`}
                    >
                      <Link
                        href={card.href}
                        className="after:absolute after:inset-0 after:content-['']"
                      >
                        {card.title}
                      </Link>
                    </h3>
                    <span
                      aria-hidden
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition-transform duration-200 ease-out group-hover:-rotate-45 ${
                        main ? "bg-night text-paper" : "bg-brand text-night"
                      }`}
                    >
                      <Arrow className="h-5 w-5" />
                    </span>
                  </div>
                  <div
                    className={
                      main
                        ? "mt-10 grid gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-16"
                        : "mt-auto pt-10"
                    }
                  >
                    <div>
                      {card.tagline && (
                        <p className="mb-4 font-display text-2xl font-medium leading-snug tracking-[-0.02em]">
                          {card.tagline}
                        </p>
                      )}
                      <p
                        className={`text-lg leading-relaxed ${main ? "" : "text-ash"}`}
                      >
                        {card.text}
                      </p>
                    </div>
                    {main && (
                      <ul className="self-end">
                        {card.points.map((p) => (
                          <li
                            key={p}
                            className="border-t border-night/30 py-3.5 font-medium"
                          >
                            {p}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
