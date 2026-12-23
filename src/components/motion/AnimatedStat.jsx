import { useEffect, useMemo, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

const SPRING_CONFIG = {
  stiffness: 160,
  damping: 24,
  mass: 0.6,
  restDelta: 0.001,
  restSpeed: 0.001,
};

function formatStatNumber(rawValue, decimals) {
  const safeDecimals = Math.max(
    0,
    Math.min(6, Number.isFinite(decimals) ? Math.floor(decimals) : 0)
  );
  const safeValue = Number.isFinite(rawValue) ? rawValue : 0;

  return safeValue.toLocaleString("en-US", {
    minimumFractionDigits: safeDecimals,
    maximumFractionDigits: safeDecimals,
  });
}

export function AnimatedStat({
  value,
  prefix = "",
  suffix = "",
  label,
  decimals = 0,
  displayOverride,
  valueClassName = "font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[0.95] tracking-[-0.03em] text-cream",
  labelClassName = "mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mutedLight",
  className = "",
}) {
  const containerRef = useRef(null);
  const countRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  const hasOverride =
    displayOverride !== undefined &&
    displayOverride !== null &&
    displayOverride !== "";

  const targetValue =
    typeof value === "number" && Number.isFinite(value) ? value : 0;

  const formattedZero = useMemo(
    () => formatStatNumber(0, decimals),
    [decimals]
  );

  const formattedTarget = useMemo(
    () => formatStatNumber(targetValue, decimals),
    [targetValue, decimals]
  );

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, SPRING_CONFIG);

  useEffect(() => {
    if (hasOverride) return;

    const node = countRef.current;
    if (!node) return;

    const snapThreshold =
      decimals > 0 ? Math.pow(10, -Math.min(6, Math.floor(decimals))) / 2 : 0.5;

    const unsubscribe = springValue.on("change", (latest) => {
      if (Math.abs(latest - targetValue) < snapThreshold) {
        node.textContent = formattedTarget;
      } else {
        node.textContent = formatStatNumber(latest, decimals);
      }
    });

    if (shouldReduceMotion) {
      motionValue.jump(targetValue);
      node.textContent = formattedTarget;
    } else if (isInView) {
      motionValue.set(targetValue);
    }

    return unsubscribe;
  }, [
    hasOverride,
    isInView,
    shouldReduceMotion,
    motionValue,
    springValue,
    targetValue,
    decimals,
    formattedTarget,
  ]);

  const accessibleText = hasOverride
    ? String(displayOverride)
    : `${prefix}${formattedTarget}${suffix}`;

  return (
    <motion.div
      ref={containerRef}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      animate={
        shouldReduceMotion || isInView
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 14 }
      }
      transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
      className={`flex flex-col ${className}`.trim()}
    >
      <div className={`${valueClassName} tabular-nums`.trim()}>
        <span className="sr-only">{accessibleText}</span>
        {hasOverride ? (
          <span aria-hidden="true">{displayOverride}</span>
        ) : (
          <span aria-hidden="true">
            {prefix}
            <span ref={countRef}>
              {shouldReduceMotion ? formattedTarget : formattedZero}
            </span>
            {suffix}
          </span>
        )}
      </div>
      {label && <p className={labelClassName}>{label}</p>}
    </motion.div>
  );
}

export default AnimatedStat;
