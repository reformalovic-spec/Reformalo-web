import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/content/home";

export function Services() {
  return (
    <section id="servicios" aria-labelledby="titulo-servicios" className="section-y">
      <div className="container-x">
        <SectionHeading
          index="01"
          id="titulo-servicios"
          eyebrow={services.eyebrow}
          title={services.title}
          description={services.description}
        />

        <ul className="mt-16 border-t border-white/10 lg:mt-20">
          {services.cards.map((card, i) => (
            <Reveal key={card.slug} tag="li">
              <div className="group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 border-b border-white/10 py-8 transition-[background-color,padding] duration-300 ease-out hover:bg-panel lg:grid-cols-[4rem_1.15fr_1fr_auto] lg:gap-x-8 lg:py-10 lg:hover:px-6">
                <span
                  aria-hidden
                  className="col-span-2 font-mono text-sm text-ash lg:col-span-1"
                >
                  0{i + 1}
                </span>
                <h3 className="font-display text-[2rem] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[2.75rem]">
                  <Link
                    href={card.href}
                    className="transition-colors duration-200 after:absolute after:inset-0 after:content-[''] group-hover:text-brand-light"
                  >
                    {card.title}
                  </Link>
                </h3>
                <div className="col-span-2 row-start-3 lg:col-span-1 lg:row-start-auto">
                  {card.tagline && (
                    <p className="mb-2 text-lg leading-snug">{card.tagline}</p>
                  )}
                  <p className="leading-relaxed text-ash">{card.text}</p>
                </div>
                <span
                  aria-hidden
                  className="grid h-12 w-12 place-items-center rounded-full border border-white/40 transition-[transform,background-color,color,border-color] duration-300 ease-out group-hover:-rotate-45 group-hover:border-brand group-hover:bg-brand group-hover:text-night sm:h-14 sm:w-14"
                >
                  <Arrow className="h-5 w-5" />
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
