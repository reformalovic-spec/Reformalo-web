import type { CSSProperties, ElementType } from "react";

type SplitWordsProps = {
  /** Texto del titular. Lo que va entre *asteriscos* se muestra en cursiva. */
  text: string;
  as?: ElementType;
  className?: string;
  /** Retraso inicial en ms. */
  delay?: number;
};

/**
 * Entrada por palabras hecha solo con CSS: el titular se ve en cuanto carga
 * el CSS, sin esperar a la hidratación (clave para el LCP).
 */
export function SplitWords({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
}: SplitWordsProps) {
  const words = text
    .split("*")
    .flatMap((part, i) =>
      part
        .split(" ")
        .filter(Boolean)
        .map((word) => ({ word, accent: i % 2 === 1 })),
    );
  return (
    <Tag className={className}>
      {words.map(({ word, accent }, i) => {
        // El punto final suelto se pega a la palabra anterior.
        const glue = /^[.,?!]+$/.test(word);
        return (
          <span key={`${word}-${i}`}>
            {i > 0 && !glue ? " " : ""}
            <span className="-mx-[0.08em] -mb-[0.2em] inline-block overflow-hidden px-[0.08em] pb-[0.2em] align-bottom">
              <span
                className={`word-in ${accent ? "font-normal italic" : ""} ${
                  glue ? "text-brand" : ""
                }`}
                style={{ "--i": i, "--base": `${delay}ms` } as CSSProperties}
              >
                {word}
              </span>
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
