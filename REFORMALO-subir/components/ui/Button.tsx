"use client";

import Link from "next/link";
import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Arrow } from "@/components/ui/Arrow";
import { useFinePointer } from "@/lib/useFinePointer";

type Variant = "primary" | "secondary" | "light";
type Size = "sm" | "md" | "lg";

// Texto casi negro sobre #5170FF: cumple contraste AA (el blanco no llega).
const variants: Record<Variant, string> = {
  primary: "bg-brand text-night hover:bg-paper",
  secondary:
    "text-paper ring-1 ring-inset ring-white/25 hover:bg-paper hover:text-night",
  light: "bg-paper text-night hover:bg-white",
};

const sizes: Record<Size, string> = {
  sm: "h-12 px-6 text-base",
  md: "h-12 px-6 text-base",
  lg: "h-[3.75rem] px-8 text-[1.0625rem]",
};

type ButtonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** Clases del contenedor (display, anchura, márgenes). */
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  arrow?: boolean;
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "inline-flex",
  href,
  onClick,
  type = "button",
  disabled,
  arrow = false,
}: ButtonProps) {
  const fine = useFinePointer();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.5 });

  function onMove(e: PointerEvent<HTMLSpanElement>) {
    if (!fine || disabled) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  const inner = `group/btn inline-flex w-full select-none items-center justify-center gap-3 rounded-full font-medium transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 ${variants[variant]} ${sizes[size]}`;

  const content = (
    <>
      {children}
      {arrow && (
        <Arrow className="h-4 w-4 transition-transform duration-150 ease-out group-hover/btn:translate-x-1" />
      )}
    </>
  );

  const isExternal = href && /^(https?:|mailto:)/.test(href);

  return (
    <motion.span
      className={className}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {href ? (
        isExternal ? (
          <a
            href={href}
            className={inner}
            {...(href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {content}
          </a>
        ) : (
          <Link href={href} className={inner}>
            {content}
          </Link>
        )
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={inner}
        >
          {content}
        </button>
      )}
    </motion.span>
  );
}
