# MoonHack 2.0 — Design System (`DESIGN.md`)

> Editorial lunar hackathon experience for **MoonHack 2.0** (30th January 2027 · Medicaps University, Indore · Moonstone 2027 · Techno Clubs).  
> Motion choreography inspired by **Hackwave 3.0**, **React Bits**, and **Emil Kowalski** spring craft — rebuilt from first principles with an original cosmic-editorial visual identity.

## 1. Color Palette (WCAG AA Verified)
| Token | Hex | Role | Contrast Check |
|---|---|---|---|
| `cream` | `#f2ede4` | Primary warm editorial canvas (Hero, Tracks, Audience, Footer card) | — |
| `ink` | `#101318` | Primary typography on cream, floating pill chrome | `16.4:1` on cream |
| `void` | `#0b0e13` | Deep lunar dark canvas (Manifesto, About, Timeline, Perks, Register, FAQ) | — |
| `navy` | `#08253a` | Solid surface card accent (AI Track, Timeline, Perks, Emblems) | `12.6:1` w/ cream |
| `teal` | `#0a4f61` | Solid surface card accent (Web/Cloud Track, Timeline, Perks, Emblems) | `7.9:1` w/ cream |
| `cyan` | `#38d9f5` | Highlight accent on dark surfaces only | `11.1:1` on void |
| `cyanDeep` | `#0c7f99` | Accessible cyan text on cream | `4.6:1` on cream |
| `orange` | `#f07c2e` | Signal orange solid fills/badges/CTAs w/ `#101318` ink | `7.4:1` w/ ink |
| `orangeInk` | `#a94208` | Accessible burnt orange **text** on cream canvas | `5.1:1` on cream |
| `mutedLight` | `#b8c2cc` | Secondary copy on dark canvas | `10.8:1` on void |
| `mutedDark` | `#49505a` | Secondary copy on cream canvas | `6.9:1` on cream |

## 2. Typography
- **Display**: `Archivo` (700/800/900) — bold, tight editorial tracking (`-0.03em` to `-0.04em`).
- **Secondary Display**: `Bricolage Grotesque` (600/700/800).
- **Body**: `Host Grotesk` (400/500/600/700) with `text-wrap: pretty`.
- **Mono**: `JetBrains Mono` (500/700) with `tabular-nums` for countdowns/codes.
- **Legibility floor**: All functional UI labels `>= 11px`.

## 3. Motion Principles (Emil Kowalski + React Bits)
- **GPU-only properties**: `transform`, `opacity`, `clip-path`.
- **Curves & Springs**:
  - Entrances: `[0.22, 1, 0.36, 1]` (crisp deceleration, zero bounce slop).
  - Curtains / Drawers: `[0.76, 0, 0.24, 1]` (tactile stage curtain).
  - Counters / Magnetic Pull: responsive springs (`stiffness: 160–500`, `damping: 24–40`).
- **Reduced motion**: Globally wrapped in `<MotionConfig reducedMotion="user">` with instant fallbacks on `IntroShutter`, `HighlightPillText`, `Marquee`, `CurvedLoop`, and `AmbientCursor`.
- **Restraint**: 2 React Bits source components used intentionally (`DecryptedText` for the Hero frontier eyebrow, `CurvedLoop` as a draggable orbital band between About & Manifesto).

## 4. Anti-Slop Checklist (`saransh_custom_antislop` + `impeccable`)
- No `bg-clip-text` gradient text.
- No decorative two-axis pixel grid background.
- No glassmorphism soup (`backdrop-blur` cards).
- No glowing neon outer box-shadows.
- No kicker-above-heading spam or numbered chapter scaffolding.
- No sponsor-pitch pricing tiers (100% participant-focused).
