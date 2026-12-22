"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useFinePointer } from "@/lib/useFinePointer";

/** Aro que acompaña al ratón y crece sobre enlaces y botones. */
export function Cursor() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const enabled = fine && !reduce;
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 420, damping: 34, mass: 0.6 });

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      setActive(
        e.target instanceof Element && Boolean(e.target.closest("a,button")),
      );
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.span
      aria-hidden
      style={{ x: sx, y: sy }}
      animate={{ opacity: visible ? 1 : 0, scale: active ? 1.5 : 1 }}
      transition={{ duration: 0.2 }}
      className="pointer-events-none fixed -left-5 -top-5 z-[80] h-10 w-10 rounded-full border border-white mix-blend-difference"
    />
  );
}
