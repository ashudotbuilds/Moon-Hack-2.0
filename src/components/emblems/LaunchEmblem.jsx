export function LaunchEmblem({ className = "w-full h-full" }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="MoonHack 2.0 orbital launch emblem — JAN"
    >
      {/* Solid Signal Orange poster canvas */}
      <rect width="240" height="240" fill="#f07c2e" />

      {/* Minimal sky coordinates (restrained, crisp flat geometry) */}
      <path
        d="M192 26 L194.2 31.8 L200 34 L194.2 36.2 L192 42 L189.8 36.2 L184 34 L189.8 31.8 Z"
        fill="#f2ede4"
      />
      <circle cx="58" cy="48" r="2.6" fill="#f2ede4" />

      {/* Back half of orbital ring (passes behind the rising moon) */}
      <g transform="rotate(-22 120 102)">
        <path
          d="M22 102 A98 20 0 0 1 218 102"
          stroke="#101318"
          strokeWidth="3.85"
          strokeLinecap="round"
        />
      </g>

      {/* Bright cream rising moon disk */}
      <circle cx="120" cy="112" r="62" fill="#f2ede4" />

      {/* Segmented horizontal Signal Orange poster cuts across lower moon */}
      <g fill="#f07c2e">
        <rect x="52" y="122" width="136" height="3" />
        <rect x="52" y="133" width="136" height="4" />
        <rect x="52" y="144" width="136" height="5" />
        <rect x="52" y="156" width="136" height="6" />
        {/* Horizon base crop */}
        <rect x="0" y="170" width="240" height="70" />
      </g>

      {/* Hero Obsidian Launch Tower / Gantry (left, crisp X-truss bays) */}
      <g>
        {/* Lightning arrestor mast & telemetry bar */}
        <path d="M87.2 38 L88.8 38 L89.5 62 L86.5 62 Z" fill="#101318" />
        <rect x="82.5" y="48" width="11" height="2.4" rx="1.2" fill="#101318" />

        {/* Tower crown deck */}
        <rect x="76" y="61" width="24" height="5.5" rx="1" fill="#101318" />

        {/* Outer steel columns */}
        <rect x="80" y="66" width="3.5" height="101" fill="#101318" />
        <rect x="92.5" y="66" width="3.5" height="101" fill="#101318" />

        {/* Open diagonal truss bracing */}
        <path
          d="M82 67 L94 86 M94 67 L82 86
             M82 87 L94 106 M94 87 L82 106
             M82 107 L94 126 M94 107 L82 126
             M82 127 L94 146 M94 127 L82 146
             M82 147 L94 166 M94 147 L82 166"
          stroke="#101318"
          strokeWidth="2.4"
          strokeLinecap="square"
        />

        {/* Horizontal bay crossbars */}
        <rect x="81" y="85.5" width="14" height="2.4" fill="#101318" />
        <rect x="81" y="105.5" width="14" height="2.4" fill="#101318" />
        <rect x="81" y="125.5" width="14" height="2.4" fill="#101318" />
        <rect x="81" y="145.5" width="14" height="2.4" fill="#101318" />

        {/* Retracting umbilical / service swing arms toward rocket */}
        <rect x="96" y="72" width="23" height="4" fill="#101318" />
        <rect x="117" y="69.5" width="2.8" height="9" rx="0.8" fill="#101318" />
        <path d="M96 86 L109 76" stroke="#101318" strokeWidth="2.4" />

        <rect x="96" y="96" width="22" height="4.2" fill="#101318" />
        <path d="M96 111 L109 100" stroke="#101318" strokeWidth="2.4" />

        {/* Heavy launch pad tower footing */}
        <rect x="74" y="164" width="28" height="6.5" rx="1" fill="#101318" />
      </g>

      {/* Stylized Ascending Orbital Rocket (breaks dramatically above moon dome) */}
      <g>
        {/* Aerodynamic nosecone & main booster body */}
        <path
          d="M135 18
             C143.5 31 146 43 146 57
             L146 136
             L124 136
             L124 57
             C124 43 126.5 31 135 18 Z"
          fill="#101318"
        />

        {/* Upper payload capsule viewport (high contrast cream against sky) */}
        <rect x="132.5" y="40" width="5" height="9.5" rx="2.5" fill="#f2ede4" />

        {/* Clean Signal Orange stage separation seams */}
        <rect x="124" y="62" width="22" height="2.8" fill="#f07c2e" />
        <rect x="124" y="96" width="22" height="2.8" fill="#f07c2e" />

        {/* Swept delta fins */}
        <path d="M124 106 L110 132 L110 141 L124 134 Z" fill="#101318" />
        <path d="M146 106 L160 132 L160 141 L146 134 Z" fill="#101318" />

        {/* Crisp center dorsal fin notch */}
        <rect x="133.5" y="109" width="3" height="27" rx="1" fill="#f07c2e" />

        {/* Engine bell nozzle */}
        <path d="M128 136 L142 136 L145.5 144.5 L124.5 144.5 Z" fill="#101318" />

        {/* Graphic flat exhaust spear & pad base */}
        <path d="M128 146.5 L142 146.5 L135 167 Z" fill="#101318" />
        <path d="M132 146.5 L138 146.5 L135 160 Z" fill="#f2ede4" />

        {/* Flame deflector launch deck shoulders */}
        <path d="M111 170 L116 164.5 L129 164.5 L126 170 Z" fill="#101318" />
        <path d="M159 170 L154 164.5 L141 164.5 L144 170 Z" fill="#101318" />
      </g>

      {/* Front half of orbital ring: knockout halo stops clear of endpoints for seamless joins */}
      <g transform="rotate(-22 120 102)">
        <path
          d="M41.5 114 A98 20 0 0 0 198.6 113.9"
          stroke="#f07c2e"
          strokeWidth="8.5"
          strokeLinecap="butt"
        />
        <path
          d="M22 102 A98 20 0 0 0 218 102"
          stroke="#101318"
          strokeWidth="3.85"
          strokeLinecap="round"
        />
        {/* Orbiting satellite node */}
        <circle
          cx="208"
          cy="110.5"
          r="5.5"
          fill="#f2ede4"
          stroke="#101318"
          strokeWidth="3"
        />
      </g>

      {/* Full horizon anchor line */}
      <rect x="20" y="169" width="200" height="4.5" rx="2.25" fill="#101318" />
      <rect x="129.5" y="169" width="11" height="4.5" fill="#f2ede4" />

      {/* Clean horizontal ripple reflections beneath horizon */}
      <rect x="36" y="179" width="76" height="4" rx="2" fill="#101318" />
      <rect x="118" y="179" width="34" height="4" rx="2" fill="#f2ede4" />
      <rect x="158" y="179" width="46" height="4" rx="2" fill="#101318" />

      <rect x="54" y="187.5" width="46" height="3.5" rx="1.75" fill="#101318" />
      <rect x="106" y="187.5" width="58" height="3.5" rx="1.75" fill="#f2ede4" />
      <rect x="170" y="187.5" width="20" height="3.5" rx="1.75" fill="#101318" />

      <rect x="70" y="195.5" width="48" height="3" rx="1.5" fill="#101318" />
      <rect x="124" y="195.5" width="24" height="3" rx="1.5" fill="#f2ede4" />
      <rect x="154" y="195.5" width="20" height="3" rx="1.5" fill="#101318" />

      <rect x="104" y="203" width="56" height="2.8" rx="1.4" fill="#f2ede4" />

      <rect x="86" y="210" width="40" height="2.5" rx="1.25" fill="#101318" />
      <rect x="132" y="210" width="18" height="2.5" rx="1.25" fill="#f2ede4" />

      <rect x="112" y="216.5" width="40" height="2.2" rx="1.1" fill="#101318" />
      <rect x="126" y="222.5" width="16" height="2" rx="1" fill="#f2ede4" />

      {/* Minimal cream corner seal stamp reading "JAN" in bold vertical mono */}
      <g>
        <rect x="18" y="18" width="22" height="54" rx="2" fill="#f2ede4" />
        <text
          x="29"
          y="34"
          textAnchor="middle"
          fill="#101318"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        >
          J
        </text>
        <text
          x="29"
          y="50"
          textAnchor="middle"
          fill="#101318"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        >
          A
        </text>
        <text
          x="29"
          y="66"
          textAnchor="middle"
          fill="#101318"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        >
          N
        </text>
      </g>
    </svg>
  );
}

export default LaunchEmblem;
