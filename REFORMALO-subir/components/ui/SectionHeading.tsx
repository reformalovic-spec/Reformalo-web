import { Emphasis } from "@/components/ui/Emphasis";
import { Reveal } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  /** Número de sección, p. ej. "01". */
  index?: string;
  eyebrow?: string;
  /** Los fragmentos entre *asteriscos* van en cursiva. */
  title: string;
  description?: string;
  /** Sección de fondo claro. */
  paper?: boolean;
  id?: string;
};

/** Cabecera editorial: etiqueta numerada, titular grande y texto a la derecha. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  paper = false,
  id,
}: SectionHeadingProps) {
  return (
    <div
      className={
        description
          ? "grid items-end gap-6 lg:grid-cols-[1.7fr_1fr] lg:gap-16"
          : "max-w-6xl"
      }
    >
      <div>
        {eyebrow && (
          <Reveal>
            <p className={`label ${paper ? "text-soot" : "text-ash"}`}>
              {index && <span aria-hidden>({index}) </span>}
              {eyebrow}
            </p>
          </Reveal>
        )}
        <Reveal delay={0.05}>
          <h2 id={id} className="h-section mt-5 text-balance">
            <Emphasis text={title} />
          </h2>
        </Reveal>
      </div>
      {description && (
        <Reveal delay={0.1}>
          <p
            className={`max-w-xl text-lg leading-relaxed lg:pb-2 ${
              paper ? "text-soot" : "text-ash"
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
