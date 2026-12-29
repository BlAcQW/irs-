"use client";

import { motion, useReducedMotion } from "framer-motion";
import ArrowIcon from "./ArrowIcon";
import HeroVideo from "./HeroVideo";

export default function Hero() {
  const reduced = useReducedMotion();
  const fade = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay },
        };

  return (
    <section className="hero">
      <HeroVideo />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="container hero-inner">
        <motion.h1 className="hero-title" {...fade(0.1)}>
          Cyber Intelligence &amp; Digital Investigations
        </motion.h1>
        <motion.div className="hero-ctas" {...fade(0.3)}>
          <a href="mailto:Cwinkel@intelligencerecoveryservice.com?subject=Speak%20with%20an%20Expert" className="btn btn-primary btn-lg">
            Speak with an Expert <ArrowIcon />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
