import { useRef, useState } from "react";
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
import { ABOUT_CLUBS, EVENT } from "@/config/moonhackConfig.js";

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

const CLUB_PILLARS = [
  "Student-Led Communities",
  "Hands-On Workshops",
  "Peer Mentorship",
  "Technical Excellence",
];

const TABS = [
  { id: "mission", label: "01 // Mission Briefing" },
  { id: "host", label: "02 // Host: Techno Clubs" },
];

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();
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
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[380px] sm:h-[480px] md:h-[560px]"
        >
          <motion.img
            src="/assets/lunar-about-hills.jpg"
            alt=""
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            style={shouldReduceMotion ? undefined : { y: hillsY }}
            className="block h-full w-full select-none object-cover object-bottom opacity-[0.88] brightness-[1.2] contrast-[1.06] mix-blend-lighten"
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

          {/* Segmented Hardware Switch */}
          <div className="mt-10 flex justify-center">
            <div
              role="tablist"
              aria-label="About MoonHack 2.0 sections"
              className="inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-white/15 bg-[#101318] p-1.5"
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
                    className={`focus-ring tactile-press relative rounded-xl px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-colors duration-150 ${
                      isActive
                        ? "text-[#101318]"
                        : "text-[#b8c2cc] hover:text-[#f2ede4]"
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
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Panels */}
          <div className="mt-10 min-h-[260px] md:mt-12">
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
                    className="font-body text-[1.2rem] font-medium tracking-[-0.01em] text-[#f2ede4] sm:text-[1.45rem] md:text-[1.7rem]"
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
                  className="rounded-3xl border border-white/15 bg-[#101318] p-7 text-left sm:p-10"
                >
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#38d9f5]">
                    {ABOUT_CLUBS.eyebrow}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-[#f2ede4] sm:text-3xl">
                    {ABOUT_CLUBS.title}
                  </h3>
                  <div className="mt-5 space-y-4 font-body text-base leading-relaxed text-[#d2d9e1] sm:text-lg">
                    {ABOUT_CLUBS.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-6">
                    {CLUB_PILLARS.map((pillar) => (
                      <span
                        key={pillar}
                        className="rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#f2ede4]"
                      >
                        {pillar}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-12 text-center font-mono text-xs uppercase tracking-[0.14em] text-[#b8c2cc] md:mt-14">
            Hosted by {EVENT.host} &middot; {EVENT.university} &middot;{" "}
            {EVENT.umbrella}
          </p>
        </div>
      </div>

      {/* Part B: Warm Cream Swiss Telemetry Ledger */}
      <div
        ref={statsBandRef}
        className="relative z-10 -mt-6 w-full rounded-t-[2.5rem] bg-[#f2ede4] px-5 pt-16 pb-16 text-[#101318] md:px-8 md:pt-20 md:pb-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:items-end">
            <KineticHeading
              as="h3"
              text="A launchpad for bold ideas and real-world engineering."
              className="max-w-3xl text-center font-display text-3xl font-bold leading-[1.06] tracking-[-0.025em] text-[#101318] sm:text-4xl lg:text-left lg:text-[3.25rem]"
            />

            {/* Scroll-Coupled Rotating Archival Seal */}
            <motion.div
              aria-hidden="true"
              style={shouldReduceMotion ? undefined : { rotate: sealRotate }}
              className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-full border border-[#101318]/25 bg-[#ebe4d8] p-2 lg:flex"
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

          {/* 1px Swiss Specification Grid */}
          <ul className="mt-12 grid grid-cols-1 divide-y divide-[#101318]/15 border-y border-[#101318]/15 sm:grid-cols-2 sm:divide-y-0 lg:mt-14 lg:grid-cols-4 lg:divide-x">
            {STATS.map((stat, idx) => (
              <li
                key={stat.key}
                className={`group flex flex-col justify-between px-4 py-8 transition-colors duration-200 hover:bg-[#ebe4d8]/75 sm:px-6 ${
                  idx === 1 || idx === 3
                    ? "sm:border-l sm:border-[#101318]/15 lg:border-l-0"
                    : ""
                } ${
                  idx >= 2
                    ? "sm:border-t sm:border-[#101318]/15 lg:border-t-0"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#49505a]">
                  <span>FIG. 0{idx + 1}</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#101318]/25 transition-colors duration-200 group-hover:bg-[#f07c2e]"
                  />
                </div>
                <div className="mt-5">
                  <AnimatedStat
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    label={stat.label}
                    className="items-start text-left"
                    valueClassName="font-display text-4xl sm:text-5xl font-bold leading-[0.98] tracking-[-0.03em] text-[#101318] whitespace-nowrap"
                    labelClassName="mt-2.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#101318]"
                  />
                  <p className="mt-1.5 font-mono text-xs tracking-[0.02em] text-[#49505a]">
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
