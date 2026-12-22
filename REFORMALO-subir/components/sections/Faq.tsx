import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faq } from "@/content/home";

export function Faq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section
      id="faq"
      aria-labelledby="titulo-faq"
      className="section-y border-t border-white/10"
    >
      <JsonLd data={schema} />
      <div className="container-x">
        <SectionHeading
          index="07"
          id="titulo-faq"
          eyebrow={faq.eyebrow}
          title={faq.title}
        />
        <Reveal className="mt-14 lg:mt-16">
          <Accordion items={faq.items} />
        </Reveal>
      </div>
    </section>
  );
}
