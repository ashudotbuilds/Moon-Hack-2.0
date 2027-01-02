import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import HighlightPillText from "@/components/motion/HighlightPillText.jsx";
import AnimatedStat from "@/components/motion/AnimatedStat.jsx";
import KineticHeading from "@/components/motion/KineticHeading.jsx";
import { EVENT } from "@/config/moonhackConfig.js";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

const ABOUT_SEGMENTS = [
  {
    text: "Hosted by Techno Clubs under Moonstone 2027, MoonHack 2.0 brings together creative ",
  },
  { text: "innovators", highlight: "mint" },
  { text: ", aspiring " },
  { text: "developers", highlight: "sky" },
  { text: ", and driven " },
  { text: "builders", highlight: "orange" },
  { text: " to tackle " },
  { text: "real-world", highlight: "amber" },
  {
    text: " challenges. Inspired by the next frontier, participants move beyond ideas to ship functional ",
  },
  { text: "prototypes.", highlight: "cyan" },
  { text: "\n\n" },
  { text: "Through " },
  { text: "emerging", highlight: "sky" },
  { text: " technologies and " },
  { text: "collaborative", highlight: "mint" },
  { text: " problem-solving, you will turn " },
  { text: "bold", highlight: "amber" },
  {
    text: " concepts into working solutions, test your engineering mindset, and ",
  },
  { text: "pitch", highlight: "orange" },
  {
    text: " your vision live. It\u2019s not just about writing code; it\u2019s about building what comes ",
  },
  { text: "next.", highlight: "cream" },
];

const STATS = [
  {
    key: "duration",
    value: 12,
    suffix: " Hrs",
    label: "On-Campus Build Sprint",
    note: "09:00 AM \u2013 09:00 PM \u00b7 30 Jan",
  },
  {
    key: "tracks",
    value: 4,
    label: "Frontier Build Tracks",
    note: "Stage 1 closes 18 Jan 2027",
  },
  {
    key: "shortlist",
    value: 20,
    label: "Top Teams Shortlisted",
    note: "Announced 21 Jan 2027",
  },
  {
    key: "fee",
    value: 500,
    prefix: "\u20b9",
    label: "Per Squad Registration",
    note: "3\u20134 members \u00b7 min 1 girl",
  },
];

const HOST_SEGMENTS = [
  { text: "Techno Clubs are dynamic, " },
  { text: "student-led", highlight: "mint" },
  { text: " communities where " },
  { text: "curiosity", highlight: "sky" },
  { text: " meets " },
  { text: "execution", highlight: "orange" },
  { text: "\u2014bringing together builders who go beyond the classroom to explore " },
  { text: "emerging tech", highlight: "amber" },
  { text: " and solve real-world " },
  { text: "problems.", highlight: "cyan" },
  { text: "\n\n" },
  { text: "Through " },
  { text: "hackathons", highlight: "orange" },
  { text: ", " },
  { text: "workshops", highlight: "sky" },
  { text: ", and peer " },
  { text: "mentorship", highlight: "mint" },
  { text: ", we cultivate a collaborative ecosystem focused on " },
  { text: "hands-on", highlight: "amber" },
  { text: " learning, technical excellence, and " },
  { text: "leadership.", highlight: "cream" },
];

