import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import NeonText from "@/components/reactbits/NeonText.jsx";
import MagicRings from "@/components/reactbits/MagicRings.jsx";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const EASE_CURTAIN = [0.76, 0, 0.24, 1];

const MOONSTONE_NEON_COLORS = ["#93c5fd", "#2563eb"];

/**
 * Refined, GPU-only split-curtain preloader for MoonHack 2.0 (~3.6s hold).
 * Features React Bits MagicRings + WebGL2 NeonText displaying "MOONSTONE 2.0".
 */
export function IntroShutter() {
  const prefersReducedMotion = useReducedMotion();
  // 0: enter NeonLogo + rule, 1: hold/fade, 2: part curtains, 3: unmount
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      window.__moonhackShutterDone = true;
      window.dispatchEvent(new Event("moonhack:shutter-open"));
      setPhase(3);
      return undefined;
    }

    window.__moonhackShutterDone = false;
    const t1 = window.setTimeout(() => setPhase(1), 3200);
    const t2 = window.setTimeout(() => {
      setPhase(2);
      window.__moonhackShutterDone = true;
      window.dispatchEvent(new Event("moonhack:shutter-open"));
    }, 3600);
    const t3 = window.setTimeout(() => setPhase(3), 4750);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || phase >= 2) {
      return undefined;
    }

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverscroll = document.documentElement.style.overscrollBehavior;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.documentElement.style.overscrollBehavior = "none";

    const blockKeys = (event) => {
      if (
        event.key === "ArrowDown" ||
        event.key === "ArrowUp" ||
        event.key === "PageDown" ||
        event.key === "PageUp" ||
        event.key === "Space" ||
        event.key === " " ||
        event.key === "Home" ||
        event.key === "End"
      ) {
        event.preventDefault();
      }
    };

    window.addEventListener("keydown", blockKeys, { passive: false });

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overscrollBehavior = prevHtmlOverscroll;
      window.removeEventListener("keydown", blockKeys);
    };
  }, [prefersReducedMotion, phase]);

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
        isParting ? "pointer-events-none" : "pointer-events-auto touch-none overscroll-none"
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

      {/* Centered MagicRings backdrop + NeonLogo Preloader Lockup */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-8 will-change-transform"
        initial={{ opacity: 1, y: 0 }}
        animate={{
          opacity: isLeaving ? 0 : 1,
          y: isLeaving ? -12 : 0,
        }}
        transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
      >
        {/* Ambient WebGL2 MagicRings behind the MOONSTONE 2.0 wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <MagicRings
            color="#1e40af"
            colorTwo="#60a5fa"
            motion="ripple"
            ringCount={6}
            speed={1.25}
            lineThickness={2}
            glow={1.15}
            baseRadius={0.28}
            radiusStep={0.095}
            expansion={0.1}
            opacity={0.72}
            followMouse
            mouseInfluence={0.12}
            hoverScale={1.08}
            clickBurst
            intro
            theme="dark"
          />
        </div>

        <div className="relative z-10 h-[150px] w-full max-w-[920px] sm:h-[200px] md:h-[240px]">
          <NeonText
            text="MOONSTONE 2.0"
            fontFamily="'Archivo', 'Bricolage Grotesque', sans-serif"
            fontUrl=""
            fontWeight={800}
            tubes="outline"
            colors={MOONSTONE_NEON_COLORS}
            scale={0.86}
            thickness={0.045}
            glow={1.15}
            spread={1.1}
            plasma={0.35}
            grain={0.18}
            flicker={0.18}
            tilt={0.7}
            glass={false}
            interactive
            clickable
            intro
          />
        </div>

        {/* Hairline loading rule */}
        <div className="pointer-events-none relative z-10 mt-2 h-px w-44 overflow-hidden bg-[#f2ede4]/15 sm:w-56">
          <motion.div
            className="h-full w-full origin-left bg-[#60a5fa] will-change-transform"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 3.0, ease: EASE_EDITORIAL }}
          />
        </div>

        {/* Quiet editorial caption */}
        <motion.p
          className="pointer-events-none relative z-10 mt-4 font-mono text-[10px] uppercase tracking-[0.26em] text-[#f2ede4]/55 sm:text-[11px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.35, ease: EASE_EDITORIAL }}
        >
          MoonHack 2.0 &middot; Medicaps University, Indore
        </motion.p>
      </motion.div>
    </div>
  );
}

export default IntroShutter;
