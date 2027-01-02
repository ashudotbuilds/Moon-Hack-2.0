import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import CircularText from "@/components/reactbits/CircularText.jsx";

const SHOW_AFTER_PX = 600;
const BADGE_SIZE = 92;
const RING_SIZE = 54;
const RING_CENTER = RING_SIZE / 2;
const RING_RADIUS = 25;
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
    <>
      {/* Rotating text ring uses mix-blend-difference directly against the page */}
      <AnimatePresence>
        {visible && (
          <motion.div
            key="orbital-scroll-top-ring"
            aria-hidden="true"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.9 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.9 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.14 : 0.24,
              ease: EASE_OUT_EXPO,
            }}
            className="pointer-events-none fixed bottom-5 right-5 z-50 hidden h-[92px] w-[92px] mix-blend-difference sm:bottom-6 sm:right-6 md:block"
          >
            <CircularText
              text="MOONSTONE 2027 · MOONHACK 2.0 · "
              spinDuration={22}
              onHover="speedUp"
              direction="clockwise"
              size={BADGE_SIZE}
              fontSize={8}
              fontWeight={700}
              color="#ffffff"
              hoverTilt={0}
              className="font-mono uppercase"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Center scroll-to-top button + orange progress ring stays crisp on all surfaces */}
      <AnimatePresence>
        {visible && (
          <motion.div
            key="orbital-scroll-top-btn"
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
              duration: prefersReducedMotion ? 0.15 : 0.28,
              ease: EASE_OUT_EXPO,
            }}
            className="pointer-events-none fixed bottom-5 right-5 z-[51] hidden h-[92px] w-[92px] items-center justify-center sm:bottom-6 sm:right-6 md:flex"
          >
            <motion.button
              type="button"
              onClick={handleScrollTop}
              aria-label="Scroll back to top"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              className="pointer-events-auto group relative flex h-12 w-12 items-center justify-center rounded-full border border-[#f2ede4]/20 bg-[#101318] text-[#f2ede4] shadow-[0_6px_18px_rgba(0,0,0,0.32)] transition-[border-color,color] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f07c2e] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e]/70 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f07c2e]"
            >
              <svg
                aria-hidden="true"
                width={RING_SIZE}
                height={RING_SIZE}
                viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
                className="pointer-events-none absolute left-1/2 top-1/2 h-[54px] w-[54px] -translate-x-1/2 -translate-y-1/2 -rotate-90"
              >
                <circle
                  cx={RING_CENTER}
                  cy={RING_CENTER}
                  r={RING_RADIUS}
                  fill="none"
                  stroke="rgba(242, 237, 228, 0.14)"
                  strokeWidth="2"
                />
                <motion.circle
                  cx={RING_CENTER}
                  cy={RING_CENTER}
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#f07c2e"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  style={{ pathLength: scrollYProgress }}
                />
              </svg>
              <ArrowUp
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5"
                strokeWidth={2}
              />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default OrbitalScrollTop;
