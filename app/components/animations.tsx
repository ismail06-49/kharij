"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
};

const revealEase = [0.22, 1, 0.36, 1] as const;

export function RevealSection({ children, className, delay = 0, id }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <m.section
      className={className}
      id={id}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      transition={{ duration: 0.65, delay, ease: revealEase }}
      viewport={{ once: true, amount: 0.16 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </m.section>
  );
}

export function RevealArticle({ children, className, delay = 0 }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <m.article
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay, ease: revealEase }}
      viewport={{ once: true, amount: 0.12 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </m.article>
  );
}
