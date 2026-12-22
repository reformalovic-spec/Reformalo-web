/** Convierte los fragmentos entre *asteriscos* con un trazo a mano. */
export function Emphasis({
  text,
  className = "mark",
}: {
  text: string;
  className?: string;
}) {
  return (
    <>
      {text.split("*").map((part, i) =>
        i % 2 === 1 ? (
          <em key={i} className={className}>
            {part}
          </em>
        ) : (
          part
        ),
      )}
    </>
  );
}
