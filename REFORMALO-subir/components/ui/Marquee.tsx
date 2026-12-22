type MarqueeProps = {
  items: readonly string[];
  /** Banda azul (por defecto) o texto tenue. */
  ghost?: boolean;
};

export function Marquee({ items, ghost = false }: MarqueeProps) {
  return (
    <div
      className={`overflow-hidden ${
        ghost ? "border-y border-white/10 py-8 sm:py-10" : "bg-brand py-5 text-night sm:py-7"
      }`}
    >
      {!ghost && <p className="sr-only">Servicios: {items.join(", ")}.</p>}
      <div aria-hidden className="animate-marquee flex w-max">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0">
            {items.map((word) => (
              <span
                key={word}
                className={`whitespace-pre font-display font-medium tracking-[-0.03em] ${
                  ghost
                    ? "text-paper/20 text-6xl sm:text-8xl"
                    : "text-3xl sm:text-[2.9rem] sm:leading-none"
                }`}
              >
                {word}
                {ghost ? " — " : " / "}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
