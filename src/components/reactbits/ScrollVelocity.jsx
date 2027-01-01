import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

function wrap(min, max, value) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

/**
 * React Bits ScrollVelocity (GPU translateX marquee reacting to scroll speed).
 */
export function ScrollVelocity({
  texts = ["MOONHACK 2.0", "30 JAN 2027"],
  baseVelocity = 3,
  separator = "◆",
  separatorClassName = "text-[#f07c2e]",
  className = "",
  itemClassName = "",
}) {
  const shouldReduceMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });

  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) return;
    let moveBy = directionRef.current * baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) {
      directionRef.current = -1;
    } else if (vf > 0) {
      directionRef.current = 1;
    }
    moveBy += directionRef.current * moveBy * Math.min(Math.abs(vf), 4);
    baseX.set(wrap(-50, 0, baseX.get() - moveBy));
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  const copies = [0, 1, 2, 3];

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden whitespace-nowrap select-none ${className}`.trim()}
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { x }}
        className="inline-flex items-center will-change-transform"
      >
        {copies.map((copyIdx) => (
          <div key={copyIdx} className="inline-flex shrink-0 items-center">
            {texts.map((text, idx) => (
              <span
                key={`${copyIdx}-${idx}`}
                className={`inline-flex items-center gap-6 px-3 ${itemClassName}`.trim()}
              >
                <span>{text}</span>
                <span className={separatorClassName}>{separator}</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default ScrollVelocity;
