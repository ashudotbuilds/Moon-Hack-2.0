import React from "react";

export function StarEmblem({ className = "w-full h-full" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 240"
      className={className}
      role="img"
      aria-label="MoonHack 2.0 origami star emblem"
    >
      {/* Solid Deep Navy poster background */}
      <rect width="240" height="240" fill="#08253a" />

      {/* Hand-drawn style secondary echo arcs (flat slate) */}
      <g fill="none" stroke="#7aa6ba" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 60.4 89.6 C 69.2 69.4, 88.2 55.6, 111.2 53.0"
          strokeWidth="1.5"
        />
        <path
          d="M 196.4 95.8 C 204.2 117.4, 202.8 143.6, 190.2 164.2"
          strokeWidth="1.5"
        />
      </g>

      {/* Hand-drawn style broken primary orbital ring (flat cream) */}
      <g fill="none" stroke="#f2ede4" strokeLinecap="round" strokeLinejoin="round">
        {/* Upper-left to top arc — stops cleanly before the nose pierces out */}
        <path
          d="M 49.4 97.6 C 56.2 76.2, 72.4 58.6, 94.8 49.8 C 114.2 42.6, 136.4 44.4, 152.4 53.6"
          strokeWidth="2.8"
        />
        {/* Upper-right to lower-right arc */}
        <path
          d="M 186.0 87.2 C 194.8 104.2, 197.4 124.2, 192.2 142.4 C 187.4 160.2, 176.8 173.4, 161.4 181.8"
          strokeWidth="2.8"
        />
        {/* Bottom to left arc */}
        <path
          d="M 117.2 194.6 C 95.6 196.4, 74.8 187.8, 61.2 171.6 C 50.8 159.2, 46.2 143.8, 46.4 127.6"
          strokeWidth="2.8"
        />
      </g>

      {/* Small orbital registration tick & moon node */}
      <line
        x1="156.2"
        y1="44.8"
        x2="152.2"
        y2="52.0"
        stroke="#7aa6ba"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle
        cx="72.4"
        cy="181.2"
        r="5.2"
        fill="#08253a"
      />
      <circle
        cx="72.4"
        cy="181.2"
        r="3.2"
        fill="#f2ede4"
      />

      {/* Minimal 4-point celestial star glints */}
      <path
        d="M 88 29 L 89.6 34.4 L 95 36 L 89.6 37.6 L 88 43 L 86.4 37.6 L 81 36 L 86.4 34.4 Z"
        fill="#f2ede4"
      />
      <path
        d="M 200 72 L 201.1 75.9 L 205 77 L 201.1 78.1 L 200 82 L 198.9 78.1 L 195 77 L 198.9 75.9 Z"
        fill="#7aa6ba"
      />

      {/* Faceted origami paper-plane / lunar lander star (12 crisp non-overlapping folds) */}
      <g
        transform="translate(122 119) rotate(45) scale(0.93)"
        stroke="#08253a"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        {/* Left outer wing — sunlit cream */}
        <polygon points="0,-86 -62,12 -16,-2" fill="#f2ede4" />
        {/* Left trailing wing bevel — deep slate fold */}
        <polygon points="-62,12 -24,22 -16,-2" fill="#4b7a94" />
        {/* Left inner valley — mid slate */}
        <polygon points="0,-86 -16,-2 0,2" fill="#7aa6ba" />
        {/* Left aft saddle — bold cream quad */}
        <polygon points="-16,-2 -24,22 -11,34 0,2" fill="#f2ede4" />
        {/* Left lander fin / tail wing — mid slate */}
        <polygon points="-24,22 -40,62 -11,34" fill="#7aa6ba" />
        {/* Left center aft keel — mid slate */}
        <polygon points="0,2 -11,34 0,50" fill="#7aa6ba" />

        {/* Right inner valley — sunlit cream catchlight */}
        <polygon points="0,-86 0,2 16,-2" fill="#f2ede4" />
        {/* Right outer wing — mid slate */}
        <polygon points="0,-86 16,-2 62,12" fill="#7aa6ba" />
        {/* Right trailing wing bevel — deep slate shadow */}
        <polygon points="62,12 16,-2 24,22" fill="#4b7a94" />
        {/* Right aft saddle — bold mid slate quad */}
        <polygon points="16,-2 0,2 11,34 24,22" fill="#7aa6ba" />
        {/* Right lander fin / tail wing — crisp cream */}
        <polygon points="24,22 11,34 40,62" fill="#f2ede4" />
        {/* Right center aft keel — deep slate shadow */}
        <polygon points="0,2 0,50 11,34" fill="#4b7a94" />
      </g>

      {/* Two minimal horizontal cloud / signal bars with clean navy knock-outs */}
      <rect x="20" y="62" width="60" height="12" rx="6" fill="#08253a" />
      <rect x="22" y="64" width="56" height="8" rx="4" fill="#f2ede4" />

      <rect x="174" y="126" width="44" height="12" rx="6" fill="#08253a" />
      <rect x="176" y="128" width="40" height="8" rx="4" fill="#7aa6ba" />

      {/* Signal-orange corner seal reading "27" */}
      <rect x="186" y="186" width="34" height="34" rx="5" fill="#f07c2e" />
      <text
        x="203"
        y="204"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#08253a"
        fontFamily="'Archivo', 'JetBrains Mono', sans-serif"
        fontSize="17"
        fontWeight="700"
        letterSpacing="-0.04em"
      >
        27
      </text>
    </svg>
  );
}

export default StarEmblem;
