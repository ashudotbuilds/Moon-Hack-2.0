import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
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
    key: "edition",
    value: 2,
    displayOverride: "2.0",
    label: "Edition \u00b7 Moonstone 2027",
  },
  {
    key: "tracks",
    value: 4,
    label: "Build Tracks",
  },
  {
    key: "launch",
    value: 30,
    suffix: " Jan",
    label: "2027 Launch",
  },
  {
    key: "hands-on",
    value: 100,
    suffix: "%",
    label: "Hands-On Building",
  },
];

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();
  const darkBandRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: darkBandRef,
    offset: ["start end", "end start"],
  });
  const hillsY = useTransform(scrollYProgress, [0, 1], [28, -18]);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 w-full bg-[#0b0e13] text-[#f2ede4]"
    >
      {/* Part A: Dark Canvas Editorial Statement */}
      <div
        ref={darkBandRef}
        className="relative overflow-hidden bg-[#0b0e13] text-[#f2ede4] pt-24 pb-28 md:pt-36 md:pb-40 px-5 md:px-8"
      >
        {/* Distant lunar hills rising softly behind the lower half of the statement */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[420px] sm:h-[520px] md:h-[620px]"
        >
          <motion.img
            src="/assets/lunar-about-hills.jpg"
            alt=""
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            style={shouldReduceMotion ? undefined : { y: hillsY }}
            className="block h-full w-full select-none object-cover object-bottom opacity-[0.95] brightness-[1.28] contrast-[1.08] mix-blend-lighten will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b0e13] via-[#0b0e13]/15 to-transparent" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 58% at 50% 18%, rgba(11,14,19,0.52) 0%, rgba(11,14,19,0.16) 58%, transparent 100%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl">
          <motion.h2
            id="about-heading"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-center font-display text-4xl font-bold tracking-[-0.03em] text-[#f2ede4] sm:text-5xl md:text-6xl leading-none"
          >
            <span>About</span>
            <span className="inline-block rounded-2xl bg-[#f07c2e] text-[#101318] border-2 border-[#f2ede4] px-5 py-1.5 rotate-[-1.5deg] leading-none">
              MoonHack 2.0
            </span>
          </motion.h2>

          <HighlightPillText
            segments={ABOUT_SEGMENTS}
            className="mt-14 md:mt-20 font-body text-[1.25rem] sm:text-[1.5rem] md:text-[1.75rem] font-medium text-[#f2ede4] tracking-[-0.01em]"
          />

          <p className="mt-14 md:mt-16 text-center font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#b8c2cc]">
            Hosted by {EVENT.host} {"\u00b7"} {EVENT.university} {"\u00b7"}{" "}
            {EVENT.umbrella}
          </p>
        </div>
      </div>

      {/* Part B: Full-Bleed Warm Moonstone Cream Stats Band */}
      <div className="relative z-10 w-full bg-[#f2ede4] text-[#101318] rounded-t-[2.5rem] -mt-6 pt-20 pb-20 px-5 md:px-8">
        <div className="mx-auto max-w-6xl">
          <KineticHeading
            as="h3"
            text="A launchpad for bold ideas and real-world engineering."
            className="mx-auto max-w-4xl text-center font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-[#101318] sm:text-4xl md:text-5xl lg:text-[3.5rem]"
          />

          <ul className="mt-16 md:mt-20 grid grid-cols-2 gap-x-8 gap-y-12 md:gap-x-12 lg:grid-cols-4">
            {STATS.map((stat) => (
              <li key={stat.key} className="flex justify-center">
                <AnimatedStat
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  displayOverride={stat.displayOverride}
                  label={stat.label}
                  className="items-center text-center"
                  valueClassName="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.98] tracking-[-0.03em] text-[#101318] whitespace-nowrap"
                  labelClassName="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#49505a]"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
