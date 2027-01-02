import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import NeonText from "@/components/reactbits/NeonText.jsx";
import MagicRings from "@/components/reactbits/MagicRings.jsx";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const EASE_CURTAIN = [0.76, 0, 0.24, 1];

const MOONSTONE_NEON_COLORS = ["#93c5fd", "#2563eb"];
const INTRO_SEEN_KEY = "mh2_intro_seen";

function readIntroSeen() {
  try {
    return Boolean(window.sessionStorage.getItem(INTRO_SEEN_KEY));
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
  } catch {
    /* sessionStorage unavailable */
  }
}

/**
 * Refined, GPU-only split-curtain preloader for MoonHack 2.0 (~1.55s first-visit hold).
 * Skips immediately on repeat visits in the same session and supports instant Skip.
 * Features React Bits MagicRings + WebGL2 NeonText displaying "MOONSTONE 2.0".
 */
export function IntroShutter() {
  const prefersReducedMotion = useReducedMotion();
  const [alreadySeen] = useState(() =>
    typeof window !== "undefined" ? readIntroSeen() : false
  );
  const [isMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  // 0: enter NeonLogo + rule, 1: hold/fade, 2: part curtains, 3: unmount
  const [phase, setPhase] = useState(() => (alreadySeen ? 3 : 0));
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const openShutter = useCallback(() => {
    markIntroSeen();
    setPhase((prev) => (prev >= 2 ? prev : 2));
    window.__moonhackShutterDone = true;
    window.dispatchEvent(new Event("moonhack:shutter-open"));
  }, []);

  const handleSkip = useCallback(() => {
    clearTimers();
    openShutter();
    const unmountId = window.setTimeout(() => setPhase(3), 950);
    timersRef.current.push(unmountId);
  }, [clearTimers, openShutter]);

  useEffect(() => {
    if (prefersReducedMotion || alreadySeen) {
      window.__moonhackShutterDone = true;
      window.dispatchEvent(new Event("moonhack:shutter-open"));
      setPhase(3);
      return undefined;
    }

    window.__moonhackShutterDone = false;
    const t1 = window.setTimeout(() => setPhase(1), 1350);
    const t2 = window.setTimeout(() => {
      openShutter();
    }, 1550);
    const t3 = window.setTimeout(() => setPhase(3), 2500);
    timersRef.current = [t1, t2, t3];

    return clearTimers;
  }, [prefersReducedMotion, alreadySeen, clearTimers, openShutter]);

  useEffect(() => {
    if (prefersReducedMotion || alreadySeen || phase >= 2) {
      return undefined;
    }

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverscroll = document.documentElement.style.overscrollBehavior;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.documentElement.style.overscrollBehavior = "none";

    const blockKeys = (event) => {
      if (event.target?.closest?.("button, a, [role='button']")) {
        return;
      }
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
  }, [prefersReducedMotion, alreadySeen, phase]);

  if (prefersReducedMotion || alreadySeen || phase >= 3) {
    return null;
  }

  const isLeaving = phase >= 1;
  const isParting = phase >= 2;

  return (
    <div
      role="region"
      aria-label="MoonHack 2.0 introduction"
      className={`fixed inset-0 z-[100] h-[100svh] w-screen overflow-hidden ${
        isParting ? "pointer-events-none" : "pointer-events-auto touch-none overscroll-none"
      }`}
    >
      {/* Top solid curtain panel (pure transform, zero clip-path) */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[50.5%] bg-[#0b0e13] will-change-transform"
        initial={{ y: "0%" }}
        animate={{ y: isParting ? "-101%" : "0%" }}
        transition={{ duration: 0.85, ease: EASE_CURTAIN }}
      />

      {/* Bottom solid curtain panel (pure transform, zero clip-path) */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[50.5%] bg-[#0b0e13] will-change-transform"
        initial={{ y: "0%" }}
        animate={{ y: isParting ? "101%" : "0%" }}
        transition={{ duration: 0.85, ease: EASE_CURTAIN }}
      />

      {/* Hairline center seam that draws outward once, then clears as curtains part */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px origin-center bg-[#f2ede4]/20 will-change-transform"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{
          scaleX: isParting ? 1 : isLeaving ? 1 : 0,
          opacity: isParting ? 0 : isLeaving ? 1 : 0,
        }}
        transition={{ duration: isParting ? 0.18 : 0.28, ease: EASE_EDITORIAL }}
      />

      {/* Centered MagicRings backdrop + NeonLogo Preloader Lockup */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-8 will-change-transform"
        initial={{ opacity: 1, y: 0 }}
        animate={{
          opacity: isLeaving ? 0 : 1,
          y: isLeaving ? -12 : 0,
        }}
        transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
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
            ringCount={isMobile ? 4 : 6}
            speed={1.25}
            lineThickness={2}
            glow={isMobile ? 0.9 : 1.15}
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

        <div className="pointer-events-auto relative z-10 h-[150px] w-full max-w-[920px] sm:h-[200px] md:h-[240px]">
          <NeonText
            text="MOONSTONE 2.0"
            fontFamily="'Archivo', sans-serif"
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
            transition={{ duration: 1.3, ease: EASE_EDITORIAL }}
          />
        </div>

        {/* Quiet editorial caption */}
        <motion.p
          className="pointer-events-none relative z-10 mt-4 font-mono text-[11px] uppercase tracking-[0.26em] text-[#f2ede4]/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.2, ease: EASE_EDITORIAL }}
        >
          MoonHack 2.0 &middot; Medicaps University, Indore
        </motion.p>
      </motion.div>

      {/* Tactile Skip pill in bottom safe area */}
      {phase < 2 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:justify-end sm:px-8">
          <button
            type="button"
            onClick={handleSkip}
            className="focus-ring pointer-events-auto inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#f2ede4]/25 bg-[#0b0e13]/70 px-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#f2ede4]/85 backdrop-blur-sm transition-[transform,background-color,border-color,color] duration-150 hover:border-[#f2ede4]/50 hover:bg-[#f2ede4]/10 hover:text-[#f2ede4] active:scale-[0.96]"
          >
            Skip
          </button>
        </div>
      )}
    </div>
  );
}

export default IntroShutter;
