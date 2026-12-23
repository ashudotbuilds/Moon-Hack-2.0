import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const EASE_CURTAIN = [0.76, 0, 0.24, 1];

/**
 * Refined, GPU-only split-curtain preloader for MoonHack 2.0 (~2.2s total).
 *
 * Performance:
 * - Animates strictly `transform` and `opacity` (no `clip-path` polygons,
 *   no `fontWeight` animation, no `height` layout thrashing, no duplicate DOM).
 * - Uses two solid `50svh` panels for the curtain exit so it stays locked
 *   at 60-120fps even while the WebGL hero compiles underneath.
 */
export function IntroShutter() {
  const prefersReducedMotion = useReducedMotion();
  // 0: enter wordmark + rule, 1: hold/fade wordmark, 2: part curtains, 3: unmount
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase(3);
      return undefined;
    }

    const t1 = window.setTimeout(() => setPhase(1), 2350);
    const t2 = window.setTimeout(() => setPhase(2), 2750);
    const t3 = window.setTimeout(() => setPhase(3), 3900);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || phase >= 3) {
    return null;
  }

  const isLeaving = phase >= 1;
  const isParting = phase >= 2;

  return (
    <div
      aria-hidden="true"
      role="presentation"
      className={`fixed inset-0 z-[100] h-[100svh] w-screen overflow-hidden ${
        isParting ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Top solid curtain panel (pure transform, zero clip-path) */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[50.5%] bg-[#0b0e13] will-change-transform"
        initial={{ y: "0%" }}
        animate={{ y: isParting ? "-101%" : "0%" }}
        transition={{ duration: 1.05, ease: EASE_CURTAIN }}
      />

      {/* Bottom solid curtain panel (pure transform, zero clip-path) */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[50.5%] bg-[#0b0e13] will-change-transform"
        initial={{ y: "0%" }}
        animate={{ y: isParting ? "101%" : "0%" }}
        transition={{ duration: 1.05, ease: EASE_CURTAIN }}
      />

      {/* Hairline center seam that draws outward once, then clears as curtains part */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px origin-center bg-[#f2ede4]/20 will-change-transform"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{
          scaleX: isParting ? 1 : isLeaving ? 1 : 0,
          opacity: isParting ? 0 : isLeaving ? 1 : 0,
        }}
        transition={{ duration: isParting ? 0.2 : 0.35, ease: EASE_EDITORIAL }}
      />

      {/* Single centered typographic lockup (never duplicated) */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 will-change-transform"
        initial={{ opacity: 1, y: 0 }}
        animate={{
          opacity: isLeaving ? 0 : 1,
          y: isLeaving ? -12 : 0,
        }}
        transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
      >
        {/* Wordmark mask reveal (extra horizontal room so italic 2.0 never clips) */}
        <div className="overflow-hidden px-4 py-1 sm:px-6">
          <motion.div
            className="flex items-baseline justify-center gap-[0.18em] whitespace-nowrap font-display leading-none"
            style={{ fontSize: "clamp(2rem, 6.2vw, 4.5rem)" }}
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
          >
            <span className="font-bold uppercase tracking-[-0.03em] text-[#f2ede4]">
              MoonHack
            </span>
            <span className="pr-[0.16em] font-semibold italic tracking-[-0.03em] text-[#f07c2e]">
              2.0
            </span>
          </motion.div>
        </div>

        {/* Hairline loading rule */}
        <div className="mt-6 h-px w-40 overflow-hidden bg-[#f2ede4]/15 sm:w-52">
          <motion.div
            className="h-full w-full origin-left bg-[#f07c2e] will-change-transform"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.1, ease: EASE_EDITORIAL }}
          />
        </div>

        {/* Quiet editorial caption */}
        <motion.p
          className="mt-4 font-mono text-[10px] uppercase tracking-[0.26em] text-[#f2ede4]/45 sm:text-[11px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.4, ease: EASE_EDITORIAL }}
        >
          Moonstone 2027 &middot; Indore
        </motion.p>
      </motion.div>
    </div>
  );
}

export default IntroShutter;
