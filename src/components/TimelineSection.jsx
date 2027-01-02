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
import { CalendarCheck, Clock, Megaphone, CheckCircle2, Rocket } from "lucide-react";
import { TIMELINE } from "@/config/moonhackConfig.js";

gsap.registerPlugin(ScrollTrigger);

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const PHASE_ICONS = [CalendarCheck, Clock, Megaphone, CheckCircle2, Rocket];

const PHASE_META = [
  "OPEN NOW",
  "ONLINE SUBMISSION",
  "TOP 20 TEAMS",
  "SEAT LOCK",
  "12H ON-CAMPUS FINALE",
];

const CARD_THEMES = [
  {
    surface: "bg-[#f2ede4] text-[#101318] border-[#101318]/12",
    desc: "text-[#2d333b]",
    pill: "bg-[#101318] text-[#f2ede4]",
    tag: "border-[#101318]/20 text-[#49505a]",
    iconBox: "bg-[#101318] text-[#f2ede4]",
    counter: "text-[#49505a]",
  },
  {
    surface: "bg-[#08253a] text-[#f2ede4] border-[#f2ede4]/15",
    desc: "text-[#cdd6df]",
    pill: "bg-[#0b0e13] text-[#f2ede4] border border-[#f2ede4]/20",
    tag: "border-[#38d9f5]/40 text-[#38d9f5]",
    iconBox: "bg-[#f2ede4] text-[#08253a]",
    counter: "text-[#d2e4ee]",
  },
  {
    surface: "bg-[#0a4f61] text-[#f2ede4] border-[#f2ede4]/20",
    desc: "text-[#e3edf0]",
    pill: "bg-[#0b0e13] text-[#f2ede4] border border-[#f2ede4]/20",
    tag: "border-[#f2ede4]/30 text-[#f2ede4]",
    iconBox: "bg-[#f2ede4] text-[#0a4f61]",
    counter: "text-[#d5e3e7]",
  },
  {
    surface: "bg-[#d5f3f7] text-[#08253a] border-[#0a4f61]/15",
    desc: "text-[#163142]",
    pill: "bg-[#08253a] text-[#f2ede4]",
    tag: "border-[#08253a]/25 text-[#08253a]",
    iconBox: "bg-[#0a4f61] text-[#f2ede4]",
    counter: "text-[#0a4f61]",
  },
  {
    surface: "bg-[#101318] text-[#f2ede4] border-[#f07c2e]/40",
    desc: "text-[#d2d9e1]",
    pill: "bg-[#f07c2e] text-[#101318]",
    tag: "border-[#f07c2e]/50 text-[#f07c2e]",
    iconBox: "bg-[#f07c2e] text-[#101318]",
    counter: "text-[#b8c2cc]",
  },
];

function formatPhaseLabel(rawPhase, index) {
  if (typeof rawPhase !== "string" || !rawPhase.trim()) {
    return `Phase ${String(index + 1).padStart(2, "0")}`;
  }
  return rawPhase.trim();
}

