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
import { HIGHLIGHTS } from "@/config/moonhackConfig.js";

const PRIMARY_HALF = [...HIGHLIGHTS, ...HIGHLIGHTS];
const SECONDARY_SOURCE = [...HIGHLIGHTS.slice(3), ...HIGHLIGHTS.slice(0, 3)];
const SECONDARY_HALF = [
  ...SECONDARY_SOURCE,
  ...SECONDARY_SOURCE,
  ...SECONDARY_SOURCE,
];

const PRIMARY_SPEED_PCT = 0.7;
const SECONDARY_SPEED_PCT = 0.68;
const MAX_VELOCITY_BOOST = 3.2;
const STAR_DEG_PER_SEC = 40;

function wrapPercent(min, max, value) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

function StarSeparator({ rotate }) {
  return (
    <motion.span
      style={rotate ? { rotate } : undefined}
      className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-[#101318] sm:h-[18px] sm:w-[18px]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-full w-full"
        focusable="false"
      >
        <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
      </svg>
    </motion.span>
  );
}

function DiamondSeparator({ rotate }) {
  return (
    <motion.span
      style={rotate ? { rotate } : { rotate: 45 }}
      className="inline-block h-1.5 w-1.5 shrink-0 bg-[#f07c2e]"
      aria-hidden="true"
    />
  );
}

export default function Marquee() {
  const prefersReducedMotion = useReducedMotion();
  const isHoveredRef = useRef(false);
  const hoverFactorRef = useRef(1);

  const primaryX = useMotionValue(0);
  const secondaryX = useMotionValue(-25);
  const starAngle = useMotionValue(0);
  const diamondAngle = useTransform(starAngle, (v) => 45 - v * 0.75);

  const primaryTransform = useTransform(primaryX, (v) => `${v}%`);
  const secondaryTransform = useTransform(secondaryX, (v) => `${v}%`);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 320,
    mass: 0.4,
  });

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;

    const dt = Math.min(delta, 64) / 1000;
    const targetHover = isHoveredRef.current ? 0 : 1;
    const easing = Math.min(1, dt * 8);
    hoverFactorRef.current += (targetHover - hoverFactorRef.current) * easing;

    if (hoverFactorRef.current < 0.002) return;

    const rawVel = smoothVelocity.get();
    const clampedBoost = Math.max(
      -MAX_VELOCITY_BOOST,
      Math.min(MAX_VELOCITY_BOOST, rawVel / 340)
    );
    const speedMultiplier = (1 + clampedBoost * 0.85) * hoverFactorRef.current;

    primaryX.set(
      wrapPercent(-50, 0, primaryX.get() - PRIMARY_SPEED_PCT * dt * speedMultiplier)
    );
    secondaryX.set(
      wrapPercent(
        -50,
        0,
        secondaryX.get() + SECONDARY_SPEED_PCT * dt * speedMultiplier
      )
    );
    starAngle.set((starAngle.get() + STAR_DEG_PER_SEC * dt * speedMultiplier) % 360);
  });

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
  };

  return (
    <section
      aria-label="MoonHack 2.0 highlights"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative z-10 w-full select-none overflow-hidden border-t border-[#101318] bg-[#101318]"
    >
      <ul className="sr-only">
        {HIGHLIGHTS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div
        className="w-full overflow-hidden border-b-2 border-[#101318] bg-[#f07c2e] py-3.5 text-[#101318] sm:py-4 md:py-5"
        aria-hidden="true"
      >
        {prefersReducedMotion ? (
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6">
            {HIGHLIGHTS.map((text, idx) => (
              <span
                key={text}
                className="inline-flex items-center gap-6 font-display text-xl font-bold uppercase leading-none tracking-[-0.015em] sm:text-2xl"
              >
                <span>{text}</span>
                {idx < HIGHLIGHTS.length - 1 && <StarSeparator />}
              </span>
            ))}
          </div>
        ) : (
          <motion.div
            style={{ x: primaryTransform }}
            className="flex w-max will-change-transform"
          >
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {PRIMARY_HALF.map((text, idx) => (
                  <span
                    key={`${copy}-${idx}`}
                    className="inline-flex items-center gap-7 pr-7 font-display text-2xl font-bold uppercase leading-none tracking-[-0.015em] sm:gap-9 sm:pr-9 sm:text-3xl md:gap-11 md:pr-11 md:text-4xl"
                  >
                    <span>{text}</span>
                    <StarSeparator rotate={starAngle} />
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        )}
      </div>

      <div
        className="w-full overflow-hidden border-b border-[#f2ede4]/15 bg-[#101318] py-2.5 text-[#f2ede4] sm:py-3"
        aria-hidden="true"
      >
        {prefersReducedMotion ? (
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-5 gap-y-1.5 px-6">
            {SECONDARY_SOURCE.map((text, idx) => (
              <span
                key={text}
                className="inline-flex items-center gap-5 font-mono text-xs font-medium uppercase leading-none tracking-[0.2em]"
              >
                <span>{text}</span>
                {idx < SECONDARY_SOURCE.length - 1 && <DiamondSeparator />}
              </span>
            ))}
          </div>
        ) : (
          <motion.div
            style={{ x: secondaryTransform }}
            className="flex w-max will-change-transform"
          >
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {SECONDARY_HALF.map((text, idx) => (
                  <span
                    key={`${copy}-${idx}`}
                    className="inline-flex items-center gap-6 pr-6 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.22em] sm:gap-8 sm:pr-8 sm:text-xs"
                  >
                    <span>{text}</span>
                    <DiamondSeparator rotate={diamondAngle} />
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
