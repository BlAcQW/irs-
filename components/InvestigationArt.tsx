/**
 * Original SVG illustration for the About section — stylized digital
 * investigation visual (tablet + documents + fingerprint). Drawn from scratch;
 * not a copy of any third-party asset.
 */
export default function InvestigationArt() {
  return (
    <svg
      className="investigation-art"
      viewBox="0 0 420 460"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="ia-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ia-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0f2447" />
        </linearGradient>
        <linearGradient id="ia-device" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>

      {/* Ambient glow */}
      <circle cx="210" cy="230" r="180" fill="url(#ia-glow)" />

      {/* Device body */}
      <rect x="110" y="40" width="200" height="340" rx="22" fill="url(#ia-device)" />
      <rect x="110" y="40" width="200" height="340" rx="22" fill="none" stroke="#60a5fa" strokeWidth="1.5" opacity="0.6" />

      {/* Screen */}
      <rect x="128" y="70" width="164" height="280" rx="4" fill="url(#ia-screen)" />

      {/* Document lines */}
      <rect x="146" y="90" width="128" height="7" rx="2" fill="#60a5fa" opacity="0.85" />
      <rect x="146" y="106" width="90" height="5" rx="2" fill="#93c5fd" opacity="0.5" />
      <rect x="146" y="118" width="110" height="5" rx="2" fill="#93c5fd" opacity="0.5" />
      <rect x="146" y="130" width="70" height="5" rx="2" fill="#93c5fd" opacity="0.5" />

      {/* Mail / envelope panel */}
      <rect x="146" y="156" width="128" height="78" rx="4" fill="#1e40af" />
      <path
        d="M146 162 L210 212 L274 162"
        stroke="#ffffff"
        strokeWidth="2.5"
        fill="none"
        strokeLinejoin="round"
      />
      <path d="M146 232 L210 182 L274 232" stroke="#ffffff" strokeWidth="2.5" fill="none" opacity="0.35" />

      {/* Fingerprint */}
      <g transform="translate(210, 290)" stroke="#93c5fd" fill="none" strokeWidth="1.8" strokeLinecap="round">
        <path d="M-32 -6 C-32 -24 -18 -40 0 -40 C18 -40 32 -24 32 -6" />
        <path d="M-24 2 C-24 -16 -12 -30 0 -30 C12 -30 24 -16 24 2" />
        <path d="M-16 10 C-16 -6 -8 -20 0 -20 C8 -20 16 -6 16 10" opacity="0.85" />
        <path d="M-8 18 C-8 6 -4 -10 0 -10 C4 -10 8 6 8 18" opacity="0.7" />
        <path d="M-32 14 C-28 22 -14 28 0 28 C14 28 28 22 32 14" opacity="0.6" />
      </g>

      {/* Floating accent squares */}
      <rect x="40" y="110" width="40" height="40" rx="6" fill="#1e40af" opacity="0.5" transform="rotate(12 60 130)" />
      <rect x="340" y="70" width="28" height="28" rx="5" fill="#3b82f6" opacity="0.7" transform="rotate(-15 354 84)" />
      <rect x="350" y="300" width="36" height="36" rx="6" fill="#1d4ed8" opacity="0.4" transform="rotate(20 368 318)" />
      <rect x="40" y="310" width="24" height="24" rx="4" fill="#60a5fa" opacity="0.6" transform="rotate(-10 52 322)" />
    </svg>
  );
}