function PhaseCard({ step, index, total, progress, shouldReduceMotion }) {
  const theme = CARD_THEMES[index % CARD_THEMES.length];
  const Icon = PHASE_ICONS[index % PHASE_ICONS.length];
  const phaseLabel = formatPhaseLabel(step.phase, index);
  const statusMeta = PHASE_META[index % PHASE_META.length];

  const rangeStart = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.028;
  const scale = useTransform(
    progress,
    [rangeStart, 1],
    [1, shouldReduceMotion ? 1 : targetScale]
  );

  return (
    <li
      id={`timeline-phase-desktop-${index}`}
      data-phase-index={index}
      className="scroll-mt-40 sticky top-[calc(9.5rem_+_var(--card-index)_*_var(--card-step))]"
      style={{
        "--card-index": index,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{
          scale: shouldReduceMotion ? 1 : scale,
          transformOrigin: "top center",
        }}
      >
        <motion.article
          initial={shouldReduceMotion ? false : { opacity: 0.9, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.5,
            ease: EASE_EDITORIAL,
          }}
          className={`flex min-h-[290px] flex-col justify-between rounded-3xl border p-7 shadow-[0_-10px_28px_rgba(11,14,19,0.3)] md:min-h-[325px] md:p-11 ${theme.surface}`}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className={`inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl p-3.5 ${theme.iconBox}`}
              >
                <Icon className="h-6 w-6" strokeWidth={2} />
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${theme.tag}`}
              >
                {statusMeta}
              </span>
            </div>
          </div>

          <div className="mt-8 md:mt-10">
            <span
              className={`inline-flex items-center rounded-full px-4 py-1.5 font-mono text-xs font-semibold tracking-wide ${theme.pill}`}
            >
              {phaseLabel}
            </span>

            <h3 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl md:text-[2.65rem]">
              {step.title}
            </h3>

            <p
              className={`mt-3.5 max-w-2xl text-base leading-relaxed sm:text-lg ${theme.desc}`}
            >
              {step.desc}
            </p>
          </div>
        </motion.article>
      </motion.div>
    </li>
  );
}

function MobilePhaseItem({ step, index, total, isActive, isPassed, shouldReduceMotion }) {
  const theme = CARD_THEMES[index % CARD_THEMES.length];
  const Icon = PHASE_ICONS[index % PHASE_ICONS.length];
  const phaseLabel = formatPhaseLabel(step.phase, index);
  const statusMeta = PHASE_META[index % PHASE_META.length];

  return (
    <li
      id={`timeline-phase-mobile-${index}`}
      data-phase-index={index}
      className="relative scroll-mt-[9.5rem] pl-11 sm:pl-12"
    >
      {/* Milestone Node pinned to the left vertical rail */}
      <motion.span
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? { scale: 1 }
            : { scale: isActive ? 1.08 : 1 }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 360, damping: 26 }
        }
        className={`absolute left-[9px] top-7 z-10 h-3.5 w-3.5 rounded-full border-2 transition-[background-color,border-color] duration-200 ease-out ${
          isActive
            ? "border-[#f07c2e] bg-[#f07c2e]"
            : isPassed
              ? "border-[#38d9f5] bg-[#38d9f5]"
              : "border-white/35 bg-[#0b0e13]"
        }`}
      />

      <motion.article
        initial={shouldReduceMotion ? false : { opacity: 0.85, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.42,
          ease: EASE_EDITORIAL,
        }}
        className={`min-h-0 rounded-2xl border p-4 sm:p-5 ${theme.surface}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              aria-hidden="true"
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${theme.iconBox}`}
            >
              <Icon className="h-4 w-4" strokeWidth={2} />
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] ${theme.tag}`}
            >
              {statusMeta}
            </span>
          </div>
        </div>

        <div className="mt-4">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-semibold tracking-wide ${theme.pill}`}
          >
            {phaseLabel}
          </span>

          <h3 className="mt-3 font-display text-xl font-semibold leading-[1.15] tracking-tight sm:text-2xl">
            {step.title}
          </h3>

          <p
            className={`mt-2 text-pretty font-body text-[14px] leading-relaxed ${theme.desc}`}
          >
            {step.desc}
          </p>
        </div>
      </motion.article>
    </li>
  );
}

export function TimelineSection() {
  const mobileListRef = useRef(null);
  const desktopListRef = useRef(null);
  const pillStripRef = useRef(null);
  const pillRefs = useRef([]);
  const shouldReduceMotion = useReducedMotion();
  const phases = Array.isArray(TIMELINE) ? TIMELINE : [];
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress: desktopProgress } = useScroll({
    target: desktopListRef,
    offset: ["start start", "end end"],
  });

  const smoothDesktopProgress = useSpring(desktopProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobileListRef,
    offset: ["start 62%", "end 72%"],
  });

  const mobileRailScale = useSpring(mobileProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  // Auto-center active chip horizontally inside sticky telemetry bar (never scrollIntoView!)
  useEffect(() => {
    const strip = pillStripRef.current;
    const btn = pillRefs.current[activeIndex];
    if (!strip || !btn) return;
    const targetLeft =
      btn.offsetLeft - strip.clientWidth / 2 + btn.clientWidth / 2;
    const maxLeft = Math.max(0, strip.scrollWidth - strip.clientWidth);
    strip.scrollTo({
      left: Math.min(maxLeft, Math.max(0, targetLeft)),
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }, [activeIndex, shouldReduceMotion]);

  // GSAP ScrollTrigger active milestone tracking for whichever list is visible
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(max-width: 767px)", () => {
      const list = mobileListRef.current;
      if (!list) return;
      const items = list.querySelectorAll("[data-phase-index]");
      items.forEach((item, idx) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 58%",
          end: "bottom 42%",
          onToggle: (self) => {
            if (self.isActive) setActiveIndex(idx);
          },
        });
      });
    });

    mm.add("(min-width: 768px)", () => {
      const stack = desktopListRef.current;
      if (!stack) return;
      ScrollTrigger.create({
        trigger: stack,
        start: "top 45%",
        end: "bottom 65%",
        onUpdate: (self) => {
          const next = Math.min(
            phases.length - 1,
            Math.max(0, Math.round(self.progress * (phases.length - 1)))
          );
          setActiveIndex(next);
        },
      });
    });

    return () => mm.revert();
  }, [phases.length]);

  const jumpToPhase = (index) => {
    setActiveIndex(index);
    const isDesktop =
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 768px)").matches;
    const behavior = shouldReduceMotion ? "auto" : "smooth";

    if (!isDesktop) {
      const el = document.getElementById(`timeline-phase-mobile-${index}`);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 152;
        window.scrollTo({ top: Math.max(0, y), behavior });
      }
      return;
    }

    const list = desktopListRef.current;
    if (!list) return;
    const listTop = list.getBoundingClientRect().top + window.scrollY;
    const children = Array.from(list.children);
    let offset = 0;
    for (let i = 0; i < index && i < children.length; i += 1) {
      const child = children[i];
      const next = children[i + 1];
      offset += child.offsetHeight;
      if (next) {
        offset += parseFloat(window.getComputedStyle(next).marginTop) || 0;
      }
    }
    window.scrollTo({
      top: Math.max(0, listTop + offset - 160),
      behavior,
    });
  };

  if (phases.length === 0) return null;

  return (
    <section
      id="timeline"
      aria-labelledby="how-it-works-heading"
      className="relative z-10 -mt-8 scroll-mt-20 overflow-x-clip rounded-t-[2.5rem] bg-[#0b0e13] px-4 py-16 text-[#f2ede4] sm:px-8 sm:py-20 md:-mt-10 lg:py-24"
    >
      {/* Subtle lunar basin texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[680px] overflow-hidden rounded-t-[2.5rem] sm:h-[820px] lg:h-[960px]"
      >
        <img
          src="/assets/lunar-timeline-plains.webp"
          alt=""
          width={1400}
          height={788}
          loading="lazy"
          decoding="async"
          className="block h-full w-full select-none object-cover object-top opacity-[0.46]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0e13]/45 via-[#0b0e13]/20 to-[#0b0e13]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        <header className="flex flex-col items-center text-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.48,
              ease: EASE_EDITORIAL,
            }}
            className="inline-block rotate-[-1deg] rounded-full bg-[#f07c2e] px-6 py-2 text-[#101318]"
          >
            <h2
              id="how-it-works-heading"
              className="font-display text-2xl font-bold leading-none tracking-tight sm:text-3xl md:text-4xl"
            >
              How It Works
            </h2>
          </motion.div>

          <p className="mt-6 w-full max-w-2xl font-body text-base leading-relaxed text-[#b8c2cc] sm:text-lg">
            Five key milestones taking your squad from registration on 28 Dec to
            the 12-hour on-campus sprint on 30 Jan 2027.
          </p>
        </header>

        {/* Sticky Interactive Phase Telemetry Bar */}
        <div className="sticky top-[4.65rem] z-30 mt-8 rounded-2xl border border-white/15 bg-[#0b0e13]/95 p-2 sm:top-[5.15rem] sm:p-3">
          <div
            ref={pillStripRef}
            className="no-scrollbar relative flex items-center gap-1.5 overflow-x-auto overscroll-x-contain pr-6 [mask-image:linear-gradient(to_right,#000_86%,transparent_100%)] sm:pr-0 sm:[mask-image:none]"
          >
            {phases.map((step, idx) => {
              const shortDate = String(step.phase || "")
                .split("·")[0]
                .trim();
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.phase ?? idx}
                  ref={(el) => {
                    pillRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => jumpToPhase(idx)}
                  aria-current={isActive ? "step" : undefined}
                  className={`focus-ring relative inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-xl px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] transition-[color,transform] duration-150 ease-out active:scale-[0.97] sm:flex-1 sm:text-center ${
                    isActive
                      ? "text-[#101318]"
                      : "text-[#b8c2cc] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f2ede4]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="timeline-active-node"
                      aria-hidden="true"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", duration: 0.34, bounce: 0 }
                      }
                      className="absolute inset-0 rounded-xl bg-[#f07c2e]"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap tabular-nums">
                    {shortDate}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile: Precision Vertical Mission Rail (< md) */}
        <div ref={mobileListRef} className="relative mt-8 pb-2 md:hidden">
          {/* Background vertical hairline rail */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-[15px] top-5 w-[2px] rounded-full bg-white/15"
          />
          {/* Scroll-scrubbed cyan -> orange progress fill */}
          <motion.span
            aria-hidden="true"
            style={{
              scaleY: shouldReduceMotion ? 1 : mobileRailScale,
              transformOrigin: "top center",
            }}
            className="pointer-events-none absolute bottom-6 left-[15px] top-5 w-[2px] rounded-full bg-gradient-to-b from-[#38d9f5] via-[#38d9f5] to-[#f07c2e]"
          />

          <ol className="space-y-5">
            {phases.map((step, index) => (
              <MobilePhaseItem
                key={step.phase ?? `${step.title}-mobile-${index}`}
                step={step}
                index={index}
                total={phases.length}
                isActive={index === activeIndex}
                isPassed={index <= activeIndex}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </ol>
        </div>

        {/* Tablet/Desktop: Signature Stacked Phase Cards (md+) */}
        <ol
          ref={desktopListRef}
          className="relative mt-10 hidden space-y-11 pb-6 [--card-step:1.35rem] md:block"
        >
          {phases.map((step, index) => (
            <PhaseCard
              key={step.phase ?? `${step.title}-${index}`}
              step={step}
              index={index}
              total={phases.length}
              progress={smoothDesktopProgress}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

export default TimelineSection;
