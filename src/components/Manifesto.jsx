import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import OrbitEmblem from "@/components/emblems/OrbitEmblem.jsx";
import CraterEmblem from "@/components/emblems/CraterEmblem.jsx";
import LaunchEmblem from "@/components/emblems/LaunchEmblem.jsx";
import SignalEmblem from "@/components/emblems/SignalEmblem.jsx";
import StarEmblem from "@/components/emblems/StarEmblem.jsx";

gsap.registerPlugin(ScrollTrigger);

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

function useCoarsePointer() {
  const [isCoarse, setIsCoarse] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(pointer: coarse)").matches ?? false;
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(pointer: coarse)");
    const onChange = (event) => setIsCoarse(event.matches);
    setIsCoarse(mq.matches);
    if (mq.addEventListener) {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  return isCoarse;
}

function InlineEmblem({
  children,
  index,
  label,
  tiltFrom = -7,
  hoverTilt = 4,
  reduceMotion = false,
  isCoarse = false,
}) {
  const [active, setActive] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerReveal = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    setActive(true);
    timerRef.current = window.setTimeout(() => {
      setActive(false);
      timerRef.current = null;
    }, 2200);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      triggerReveal();
    }
  };

  return (
    <motion.span
      role="button"
      tabIndex={0}
      aria-label={label || "Emblem"}
      aria-pressed={active}
      onClick={triggerReveal}
      onKeyDown={handleKeyDown}
      initial={
        reduceMotion
          ? { opacity: 1, scale: 1, rotate: 0 }
          : { opacity: 0.45, scale: 0.92, rotate: tiltFrom }
      }
      whileInView={{
        opacity: 1,
        scale: active && !reduceMotion ? 1.12 : 1,
        rotate: active && !reduceMotion ? hoverTilt : 0,
      }}
      whileHover={
        reduceMotion || isCoarse
          ? undefined
          : { scale: 1.08, rotate: hoverTilt }
      }
      whileTap={reduceMotion ? undefined : { scale: 0.94 }}
      viewport={{ once: true, amount: "some" }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : active
            ? { type: "spring", stiffness: 360, damping: 20 }
            : {
                duration: 0.48,
                delay: index * 0.06,
                ease: EASE_EDITORIAL,
              }
      }
      className="focus-ring group relative mx-[0.04em] inline-flex h-[0.98em] w-[0.98em] shrink-0 cursor-pointer items-center justify-center overflow-visible rounded-[0.22em] align-[-0.14em] sm:mx-[0.06em]"
    >
      <span
        aria-hidden="true"
        className="inline-flex h-full w-full items-center justify-center overflow-hidden rounded-[0.22em] border border-white/15 bg-[#08253a]"
      >
        {children}
      </span>
      {label && (
        <span
          role="tooltip"
          className={`pointer-events-none absolute -top-9 left-1/2 z-20 max-w-[calc(100vw-2rem)] -translate-x-1/2 origin-bottom whitespace-nowrap rounded-md border border-white/15 bg-[#101318] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#f2ede4] transition-[opacity,transform] duration-150 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 ${
            active
              ? "scale-100 opacity-100"
              : "scale-95 opacity-0"
          }`}
        >
          {label}
        </span>
      )}
    </motion.span>
  );
}

