# MoonHack 2.0 — Mobile UI Redesign, Microinteractions & Anti-Lag Report

> **Project**: MoonHack 2.0 (`Moonstone 2027 · Techno Clubs · Medicaps University, Indore`)  
> **Scope**: Mobile-first redesign & microinteraction overhaul, full-site anti-lag & snapping root-cause fixes, WebP image pipeline, Vite code-splitting, and multi-pass screenshot verification (`320×640`, `390×844`, `1440×900`).  
> **Content Integrity**: 100% of factual copy, dates, fee (`₹500 per team`), team rules (`3–4 members · at least 1 girl per team`), registration URL, tracks, timeline milestones, FAQs, contacts, and organisers preserved verbatim (only converted photo file extensions updated to `.webp`).

---

## 1. Executive Benchmarks (Before vs. After)

| Metric | Before | After | Delta |
| --- | ---: | ---: | ---: |
| **Replaced/removed image assets** (24 files + unreferenced `moon-clean.png`) | 19,596,306 B (18.69 MB) | 1,092,666 B (1.04 MB) | **-94.4% (-17.65 MB)** |
| **Total `public/` directory** *(includes 7 custom icons added concurrently)* | 20,489,236 B (20.49 MB) | 2,140,017 B (2.14 MB) | **-89.6% (-18.35 MB)** |
| **Initial app JS chunk (`index-*.js`)** | 1,357.76 kB (gzip 410.68 kB) | **457.82 kB (gzip 143.61 kB)** | **-66.3% (-899.94 kB)** |
| **Lazy-loaded route/modal chunks** | 0 (all eager) | `OrganisersPage` 47.16 kB, `OrganiserDetailModal` 43.81 kB, `NotFoundPage` 14.78 kB | On-demand only |
| **Cached vendor chunks** | 0 (monolith) | `gsap` 123.11 kB, `framer-motion` 136.23 kB, `three` 575.52 kB | Cached independently |
| **Production build time** | 17.94 s | **12.98 s** | **-27.6%** |
| **Mobile horizontal overflow (`320px` & `390px`)** | Unverified | **0 px** (`scrollWidth <= innerWidth`) | Verified on `/` & `#/organisers` |
| **Impeccable mechanical detector (`src/`)** | — | **`[]` (0 findings)** | Clean pass |

---

## 2. Mobile Web UI Inspiration & Measured Takeaways

