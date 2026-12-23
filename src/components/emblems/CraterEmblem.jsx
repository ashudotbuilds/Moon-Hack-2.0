import { useId } from "react";

export function CraterEmblem({ className = "w-full h-full" }) {
  const uid = useId().replace(/:/g, "");
  const horizonClipId = `crater-horizon-${uid}`;
  const groundClipId = `crater-ground-${uid}`;

  return (
    <svg
      viewBox="0 0 240 240"
      width="240"
      height="240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="MoonHack 2.0 emblem 02 — rising moon behind lunar ridges and stepped crater terraces"
      className={className}
    >
      <defs>
        <clipPath id={horizonClipId}>
          <rect x="0" y="0" width="240" height="151.5" />
        </clipPath>
        <clipPath id={groundClipId}>
          <rect x="0" y="153.25" width="240" height="86.75" />
        </clipPath>
      </defs>

      {/* Solid Deep Teal poster field */}
      <rect width="240" height="240" fill="#0a4f61" />

      {/* Two clean geometric spark stars */}
      <path
        d="M40 28 Q42.2 40.8 55 43 Q42.2 45.2 40 58 Q37.8 45.2 25 43 Q37.8 40.8 40 28 Z"
        fill="#f2ede4"
      />
      <path
        d="M198 44 Q199.6 52.4 208 54 Q199.6 55.6 198 64 Q196.4 55.6 188 54 Q196.4 52.4 198 44 Z"
        fill="#38d9f5"
      />

      {/* Rising moon sun-disk & layered dark obsidian lunar mountain ridges */}
      <g clipPath={`url(#${horizonClipId})`}>
        {/* Bold cream rising moon disk */}
        <circle cx="120" cy="112" r="66" fill="#f2ede4" />

        {/* Far layered obsidian lunar massif */}
        <polygon
          points="-2,136 24,108 46,120 71,86 95,118 120,136 141,118 169,81 197,112 218,95 242,126 242,152 -2,152"
          fill="#0b0e13"
        />

        {/* Carved deep-teal shadow planes inset cleanly inside the dark obsidian silhouettes */}
        <polygon points="22,113 20,139 -2,145 -2,140" fill="#0a4f61" />
        <polygon points="70,90 64,129 44,136 52,116" fill="#0a4f61" />
        <polygon points="170,85 180,127 197,132 190,111" fill="#0a4f61" />
        <polygon points="219,99 224,132 242,138 242,130" fill="#0a4f61" />

        {/* Razor-sharp carved teal atmospheric break separating far and mid ridges */}
        <polygon
          points="-2,132 38,113 78,135 110,152 103,152 74,137 38,118 -2,137"
          fill="#0a4f61"
        />
        <polygon
          points="242,126 204,111 164,135 130,152 137,152 168,137 204,116 242,131"
          fill="#0a4f61"
        />

        {/* Mid foreground obsidian mountain flanks framing the glowing moon pass */}
        <polygon
          points="-2,136 38,117 75,137 104,152 -2,152"
          fill="#0b0e13"
        />
        <polygon
          points="242,130 204,115 166,137 136,152 242,152"
          fill="#0b0e13"
        />

        {/* Tapered woodblock cream sunlit ridge facets meeting each peak apex sharply */}
        <polygon points="38,117 75,137 104,152 92,152 69,140" fill="#f2ede4" />
        <polygon points="204,115 166,137 136,152 148,152 172,140" fill="#f2ede4" />

        {/* Subtle deep-teal carved anchor planes inside foreground flanks */}
        <polygon points="38,122 56,152 22,152" fill="#0a4f61" />
        <polygon points="204,120 220,152 184,152" fill="#0a4f61" />
      </g>

      {/* Subtle crisp cyan horizon highlight line */}
      <rect x="0" y="151.5" width="240" height="1.75" fill="#38d9f5" />

      {/* Full-bleed stylized stepped crater terraces (curved foreshortened basin) */}
      <g clipPath={`url(#${groundClipId})`}>
        {/* Solid obsidian lunar plateau / outer crater rim */}
        <rect x="0" y="153.25" width="240" height="86.75" fill="#0b0e13" />

        {/* Tapered cream rim highlight lip behind Terrace 1 */}
        <ellipse cx="118" cy="180.5" rx="122" ry="49" fill="#f2ede4" />
        {/* Terrace 1 — Deep Teal outer cliff drop */}
        <ellipse cx="118" cy="177.2" rx="122" ry="48.2" fill="#0a4f61" />

        {/* Terrace 2 — Obsidian wide stepped bench */}
        <ellipse cx="118" cy="174.5" rx="99" ry="38.5" fill="#0b0e13" />

        {/* Tapered cream sunlit step ledge behind Terrace 3 */}
        <ellipse cx="118" cy="174.8" rx="80" ry="30.2" fill="#f2ede4" />
        {/* Terrace 3 — Deep Teal inner amphitheater wall */}
        <ellipse cx="118" cy="172" rx="80" ry="29.5" fill="#0a4f61" />

        {/* Terrace 4 — Obsidian lower crater shelf */}
        <ellipse cx="118" cy="169.8" rx="59" ry="21.2" fill="#0b0e13" />

        {/* Tapered cream sunlit step ledge behind central floor */}
        <ellipse cx="118" cy="170.2" rx="39" ry="13.5" fill="#f2ede4" />
        {/* Terrace 5 — Deepest central teal crater floor pool */}
        <ellipse cx="118" cy="168.1" rx="39" ry="12.8" fill="#0a4f61" />

        {/* Small obsidian shadow strata cut along far-left & far-right rim shelves */}
        <rect x="0" y="153.25" width="240" height="4.5" fill="#0b0e13" />

        {/* Crisp central lunar rebound peak rising out of the crater floor */}
        <polygon points="105,172.5 118,159 131,172.5" fill="#0b0e13" />
        <polygon points="118,159 124,172.5 118,172.5" fill="#f2ede4" />
      </g>

      {/* Bottom-right signal-orange square hanko seal with "02" */}
      <rect x="204" y="204" width="26" height="26" fill="#0b0e13" />
      <rect x="206" y="206" width="22" height="22" fill="#f07c2e" />
      <text
        x="217"
        y="220.9"
        textAnchor="middle"
        fill="#0b0e13"
        fontFamily="'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize="11"
        fontWeight="700"
        letterSpacing="0.4"
      >
        02
      </text>
    </svg>
  );
}

export default CraterEmblem;
