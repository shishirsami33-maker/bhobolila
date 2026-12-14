"use client";

import React, { useEffect, useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";

const EASE: [number, number, number, number] = [0.2, 0.9, 0.2, 1];

export function CinemaMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function RevealLine({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function CinemaFadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Red circular cursor matching the HTML reference:
 * 16px dot following pointer, expanding to 72px with ▶ on [data-cursor] elements.
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [big, setBig] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    if (window.matchMedia("(hover: none)").matches) return;

    const onMove = (e: PointerEvent) => {
      setVisible(true);
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      setBig(Boolean(target?.closest("[data-cursor]")));
    };

    const onLeave = () => {
      setVisible(false);
      setBig(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [prefersReduced]);

  if (!visible || prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[120] hidden lg:grid place-items-center rounded-full bg-[#D3302B] text-[#F7EFDF] transition-[width,height,margin,font-size] duration-200"
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        width: big ? 72 : 16,
        height: big ? 72 : 16,
        marginLeft: big ? -36 : -8,
        marginTop: big ? -36 : -8,
        fontSize: big ? 20 : 0,
      }}
    >
      ▶
    </div>
  );
}
