import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="checkbox"], input, [data-cursor="target"], [data-cursor="hover"]';
const FINE_POINTER_QUERY = "(pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const SPRING_CONFIG = {
  stiffness: 520,
  damping: 38,
  mass: 0.28,
};

const RETICLE_TRANSITION = {
  duration: 0.18,
  ease: [0.22, 1, 0.36, 1],
};

function isCursorTarget(target) {
  return target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR));
}

/**
 * Precision Telemetry Reticle Cursor (desktop fine-pointer + non-reduced-motion only).
 * Rests as a crisp 8px dot; snaps into a 28px 4-corner bracket reticle over interactive targets.
 */
export function AmbientCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const isVisibleRef = useRef(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, SPRING_CONFIG);
  const springY = useSpring(rawY, SPRING_CONFIG);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const finePointerMql = window.matchMedia(FINE_POINTER_QUERY);
    const reducedMotionMql = window.matchMedia(REDUCED_MOTION_QUERY);

    const updateEnabled = () => {
      const nextEnabled = finePointerMql.matches && !reducedMotionMql.matches;
      setEnabled(nextEnabled);
      if (!nextEnabled) {
        isVisibleRef.current = false;
        setIsVisible(false);
        setIsHovering(false);
        setIsPressed(false);
      }
    };

    updateEnabled();
    finePointerMql.addEventListener("change", updateEnabled);
    reducedMotionMql.addEventListener("change", updateEnabled);

    return () => {
      finePointerMql.removeEventListener("change", updateEnabled);
      reducedMotionMql.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const hideCursor = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
      setIsHovering(false);
      setIsPressed(false);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === "touch") {
        hideCursor();
        return;
      }

      const { clientX, clientY } = event;
      if (!isVisibleRef.current) {
        rawX.jump(clientX);
        rawY.jump(clientY);
        springX.jump(clientX);
        springY.jump(clientY);
        isVisibleRef.current = true;
        setIsVisible(true);
        setIsHovering(isCursorTarget(event.target));
        return;
      }

      rawX.set(clientX);
      rawY.set(clientY);
    };

    const handlePointerOver = (event) => {
      if (event.pointerType === "touch") return;
      setIsHovering(isCursorTarget(event.target));
    };

    const handlePointerOut = (event) => {
      if (!event.relatedTarget) {
        hideCursor();
      }
    };

    const handlePointerDown = (event) => {
      if (event.pointerType !== "touch") {
        setIsPressed(true);
      }
    };

    const handlePointerUp = () => {
      setIsPressed(false);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) hideCursor();
    };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver, { passive: true });
    document.addEventListener("pointerout", handlePointerOut, { passive: true });
    document.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("pointercancel", handlePointerUp, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("blur", hideCursor);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("pointercancel", handlePointerUp);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("blur", hideCursor);
    };
  }, [enabled, rawX, rawY, springX, springY]);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] mix-blend-difference"
      style={{ x: springX, y: springY }}
      initial={false}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.14, ease: RETICLE_TRANSITION.ease }}
    >
      <div className="relative flex h-[28px] w-[28px] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        {/* Core dot */}
        <motion.span
          className="absolute h-[8px] w-[8px] rounded-full bg-[#f2ede4]"
          initial={false}
          animate={{
            opacity: isHovering ? 0.25 : 1,
            scale: isHovering ? 0.45 : isPressed ? 0.72 : 1,
          }}
          transition={RETICLE_TRANSITION}
        />

        {/* 4-Corner Telemetry Bracket Reticle */}
        <motion.span
          className="absolute inset-0"
          initial={false}
          animate={{
            opacity: isHovering ? 1 : 0,
            scale: isHovering ? (isPressed ? 0.86 : 1) : 0.62,
          }}
          transition={RETICLE_TRANSITION}
        >
          <span className="absolute left-0 top-0 h-[7px] w-[7px] border-l-[1.5px] border-t-[1.5px] border-[#f2ede4]" />
          <span className="absolute right-0 top-0 h-[7px] w-[7px] border-r-[1.5px] border-t-[1.5px] border-[#f2ede4]" />
          <span className="absolute bottom-0 left-0 h-[7px] w-[7px] border-b-[1.5px] border-l-[1.5px] border-[#f2ede4]" />
          <span className="absolute bottom-0 right-0 h-[7px] w-[7px] border-b-[1.5px] border-r-[1.5px] border-[#f2ede4]" />
        </motion.span>
      </div>
    </motion.div>
  );
}

export default AmbientCursor;
