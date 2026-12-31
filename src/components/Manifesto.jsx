import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import OrbitEmblem from "@/components/emblems/OrbitEmblem.jsx";
import CraterEmblem from "@/components/emblems/CraterEmblem.jsx";
import LaunchEmblem from "@/components/emblems/LaunchEmblem.jsx";
import SignalEmblem from "@/components/emblems/SignalEmblem.jsx";
import StarEmblem from "@/components/emblems/StarEmblem.jsx";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

function InlineEmblem({
  children,
  index,
  tiltFrom = -7,
  hoverTilt = 4,
  reduceMotion = false,
}) {
  return (
    <motion.span
      aria-hidden="true"
      initial={
        reduceMotion
          ? { opacity: 1, scale: 1, rotate: 0 }
          : { opacity: 0, scale: 0.74, rotate: tiltFrom }
      }
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      whileHover={reduceMotion ? undefined : { scale: 1.08, rotate: hoverTilt }}
      viewport={{ once: true, amount: "some" }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              duration: 0.56,
              delay: index * 0.08,
              ease: EASE_EDITORIAL,
            }
      }
      className="mx-[0.04em] inline-flex h-[0.98em] w-[0.98em] shrink-0 items-center justify-center overflow-hidden rounded-[0.22em] border border-white/15 bg-[#08253a] align-[-0.14em] sm:mx-[0.06em]"
    >
      {children}
    </motion.span>
  );
}

export default function Manifesto() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const moonY = useTransform(scrollYProgress, [0, 1], [60, -20]);
  const moonScale = useTransform(scrollYProgress, [0, 1], [0.94, 1.02]);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      aria-labelledby="manifesto-heading"
      className="relative isolate flex min-h-[88svh] w-full flex-col items-center justify-center overflow-hidden border-t border-white/10 bg-[#0b0e13] px-5 pt-28 pb-44 sm:min-h-[96svh] sm:px-8 sm:pt-36 sm:pb-52 md:min-h-[104svh] md:px-12 md:pt-40 md:pb-64"
    >
      {/* Top obsidian seam fade for smooth transition from the cream hero above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[4] h-28 bg-gradient-to-b from-[#0b0e13] via-[#0b0e13]/75 to-transparent"
      />

      {/* Scroll-linked transparent Moon rising over #0b0e13 void (zero blend mode) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[12%] z-[1] w-[min(96vw,820px)] -translate-x-1/2 sm:top-[10%] md:top-[7%] lg:w-[960px]"
      >
        <motion.img
          src="/assets/moon-clean.png"
          alt=""
          width={1019}
          height={590}
          loading="eager"
          decoding="async"
          style={
            shouldReduceMotion
              ? undefined
              : { y: moonY, scale: moonScale }
          }
          className="block h-auto w-full select-none opacity-[0.68] will-change-transform"
        />
      </div>

      {/* Lunar horizon anchored cleanly at bottom edge with top fade into #0b0e13 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[180px] sm:h-[240px] md:h-[300px] lg:h-[340px]"
      >
        <img
          src="/assets/lunar-horizon.png"
          alt=""
          width={1080}
          height={368}
          loading="lazy"
          decoding="async"
          className="block h-full w-full select-none object-cover object-bottom opacity-[0.78]"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 28%, #000 58%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 28%, #000 58%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0e13] via-[#0b0e13]/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b0e13]/60 to-transparent" />
      </div>

      {/* High-contrast dark scrim keeping manifesto copy >= 7:1 over bright lunar craters */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            "radial-gradient(ellipse 68% 56% at 50% 45%, rgba(11, 14, 19, 0.88) 0%, rgba(11, 14, 19, 0.74) 48%, rgba(11, 14, 19, 0.28) 76%, rgba(11, 14, 19, 0) 100%)",
        }}
      />

      {/* Editorial Manifesto + Inline SVG Emblems */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] text-center">
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.55, ease: EASE_EDITORIAL }
          }
          className="mb-8 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#b8c2cc] sm:mb-10 md:mb-12"
        >
          Moonstone 2027 · Manifesto
        </motion.p>

        <motion.h2
          id="manifesto-heading"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.68, ease: EASE_EDITORIAL }
          }
          className="mx-auto font-display text-[clamp(1.75rem,3.95vw,3.95rem)] font-bold uppercase leading-[1.28] tracking-[-0.025em] text-[#f2ede4] sm:leading-[1.24] md:leading-[1.22]"
        >
          BUILD WITH YOUR CREW.{" "}
          <InlineEmblem
            index={0}
            tiltFrom={-8}
            hoverTilt={5}
            reduceMotion={shouldReduceMotion}
          >
            <OrbitEmblem className="block h-full w-full !rounded-none" />
          </InlineEmblem>{" "}
          SOLVE REAL PROBLEMS.{" "}
          <InlineEmblem
            index={1}
            tiltFrom={7}
            hoverTilt={-4}
            reduceMotion={shouldReduceMotion}
          >
            <CraterEmblem className="block h-full w-full" />
          </InlineEmblem>{" "}
          SHIP BOLD PROTOTYPES.{" "}
          <InlineEmblem
            index={2}
            tiltFrom={-6}
            hoverTilt={4}
            reduceMotion={shouldReduceMotion}
          >
            <LaunchEmblem className="block h-full w-full" />
          </InlineEmblem>{" "}
          PITCH YOUR VISION.{" "}
          <InlineEmblem
            index={3}
            tiltFrom={8}
            hoverTilt={-5}
            reduceMotion={shouldReduceMotion}
          >
            <SignalEmblem className="block h-full w-full" />
          </InlineEmblem>{" "}
          <span className="inline-block sm:whitespace-nowrap">
            THIS IS{" "}
            <span className="whitespace-nowrap text-[#f07c2e]">
              MOONHACK 2.0.
            </span>{" "}
            <InlineEmblem
              index={4}
              tiltFrom={-7}
              hoverTilt={5}
              reduceMotion={shouldReduceMotion}
            >
              <StarEmblem className="block h-full w-full" />
            </InlineEmblem>
          </span>
        </motion.h2>

        {/* Official organiser & festival logos */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.55, delay: 0.14, ease: EASE_EDITORIAL }
          }
          aria-label="Organised by Medicaps University, Moonstone 2027, and Techno Clubs"
          className="mx-auto mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 border-t border-white/15 pt-8 sm:mt-14 sm:gap-x-12 sm:pt-10"
        >
          <img
            src="/assets/logos/medicaps-university.png"
            alt="Medicaps University"
            loading="lazy"
            decoding="async"
            className="h-8 w-auto select-none object-contain opacity-90 invert sm:h-10"
          />
          <img
            src="/assets/logos/moonstone-4.png"
            alt="Moonstone 2027"
            loading="lazy"
            decoding="async"
            className="h-7 w-auto select-none object-contain sm:h-9"
          />
          <img
            src="/assets/logos/techno-clubs.png"
            alt="Techno Clubs, Medicaps University"
            loading="lazy"
            decoding="async"
            className="h-11 w-auto select-none object-contain opacity-90 invert sm:h-12"
          />
        </motion.div>
      </div>
    </section>
  );
}
