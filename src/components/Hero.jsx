import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EVENT } from "@/config/moonhackConfig.js";
import KineticHeading from "@/components/motion/KineticHeading.jsx";
import MagneticButton from "@/components/motion/MagneticButton.jsx";
import DecryptedText from "@/components/reactbits/DecryptedText.jsx";
import OrbitEmblem from "@/components/emblems/OrbitEmblem.jsx";
import CraterEmblem from "@/components/emblems/CraterEmblem.jsx";
import LaunchEmblem from "@/components/emblems/LaunchEmblem.jsx";
import SignalEmblem from "@/components/emblems/SignalEmblem.jsx";
import StarEmblem from "@/components/emblems/StarEmblem.jsx";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const EMBLEMS = [
  { id: "orbit", Component: OrbitEmblem, fallbackBg: "bg-[#08253a]" },
  { id: "crater", Component: CraterEmblem, fallbackBg: "bg-[#0a4f61]" },
  { id: "launch", Component: LaunchEmblem, fallbackBg: "bg-[#f07c2e]" },
  { id: "signal", Component: SignalEmblem, fallbackBg: "bg-[#0a4f61]" },
  { id: "star", Component: StarEmblem, fallbackBg: "bg-[#08253a]" },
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

function useCountdown(targetISO) {
  const getLeft = () => {
    const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      mins: Math.floor((diff / (1000 * 60)) % 60),
      secs: Math.floor((diff / 1000) % 60),
    };
  };

  const [left, setLeft] = useState(getLeft);

  useEffect(() => {
    const id = window.setInterval(() => setLeft(getLeft()), 1000);
    return () => window.clearInterval(id);
  }, [targetISO]);

  return left;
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
  index,
  Component,
  fallbackBg,
  progress,
  enableScrollCascade,
  shouldReduceMotion,
}) {
  // Diagonal stair-step cascade mirroring hackwave.live 02_y1560.png:
  // Card 0 rises farthest; Card 4 anchors lowest at the bottom edge so none clip.
  const yOffsetEnd = (index - 4) * 28; // -112, -84, -56, -28, 0
  const scaleEnd = 0.95 - index * 0.015; // 0.95, 0.935, 0.92, 0.905, 0.89

  const scrollY = useTransform(progress, [0, 1], [0, yOffsetEnd]);
  const scrollScale = useTransform(progress, [0, 1], [1, scaleEnd]);

  return (
    <motion.div
      style={
        enableScrollCascade
          ? { y: scrollY, scale: scrollScale, transformOrigin: "center bottom" }
          : undefined
      }
      className="w-[42vw] min-w-[146px] max-w-[184px] shrink-0 snap-start md:w-full md:min-w-0 md:max-w-none will-change-transform"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.65,
          delay: shouldReduceMotion ? 0 : 0.22 + index * 0.06,
          ease: EASE_EDITORIAL,
        }}
        whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.02 }}
        className={`aspect-square w-full overflow-hidden rounded-2xl ${fallbackBg} shadow-[0_10px_28px_-14px_rgba(16,19,24,0.32)] transition-shadow duration-300 ease-editorial hover:shadow-[0_18px_36px_-14px_rgba(16,19,24,0.42)]`}
      >
        <Component className="block h-full w-full" />
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const { days, hours, mins, secs } = useCountdown(EVENT.startISO);

  const enableScrollCascade = !shouldReduceMotion && isDesktop;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  const lockupY = useTransform(scrollYProgress, [0, 0.72], [0, -60]);
  const lockupOpacity = useTransform(scrollYProgress, [0, 0.62], [1, 0]);

  const dateParts = useMemo(
    () => formatEventDateParts(EVENT.startISO),
    [EVENT.startISO],
  );

  const universityWords = useMemo(() => {
    const primary = EVENT.university.split(",")[0]?.trim() ?? EVENT.university;
    const parts = primary.split(/\s+/);
    if (parts.length <= 1) return [primary.toUpperCase(), ""];
    return [parts[0].toUpperCase(), parts.slice(1).join(" ").toUpperCase()];
  }, [EVENT.university]);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <section
      ref={heroRef}
      id="top"
      aria-label="MoonHack 2.0 Hero"
      className={`relative z-10 w-full bg-[#f2ede4] text-[#101318] overflow-x-clip ${
        enableScrollCascade ? "lg:h-[150svh]" : ""
      }`}
    >
      <div
        className={`relative flex min-h-[100svh] w-full flex-col justify-between gap-10 px-5 pb-8 pt-24 sm:px-8 sm:pb-10 sm:pt-28 md:gap-8 lg:pb-10 lg:pt-24 xl:pb-12 xl:pt-28 ${
          enableScrollCascade ? "lg:sticky lg:top-0 lg:h-[100svh]" : ""
        }`}
      >
        {/* Top Editorial Lockup */}
        <motion.div
          style={
            enableScrollCascade
              ? { y: lockupY, opacity: lockupOpacity }
              : undefined
          }
          className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-10 will-change-transform"
        >
          {/* Left: Oversized Display Wordmark */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h1
              aria-label={EVENT.name}
              className="font-display font-bold uppercase leading-[0.84] tracking-[-0.04em] text-[#101318] select-none"
            >
              <span className="block text-[clamp(3.75rem,13vw,8.4rem)] sm:text-[clamp(4.8rem,12vw,8.4rem)] lg:text-[clamp(4.75rem,9.2vw,8.6rem)]">
                <KineticHeading
                  as="span"
                  immediate
                  lines={["MOON"]}
                  aria-hidden="true"
                />
              </span>

              <span className="relative mt-[0.02em] flex items-end justify-center lg:justify-start">
                <span className="block text-[clamp(3.75rem,13vw,8.4rem)] sm:text-[clamp(4.8rem,12vw,8.4rem)] lg:text-[clamp(4.75rem,9.2vw,8.6rem)]">
                  <KineticHeading
                    as="span"
                    immediate
                    delay={0.08}
                    lines={["HACK"]}
                    aria-hidden="true"
                  />
                </span>
                <motion.span
                  aria-hidden="true"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 26, rotate: -12, scale: 0.94 }
                  }
                  animate={{ opacity: 1, y: 0, rotate: -7, scale: 1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.72,
                    delay: shouldReduceMotion ? 0 : 0.16,
                    ease: EASE_EDITORIAL,
                  }}
                  className="-ml-[0.04em] mb-[0.06em] inline-block origin-bottom-left pr-2 font-display text-[clamp(2.85rem,9.6vw,6.8rem)] font-bold italic leading-[0.78] tracking-[-0.06em] text-[#a94208] sm:text-[clamp(3.6rem,9vw,6.8rem)] lg:text-[clamp(3.55rem,7.1vw,6.95rem)] lg:-translate-y-[0.14em]"
                >
                  2.0
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.55,
                delay: shouldReduceMotion ? 0 : 0.28,
                ease: EASE_EDITORIAL,
              }}
              className="mt-5 max-w-xl font-mono text-[12px] font-medium leading-relaxed tracking-[0.06em] text-[#49505a] sm:mt-6 sm:text-[13px]"
            >
              <DecryptedText
                text={`${EVENT.tagline.replace(/\.$/, "")} · ${EVENT.subtitle}`}
                animateOn="inViewHover"
                speed={36}
                sequential
                revealDirection="start"
                scrambleColor="#a94208"
              />
            </motion.p>
          </div>

          {/* Right: Editorial Date / Venue Callouts, Countdown & CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.65,
              delay: shouldReduceMotion ? 0 : 0.2,
              ease: EASE_EDITORIAL,
            }}
            className="flex flex-col items-center text-center lg:items-end lg:text-right"
          >
            {/* Callout 1: Date */}
            <p
              aria-label={EVENT.dateLabel}
              className="font-display text-[clamp(1.85rem,5.4vw,3.15rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] lg:text-[clamp(2rem,3.35vw,3.15rem)]"
            >
              <span className="text-[#a94208]">{dateParts.dayMonth}</span>{" "}
              <span className="text-[#101318]">{dateParts.year}</span>
            </p>

            {/* Callout 2: Venue */}
            <p
              aria-label={EVENT.university}
              className="mt-3 font-display text-[clamp(1.7rem,4.9vw,2.75rem)] font-bold uppercase leading-[0.92] tracking-[-0.03em] sm:mt-4 lg:text-[clamp(1.85rem,2.9vw,2.75rem)]"
            >
              <span className="block text-[#101318]">{universityWords[0]}</span>
              {universityWords[1] && (
                <span className="block text-[#0c7f99]">
                  {universityWords[1]}
                </span>
              )}
            </p>

            {/* Compact Live Countdown Inline Row */}
            <div
              role="timer"
              aria-live="off"
              aria-label={`Countdown to ${EVENT.name}`}
              className="mt-5 inline-flex items-center gap-2 border-y border-[#101318]/15 py-2 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#101318] tabular-nums sm:mt-6 sm:text-[13px]"
            >
              <span className="mr-1 text-[11px] font-medium tracking-[0.16em] text-[#49505a]">
                T−
              </span>
              <span>
                {pad(days)}
                <span className="ml-0.5 text-[11px] font-medium text-[#49505a]">
                  D
                </span>
              </span>
              <span aria-hidden="true" className="text-[#49505a]/70">
                :
              </span>
              <span>
                {pad(hours)}
                <span className="ml-0.5 text-[11px] font-medium text-[#49505a]">
                  H
                </span>
              </span>
              <span aria-hidden="true" className="text-[#49505a]/70">
                :
              </span>
              <span>
                {pad(mins)}
                <span className="ml-0.5 text-[11px] font-medium text-[#49505a]">
                  M
                </span>
              </span>
              <span aria-hidden="true" className="text-[#49505a]/70">
                :
              </span>
              <span>
                {pad(secs)}
                <span className="ml-0.5 text-[11px] font-medium text-[#49505a]">
                  S
                </span>
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:mt-6 lg:justify-end">
              <MagneticButton href={EVENT.registerUrl} variant="dark">
                Register Squad
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-editorial group-hover:translate-x-1"
                />
              </MagneticButton>
              <a
                href="#rules"
                className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-[#101318]/25 px-4 py-2 font-body text-sm font-semibold text-[#101318] transition-colors duration-200 hover:border-[#f07c2e] hover:bg-[#101318]/5 hover:text-[#0a4f61]"
              >
                View Rules
              </a>
              <a
                href="#tracks"
                className="focus-ring rounded-sm border-b border-[#101318]/40 pb-0.5 font-body text-sm font-semibold text-[#101318] transition-colors duration-200 hover:border-[#f07c2e] hover:text-[#0a4f61]"
              >
                Explore Tracks
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom 5-Card Emblem Strip */}
        <div
          aria-label="MoonHack 2.0 Emblem Series"
          className="mx-auto w-full max-w-7xl"
        >
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-5 md:gap-3.5 md:overflow-visible md:px-0 md:pb-0 lg:gap-4">
            {EMBLEMS.map((emblem, idx) => (
              <EmblemCard
                key={emblem.id}
                index={idx}
                Component={emblem.Component}
                fallbackBg={emblem.fallbackBg}
                progress={scrollYProgress}
                enableScrollCascade={enableScrollCascade}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