const TABS = [
  {
    id: "mission",
    shortLabel: "Mission",
    longLabel: "01 Mission Briefing",
  },
  {
    id: "host",
    shortLabel: "Techno Clubs",
    longLabel: "02 Host and Technical Club",
  },
];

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

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();
  const isCoarsePointer = useCoarsePointer();
  const disableParallax = Boolean(shouldReduceMotion || isCoarsePointer);

  const [activeTab, setActiveTab] = useState("mission");
  const darkBandRef = useRef(null);
  const statsBandRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: darkBandRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });
  const hillsY = useTransform(smoothScroll, [0, 1], [32, -20]);

  const { scrollYProgress: sealProgress } = useScroll({
    target: statsBandRef,
    offset: ["start end", "end start"],
  });
  const sealRotate = useTransform(sealProgress, [0, 1], [-24, 48]);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 w-full bg-[#0b0e13] text-[#f2ede4]"
    >
      {/* Part A: Dark Canvas Editorial Briefing */}
      <div
        ref={darkBandRef}
        className="relative overflow-hidden bg-[#0b0e13] px-5 pt-20 pb-24 text-[#f2ede4] md:px-8 md:pt-28 md:pb-32"
      >
        {/* Distant lunar hills */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[360px] sm:h-[480px] md:h-[560px]"
        >
          <motion.img
            src="/assets/lunar-about-hills.webp"
            alt=""
            width={1344}
            height={756}
            loading="lazy"
            decoding="async"
            style={disableParallax ? undefined : { y: hillsY }}
            className="block h-full w-full select-none object-cover object-bottom opacity-[0.88] mix-blend-lighten md:brightness-[1.2] md:contrast-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b0e13] via-[#0b0e13]/25 to-transparent" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 58% at 50% 18%, rgba(11,14,19,0.58) 0%, rgba(11,14,19,0.22) 58%, transparent 100%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl">
          <motion.h2
            id="about-heading"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-center font-display text-4xl font-bold leading-none tracking-[-0.03em] text-[#f2ede4] sm:text-5xl md:text-6xl"
          >
            <span>About</span>
            <span className="inline-block rotate-[-1.5deg] rounded-2xl border-2 border-[#f2ede4] bg-[#f07c2e] px-5 py-1.5 leading-none text-[#101318]">
              MoonHack 2.0
            </span>
          </motion.h2>

          {/* Single-Row Segmented Hardware Switch */}
          <div className="mt-9 flex justify-center sm:mt-10">
            <div
              role="tablist"
              aria-label="About MoonHack 2.0 sections"
              className="grid w-full max-w-md grid-cols-2 rounded-2xl border border-white/15 bg-[#101318] p-1 sm:max-w-lg"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`about-tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`about-panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`focus-ring tactile-press relative inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-xl px-2.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] transition-[color] duration-150 sm:px-4 sm:tracking-[0.12em] ${
                      isActive
                        ? "text-[#101318]"
                        : "text-[#b8c2cc] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f2ede4]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="about-tab-indicator"
                        aria-hidden="true"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", duration: 0.36, bounce: 0 }
                        }
                        className="absolute inset-0 rounded-xl bg-[#f2ede4]"
                      />
                    )}
                    <span className="relative z-10">
                      <span className="sm:hidden">{tab.shortLabel}</span>
                      <span className="hidden sm:inline">{tab.longLabel}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Panels */}
          <div className="mt-9 min-h-[240px] sm:mt-10 sm:min-h-[260px] md:mt-12">
            <AnimatePresence mode="popLayout" initial={false}>
              {activeTab === "mission" ? (
                <motion.div
                  key="mission"
                  id="about-panel-mission"
                  role="tabpanel"
                  aria-labelledby="about-tab-mission"
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
                  }
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                >
                  <HighlightPillText
                    segments={ABOUT_SEGMENTS}
                    className="font-body text-[1.15rem] font-medium tracking-[-0.01em] text-[#f2ede4] sm:text-[1.45rem] md:text-[1.7rem]"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="host"
                  id="about-panel-host"
                  role="tabpanel"
                  aria-labelledby="about-tab-host"
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
                  }
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                >
                  <HighlightPillText
                    segments={HOST_SEGMENTS}
                    className="font-body text-[1.15rem] font-medium tracking-[-0.01em] text-[#f2ede4] sm:text-[1.45rem] md:text-[1.7rem]"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-10 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[#b8c2cc] sm:mt-12 sm:text-xs md:mt-14">
            Hosted by {EVENT.host} &middot; {EVENT.university} &middot;{" "}
            {EVENT.umbrella}
          </p>
        </div>
      </div>

      {/* Part B: Warm Cream Swiss Telemetry Ledger */}
      <div
        ref={statsBandRef}
        className="relative z-10 -mt-6 w-full rounded-t-[2.5rem] bg-[#f2ede4] px-5 pt-14 pb-14 text-[#101318] sm:pt-16 sm:pb-16 md:px-8 md:pt-20 md:pb-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-5 sm:flex-row lg:items-end lg:gap-6">
            <KineticHeading
              as="h3"
              text="A launchpad for bold ideas and real-world engineering."
              className="max-w-3xl text-center font-display text-3xl font-bold leading-[1.06] tracking-[-0.025em] text-[#101318] sm:text-left sm:text-4xl lg:text-[3.25rem]"
            />

            {/* Scroll-Coupled Rotating Archival Seal */}
            <motion.div
              aria-hidden="true"
              style={shouldReduceMotion ? undefined : { rotate: sealRotate }}
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#101318]/25 bg-[#ebe4d8] p-1.5 lg:h-24 lg:w-24 lg:p-2"
            >
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <defs>
                  <path
                    id="mh-seal-ring"
                    d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill="#101318"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="'JetBrains Mono', monospace"
                  letterSpacing="2.2"
                >
                  <textPath href="#mh-seal-ring">
                    MOONSTONE 2027 &bull; INDORE &bull;
                  </textPath>
                </text>
                <circle cx="50" cy="50" r="10" fill="#f07c2e" />
                <text
                  x="50"
                  y="53.5"
                  textAnchor="middle"
                  fill="#101318"
                  fontSize="8"
                  fontWeight="700"
                  fontFamily="'JetBrains Mono', monospace"
                >
                  2.0
                </text>
              </svg>
            </motion.div>
          </div>

          {/* 2x2 / 4x1 Swiss Specification Bento Grid */}
          <ul className="mt-10 grid grid-cols-2 border-y border-[#101318]/15 lg:mt-14 lg:grid-cols-4">
            {STATS.map((stat, idx) => (
              <li
                key={stat.key}
                className={`group flex flex-col justify-between px-3.5 py-6 transition-[background-color] duration-200 sm:px-6 sm:py-8 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#ebe4d8]/75 ${
                  idx === 0 ? "border-b border-[#101318]/15 lg:border-b-0" : ""
                } ${
                  idx === 1
                    ? "border-b border-l border-[#101318]/15 lg:border-b-0"
                    : ""
                } ${idx === 2 ? "lg:border-l lg:border-[#101318]/15" : ""} ${
                  idx === 3 ? "border-l border-[#101318]/15" : ""
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#49505a]">
                  <span>FIG. 0{idx + 1}</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#101318]/25 transition-[background-color] duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-[#f07c2e]"
                  />
                </div>
                <div className="mt-4 sm:mt-5">
                  <AnimatedStat
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    label={stat.label}
                    className="items-start text-left"
                    valueClassName="font-display text-[1.95rem] min-[380px]:text-4xl sm:text-5xl font-bold leading-[0.98] tracking-[-0.03em] text-[#101318] whitespace-nowrap"
                    labelClassName="mt-2 sm:mt-2.5 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#101318]"
                  />
                  <p className="mt-1 font-mono text-[11px] tracking-[0.02em] text-[#49505a] sm:mt-1.5 sm:text-xs">
                    {stat.note}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
