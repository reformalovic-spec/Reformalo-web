import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { Marquee } from "@/components/ui/Marquee";
import { SplitWords } from "@/components/ui/SplitWords";
import { hero } from "@/content/home";

// Etiquetas pegadas alrededor del logo, como en una libreta de ideas.
const stickers = [
  {
    label: "Consultoría",
    pos: "-left-3 top-[9%] -rotate-6 bg-brand text-night sm:-left-10",
  },
  {
    label: "IA",
    pos: "-right-2 top-[20%] rotate-6 bg-night text-paper sm:-right-6",
  },
  {
    label: "SEO y GEO",
    pos: "-left-2 bottom-[17%] rotate-3 bg-night text-paper sm:-left-8",
  },
  {
    label: "Web",
    pos: "-right-1 bottom-[8%] -rotate-3 bg-brand text-night sm:-right-5",
  },
];

export function Hero() {
  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col overflow-hidden pt-28 sm:pt-32">
        <div className="glow absolute inset-0 -z-10" aria-hidden />

        <div className="container-x grid flex-1 items-center gap-14 py-12 lg:grid-cols-[1.75fr_1fr] lg:gap-8">
          <div>
            <p className="label enter flex items-start gap-2.5 text-ash">
              {hero.eyebrow}
            </p>
            <SplitWords
              as="h1"
              text={hero.title}
              delay={120}
              className="h-display mt-7 text-[clamp(3.5rem,9.6vw,9rem)] !leading-[0.92]"
            />
            <p
              className="enter mt-9 max-w-2xl text-lg leading-relaxed text-ash sm:text-xl"
              style={{ "--d": "520ms" } as CSSProperties}
            >
              {hero.subtitle}
            </p>
            <div
              className="enter mt-10 flex flex-wrap gap-3"
              style={{ "--d": "640ms" } as CSSProperties}
            >
              <Button href="/contacto" size="lg" arrow>
                {hero.primary}
              </Button>
              <Button href="/#servicios" size="lg" variant="secondary">
                {hero.secondary}
              </Button>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-[78%] max-w-[17rem] sm:max-w-[23rem]">
            <div className="absolute inset-0 rotate-3 rounded-[2.5rem] bg-paper p-[4%]">
              <Logo
                draw
                priority
                className="h-full w-full"
                sizes="(min-width: 640px) 340px, 70vw"
              />
            </div>
            {stickers.map((s) => (
              <span
                key={s.label}
                aria-hidden
                className={`absolute rounded-full border border-white/20 px-5 py-2.5 font-display text-lg font-medium sm:text-xl ${s.pos}`}
              >
                {s.label}
              </span>
            ))}
          </div>
        </div>
      </section>
      <Marquee items={hero.marquee} />
    </>
  );
}
