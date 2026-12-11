"use client";

import Image from "next/image";
import { m, useReducedMotion } from "motion/react";

const heroEase = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="hero" id="shop">
      <m.div
        animate={{ opacity: 1, x: 0 }}
        className="hero-copy"
        initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
        transition={{ duration: 0.7, ease: heroEase }}
      >
        <m.p
          animate={{ opacity: 1, y: 0 }}
          className="eyebrow"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          transition={{ delay: 0.1, duration: 0.45, ease: heroEase }}
        >
          INDEPENDENT MOROCCAN LABEL
        </m.p>
        <h1>
          {["BREAK", "THE", "PATTERN."].map((word, index) => (
            <m.span
              animate={{ opacity: 1, y: 0 }}
              className="hero-line"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              key={word}
              transition={{
                delay: 0.16 + index * 0.1,
                duration: 0.55,
                ease: heroEase,
              }}
            >
              {word}
            </m.span>
          ))}
        </h1>
        <m.p
          animate={{ opacity: 1, y: 0 }}
          className="arabic"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          lang="ar"
          transition={{ delay: 0.48, duration: 0.45, ease: heroEase }}
        >
          خارج عن المألوف.
        </m.p>
        <m.a
          animate={{ opacity: 1, y: 0 }}
          className="hero-link"
          href="#products"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          transition={{ delay: 0.56, duration: 0.45, ease: heroEase }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.035 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
        >
          EXPLORE THE DROP <span>→</span>
        </m.a>
      </m.div>
      <m.div
        animate={{ opacity: 1, scale: 1 }}
        className="hero-image"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.04 }}
        transition={{ duration: 1.1, ease: heroEase }}
      >
        <Image
          alt="Streetwear model wearing a KHARIJ hoodie"
          className="hero-photo"
          // This is the likely LCP image, so make it discoverable and high-priority.
          fetchPriority="high"
          fill
          preload
          sizes="(max-width: 760px) 100vw, 58vw"
          src="/Hero image placeholder.png"
        />
        <div className="hero-image-overlay" />
        <span className="vertical-mark">KHARIJ / 001</span>
      </m.div>
    </section>
  );
}
