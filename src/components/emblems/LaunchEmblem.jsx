/**
 * MoonHack 2.0 — Track 04: Open Innovation Emblem.
 * Ascending rocket bursting out of an open isometric box with diverging trajectories.
 */
export function LaunchEmblem({
  className = "w-full h-full",
  showBadge = true,
  badgeText = "04",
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
      aria-label="Open Innovation emblem"
    >
      <rect width="240" height="240" fill="#f07c2e" />

      <path d="M56 122 L120 92 L184 122 V176 L120 206 L56 176 Z" fill="#f2ede4" stroke="#101318" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M56 122 L120 152 L184 122 M120 152 V206" stroke="#101318" strokeWidth="3" strokeLinejoin="round" />

      <path d="M56 122 L32 104 L94 74 L120 92 Z" fill="#101318" stroke="#101318" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M184 122 L208 104 L146 74 L120 92 Z" fill="#f2ede4" stroke="#101318" strokeWidth="2.5" strokeLinejoin="round" />

      <path d="M120 112 C94 84, 72 68, 52 54" stroke="#101318" strokeWidth="2.4" strokeDasharray="5 5" strokeLinecap="round" />
      <path d="M120 112 C146 84, 168 68, 188 54" stroke="#f2ede4" strokeWidth="2.4" strokeDasharray="5 5" strokeLinecap="round" />

      <path d="M120 28 C134 48, 138 72, 138 98 L152 114 H134 L132 106 H108 L106 114 H88 L102 98 C102 72, 106 48, 120 28 Z" fill="#101318" stroke="#101318" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="120" cy="70" r="6" fill="#f2ede4" />
      <path d="M113 109 L120 130 L127 109" fill="#f07c2e" stroke="#101318" strokeWidth="2.2" strokeLinejoin="round" />

      <path d="M192 38 L194 45 L201 47 L194 49 L192 56 L190 49 L183 47 L190 45 Z" fill="#f2ede4" />
      <path d="M48 40 L49.5 45 L54.5 46.5 L49.5 48 L48 53 L46.5 48 L41.5 46.5 L46.5 45 Z" fill="#101318" />

      {showBadge && (
        <g>
          <rect x="188" y="188" width="32" height="30" rx="5" fill="#f2ede4" />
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

export default LaunchEmblem;
