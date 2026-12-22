import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { contact } from "@/content/home";
import { site } from "@/content/site";

const value =
  "mt-2 inline-block break-words text-xl transition-colors duration-150 sm:text-[1.375rem]";

export function ContactSection({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  // El signo final va en el azul de marca.
  const title = contact.title.slice(0, -1);
  const mark = contact.title.slice(-1);

  return (
    <section
      id="contacto"
      aria-labelledby="titulo-contacto"
      className={`section-y ${standalone ? "!pt-36 sm:!pt-48" : ""}`}
    >
      <div className="container-x">
        <Reveal>
          <p className="label text-ash">
            {!standalone && <span aria-hidden>(08) </span>}
            {contact.eyebrow}
          </p>
          <p className="mt-6 max-w-3xl text-xl text-ash sm:text-[1.75rem] sm:leading-snug">
            {contact.description}
          </p>
          <Title
            id="titulo-contacto"
            className="h-display mt-5 text-[clamp(3.6rem,16vw,14.4rem)] !leading-[0.95]"
          >
            {title}
            <span className="text-brand">{mark}</span>
          </Title>
        </Reveal>

        <div className="mt-14 grid gap-12 border-t border-white/10 pt-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <ul className="space-y-9">
              <li>
                <p className="label text-ash">Escríbenos a</p>
                <a
                  href={`mailto:${site.email}`}
                  className={`${value} hover:text-brand-light`}
                >
                  {site.email}
                </a>
              </li>
              <li>
                <p className="label text-ash">Síguenos</p>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${value} hover:text-brand-light`}
                >
                  Instagram {site.instagramHandle}
                  <span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </li>
              <li>
                <p className="label text-ash">Horario de respuesta</p>
                <p className={value}>{site.responseTime}</p>
              </li>
              <li>
                <p className="label text-ash">Dónde estamos</p>
                <p className={value}>{site.city} · Osona · Catalunya</p>
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
