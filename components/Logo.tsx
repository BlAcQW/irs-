"use client";

import { motion } from "framer-motion";

export default function Logo() {
  return (
    <motion.a
      href="#"
      className="logo"
      aria-label="Intelligence Recovery Service home"
      title="Intelligence Recovery Service"
      whileHover={{ scale: 1.04 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
    >
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" className="logo-mark-svg">
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
          {/* Hex frame */}
          <polygon
            points="24,3 42,13.5 42,34.5 24,45 6,34.5 6,13.5"
            fill="url(#logoGrad)"
            stroke="#60a5fa"
            strokeWidth="1.5"
          />
          {/* Signal tick on top vertex */}
          <line x1="24" y1="3" x2="24" y2="8" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
          {/* IR monogram */}
          <text
            x="24"
            y="30"
            textAnchor="middle"
            fontFamily="var(--font-mono), ui-monospace, monospace"
            fontWeight="800"
            fontSize="15"
            letterSpacing="0.5"
            fill="#ffffff"
          >
            IR
          </text>
          {/* Underline accent */}
          <line x1="14" y1="35" x2="34" y2="35" stroke="#93c5fd" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
        </svg>
      </span>
      <span className="logo-text">
        IR<span className="logo-dot">·</span>SERVICE
      </span>
    </motion.a>
  );
}
