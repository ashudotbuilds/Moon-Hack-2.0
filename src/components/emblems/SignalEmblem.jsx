import { useId } from "react";

export function SignalEmblem({ className = "w-full h-full" }) {
  const uid = useId();
  const clipId = `signal-emblem-tondo-${uid.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 240"
      className={className}
      role="img"
      aria-label="Signal and AI telemetry wave emblem"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="120" cy="120" r="89" />
        </clipPath>
      </defs>

      {/* Solid Obsidian poster background */}
      <rect width="240" height="240" fill="#101318" />

      {/* Broken circular ring frame */}
      <g fill="none" strokeLinecap="butt">
        <path
          d="M 23.87 92.44 A 100 100 0 0 1 215.11 89.10"
          stroke="#f2ede4"
          strokeWidth="2.6"
        />
        <path
          d="M 219.45 109.55 A 100 100 0 0 1 213.36 155.84"
          stroke="#f2ede4"
          strokeWidth="2.6"
        />
        <path
          d="M 155.84 213.36 A 100 100 0 0 1 22.19 140.79"
          stroke="#f2ede4"
          strokeWidth="2.6"
        />

        {/* Secondary inner broken orbital arcs */}
        <path
          d="M 35.06 78.57 A 94.5 94.5 0 0 1 100.35 27.56"
          stroke="#38d9f5"
          strokeWidth="1.4"
        />
        <path
          d="M 185.64 52.02 A 94.5 94.5 0 0 1 213.06 136.41"
          stroke="#38d9f5"
          strokeWidth="1.4"
        />
        <path
          d="M 81.56 206.33 A 94.5 94.5 0 0 1 35.06 161.43"
          stroke="#f07c2e"
          strokeWidth="1.6"
        />
      </g>

      {/* Interior tondo artwork */}
      <g clipPath={`url(#${clipId})`}>
        {/* Bold Signal-Orange eclipse circle */}
        <circle cx="147" cy="83" r="41" fill="#f07c2e" />
        {/* Unclipped Obsidian lunar bite (crisp silhouette, zero edge sliver) */}
        <circle cx="171" cy="60" r="21" fill="#101318" />

        {/* Clean celestial signal pips in open Obsidian sky */}
        <circle cx="48" cy="68" r="1.9" fill="#f2ede4" />
        <circle cx="195" cy="96" r="1.7" fill="#f2ede4" />

        {/* Layer 1: Distant deep-teal horizon swell */}
        <path
          d="M 88 164 C 118 144, 152 128, 218 118 L 218 222 L 76 222 Z"
          fill="#154657"
        />
        <path
          d="M 122 146 C 154 132, 186 123, 216 118"
          fill="none"
          stroke="#38d9f5"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Layer 2: Obsidian cutout separating main wave from eclipse */}
        <path
          d="M 16 190 C 18 134, 34 74, 76 52 C 104 37, 134 48, 143 72 C 148 86, 139 106, 123 108 C 110 110, 102 99, 95 95 C 76 87, 62 114, 78 144 C 96 174, 152 172, 222 146 L 222 224 L 16 224 Z"
          fill="#101318"
        />

        {/* Layer 3: Hero great wave deep-teal woodblock foundation */}
        <path
          d="M 20 192 C 22 134, 38 76, 78 54 C 105 40, 132 50, 140 73 C 145 87, 135 103, 122 102 C 109 101, 101 91, 92 89 C 73 85, 61 112, 76 144 C 94 176, 152 176, 222 150 L 222 224 L 20 224 Z"
          fill="#154657"
        />

        {/* Hero wave outer sweeping Cyan ribbon */}
        <path
          d="M 24 178 C 29 126, 44 77, 80 58 C 103 46, 126 54, 135 73 C 139 82, 136 92, 129 96 C 130 85, 123 76, 111 72 C 94 66, 75 76, 64 96 C 49 123, 40 154, 33 188 Z"
          fill="#38d9f5"
        />

        {/* Hero wave inner Cyan belly swell wrapping into trough */}
        <path
          d="M 38 198 C 43 154, 52 112, 70 90 C 83 75, 100 73, 112 81 C 96 79, 81 86, 72 103 C 59 128, 66 160, 95 175 C 127 192, 174 182, 222 158 L 222 174 C 168 198, 115 206, 77 187 C 57 177, 48 193, 44 210 Z"
          fill="#38d9f5"
        />

        {/* Tapered Bright Cream telemetry flow ribs inside wave */}
        <path
          d="M 31 172 C 37 126, 51 85, 80 67 C 98 56, 116 60, 126 72 C 115 62, 99 60, 82 71 C 55 88, 41 130, 35 176 Z"
          fill="#f2ede4"
        />
        <path
          d="M 46 186 C 51 148, 60 115, 76 95 C 84 85, 93 81, 101 82 C 92 84, 83 90, 77 100 C 63 121, 54 151, 50 189 Z"
          fill="#f2ede4"
        />
        <path
          d="M 54 148 C 58 172, 76 188, 108 192 C 138 196, 170 186, 198 170 C 166 184, 136 190, 108 186 C 78 182, 62 168, 54 148 Z"
          fill="#f2ede4"
        />

        {/* Carved Obsidian woodblock channel */}
        <path
          d="M 28 184 C 35 140, 49 95, 80 76 C 92 69, 105 69, 115 75 C 104 71, 93 72, 82 79 C 53 98, 39 142, 33 189 Z"
          fill="#101318"
        />

        {/* Layer 4: Sculpted hero wave crest and five curling sickle claws */}
        <path
          d="M 28 148 C 31 104, 44 65, 73 49 C 100 34, 129 42, 143 63 C 149 74, 148 87, 140 98 C 140 87, 137 78, 129 72 C 134 84, 131 97, 122 106 C 122 93, 118 83, 109 77 C 114 89, 110 101, 101 109 C 102 96, 97 86, 89 81 C 92 91, 88 101, 80 107 C 81 95, 77 86, 72 80 C 58 89, 46 113, 35 144 L 28 148 Z"
          fill="#f2ede4"
        />

        {/* Tapered Obsidian woodblock ink-cuts inside the cream crest */}
        <path
          d="M 48 84 C 65 58, 93 46, 120 53 C 131 56, 138 64, 142 74 C 136 65, 127 59, 117 56 C 93 49, 68 61, 52 86 Z"
          fill="#101318"
        />
        <path
          d="M 63 75 C 81 57, 107 56, 127 69 C 132 73, 135 78, 136 84 C 133 78, 128 74, 122 71 C 105 61, 82 62, 66 77 Z"
          fill="#101318"
        />
        <path
          d="M 82 73 C 97 68, 113 71, 123 81 C 126 85, 127 89, 127 93 C 124 88, 121 84, 117 81 C 107 74, 94 72, 82 75 Z"
          fill="#101318"
        />

        {/* Rear left foam shoulder plume tucked smoothly along wave flank */}
        <path
          d="M 34 118 C 30 104, 32 90, 39 80 C 39 88, 42 93, 47 94 C 46 84, 49 74, 56 66 C 55 74, 58 78, 63 78 L 46 112 Z"
          fill="#f2ede4"
        />

        {/* Quantized signal spray droplets arcing off the crest */}
        <circle cx="151" cy="106" r="2.6" fill="#f2ede4" />
        <circle cx="141" cy="117" r="2.0" fill="#38d9f5" />
        <circle cx="129" cy="123" r="1.5" fill="#f2ede4" />
        <rect
          x="156"
          y="94"
          width="3.4"
          height="3.4"
          transform="rotate(45 157.7 95.7)"
          fill="#f2ede4"
        />
        <circle cx="101" cy="36" r="2.1" fill="#f2ede4" />
        <circle cx="115" cy="33" r="1.5" fill="#38d9f5" />
        <circle cx="65" cy="44" r="1.8" fill="#f2ede4" />

        {/* Layer 5: Curved Obsidian cutout isolating foreground counter-wave */}
        <path
          d="M 24 214 C 68 196, 108 180, 140 156 C 154 146, 161 134, 168 122 C 172 128, 179 134, 189 135 C 200 136, 210 134, 220 132 L 220 224 L 24 224 Z"
          fill="#101318"
        />

        {/* Layer 6: Foreground counter-wave */}
        <path
          d="M 28 216 C 72 198, 112 182, 144 158 C 157 148, 164 137, 169 128 C 176 136, 186 139, 196 139 C 205 139, 213 137, 220 136 L 220 224 L 28 224 Z"
          fill="#154657"
        />
        <path
          d="M 52 218 C 96 198, 134 182, 158 158 C 167 149, 174 144, 184 143 C 196 143, 208 146, 220 144 L 220 176 C 182 178, 144 190, 96 218 Z"
          fill="#38d9f5"
        />
        {/* Fluid cream curling crest hooking back left */}
        <path
          d="M 108 187 C 135 169, 154 149, 167 126 C 170 135, 168 145, 161 154 C 172 143, 179 139, 187 138 C 182 147, 175 155, 164 163 C 145 176, 126 183, 108 187 Z"
          fill="#f2ede4"
        />

        {/* Grounding base wave ribbon */}
        <path
          d="M 58 220 C 110 194, 164 180, 222 184 L 222 224 L 58 224 Z"
          fill="#101318"
        />
        <path
          d="M 74 220 C 122 197, 168 186, 220 190 C 170 190, 125 201, 82 220 Z"
          fill="#f2ede4"
        />
        <path
          d="M 98 220 C 138 203, 176 196, 218 200 C 178 200, 142 208, 108 220 Z"
          fill="#38d9f5"
        />
      </g>

      {/* Crisp Signal-Orange hanko stamp seal ("AI") in bottom-right */}
      <rect x="175.5" y="175.5" width="37" height="37" rx="3" fill="#101318" />
      <rect x="179" y="179" width="30" height="30" rx="2" fill="#f07c2e" />
      <rect
        x="181.6"
        y="181.6"
        width="24.8"
        height="24.8"
        rx="0.8"
        fill="none"
        stroke="#101318"
        strokeWidth="1.15"
      />
      {/* Geometric vector "AI" glyphs (zero font dependency) */}
      <g fill="#101318">
        <path
          fillRule="evenodd"
          d="M 189.2 187.5 H 191.6 L 195.4 200.5 H 192.9 L 192.1 197.6 H 188.7 L 187.9 200.5 H 185.4 Z M 190.4 190.7 L 189.2 195.5 H 191.6 Z"
        />
        <path d="M 197.8 187.5 H 202.6 V 189.6 H 201.3 V 198.4 H 202.6 V 200.5 H 197.8 V 198.4 H 199.1 V 189.6 H 197.8 Z" />
      </g>
    </svg>
  );
}

export default SignalEmblem;
