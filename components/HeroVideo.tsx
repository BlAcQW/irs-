"use client";

import { useState } from "react";

/**
 * Hero background video. Tries /video.webm first, then /hero.mp4 as fallback.
 * If neither can play, the component hides itself and the hero's gradient
 * background shows through.
 */
export default function HeroVideo() {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    <video
      className="hero-video"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      onError={() => setFailed(true)}
    >
      <source src="/video.webm" type="video/webm" />
      <source src="/hero.mp4" type="video/mp4" />
    </video>
  );
}
