/** Convierte los fragmentos entre *asteriscos* en cursiva. */
export function Emphasis({
  text,
  className = "font-normal italic",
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
