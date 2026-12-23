import { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const FINE_POINTER_QUERY = "(pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const PERSPECTIVE_PX = 1200;
const SPRING_CONFIG = {
  stiffness: 260,
  damping: 28,
  mass: 0.5,
};

function clampNormalized(value) {
  return Math.max(-0.5, Math.min(0.5, value));
}

export const TactileTilt = forwardRef(function TactileTilt(
  {
    children,
    className = "",
    maxTilt = 5,
    style,
    onPointerMove,
    onPointerLeave,
    onPointerCancel,
    ...rest
  },
  forwardedRef,
) {
  const localRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  const safeMaxTilt =
    typeof maxTilt === "number" && Number.isFinite(maxTilt)
      ? Math.max(0, maxTilt)
      : 5;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, SPRING_CONFIG);
  const smoothY = useSpring(rawY, SPRING_CONFIG);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [safeMaxTilt, -safeMaxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-safeMaxTilt, safeMaxTilt]);

  const setRef = useCallback(
    (node) => {
      localRef.current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    },
    [forwardedRef],
  );

  const resetTilt = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return undefined;
    }

    const finePointerMql = window.matchMedia(FINE_POINTER_QUERY);
    const reducedMotionMql = window.matchMedia(REDUCED_MOTION_QUERY);

    const updateEnabled = () => {
      const nextEnabled = finePointerMql.matches && !reducedMotionMql.matches;
      setEnabled(nextEnabled);
      if (!nextEnabled) {
        rawX.jump(0);
        rawY.jump(0);
        smoothX.jump(0);
        smoothY.jump(0);
      }
    };

    updateEnabled();
    finePointerMql.addEventListener("change", updateEnabled);
    reducedMotionMql.addEventListener("change", updateEnabled);

    return () => {
      finePointerMql.removeEventListener("change", updateEnabled);
      reducedMotionMql.removeEventListener("change", updateEnabled);
    };
  }, [rawX, rawY, smoothX, smoothY]);

  const handlePointerMove = useCallback(
    (event) => {
      onPointerMove?.(event);
      if (
        !enabled ||
        safeMaxTilt === 0 ||
        event.pointerType === "touch" ||
        !localRef.current
      ) {
        return;
      }

      const rect = localRef.current.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        return;
      }

      const normX = (event.clientX - rect.left) / rect.width - 0.5;
      const normY = (event.clientY - rect.top) / rect.height - 0.5;

      rawX.set(clampNormalized(normX));
      rawY.set(clampNormalized(normY));
    },
    [enabled, onPointerMove, rawX, rawY, safeMaxTilt],
  );

  const handlePointerLeave = useCallback(
    (event) => {
      onPointerLeave?.(event);
      resetTilt();
    },
    [onPointerLeave, resetTilt],
  );

  const handlePointerCancel = useCallback(
    (event) => {
      onPointerCancel?.(event);
      resetTilt();
    },
    [onPointerCancel, resetTilt],
  );

  const motionStyle = enabled
    ? {
        ...style,
        transformPerspective: PERSPECTIVE_PX,
        rotateX,
        rotateY,
      }
    : style;

  return (
    <motion.div
      ref={setRef}
      className={className}
      style={motionStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerCancel}
      {...rest}
    >
      {children}
    </motion.div>
  );
});

export default TactileTilt;
