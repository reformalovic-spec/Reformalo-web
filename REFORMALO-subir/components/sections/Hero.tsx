import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { Marquee } from "@/components/ui/Marquee";
import { SplitWords } from "@/components/ui/SplitWords";
import { hero } from "@/content/home";
import { site } from "@/content/site";

function Seal() {
  return (
    <div
      aria-hidden
      className="absolute -right-2 top-0 grid h-28 w-28 place-items-center rounded-full border border-white/15 bg-night sm:h-32 sm:w-32"
    >
      <svg viewBox="0 0 120 120" className="animate-orbit-slow h-full w-full">
        <defs>
          <path id="sello" d="M60 60 m-45 0 a45 45 0 1 1 90 0 a45 45 0 1 1 -90 0" />
        </defs>
        <text className="fill-paper font-mono text-[9.5px] uppercase">
          <textPath href="#sello" textLength="276">
            Soluciones digitales · Vic · Osona ·
          </textPath>
        </text>
      </svg>
      <span className="absolute h-3 w-3 rounded-full bg-brand" />
    </div>
  );
}

export function Hero() {
  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col overflow-hidden pt-28 sm:pt-32">
        <div className="dots absolute inset-0 -z-10" aria-hidden />

        <div
          aria-hidden
          className="container-x hidden justify-between font-mono text-xs text-ash sm:flex"
        >
          <span>{site.coordinates}</span>
          <span>{site.responseTime}</span>
        </div>

        <div className="container-x grid flex-1 items-center gap-14 py-12 lg:grid-cols-[1.75fr_1fr] lg:gap-8">
          <div>
            <p className="label enter flex items-start gap-2.5 text-ash">
              <span
                aria-hidden
                className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand"
              />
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

          <div className="relative mx-auto aspect-square w-full max-w-[20rem] sm:max-w-[24rem]">
            <div
              aria-hidden
              className="absolute inset-[4%] rounded-full border border-white/15"
            />
            <div aria-hidden className="animate-orbit absolute inset-[4%]">
              <span className="absolute -left-1.5 top-1/2 h-3 w-3 rounded-full bg-brand" />
              <span className="absolute right-[13%] top-[13%] h-1.5 w-1.5 rounded-full bg-paper" />
            </div>
            <div className="absolute inset-[8%]">
              <Logo
                draw
                priority
                className="h-full w-full"
                sizes="(min-width: 1024px) 340px, 70vw"
              />
            </div>
            <Seal />
          </div>
        </div>
      </section>
      <Marquee items={hero.marquee} />
    </>
  );
}
