import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { CoffeeEgg } from "@/components/ui/CoffeeEgg";
import { CookieSettingsButton } from "@/components/CookieBanner";
import { legalLinks, serviceLinks, site } from "@/content/site";

const link = "transition-colors duration-150 hover:text-paper";

export function Footer() {
  return (
    <footer className="border-t border-white/10 text-ash">
      <div className="container-x py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <Link
            href="/"
            aria-label={`${site.name}, ir al inicio`}
            className="inline-flex items-center gap-3"
          >
            <Logo className="h-14 w-14" />
            <span className="font-display text-2xl font-medium tracking-tight text-paper">
              {site.name}
            </span>
          </Link>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton
                  className={`underline underline-offset-4 ${link}`}
                />
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-6 text-sm lg:flex-row lg:justify-between">
          <nav aria-label="Servicios">
            <ul className="flex flex-wrap gap-x-7 gap-y-3">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            <li>
              <a href={`mailto:${site.email}`} className={link}>
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                Instagram {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-4 font-mono text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}. Todos los derechos reservados.</p>
          <p className="inline-flex flex-wrap items-center gap-1">
            Hecho en Osona, con mucho cariño y bastante café
            <CoffeeEgg />
          </p>
          <a href="#contenido" className={link}>
            Volver arriba ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
