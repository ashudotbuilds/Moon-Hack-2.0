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
  const counterLabel = `MILESTONE ${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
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
      id={`timeline-phase-${index}`}
      data-phase-index={index}
      className="scroll-mt-36 sticky top-[calc(8.75rem_+_var(--card-index)_*_var(--card-step))] md:top-[calc(9.5rem_+_var(--card-index)_*_var(--card-step))]"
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

            <span
              className={`pt-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] tabular-nums ${theme.counter}`}
            >
              {counterLabel}
            </span>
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

export function TimelineSection() {
  const stackRef = useRef(null);
  const railFillRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const phases = Array.isArray(TIMELINE) ? TIMELINE : [];
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  // GSAP ScrollTrigger scrubbed trajectory bar + active milestone tracking
  useEffect(() => {
    const stack = stackRef.current;
    const fill = railFillRef.current;
    if (!stack) return undefined;

    const mm = gsap.matchMedia();
    mm.add("all", () => {
      if (fill) {
        gsap.fromTo(
          fill,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stack,
              start: "top 40%",
              end: "bottom 75%",
              scrub: 0.4,
            },
          }
        );
      }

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
    const el = document.getElementById(`timeline-phase-${index}`);
    if (el) {
      el.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  if (phases.length === 0) return null;

  return (
    <section
      id="timeline"
      aria-labelledby="how-it-works-heading"
      className="relative z-10 -mt-8 overflow-x-clip rounded-t-[2.5rem] bg-[#0b0e13] px-5 py-16 text-[#f2ede4] sm:px-8 sm:py-20 md:-mt-10 lg:py-24"
    >
      {/* Subtle lunar basin texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[680px] overflow-hidden rounded-t-[2.5rem] sm:h-[820px] lg:h-[960px]"
      >
        <img
          src="/assets/lunar-timeline-plains.jpg"
          alt=""
          width={1600}
          height={900}
          loading="lazy"
          decoding="async"
          className="block h-full w-full select-none object-cover object-top opacity-[0.52] mix-blend-lighten"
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
        <div className="sticky top-[4.65rem] z-30 mt-8 rounded-2xl border border-white/15 bg-[#0b0e13]/95 p-2.5 sm:top-[5.15rem] sm:p-3">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            {phases.map((step, idx) => {
              const shortDate = String(step.phase || "")
                .split("·")[0]
                .trim();
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.phase ?? idx}
                  type="button"
                  onClick={() => jumpToPhase(idx)}
                  aria-current={isActive ? "step" : undefined}
                  className={`focus-ring tactile-press relative shrink-0 rounded-xl px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] transition-colors duration-150 sm:flex-1 sm:text-center ${
                    isActive
                      ? "text-[#101318]"
                      : "text-[#b8c2cc] hover:text-[#f2ede4]"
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
                  <span className="relative z-10 whitespace-nowrap">
                    0{idx + 1} &middot; {shortDate}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Scrubbed Trajectory Progress Line */}
          <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/12">
            <div
              ref={railFillRef}
              className="h-full w-full origin-left bg-[#38d9f5]"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>

        <ol
          ref={stackRef}
          className="relative mt-8 space-y-8 pb-4 [--card-step:1rem] md:mt-10 md:space-y-11 md:pb-6 md:[--card-step:1.35rem]"
        >
          {phases.map((step, index) => (
            <PhaseCard
              key={step.phase ?? `${step.title}-${index}`}
              step={step}
              index={index}
              total={phases.length}
              progress={smoothProgress}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

export default TimelineSection;
