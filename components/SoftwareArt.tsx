/**
 * Original SVG illustration for the Software section — stylized magnifying
 * glass over a tablet/document with bar chart. Drawn from scratch;
 * not a copy of any third-party asset.
 */
export default function SoftwareArt() {
  return (
    <svg
      className="software-art"
      viewBox="0 0 460 420"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sa-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sa-tablet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
        <linearGradient id="sa-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#bfdbfe" />
        </linearGradient>
        <linearGradient id="sa-lens" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#1e40af" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* Ambient glow */}
      <circle cx="230" cy="220" r="200" fill="url(#sa-glow)" />

      {/* Tablet body (tilted) */}
      <g transform="rotate(-10 230 230)">
        <rect x="60" y="130" width="340" height="210" rx="18" fill="url(#sa-tablet)" />
        <rect x="60" y="130" width="340" height="210" rx="18" fill="none" stroke="#60a5fa" strokeWidth="1.5" opacity="0.6" />
        {/* Screen */}
        <rect x="78" y="150" width="304" height="170" rx="4" fill="url(#sa-screen)" />

        {/* Bar chart */}
        <g>
          <rect x="110" y="260" width="22" height="40" rx="2" fill="#1d4ed8" />
          <rect x="142" y="240" width="22" height="60" rx="2" fill="#1d4ed8" />
          <rect x="174" y="225" width="22" height="75" rx="2" fill="#1d4ed8" />
          <rect x="206" y="210" width="22" height="90" rx="2" fill="#2563eb" />
          <rect x="238" y="190" width="22" height="110" rx="2" fill="#2563eb" />
          <rect x="270" y="220" width="22" height="80" rx="2" fill="#3b82f6" />
          <rect x="302" y="200" width="22" height="100" rx="2" fill="#3b82f6" />
        </g>

        {/* Header bars on screen */}
        <rect x="100" y="170" width="60" height="6" rx="2" fill="#1d4ed8" opacity="0.6" />
        <rect x="100" y="182" width="120" height="4" rx="2" fill="#1d4ed8" opacity="0.3" />
      </g>

      {/* Magnifying glass */}
      <g>
        {/* Handle */}
        <rect x="88" y="268" width="90" height="16" rx="8" fill="#1d4ed8" transform="rotate(42 133 276)" />
        {/* Lens ring */}
        <circle cx="260" cy="150" r="78" fill="url(#sa-lens)" stroke="#2563eb" strokeWidth="8" />
        {/* Highlight */}
        <path d="M225 115 Q245 100 275 108" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.6" fill="none" />
      </g>
    </svg>
  );
}
