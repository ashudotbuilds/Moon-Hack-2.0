import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EVENT } from "@/config/moonhackConfig.js";
import KineticHeading from "@/components/motion/KineticHeading.jsx";
import MagneticButton from "@/components/motion/MagneticButton.jsx";
import HeroOrbitalBackdrop from "@/components/motion/HeroOrbitalBackdrop.jsx";
import TactileTilt from "@/components/motion/TactileTilt.jsx";
import DecryptedText from "@/components/reactbits/DecryptedText.jsx";
import LunarCountdown from "@/components/reactbits/LunarCountdown.jsx";
import PixelTransition from "@/components/reactbits/PixelTransition.jsx";
import OrbitEmblem from "@/components/emblems/OrbitEmblem.jsx";
import CraterEmblem from "@/components/emblems/CraterEmblem.jsx";
import SignalEmblem from "@/components/emblems/SignalEmblem.jsx";
import LaunchEmblem from "@/components/emblems/LaunchEmblem.jsx";
import StarEmblem from "@/components/emblems/StarEmblem.jsx";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const EMBLEMS = [
  {
    id: "ai-automation",
    code: "TRK 01",
    title: "AI & Automation",
    hook: "Agents, copilots & workflows",
    href: "#tracks",
    trackId: "ai-automation",
    Component: OrbitEmblem,
    fallbackBg: "bg-[#08253a]",
    backSurface: "bg-[#08253a] text-[#f2ede4]",
    accent: "text-[#38d9f5]",
  },
  {
    id: "web-cloud",
    code: "TRK 02",
    title: "Web & Cloud",
    hook: "Scalable apps & APIs",
    href: "#tracks",
    trackId: "web-cloud",
    Component: CraterEmblem,
    fallbackBg: "bg-[#0a4f61]",
    backSurface: "bg-[#0a4f61] text-[#f2ede4]",
    accent: "text-[#f2ede4]",
  },
  {
    id: "smart-campus",
    code: "TRK 03",
    title: "Smart Campus",
    hook: "Impact & civic systems",
    href: "#tracks",
    trackId: "smart-campus",
    Component: SignalEmblem,
    fallbackBg: "bg-[#101318]",
    backSurface: "bg-[#101318] text-[#f2ede4]",
    accent: "text-[#38d9f5]",
  },
  {
    id: "open-innovation",
    code: "TRK 04",
    title: "Open Innovation",
    hook: "IoT, Web3, AR & wild bets",
    href: "#tracks",
    trackId: "open-innovation",
    Component: LaunchEmblem,
    fallbackBg: "bg-[#f07c2e]",
    backSurface: "bg-[#f07c2e] text-[#101318]",
    accent: "text-[#101318]",
  },
  {
    id: "finale",
    code: "FINALE 05",
    title: "12H Live Sprint",
    hook: "30 Jan · MII + Q Block",
    href: "#register",
    trackId: null,
    Component: StarEmblem,
    fallbackBg: "bg-[#08253a]",
    backSurface: "bg-[#08253a] text-[#f2ede4]",
    accent: "text-[#f07c2e]",
  },
];

const DESKTOP_MEDIA = "(min-width: 1024px)";

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia(DESKTOP_MEDIA).matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const mql = window.matchMedia(DESKTOP_MEDIA);
    const update = (e) => setIsDesktop(e.matches);
    setIsDesktop(mql.matches);
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

function formatEventDateParts(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return { dayMonth: "30 JAN", year: "2027" };
  }
  const parts = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    dayMonth: `${get("day")} ${get("month").toUpperCase()}`,
    year: get("year"),
  };
}

