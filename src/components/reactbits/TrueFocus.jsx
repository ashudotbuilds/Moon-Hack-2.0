import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const FOCUS_EASE = [0.22, 1, 0.36, 1];

/**
 * React Bits TrueFocus (editorial 4-corner bracket reticle, zero neon blur).
 * Moves a crisp corner bracket frame between words via transform/dimensions.
 */
export function TrueFocus({
  sentence = "Build Ship Pitch",
  separator = " ",
  manualMode = false,
  blurAmount = 0,
  borderColor = "#f07c2e",
  animationDuration = 0.42,
  pauseBetweenAnimations = 1.9,
  className = "",
  wordClassName = "",
}) {
  const shouldReduceMotion = useReducedMotion();
  const words = sentence.split(separator).filter(Boolean);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [focusRect, setFocusRect] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const [isInView, setIsInView] = useState(
    () => typeof IntersectionObserver === "undefined"
  );
  const containerRef = useRef(null);
  const wordRefs = useRef([]);
  const isInViewRef = useRef(isInView);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        isInViewRef.current = visible;
        setIsInView(visible);
      },
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (manualMode || shouldReduceMotion || !isInView || words.length <= 1) {
      return undefined;
    }
    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % words.length);
    }, (animationDuration + pauseBetweenAnimations) * 1000);
    return () => window.clearInterval(interval);
  }, [
    manualMode,
    shouldReduceMotion,
    isInView,
    words.length,
    animationDuration,
    pauseBetweenAnimations,
  ]);

  useEffect(() => {
    const updateRect = () => {
      if (!isInViewRef.current) return;
      const parent = containerRef.current;
      const active = wordRefs.current[currentIndex];
      if (!parent || !active) return;
      const pRect = parent.getBoundingClientRect();
      const wRect = active.getBoundingClientRect();
      setFocusRect({
        x: wRect.left - pRect.left - 5,
        y: wRect.top - pRect.top - 2,
        width: wRect.width + 10,
        height: wRect.height + 4,
      });
    };

    if (isInView) {
      updateRect();
    }
    window.addEventListener("resize", updateRect, { passive: true });
    return () => window.removeEventListener("resize", updateRect);
  }, [currentIndex, isInView, words.length, sentence]);

  if (words.length === 0) return null;

  return (
    <span
      ref={containerRef}
      className={`relative inline-flex flex-wrap items-center gap-x-[0.42em] gap-y-1 ${className}`.trim()}
    >
      {words.map((word, index) => {
        const isActive = index === currentIndex;
        return (
          <span
            key={`${word}-${index}`}
            ref={(el) => {
              wordRefs.current[index] = el;
            }}
            onMouseEnter={() => {
              if (manualMode) setCurrentIndex(index);
            }}
            onFocus={() => {
              if (manualMode) setCurrentIndex(index);
            }}
            className={`relative inline-block cursor-default transition-[opacity,filter] duration-300 ${wordClassName}`.trim()}
            style={{
              opacity: isActive || shouldReduceMotion ? 1 : 0.72,
              filter:
                !isActive && !shouldReduceMotion && blurAmount > 0
                  ? `blur(${Math.min(blurAmount, 3)}px)`
                  : "none",
            }}
          >
            {word}
          </span>
        );
      })}

      {focusRect.width > 0 && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0"
          animate={{
            x: focusRect.x,
            y: focusRect.y,
            width: focusRect.width,
            height: focusRect.height,
          }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: animationDuration, ease: FOCUS_EASE }
          }
        >
          <span
            className="absolute left-0 top-0 h-2.5 w-2.5 border-l-2 border-t-2"
            style={{ borderColor }}
          />
          <span
            className="absolute right-0 top-0 h-2.5 w-2.5 border-r-2 border-t-2"
            style={{ borderColor }}
          />
          <span
            className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2"
            style={{ borderColor }}
          />
          <span
            className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b-2 border-r-2"
            style={{ borderColor }}
          />
        </motion.span>
      )}
    </span>
  );
}

export default TrueFocus;
