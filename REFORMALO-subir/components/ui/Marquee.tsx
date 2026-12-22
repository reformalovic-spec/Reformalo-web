type MarqueeProps = {
  items: readonly string[];
};

export function Marquee({ items }: MarqueeProps) {
  return (
    <div className="overflow-hidden py-5">
      <div className="relative -mx-4 -rotate-1 overflow-hidden bg-brand py-5 text-night sm:py-6">
        <p className="sr-only">Servicios: {items.join(", ")}.</p>
        <div aria-hidden className="animate-marquee flex w-max">
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0">
              {items.map((word) => (
                <span
                  key={word}
                  className="whitespace-pre font-display font-medium tracking-[-0.03em] text-2xl sm:text-4xl"
                >
                  {word}
                  <span className="mx-6 inline-block h-[0.42em] w-[0.42em] rounded-full border-[0.09em] border-night align-middle" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
