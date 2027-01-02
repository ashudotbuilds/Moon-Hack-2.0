/**
 * MoonHack 2.0 — Track 02: Web & Cloud Systems Emblem.
 * Cloud silhouette with web globe wireframe over stacked server racks and endpoint nodes.
 */
export function CraterEmblem({
  className = "w-full h-full",
  showBadge = true,
  badgeText = "02",
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 240"
      width="240"
      height="240"
      fill="none"
      className={className}
      role="img"
      aria-label="Web and Cloud Systems emblem"
    >
      <rect width="240" height="240" fill="#0a4f61" />

      <path d="M120 116 V178" stroke="#38d9f5" strokeWidth="2.4" strokeLinecap="round" />

      <path d="M74 112 C54 112, 42 98, 42 84 C42 69, 54 57, 69 57 C74 39, 91 28, 111 28 C133 28, 152 43, 155 63 C159 62, 163 61, 168 61 C185 61, 198 74, 198 90 C198 102, 187 112, 173 112 Z" fill="#f2ede4" stroke="#101318" strokeWidth="3" strokeLinejoin="round" />

      <circle cx="120" cy="76" r="20" stroke="#0a4f61" strokeWidth="2.4" />
      <ellipse cx="120" cy="76" rx="9.5" ry="20" stroke="#0a4f61" strokeWidth="2.2" />
      <path d="M101 76 H139 M104 66 H136 M104 86 H136" stroke="#0a4f61" strokeWidth="1.9" />

      <rect x="48" y="124" width="144" height="23" rx="6" fill="#101318" stroke="#f2ede4" strokeWidth="2.2" />
      <circle cx="64" cy="135.5" r="3.4" fill="#38d9f5" />
      <circle cx="77" cy="135.5" r="3.4" fill="#f07c2e" />
      <path d="M98 135.5 H174" stroke="#f2ede4" strokeOpacity="0.65" strokeWidth="2.8" strokeLinecap="round" />

      <rect x="48" y="155" width="144" height="23" rx="6" fill="#08253a" stroke="#f2ede4" strokeWidth="2.2" />
      <circle cx="64" cy="166.5" r="3.4" fill="#f07c2e" />
      <circle cx="77" cy="166.5" r="3.4" fill="#38d9f5" />
      <path d="M98 166.5 H174" stroke="#38d9f5" strokeOpacity="0.7" strokeWidth="2.8" strokeLinecap="round" />

      <circle cx="120" cy="198" r="4.5" fill="#f07c2e" stroke="#f2ede4" strokeWidth="2" />
      <path d="M120 178 V193" stroke="#f2ede4" strokeWidth="2.4" />
      <path d="M76 198 H115 M125 198 H164" stroke="#38d9f5" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="74" cy="198" r="3.5" fill="#f2ede4" />
      <circle cx="166" cy="198" r="3.5" fill="#f2ede4" />

      {showBadge && (
        <g>
          <rect x="188" y="188" width="32" height="30" rx="5" fill="#f07c2e" />
          <rect x="191" y="191" width="26" height="24" rx="3" stroke="#101318" strokeWidth="1.5" />
          <text
            x="204"
            y="208"
            textAnchor="middle"
            fill="#101318"
            fontSize="14"
            fontWeight="700"
            fontFamily="'JetBrains Mono', monospace"
          >
            {badgeText}
          </text>
        </g>
      )}
    </svg>
  );
}

export default CraterEmblem;
