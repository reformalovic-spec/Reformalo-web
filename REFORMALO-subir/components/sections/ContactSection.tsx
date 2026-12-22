import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { contact } from "@/content/home";
import { site } from "@/content/site";

const value = "mt-2 inline-block break-words font-display text-xl font-medium";

export function ContactSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const Title = standalone ? "h1" : "h2";
  return (
    <section
      id="contacto"
      aria-labelledby="titulo-contacto"
      className={standalone ? "pb-6 pt-28 sm:pt-32" : "pb-6"}
    >
      <div className="mx-auto max-w-[96rem] px-3 sm:px-6">
        <div className="on-blue grid gap-12 rounded-[2.5rem] bg-brand px-5 py-14 text-night sm:px-10 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-14">
          <Reveal>
            <p className="label">{contact.eyebrow}</p>
            <Title
              id="titulo-contacto"
              className="h-display mt-5 text-[clamp(3.4rem,8vw,7.5rem)]"
            >
              {contact.title}
            </Title>
            <p className="mb-12 mt-6 max-w-lg text-xl leading-snug">
              {contact.description}
            </p>
            <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-1 min-[1440px]:grid-cols-2">
              <li>
                <p className="label">Escríbenos a</p>
                <a
                  href={`mailto:${site.email}`}
                  className={`${value} underline decoration-night/40 underline-offset-4 hover:decoration-night`}
                >
                  {site.email}
                </a>
              </li>
              <li>
                <p className="label">Síguenos</p>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${value} underline decoration-night/40 underline-offset-4 hover:decoration-night`}
                >
                  Instagram {site.instagramHandle}
                  <span className="sr-only">
                    {" "}
                    (se abre en una pestaña nueva)
                  </span>
                </a>
              </li>
              <li>
                <p className="label">Horario de respuesta</p>
                <p className={value}>{site.responseTime}</p>
              </li>
              <li>
                <p className="label">Dónde estamos</p>
                <p className={value}>{site.city} · Osona · Catalunya</p>
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="text-paper">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
