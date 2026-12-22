"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { nav, site } from "@/content/site";
import { ease } from "@/lib/motion";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 12));

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex h-16 max-w-[90rem] items-center justify-between rounded-full border pl-3 pr-2 backdrop-blur-md transition-colors duration-200 sm:h-[4.5rem] sm:pl-5 sm:pr-3 ${
          solid ? "border-white/15 bg-night/90" : "border-white/10 bg-panel/70"
        }`}
      >
        <Link
          href="/"
          aria-label={`${site.name}, ir al inicio`}
          className="flex items-center gap-2.5"
        >
          <Logo className="h-12 w-12 " priority sizes="56px" />
          <span className="font-display text-xl font-medium tracking-tight">
            {site.name}
          </span>
        </Link>

        <nav
          aria-label="Principal"
          className="hidden items-center gap-8 lg:flex"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="py-2 text-base text-paper transition-colors duration-150 hover:text-brand-light aria-[current=page]:text-brand-light"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            href="/contacto"
            size="sm"
            arrow
            className="hidden sm:inline-flex"
          >
            Hablemos
          </Button>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
            className="relative grid h-11 w-11 place-items-center rounded-full text-paper transition-colors duration-150 hover:bg-white/10 lg:hidden"
          >
            <span
              aria-hidden
              className={`absolute h-0.5 w-5 rounded bg-current transition-transform duration-200 ease-out ${
                open ? "rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              aria-hidden
              className={`absolute h-0.5 w-5 rounded bg-current transition-transform duration-200 ease-out ${
                open ? "-rotate-45" : "translate-y-1.5"
              }`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease }}
            className="mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-[2rem] border border-white/15 bg-panel p-6 lg:hidden"
          >
            <nav aria-label="Menú móvil" className="flex flex-col">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-white/10 py-4 font-display text-3xl font-medium tracking-tight hover:text-brand-light"
                >
                  {item.label}
                </Link>
              ))}
              <Button
                href="/contacto"
                className="mt-8 flex w-full"
                size="lg"
                arrow
              >
                Hablemos
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
