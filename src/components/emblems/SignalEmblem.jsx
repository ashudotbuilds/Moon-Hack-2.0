/**
 * MoonHack 2.0 — Track 03: Smart Campus & Social Impact Emblem.
 * University campus hall crowned by smart-sensor arcs and flanked by sustainability leaves.
 */
export function SignalEmblem({
  className = "w-full h-full",
  showBadge = true,
  badgeText = "03",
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
      aria-label="Smart Campus and Social Impact emblem"
    >
      <rect width="240" height="240" fill="#101318" />

      <path d="M84 68 A48 48 0 0 1 156 68" stroke="#38d9f5" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M98 81 A30 30 0 0 1 142 81" stroke="#38d9f5" strokeWidth="3" strokeLinecap="round" />
      <circle cx="120" cy="92" r="4.5" fill="#f07c2e" />

      <path d="M56 124 L120 96 L184 124 Z" fill="#f2ede4" />
      <rect x="52" y="124" width="136" height="9" rx="2" fill="#f07c2e" />

      <rect x="64" y="133" width="112" height="50" fill="#0a4f61" />
      <rect x="74" y="133" width="10" height="50" fill="#f2ede4" />
      <rect x="156" y="133" width="10" height="50" fill="#f2ede4" />
      <rect x="96" y="133" width="8" height="50" fill="#f2ede4" />
      <rect x="136" y="133" width="8" height="50" fill="#f2ede4" />
      <path d="M108 183 V158 A12 12 0 0 1 132 158 V183 Z" fill="#101318" />

      <rect x="54" y="183" width="126" height="8" rx="2" fill="#f2ede4" />
      <rect x="46" y="193" width="134" height="6" rx="2" fill="#38d9f5" />

      <path d="M48 164 C30 158, 22 138, 28 118 C46 124, 56 144, 48 164 Z" fill="#38d9f5" />
      <path d="M46 160 L34 134" stroke="#101318" strokeWidth="2" strokeLinecap="round" />
      <path d="M192 164 C210 158, 218 138, 212 118 C194 124, 184 144, 192 164 Z" fill="#f07c2e" />
      <path d="M194 160 L206 134" stroke="#101318" strokeWidth="2" strokeLinecap="round" />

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

export default SignalEmblem;
