"use client";

import { motion, useReducedMotion } from "motion/react";

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={reduce ? { duration: 0 } : { duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Section({ id, eyebrow, title, soft, children }: { id?: string; eyebrow: string; title: string; soft?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={soft ? "bg-brand-soft py-20" : "py-20"}>
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="mb-2 text-sm font-semibold text-brand">{eyebrow}</p>
          <h2 className="mb-10 max-w-[24ch] font-display text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
