import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

const SPRING_CONFIG = {
  stiffness: 220,
  damping: 32,
  restDelta: 0.001,
};

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, SPRING_CONFIG);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left pointer-events-none bg-[#f07c2e] will-change-transform"
      style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothScaleX }}
    />
  );
}

export default ScrollProgressRail;
