import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SplitWords } from "@/components/ui/SplitWords";
import { Button } from "@/components/ui/Button";
import { servicePages } from "@/content/services";
import { site } from "@/content/site";

export function ServicePage({ slug }: { slug: string }) {
  const page = servicePages[slug];

  const url = `${site.url}/${page.slug}`;
  // El proveedor apunta a la entidad definida en el layout (mismo @id).
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#servicio`,
        name: page.label,
        serviceType: page.label,
        description: page.metaDescription,
        url,
        provider: {
          "@type": "ProfessionalService",
          "@id": `${site.url}/#organizacion`,
          name: site.name,
          url: site.url,
        },
        areaServed: [
          { "@type": "City", name: site.city },
          { "@type": "AdministrativeArea", name: "Osona" },
          { "@type": "AdministrativeArea", name: "Catalunya" },
        ],
        availableLanguage: ["es", "ca"],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: site.url },
          { "@type": "ListItem", position: 2, name: page.label, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />

      <section className="relative isolate overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-48">
        <div className="dots absolute inset-0 -z-10" aria-hidden />
        <div className="container-x">
          <Link
            href="/#servicios"
            className="label enter flex w-fit items-center gap-2 text-ash hover:text-paper"
          >
            <span aria-hidden>←</span> Todos los servicios
          </Link>
          <p className="label enter mt-8 flex items-center gap-2.5">
            <span aria-hidden className="h-2 w-2 rounded-full bg-brand" />
            {page.label}
          </p>
          <SplitWords
            as="h1"
            text={page.title}
            delay={80}
            className="h-display mt-6 max-w-6xl text-balance text-[clamp(2.9rem,7.6vw,7.25rem)]"
          />
          <div
            className="enter mt-10 flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between"
            style={{ "--d": "450ms" } as React.CSSProperties}
          >
            <p className="max-w-2xl text-lg leading-relaxed text-ash sm:text-xl">
              {page.intro}
            </p>
            <Button href="/contacto" size="lg" arrow className="inline-flex shrink-0">
              Pedir presupuesto
            </Button>
          </div>
        </div>
      </section>

      {page.blocks.map((block, i) => {
        // El segundo bloque va sobre fondo claro para dar ritmo a la página.
        const paper = i === 1;
        const line = paper ? "border-night/15" : "border-white/10";
        const muted = paper ? "text-soot" : "text-ash";
        return (
          <section
            key={block.title}
            aria-labelledby={`bloque-${i}`}
            className={`section-y ${
              paper ? "on-paper bg-paper text-night" : `border-t ${line}`
            }`}
          >
            <div className="container-x">
              <SectionHeading
                paper={paper}
                index={`0${i + 1}`}
                id={`bloque-${i}`}
                eyebrow={block.eyebrow}
                title={block.title}
                description={block.points ? undefined : block.intro?.[0]}
              />

              {block.points && (
                <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-20">
                  <div className={`space-y-5 text-lg leading-relaxed ${muted}`}>
                    {block.intro?.map((p) => (
                      <Reveal key={p} tag="p">
                        {p}
                      </Reveal>
                    ))}
                  </div>
                  <Reveal delay={0.1}>
                    <ul className={`border-t ${line}`}>
                      {block.points.map((p, j) => (
                        <li
                          key={p}
                          className={`flex items-baseline gap-6 border-b py-5 font-display text-xl font-medium leading-snug tracking-[-0.015em] sm:text-2xl ${line}`}
                        >
                          <span
                            aria-hidden
                            className={`font-mono text-sm tracking-normal ${muted}`}
                          >
                            0{j + 1}
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              )}

              {block.cards && (
                <ul
                  className={`mt-14 grid gap-4 sm:grid-cols-2 ${
                    block.cards.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
                  }`}
                >
                  {block.cards.map((c, j) => (
                    <Reveal key={c.title} tag="li" delay={(j % 3) * 0.07}>
                      <div
                        className={`flex h-full flex-col rounded-3xl border p-7 ${line} ${
                          paper ? "" : "bg-panel"
                        }`}
                      >
                        <span aria-hidden className={`font-mono text-sm ${muted}`}>
                          0{j + 1}
                        </span>
                        <h3 className="mt-12 font-display text-[1.75rem] font-medium leading-tight tracking-[-0.025em]">
                          {c.title}
                        </h3>
                        <p className={`mt-3 leading-relaxed ${muted}`}>{c.text}</p>
                      </div>
                    </Reveal>
                  ))}
                </ul>
              )}
            </div>
          </section>
        );
      })}

      <CtaBand title={page.cta.title} text={page.cta.text} />
    </>
  );
}