function EmblemCard({
  emblem,
  index,
  progress,
  enableScrollCascade,
  shouldReduceMotion,
  shutterReady,
}) {
  const { Component, fallbackBg, backSurface, accent, code, title, hook, href, trackId } =
    emblem;
  const yOffsetEnd = (index - 4) * 26;
  const scaleEnd = 0.95 - index * 0.015;

  const scrollY = useTransform(progress, [0, 1], [0, yOffsetEnd]);
  const scrollScale = useTransform(progress, [0, 1], [1, scaleEnd]);

  const handleClick = () => {
    if (trackId) {
      window.dispatchEvent(
        new CustomEvent("moonhack:select-track", { detail: { trackId } })
      );
    }
  };

  return (
    <motion.div
      style={
        enableScrollCascade
          ? { y: scrollY, scale: scrollScale, transformOrigin: "center bottom" }
          : undefined
      }
      className="w-[44vw] min-w-[152px] max-w-[196px] shrink-0 snap-start md:w-full md:min-w-0 md:max-w-none"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
        animate={shutterReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.56,
          delay: shouldReduceMotion ? 0 : 0.24 + index * 0.055,
          ease: EASE_EDITORIAL,
        }}
      >
        <TactileTilt maxTilt={5}>
          <a
            href={href}
            onClick={handleClick}
            data-cursor="target"
            aria-label={`${code}: ${title} — ${hook}`}
            className={`focus-ring tactile-press group block aspect-square w-full overflow-hidden rounded-2xl border border-[#101318]/15 ${fallbackBg} shadow-[0_10px_26px_-16px_rgba(16,19,24,0.34)]`}
          >
            <PixelTransition
              gridSize={6}
              pixelColor={index === 3 ? "#101318" : "#f07c2e"}
              animationStepDuration={0.2}
              aspectRatio="100%"
              className="h-full w-full"
              firstContent={<Component className="block h-full w-full" />}
              secondContent={
                <div
                  className={`flex h-full w-full flex-col justify-between p-3.5 text-left sm:p-4 ${backSurface}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-[11px] font-bold uppercase tracking-[0.12em] ${accent}`}>
                      {code}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-85" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold leading-tight tracking-[-0.02em] sm:text-base">
                      {title}
                    </p>
                    <p className="mt-1 font-body text-[11px] leading-snug opacity-80 sm:text-xs">
                      {hook}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] opacity-90">
                    {trackId ? "Inspect →" : "Register →"}
                  </span>
                </div>
              }
            />
          </a>
        </TactileTilt>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();

  // Wait for IntroShutter curtains to open so hero entrance plays visibly
  const [shutterReady, setShutterReady] = useState(() => {
    if (typeof window === "undefined") return true;
    return Boolean(window.__moonhackShutterDone);
  });

  useEffect(() => {
    if (shouldReduceMotion || window.__moonhackShutterDone) {
      setShutterReady(true);
      return undefined;
    }
    const handleOpen = () => setShutterReady(true);
    window.addEventListener("moonhack:shutter-open", handleOpen, { once: true });
    const fallback = window.setTimeout(handleOpen, 4200);
    return () => {
      window.removeEventListener("moonhack:shutter-open", handleOpen);
      window.clearTimeout(fallback);
    };
  }, [shouldReduceMotion]);

  const enableScrollCascade = !shouldReduceMotion && isDesktop;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const lockupY = useTransform(smoothProgress, [0, 0.72], [0, -52]);
  const lockupOpacity = useTransform(smoothProgress, [0, 0.68], [1, 0.08]);

  const dateParts = useMemo(
    () => formatEventDateParts(EVENT.startISO),
    [EVENT.startISO]
  );

  const universityWords = useMemo(() => {
    const primary = EVENT.university.split(",")[0]?.trim() ?? EVENT.university;
    const parts = primary.split(/\s+/);
    if (parts.length <= 1) return [primary.toUpperCase(), ""];
    return [parts[0].toUpperCase(), parts.slice(1).join(" ").toUpperCase()];
  }, [EVENT.university]);

  return (
    <section
      ref={heroRef}
      id="top"
      aria-label="MoonHack 2.0 Hero"
      className={`relative z-10 w-full bg-[#f2ede4] text-[#101318] overflow-clip ${
        enableScrollCascade ? "lg:h-[146svh]" : ""
      }`}
    >
      <div
        className={`relative flex min-h-[100svh] w-full flex-col justify-between gap-7 px-5 pb-8 pt-24 sm:px-8 sm:pb-10 sm:pt-28 lg:gap-6 lg:pb-8 lg:pt-20 xl:pb-10 xl:pt-24 ${
          enableScrollCascade ? "lg:sticky lg:top-0 lg:min-h-[100svh]" : ""
        }`}
      >
        {/* Architectural 3D Orbital Rings + Indore Coordinates */}
        <HeroOrbitalBackdrop />

        {/* Subtle Swiss Flight-Plan Header Margin Strip */}
        <div
          aria-hidden="true"
          className="relative z-10 mx-auto hidden w-full max-w-7xl items-center justify-between border-b border-[#101318]/12 pb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#49505a] lg:flex"
        >
          <span>MISSION // MH-02 &middot; {EVENT.umbrella}</span>
          <span>HOST // {EVENT.host} &middot; {EVENT.university}</span>
          <span>INDORE &middot; 22.6209&deg; N / 75.8036&deg; E</span>
        </div>

        {/* Top Editorial Lockup */}
        <motion.div
          style={
            enableScrollCascade
              ? { y: lockupY, opacity: lockupOpacity }
              : undefined
          }
          className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] lg:gap-10"
        >
          {/* Left: Oversized Display Wordmark + Parameter Bar */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h1
              aria-label={EVENT.name}
              className="font-display font-bold uppercase leading-[0.84] tracking-[-0.04em] text-[#101318] select-none"
            >
              <span className="block text-[clamp(3.65rem,12.5vw,8.2rem)] sm:text-[clamp(4.6rem,11.5vw,8.2rem)] lg:text-[clamp(4.6rem,8.8vw,8.4rem)]">
                {shutterReady ? (
                  <KineticHeading
                    as="span"
                    immediate
                    lines={["MOON"]}
                    aria-hidden="true"
                  />
                ) : (
                  <span className="inline-block opacity-0">MOON</span>
                )}
              </span>

              <span className="relative mt-[0.02em] flex items-end justify-center lg:justify-start">
                <span className="block text-[clamp(3.65rem,12.5vw,8.2rem)] sm:text-[clamp(4.6rem,11.5vw,8.2rem)] lg:text-[clamp(4.6rem,8.8vw,8.4rem)]">
                  {shutterReady ? (
                    <KineticHeading
                      as="span"
                      immediate
                      delay={0.07}
                      lines={["HACK"]}
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="inline-block opacity-0">HACK</span>
                  )}
                </span>
                <motion.span
                  aria-hidden="true"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 18, scale: 0.96 }
                  }
                  animate={
                    shutterReady
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 18, scale: 0.96 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.62,
                    delay: shouldReduceMotion ? 0 : 0.14,
                    ease: EASE_EDITORIAL,
                  }}
                  className="ml-[0.12em] inline-block font-display text-[clamp(2.8rem,9.2vw,6.6rem)] font-bold not-italic leading-[0.84] tracking-[-0.04em] text-[#a94208] sm:text-[clamp(3.55rem,8.6vw,6.6rem)] lg:text-[clamp(3.5rem,6.8vw,6.8rem)]"
                >
                  2.0
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={shutterReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : 0.24,
                ease: EASE_EDITORIAL,
              }}
              className="mt-5 max-w-xl font-mono text-[12px] font-medium leading-relaxed tracking-[0.06em] text-[#49505a] sm:mt-6 sm:text-[13px]"
            >
              {shutterReady ? (
                <DecryptedText
                  text={`${EVENT.tagline.replace(/\.$/, "")} · ${EVENT.subtitle}`}
                  animateOn="inViewHover"
                  speed={34}
                  sequential
                  revealDirection="start"
                  scrambleColor="#a94208"
                />
              ) : (
                `${EVENT.tagline.replace(/\.$/, "")} · ${EVENT.subtitle}`
              )}
            </motion.p>

            {/* 3-Chip Archival Parameter Bar */}
            <motion.ul
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={shutterReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.48,
                delay: shouldReduceMotion ? 0 : 0.3,
                ease: EASE_EDITORIAL,
              }}
              aria-label="Key event details"
              className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
            >
              <li className="rounded-lg border border-[#101318]/18 bg-[#ebe4d8]/80 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#101318]">
                12-Hour Sprint &middot; 9 AM&ndash;9 PM
              </li>
              <li className="rounded-lg border border-[#101318]/18 bg-[#ebe4d8]/80 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#101318]">
                3&ndash;4 Members (Min 1 Girl)
              </li>
              <li className="rounded-lg border border-[#a94208]/35 bg-[#f7e4d4] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#a94208]">
                Entry: {EVENT.fee}
              </li>
            </motion.ul>
          </div>

          {/* Right: Telemetry Instrument Bezel */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={
              shutterReady
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 16, scale: 0.98 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.58,
              delay: shouldReduceMotion ? 0 : 0.2,
              ease: EASE_EDITORIAL,
            }}
            className="mx-auto w-full max-w-[440px] rounded-2xl border border-[#101318]/18 bg-[#ebe4d8]/92 p-5 text-left shadow-[0_18px_42px_-28px_rgba(16,19,24,0.35)] sm:p-6 lg:mx-0 lg:ml-auto"
          >
            {/* Status Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#101318]/15 pb-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
              <span className="inline-flex items-center gap-2 text-[#101318]">
                <span className="h-2 w-2 rounded-full bg-[#f07c2e]" aria-hidden="true" />
                <span>Registrations Open</span>
              </span>
              <span className="text-[#a94208]">Stage 1: 18 Jan</span>
            </div>

            {/* Date + Venue Callout */}
            <div className="mt-4 flex flex-col gap-1.5">
              <p
                aria-label={EVENT.dateLabel}
                className="font-display text-[clamp(1.75rem,4vw,2.45rem)] font-bold uppercase leading-[0.96] tracking-[-0.03em]"
              >
                <span className="text-[#a94208]">{dateParts.dayMonth}</span>{" "}
                <span className="text-[#101318]">{dateParts.year}</span>
              </p>

              <p
                aria-label={EVENT.venue}
                className="font-display text-lg font-bold uppercase leading-tight tracking-[-0.02em] text-[#101318] sm:text-xl"
              >
                <span>{universityWords[0]}</span>{" "}
                {universityWords[1] && (
                  <span className="text-[#0c6f8a]">{universityWords[1]}</span>
                )}
              </p>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#49505a]">
                {EVENT.venueShort}
              </p>
            </div>

            {/* Rolling Odometer Countdown */}
            <LunarCountdown
              targetISO={EVENT.startISO}
              variant="light"
              label={`Countdown to ${EVENT.name}`}
              className="mt-5"
            />

            {/* Actions */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <MagneticButton
                href={EVENT.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="dark"
                className="flex-1 sm:flex-none"
                data-cursor="target"
              >
                <span>Register Squad</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 ease-editorial group-hover:translate-x-1"
                />
              </MagneticButton>
              <a
                href="#tracks"
                className="focus-ring tactile-press inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#101318]/25 bg-[#f2ede4] px-4 py-2 font-body text-sm font-semibold text-[#101318] transition-colors duration-150 hover:border-[#f07c2e] hover:text-[#a94208]"
              >
                Explore Tracks
              </a>
              <a
                href="#timeline"
                className="focus-ring rounded-sm border-b border-[#101318]/35 pb-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#49505a] transition-colors duration-150 hover:border-[#f07c2e] hover:text-[#101318]"
              >
                Flight Plan
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom 5-Card Interactive Emblem Strip (01–05 with PixelTransition) */}
        <div
          aria-label="MoonHack 2.0 Emblem Series"
          className="relative z-10 mx-auto w-full max-w-7xl"
        >
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-5 md:gap-3.5 md:overflow-visible md:px-0 md:pb-0 lg:gap-4">
            {EMBLEMS.map((emblem, idx) => (
              <EmblemCard
                key={emblem.id}
                emblem={emblem}
                index={idx}
                progress={smoothProgress}
                enableScrollCascade={enableScrollCascade}
                shouldReduceMotion={shouldReduceMotion}
                shutterReady={shutterReady}
              />
            ))}
          </div>
          <p className="mt-2.5 hidden text-right font-mono text-xs uppercase tracking-[0.1em] text-[#49505a] lg:block">
            Hover emblems to inspect domains &middot; Click to jump
          </p>
        </div>
      </div>
    </section>
  );
}
