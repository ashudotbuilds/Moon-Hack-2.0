/**
 * MoonHack 2.0 — Track 01: AI & Automation Emblem.
 * AI silicon processor chip with circuit pins, neural spark core, and automation cycle arrows.
 */
export function OrbitEmblem({
  className = "w-full h-full",
  showBadge = true,
  badgeText = "01",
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
      aria-label="AI and Automation emblem"
    >
      <rect width="240" height="240" fill="#08253a" />

      <path d="M52 108 A72 72 0 0 1 132 48" stroke="#38d9f5" strokeWidth="3" strokeLinecap="round" />
      <path d="M124 41 L136 48 L124 56" stroke="#38d9f5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M188 132 A72 72 0 0 1 108 192" stroke="#f07c2e" strokeWidth="3" strokeLinecap="round" />
      <path d="M116 199 L104 192 L116 184" stroke="#f07c2e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M98 66 V82 M120 62 V82 M142 66 V82" stroke="#f2ede4" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M98 158 V174 M120 158 V178 M142 158 V174" stroke="#f2ede4" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M66 98 H82 M62 120 H82 M66 142 H82" stroke="#f2ede4" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M158 98 H174 M158 120 H178 M158 142 H174" stroke="#f2ede4" strokeWidth="3.2" strokeLinecap="round" />

      <circle cx="98" cy="64" r="3" fill="#38d9f5" />
      <circle cx="142" cy="176" r="3" fill="#f07c2e" />
      <circle cx="60" cy="120" r="3" fill="#f07c2e" />
      <circle cx="180" cy="120" r="3" fill="#38d9f5" />

      <rect x="82" y="82" width="76" height="76" rx="14" fill="#101318" stroke="#f2ede4" strokeWidth="3.5" />
      <rect x="93" y="93" width="54" height="54" rx="8" fill="#0e3854" stroke="#38d9f5" strokeWidth="2" />

      <path d="M120 99 C122 112, 128 118, 141 120 C128 122, 122 128, 120 141 C118 128, 112 122, 99 120 C112 118, 118 112, 120 99 Z" fill="#f2ede4" />
      <circle cx="120" cy="120" r="4.5" fill="#f07c2e" />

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

export default OrbitEmblem;
