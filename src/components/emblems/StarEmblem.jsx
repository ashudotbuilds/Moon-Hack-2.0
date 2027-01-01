/**
 * MoonHack 2.0 — Core Coding Hackathon Emblem.
 * Crescent moon disk framed by crisp < / > code brackets and orbital ring.
 */
export function StarEmblem({
  className = "w-full h-full",
  showBadge = true,
  badgeText = "05",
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
      aria-label="MoonHack 2.0 core coding emblem"
    >
      <rect width="240" height="240" fill="#08253a" />

      <circle cx="120" cy="116" r="76" stroke="#f2ede4" strokeOpacity="0.2" strokeWidth="2" strokeDasharray="6 8" />
      <path d="M46 102 A76 76 0 0 1 114 40" stroke="#38d9f5" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M194 132 A76 76 0 0 1 128 192" stroke="#f07c2e" strokeWidth="2.8" strokeLinecap="round" />

      <circle cx="120" cy="116" r="50" fill="#101318" />
      <path d="M120 66 A50 50 0 1 0 164 140 A40 40 0 1 1 120 66 Z" fill="#f2ede4" />

      <path d="M88 100 L66 116 L88 132" stroke="#38d9f5" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M152 100 L174 116 L152 132" stroke="#38d9f5" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M130 92 L110 140" stroke="#f07c2e" strokeWidth="7.5" strokeLinecap="round" />

      <path d="M180 56 L182 62 L188 64 L182 66 L180 72 L178 66 L172 64 L178 62 Z" fill="#f2ede4" />
      <circle cx="58" cy="168" r="3.5" fill="#38d9f5" />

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

export default StarEmblem;
