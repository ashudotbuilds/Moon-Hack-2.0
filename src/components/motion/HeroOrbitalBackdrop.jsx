import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import "./HeroOrbitalBackdrop.css";

/**
 * Interactive 3D orbital wireframe backdrop for the MoonHack 2.0 Hero.
 * Restrained editorial geometry in cream-compatible ink, cyan, and orange tones.
 */
export default function HeroOrbitalBackdrop() {
  const shouldReduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 24, mass: 0.8 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 24, mass: 0.8 });

  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const driftX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const driftY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);
  const watermarkX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);

  useEffect(() => {
    if (shouldReduceMotion) return undefined;
    const isFine = window.matchMedia?.("(pointer: fine)").matches;
    if (!isFine) return undefined;

    const onMove = (e) => {
      pointerX.set(e.clientX / window.innerWidth - 0.5);
      pointerY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointerX, pointerY, shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="hero-3d-stage pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle drifting architectural watermark behind hero lockup */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: watermarkX }}
        className="absolute inset-x-0 top-[34%] -translate-y-1/2 text-center whitespace-nowrap font-display text-[clamp(7rem,22vw,20rem)] font-black uppercase leading-none tracking-[-0.05em] text-[#101318]/[0.03]"
      >
        MOONHACK
      </motion.div>

      {/* Tilted 3D Orbital Rings */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { rotateX: tiltX, rotateY: tiltY, x: driftX, y: driftY }
        }
        className="absolute inset-0 will-change-transform"
      >
        {/* Soft architectural concentric backing disk */}
        <div className="absolute left-1/2 top-[42%] h-[min(46vw,470px)] w-[min(46vw,470px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#101318]/[0.05] bg-[#101318]/[0.018]" />

        <div className="hero-3d-ring hero-3d-ring-outer">
          <span className="hero-3d-node left-1/2 top-0 bg-[#101318]/40" />
          <span className="hero-3d-node bottom-0 left-1/2 bg-[#0c7f99]/70" />
        </div>

        <div className="hero-3d-ring hero-3d-ring-mid">
          <span className="hero-3d-node left-0 top-1/2 bg-[#f07c2e]" />
          <span className="hero-3d-node right-0 top-1/2 h-2 w-2 bg-[#0c7f99]" />
        </div>

        <div className="hero-3d-ring hero-3d-ring-inner">
          <span className="hero-3d-node left-1/2 top-0 h-2.5 w-2.5 bg-[#f07c2e]" />
        </div>
      </motion.div>

      {/* Minimal hairline orbital corner crosshairs */}
      <span className="absolute left-[7%] top-[24%] hidden h-5 w-5 border-l border-t border-[#101318]/20 md:block" />
      <span className="absolute right-[7%] top-[24%] hidden h-5 w-5 border-r border-t border-[#0c7f99]/35 md:block" />
      <span className="absolute bottom-[36%] left-[12%] hidden font-mono text-[11px] tracking-[0.2em] text-[#49505a]/45 lg:block">
        22.6209° N · 75.8036° E
      </span>
      <span className="absolute bottom-[36%] right-[12%] hidden font-mono text-[11px] tracking-[0.2em] text-[#49505a]/45 lg:block">
        ORBIT // 2.0
      </span>
    </div>
  );
}
