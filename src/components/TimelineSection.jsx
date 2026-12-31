import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { CalendarCheck, Clock, Megaphone, CheckCircle2, Rocket } from "lucide-react";
import { TIMELINE } from "@/config/moonhackConfig.js";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const PHASE_ICONS = [CalendarCheck, Clock, Megaphone, CheckCircle2, Rocket];

const CARD_THEMES = [
  {
    surface: "bg-[#f2ede4] text-[#101318] border-[#101318]/10",
    desc: "text-[#2d333b]",
    pill: "bg-[#101318] text-[#f2ede4]",
    iconBox: "bg-[#101318] text-[#f2ede4]",
    counter: "text-[#49505a]",
  },
  {
    surface: "bg-[#08253a] text-[#f2ede4] border-[#f2ede4]/15",
    desc: "text-[#cdd6df]",
    pill: "bg-[#0b0e13] text-[#f2ede4] border border-[#f2ede4]/20",
    iconBox: "bg-[#f2ede4] text-[#08253a]",
    counter: "text-[#b8c2cc]",
  },
  {
    surface: "bg-[#0a4f61] text-[#f2ede4] border-[#f2ede4]/20",
    desc: "text-[#e3edf0]",
    pill: "bg-[#0b0e13] text-[#f2ede4] border border-[#f2ede4]/20",
    iconBox: "bg-[#f2ede4] text-[#0a4f61]",
    counter: "text-[#d5e3e7]",
  },
  {
    surface: "bg-[#f07c2e] text-[#101318] border-[#101318]/15",
    desc: "text-[#171a1f]",
    pill: "bg-[#101318] text-[#f2ede4]",
    iconBox: "bg-[#101318] text-[#f2ede4]",
    counter: "text-[#261a12]",
  },
  {
    surface: "bg-[#101318] text-[#f2ede4] border-[#f2ede4]/20",
    desc: "text-[#d2d9e1]",
    pill: "bg-[#f07c2e] text-[#101318]",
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
  const counterLabel = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  const rangeStart = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(
    progress,
    [rangeStart, 1],
    [1, shouldReduceMotion ? 1 : targetScale]
  );

  return (
    <li
      className="sticky top-[calc(7rem_+_var(--card-index)_*_var(--card-step))] md:top-[calc(8rem_+_var(--card-index)_*_var(--card-step))]"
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
          initial={shouldReduceMotion ? false : { opacity: 0.9, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: EASE_EDITORIAL }}
          className={`flex min-h-[300px] flex-col justify-between rounded-3xl border p-8 shadow-[0_-10px_28px_rgba(11,14,19,0.28)] md:min-h-[340px] md:p-12 ${theme.surface}`}
        >
          <div className="flex items-start justify-between gap-4">
            <span
              aria-hidden="true"
              className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${theme.iconBox}`}
            >
              <Icon className="h-7 w-7" strokeWidth={2} />
            </span>

            <span
              aria-hidden="true"
              className={`pt-1 font-mono text-xs font-medium tracking-[0.2em] ${theme.counter}`}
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

            <h3 className="mt-5 font-display text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl md:text-[2.75rem]">
              {step.title}
            </h3>

            <p className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${theme.desc}`}>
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
  const shouldReduceMotion = useReducedMotion();
  const phases = Array.isArray(TIMELINE) ? TIMELINE : [];

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  if (phases.length === 0) return null;

  return (
    <section
      id="timeline"
      aria-labelledby="how-it-works-heading"
      className="relative z-10 -mt-8 overflow-x-clip rounded-t-[2.5rem] bg-[#0b0e13] px-5 py-16 text-[#f2ede4] sm:px-8 sm:py-20 md:-mt-10 lg:py-24"
    >
      {/* Subtle high-altitude lunar basin texture receding into obsidian */}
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
          className="block h-full w-full select-none object-cover object-top opacity-[0.58] mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0e13]/45 via-[#0b0e13]/15 to-[#0b0e13]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 60% at 50% 42%, rgba(11,14,19,0.28) 0%, rgba(11,14,19,0.08) 58%, rgba(11,14,19,0.72) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        <header className="flex flex-col items-center text-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: EASE_EDITORIAL }}
            className="inline-block rotate-[-1deg] rounded-full bg-[#f07c2e] px-6 py-2 text-[#101318]"
          >
            <h2
              id="how-it-works-heading"
              className="font-display text-2xl font-bold leading-none tracking-tight sm:text-3xl md:text-4xl"
            >
              How It Works
            </h2>
          </motion.div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: EASE_EDITORIAL,
            }}
            className="mt-10 w-full max-w-3xl rounded-2xl border border-[#f2ede4]/15 px-6 py-6 text-left text-base leading-relaxed text-[#b8c2cc] sm:text-lg md:mt-12 md:px-10 md:py-7 md:text-center"
          >
            Five key milestones taking your squad from registration on 28 Dec to the 12-hour
            on-campus sprint on 30 Jan 2027.
          </motion.p>
        </header>

        <ol
          ref={stackRef}
          className="relative mt-10 space-y-8 pb-4 [--card-step:1.125rem] md:mt-12 md:space-y-12 md:pb-6 md:[--card-step:1.5rem]"
        >
          {phases.map((step, index) => (
            <PhaseCard
              key={step.phase ?? `${step.title}-${index}`}
              step={step}
              index={index}
              total={phases.length}
              progress={scrollYProgress}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

export default TimelineSection;