Agent A inspected 3 live mobile references at `390×844` (2× DPR, mobile touch UA):
- **`https://reactbits.dev`** (developer component lab) — saved reference screenshot: [reactbits-mobile-390x844.png](file:///C:/Users/ashut/.t3/userdata/providers/antigravity/ac0a3dfd6dddb20962cecff6ee5fe65e19d3923be20e52c5ab52ff877f7e4c32/antigravity-acp/brain/cb459592-8530-42b4-9436-c9c159946b36/inspiration/reactbits-mobile-390x844.png)
- **`https://stripesessions.com/`** (conference/event benchmark) — saved reference screenshot: [stripe-sessions-mobile-390x844.png](file:///C:/Users/ashut/.t3/userdata/providers/antigravity/ac0a3dfd6dddb20962cecff6ee5fe65e19d3923be20e52c5ab52ff877f7e4c32/antigravity-acp/brain/cb459592-8530-42b4-9436-c9c159946b36/inspiration/stripe-sessions-mobile-390x844.png)
- **`https://linear.app/mobile`** (dark-mode craft benchmark)
- *(Skipped `https://vercel.com/ship`: hung >90s twice in headless Chromium.)*

### Key Measured Patterns Adopted
| Pattern | Measured Source | How We Applied It in MoonHack 2.0 |
| --- | --- | --- |
| **≥ 44×44px thumb hit targets** | Linear (`64×64px` hit box), improving on React Bits (`36px`) & Stripe (`40px`) | All mobile CTAs, nav `Menu` pill, `MobileBottomDock` controls, and rule checkboxes are `44–48px` tall |
| **Full-width stacked hero CTAs** | React Bits (`358×48px` primary + secondary, `10px` gap) | Full-width `48px` `Register Your Team` + bordered `Explore 4 Tracks` on `< sm` |
| **Compact 2-col event metadata strip** | Stripe Sessions (`date` \| `venue` directly in hero) | 2×2 Swiss bento ledger (`Date & Sprint`, `Venue`, `Squad & Entry`, `Kickoff Countdown`) visible above the `844px` fold |
| **Snappy press detents** | React Bits (`cubic-bezier(0.23, 1, 0.32, 1)`, `120–150ms`) | Explicit `transition-[transform,...]` + `active:scale-[0.97]`, all `:hover` gated behind `@media (hover: hover) and (pointer: fine)` |
| **Tight display / relaxed body scale** | Linear (`1.125×`), React Bits (`1.06×` H1 / `1.55×` body) | `Archivo` tight display (`0.86–1.04×`, `-0.03em` to `-0.04em`), `Host Grotesk` `15–16px` body at `1.5–1.6×` leading |
| **Mobile conversion reach** | Improved over top-only nav | Added thumb-zone `MobileBottomDock` (`md:hidden`) that reveals after `320px` scroll and auto-hides over drawer, modal, `#register`, and `footer` |

---

## 3. All 12 Anti-Lag & Abrupt-Snapping Root-Cause Fixes

1. **Zero scroll-tick React re-renders (`src/components/Hero.jsx`)**: Replaced `setEclipseProgress` state inside `ScrollTrigger.onUpdate` with `eclipseProgressRef` passed directly into `LunarReliefCanvas`.
2. **Single-build `SplitText` entrance (`src/components/Hero.jsx`)**: Built `SplitText` and its paused GSAP entrance timeline once in `useLayoutEffect`, eliminating the mid-curtain DOM teardown/re-split snap when `IntroShutter` parted.
3. **`IntroShutter` repeat-visit skip & faster hold (`src/components/motion/IntroShutter.jsx`)**: Added `sessionStorage` (`mh2_intro_seen`) instant skip on repeat loads, shortened first-visit hold to `1.55s`, added an accessible `Skip` pill (`min-h-[40px]`), lowered mobile `MagicRings` count (`4` vs `6`), and enforced `11px` label floor.
4. **94.4% smaller WebP image pipeline (`public/photos/`, `public/assets/`)**: Converted 16 organiser photos (`min(720,iw)`), 3 lunar scene backdrops (`min(1400,iw)`), 2 LROC Moon textures, and 3 transparent PNGs (`yuva420p` alpha preserved & verified via `ffprobe`) to `.webp` via `ffmpeg`. Deleted unreferenced `moon-clean.png` (684 kB). Added smooth `220ms` opacity decode fade-in in `ProfileCard.jsx`.
5. **Route & modal code-splitting (`src/App.jsx`, `src/components/OrganisersPage.jsx`, `vite.config.js`)**: Lazy-loaded `OrganisersPage`, `NotFoundPage`, and `OrganiserDetailModal` (with `Lanyard`/Three.js deferred until first card click), plus Rollup `manualChunks` for `three`, `gsap`, and `framer-motion`.
6. **Removed global `scroll-smooth` fighting GSAP (`index.html`, `src/index.css`, `src/App.jsx`)**: Switched route jumps to instant `scrollTo({ top: 0, behavior: "auto" })` and added delegated smooth scrolling for in-page `#hash` links respecting `prefers-reduced-motion`.
7. **Off-screen CPU gating (`ScrollVelocity.jsx`, `TrueFocus.jsx`)**: Added `IntersectionObserver` pausing so off-screen marquees/intervals consume zero CPU.
8. **Smooth `CurvedLoop` entrance (`src/components/reactbits/CurvedLoop.jsx`)**: Replaced abrupt `visibility: hidden` pop-in with pre-sized container + `240ms` opacity transition.
9. **Leaner fonts & metric-matched fallbacks (`index.html`, `src/index.css`)**: Dropped unused `Bricolage Grotesque`, added `"Archivo Fallback"` / `"Host Grotesk Fallback"` `@font-face` overrides, and preloaded above-the-fold `/assets/moon-lroc-albedo.webp` instead of below-the-fold `moon-clean.webp` (`loading="lazy"`).
10. **Mobile GPU compositing (`AboutSection.jsx`, `TimelineSection.jsx`, `PerksSection.jsx`)**: Removed mobile runtime CSS filter chains (`brightness/contrast`), removed `mix-blend-lighten` on Timeline plains, and disabled coarse-pointer scroll parallax.
11. **Zero-jitter `CopyButton` (`src/components/ContactSection.jsx`)**: Fixed minimum dimensions (`min-w-[78px] min-h-[38px]`) displaying `Copy` → `Copied` with surface-matched WCAG AA contrast.
12. **1-cell CSS Grid Boarding Pass (`src/index.css`, `src/components/RegisterSection.jsx`)**: Changed `.pass-inner` to `display: grid` with `.pass-face { grid-area: 1 / 1; }`, removing `absolute inset-0` from the Back Face so both faces naturally fit the taller height at `320px–390px` with zero clipping.

### WebP Conversion Breakdown (Agent B)

| Group | Files | Before | After | Saved |
| --- | ---: | ---: | ---: | ---: |
| `public/photos/` (16 portraits) | 16 | 16,726,283 B | 770,130 B | 15,956,153 B (**95.4%**) |
| Lunar scenes (`hills`, `plains`, `rim`) | 3 | 1,271,211 B | 47,416 B | 1,223,795 B (**96.3%**) |
| LROC 3D textures (`albedo`, `bump`) | 2 | 190,470 B | 172,246 B | 18,224 B (**9.6%**) |
| Alpha PNGs (`horizon`, `moonstone-3`, `moonstone-4`) | 3 | 724,381 B | 102,874 B | 621,507 B (**85.8%**) |
| Deleted unreferenced `moon-clean.png` | 1 | 683,961 B | 0 B | 683,961 B (**100%**) |
| **Total** | **25** | **19,596,306 B** | **1,092,666 B** | **18,503,640 B (94.4%)** |

*(Preserved untouched: `og-banner.{jpg,png}`, `logos/{medicaps-university,techno-clubs,moonstone-1}.png`, `favicon.svg`, `moon-clean.webp`, existing 4 `.webp` portraits, and the 7 custom icons in `public/assets/icons/`.)*

---

## 4. Section-by-Section Mobile Redesign & Microinteractions

- **Navigation & Thumb Dock** (`Navbar.jsx`, `StaggeredMenu.{jsx,css}`, `MobileBottomDock.jsx`, `OrbitalScrollTop.jsx`): Airy top bar on `< sm` (`MOONHACK 2.0` + `Menu +`), safe-area drawer with full-width orange `Register Your Team` CTA and `#a94208` WCAG AA numbering, plus thumb-zone `MobileBottomDock` with scroll-progress return-to-top ring, `Team`/`Home`, `Tracks`, and `Register`. Desktop 92×92px `OrbitalScrollTop` hidden below `md`.
- **Hero** (`Hero.jsx`, `LunarReliefCanvas.jsx`): Tightened mobile scale fitting `MOONHACK 2.0`, CTAs, interactive NASA LRO 3D Moon (`48×48` mobile geometry, `1.5×` max DPR, dismissible `DRAG TO ORBIT` pill), **and** all 4 cells of the 2×2 Swiss Bento Ledger above the `844px` fold!
- **Manifesto & OrbitalBand** (`Manifesto.jsx`, `OrbitalBand.jsx`): Tap-interactive inline emblems with spring pulse and auto-dismissing tooltip (`2.2s`), responsive `CurvedLoop` wave ticker with `"Swipe or scroll to accelerate"`.
- **About** (`AboutSection.jsx`, `HighlightPillText.jsx`): Single-row 2-column segmented switch (`Mission` / `Techno Clubs`), mobile-tuned highlight pills, rotating Archival Seal, and 2×2 Swiss Telemetry Bento Grid.
- **Tracks** (`TracksSection.jsx`): Synced pill strip with `layoutId` spring indicator, `01 / 04` counter, right-edge fade mask, and native `snap-x snap-mandatory` peek-ahead card carousel (`lg:` 2-pane explorer preserved).
- **Timeline** (`TimelineSection.jsx`): Replaced overlapping sticky cards on `< md` with a **Precision Vertical Mission Rail** (scroll-scrubbed cyan→orange `scaleY` rail, spring-lit `01`–`05` milestone nodes, crisp unstacked cards) and horizontal `scrollTo` chip centering (never `scrollIntoView`).
- **Perks** (`PerksSection.jsx`): Tighter mobile card rhythm (`p-6`, `min-h-[210px]`), tactile press feedback, preserved custom icons, and `lunar-perks-rim.webp` (`1344×756`).
- **Audience, Differentiators & Rules** (`AudienceAndRules.jsx`): Tap-to-illuminate audience rows, 2-column Swiss hairline differentiators grid (`01`–`08` restored, 1-col below `340px`), single-line mobile sticky rules verification bar, progressive haptics (`navigator.vibrate(10)`), and corner-anchored `CLEARED` stamp.
- **Register Boarding Pass** (`RegisterSection.jsx`): 1-cell grid flip, physical circular side perforation notches at the mobile horizontal seam, horizontal swipe-to-flip touch gesture, single-line eyebrow, stacked `Registration Fee` pill, and compact Back Face.
- **FAQ, Contact & Footer** (`FaqAndFooter.{jsx,css}`, `ContactSection.jsx`): Scrollable single-row FAQ category strip with right-edge fade, fixed-width `CopyButton` + tactile `tel:` chips, responsive `TechText` lockup, and `pb-24` bottom dock clearance.
- **Organisers & Bottom Sheet** (`OrganisersPage.jsx`, `ProfileCard.{jsx,css}`, `OrganiserDetailModal.jsx`, `Lanyard.jsx`): **2-column mobile portrait grid** cutting page height to **5,503 px**, eager loading for Faculty Mentors, and a swipe-to-dismiss mobile bottom sheet (`useMotionValue` 1:1 drag + velocity threshold) with centered 3D `Lanyard` badge.

---

## 5. Screenshot Critique & Rework Log

Every major view was captured in Chromium (`390×844`, `320×640`, and `1440×900`), visually inspected, and reworked:

1. **Hero ledger alignment & fold fit**: Changed `justify-between` → `justify-start gap-1.5` so wrapped subtitles never misalign `Sat 30 Jan 2027` vs `Medicaps University`; darkened top rule to `bg-[#101318]/25`; tightened mobile height so all 4 bento cells fit above `844px`.
2. **Horizontal pill strip edge clips**: Added right-edge fade mask (`[mask-image:linear-gradient(to_right,#000_86%,transparent_100%)]`) + trailing padding on `TracksSection`, `TimelineSection`, and `FaqAndFooter`.
3. **Consistent anchor scroll clearance**: Added `scroll-mt-20` on `#about`, `#timeline`, `#perks`, `#audience`, `#register`, and `#faq` (matching `#tracks` and `#contact`).
4. **Rules sticky bar wrapping**: Simplified mobile sticky bar to single-line `0 / 7 VERIFIED` (`whitespace-nowrap`) + `VERIFY ALL`.
5. **Boarding Pass Front & Back**: Made `Registration Fee` label `block` so `[₹500 PER TEAM]` no longer touches `"FEE"`; kept eyebrow on 1 line; switched Back Face to `justify-start gap-5 lg:justify-between` to eliminate empty vertical gap; darkened bottom horizon scrim behind `Direct contact:`.
6. **Faculty portrait eager load**: Added `eager` prop to `ProfileCard` so Dr. Latika Jindal's portrait renders immediately on arrival (`natW: 502`).
7. **Three.js r188 `Lanyard` blank texture bug (bonus catch!)**: In the mobile bottom sheet, the centered 3D badge rendered glossy black because `Lanyard.jsx` called `frontTexture.dispose()` / `backTexture.dispose()` when resizing the initial `300×150` canvas to `1024×1440` without recreating/rebinding the `CanvasTexture` on `material.map`. Pre-sizing canvases before `makeCanvasTexture` and recreating/rebinding textures cleanly on resize fixed it permanently — the full organiser pass now renders crisply!
8. **Mobile `Lanyard` framing**: Raised mobile stage to `h-[270px]` and passed `size={0.56} strapLength={0.24} intro={false}` on `< lg` so the badge hangs dead-center instead of swinging out of frame.

---

## 6. Real-Device Hardware QA Checklist

Chromium emulation verified layout, overflow (`0px` at `320px`, `390px`, `1440px`), images, fonts, and JS state. Before broadcasting publicly, confirm these hardware-only behaviors on a real iPhone (Safari) and mid-range Android (Chrome) via `npm run dev -- --host`:

- [ ] **Sticky hover absence**: Tap `Hero` ledger cells, `Tracks` pills, `Audience` rows, and `Contact` chips — confirm no stuck hover color lingers after lifting your finger.
- [ ] **Tap highlight & press latency**: Confirm zero gray/blue OS tap flash and instant `:active` `scale(0.97)` feedback.
- [ ] **iOS Safari input zoom**: Focus `"Type Squad Callsign (preview)..."` in `#register` — confirm page does NOT auto-zoom (input is `16px`).
- [ ] **Safe areas & `dvh`/`svh`**: Check notch/Dynamic Island clearance under top pills and home-indicator clearance under `MobileBottomDock` and `OrganiserDetailModal` bottom sheet.
- [ ] **Touch gesture handoff**:
  - Horizontal swipe across `Tracks` carousel snaps cleanly while vertical swipe scrolls the page.
  - Horizontal swipe on Boarding Pass flips Front ↔ Back without blocking vertical scroll.
  - Vertical drag down on `OrganiserDetailModal` handle bar tracks finger 1:1 and dismisses on flick.
  - Dragging across the 3D Moon rotates smoothly without hijacking vertical page scroll.
- [ ] **Thermal/frame budget**: Scroll full `/` and `#/organisers` on a mid-range Android device to verify smooth scrolling with zero jank or stutter.
- [ ] **Repeat-visit shutter skip**: Reload once in the same tab to confirm `IntroShutter` skips immediately via `sessionStorage`.