export default function Manifesto() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isCoarsePointer = useCoarsePointer();
  const disableParallax = Boolean(shouldReduceMotion || isCoarsePointer);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  const moonY = useTransform(smoothScroll, [0, 1], [68, -24]);
  const moonScale = useTransform(smoothScroll, [0, 1], [0.94, 1.03]);

  // GSAP ScrollTrigger scrubbed clause illumination
  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return undefined;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const clauses = heading.querySelectorAll(".manifesto-clause");
      if (!clauses.length) return;

      gsap.fromTo(
        clauses,
        { opacity: 0.65, y: 8 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          stagger: 0.25,
          scrollTrigger: {
            trigger: heading,
            start: "top 82%",
            end: "center 42%",
            scrub: 0.6,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      aria-labelledby="manifesto-heading"
      className="relative isolate flex min-h-[76svh] w-full flex-col items-center justify-center overflow-hidden border-t border-white/10 bg-[#0b0e13] px-5 pt-20 pb-36 sm:min-h-[96svh] sm:px-8 sm:pt-36 sm:pb-52 md:min-h-[104svh] md:px-12 md:pt-40 md:pb-64"
    >
      {/* Top obsidian seam fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[4] h-24 bg-gradient-to-b from-[#0b0e13] via-[#0b0e13]/75 to-transparent"
      />

      {/* WebP transparent Moon rising over #0b0e13 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[12%] z-[1] w-[min(96vw,820px)] -translate-x-1/2 sm:top-[10%] md:top-[7%] lg:w-[960px]"
      >
        <motion.img
          src="/assets/moon-clean.webp"
          alt=""
          width={1019}
          height={590}
          loading="lazy"
          decoding="async"
          style={
            disableParallax ? undefined : { y: moonY, scale: moonScale }
          }
          className="block h-auto w-full select-none opacity-[0.76]"
        />
      </div>

      {/* Lunar horizon anchored cleanly at bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[160px] sm:h-[240px] md:h-[300px] lg:h-[340px]"
      >
        <img
          src="/assets/lunar-horizon.webp"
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

      {/* High-contrast dark scrim keeping manifesto copy crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            "radial-gradient(ellipse 68% 54% at 50% 45%, rgba(11, 14, 19, 0.84) 0%, rgba(11, 14, 19, 0.68) 48%, rgba(11, 14, 19, 0.22) 76%, rgba(11, 14, 19, 0) 100%)",
        }}
      />

      {/* Editorial Manifesto + Scrubbed Clauses + Inline Emblems */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] text-center">
        <h2
          id="manifesto-heading"
          ref={headingRef}
          className="mx-auto font-display text-[clamp(1.75rem,4.05vw,4.05rem)] font-bold leading-[1.26] tracking-[-0.03em] text-[#f2ede4] sm:leading-[1.22]"
        >
          <span className="manifesto-clause inline-block">
            Build with your crew.
          </span>{" "}
          <InlineEmblem
            index={0}
            label="AI & Agents"
            tiltFrom={-8}
            hoverTilt={5}
            reduceMotion={shouldReduceMotion}
            isCoarse={isCoarsePointer}
          >
            <OrbitEmblem showBadge={false} className="block h-full w-full" />
          </InlineEmblem>{" "}
          <span className="manifesto-clause inline-block">
            Solve real problems.
          </span>{" "}
          <InlineEmblem
            index={1}
            label="Cloud Systems"
            tiltFrom={7}
            hoverTilt={-4}
            reduceMotion={shouldReduceMotion}
            isCoarse={isCoarsePointer}
          >
            <CraterEmblem showBadge={false} className="block h-full w-full" />
          </InlineEmblem>{" "}
          <span className="manifesto-clause inline-block">
            Ship bold prototypes.
          </span>{" "}
          <InlineEmblem
            index={2}
            label="Open Frontier"
            tiltFrom={-6}
            hoverTilt={4}
            reduceMotion={shouldReduceMotion}
            isCoarse={isCoarsePointer}
          >
            <LaunchEmblem showBadge={false} className="block h-full w-full" />
          </InlineEmblem>{" "}
          <span className="manifesto-clause inline-block">
            Pitch your vision.
          </span>{" "}
          <InlineEmblem
            index={3}
            label="Campus Impact"
            tiltFrom={8}
            hoverTilt={-5}
            reduceMotion={shouldReduceMotion}
            isCoarse={isCoarsePointer}
          >
            <SignalEmblem showBadge={false} className="block h-full w-full" />
          </InlineEmblem>{" "}
          <span className="manifesto-clause inline-block sm:whitespace-nowrap">
            This is{" "}
            <span className="whitespace-nowrap text-[#f07c2e]">
              MoonHack 2.0.
            </span>{" "}
            <InlineEmblem
              index={4}
              label="12H Code Sprint"
              tiltFrom={-7}
              hoverTilt={5}
              reduceMotion={shouldReduceMotion}
              isCoarse={isCoarsePointer}
            >
              <StarEmblem showBadge={false} className="block h-full w-full" />
            </InlineEmblem>
          </span>
        </h2>

        {/* Official organiser & festival logos */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.5, delay: 0.12, ease: EASE_EDITORIAL }
          }
          aria-label="Organised by Medicaps University, Moonstone 2027, and Techno Clubs"
          className="mx-auto mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 border-t border-white/15 pt-7 sm:mt-14 sm:gap-x-12 sm:gap-y-5 sm:pt-10"
        >
          <img
            src="/assets/logos/medicaps-university.png"
            alt="Medicaps University"
            width={372}
            height={95}
            loading="lazy"
            decoding="async"
            className="h-7 w-auto select-none object-contain opacity-90 invert sm:h-10"
          />
          <img
            src="/assets/logos/moonstone-4.webp"
            alt="Moonstone 2027"
            width={1291}
            height={225}
            loading="lazy"
            decoding="async"
            className="h-6 w-auto select-none object-contain sm:h-9"
          />
          <img
            src="/assets/logos/techno-clubs.png"
            alt="Techno Clubs, Medicaps University"
            width={118}
            height={142}
            loading="lazy"
            decoding="async"
            className="h-10 w-auto select-none object-contain opacity-90 invert sm:h-12"
          />
        </motion.div>
      </div>
    </section>
  );
}
