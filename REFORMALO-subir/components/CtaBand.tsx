import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { finalCta } from "@/content/home";

type CtaBandProps = {
  title?: string;
  text?: string;
};

/** Cierre con llamada a la acción para las páginas interiores. */
export function CtaBand({
  title = finalCta.title,
  text = finalCta.text,
}: CtaBandProps) {
  return (
    <section
      className="section-y border-t border-white/10"
      aria-label="Contacto"
    >
      <div className="container-x">
        <Reveal>
          <p className="max-w-3xl text-xl text-ash sm:text-[1.75rem] sm:leading-snug">
            {text}
          </p>
          <h2 className="h-display mt-6 text-balance text-[clamp(3rem,9vw,8.5rem)]">
            {title}
          </h2>
          <div className="mt-12">
            <Button href="/contacto" size="lg" arrow>
              {finalCta.primary}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
