import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowUp } from "lucide-react";

const SHOW_AFTER_PX = 600;
const RING_SIZE = 56;
const RING_CENTER = RING_SIZE / 2;
const RING_RADIUS = 26;
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export function OrbitalScrollTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(scrollY.get() > SHOW_AFTER_PX);
  }, [scrollY]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const shouldShow = latest > SHOW_AFTER_PX;
    setVisible((prev) => (prev === shouldShow ? prev : shouldShow));
  });

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="orbital-scroll-top"
          type="button"
          onClick={handleScrollTop}
          aria-label="Scroll back to top"
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.85, y: 12 }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, scale: 1, y: 0 }
          }
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.85, y: 12 }
          }
          transition={{
            duration: prefersReducedMotion ? 0.15 : 0.24,
            ease: EASE_OUT_EXPO,
          }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#f2ede4]/20 bg-[#101318] text-[#f2ede4] shadow-[0_2px_10px_rgba(0,0,0,0.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f07c2e]"
        >
          <svg
            aria-hidden="true"
            width={RING_SIZE}
            height={RING_SIZE}
            viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
            className="pointer-events-none absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 -rotate-90"
          >
            <motion.circle
              cx={RING_CENTER}
              cy={RING_CENTER}
              r={RING_RADIUS}
              fill="none"
              stroke="#f07c2e"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default OrbitalScrollTop;
