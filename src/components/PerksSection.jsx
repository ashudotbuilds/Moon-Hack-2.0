import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PERKS, EVENT } from "@/config/moonhackConfig.js";
import { KineticHeading } from "@/components/motion/KineticHeading.jsx";
import { LaunchEmblem } from "@/components/emblems/LaunchEmblem.jsx";
import { StarEmblem } from "@/components/emblems/StarEmblem.jsx";
import { CraterEmblem } from "@/components/emblems/CraterEmblem.jsx";
import OrbitEmblem from "@/components/emblems/OrbitEmblem.jsx";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const CARD_PALETTES = [
  {
    surface: "bg-[#08253a]",
    ink: "text-[#f2ede4]",
    body: "text-[#f2ede4]/85",
    emblemRing: "",
  },
  {
    surface: "bg-[#d5f3f7]",
    ink: "text-[#08253a]",
    body: "text-[#163142]/85",
    emblemRing: "ring-1 ring-[#0a4f61]/15",
  },
  {
    surface: "bg-[#f2ede4]",
    ink: "text-[#101318]",
    body: "text-[#101318]/80",
    emblemRing: "",
  },
  {
    surface: "bg-[#0a4f61]",
    ink: "text-[#f2ede4]",
    body: "text-[#f2ede4]/85",
    emblemRing: "ring-1 ring-[#f2ede4]/20",
  },
];

const EMBLEM_COMPONENTS = [
  (props) => <LaunchEmblem {...props} />,
  (props) => <StarEmblem {...props} />,
  (props) => <CraterEmblem {...props} />,
  (props) => <OrbitEmblem {...props} />,
];

const STAGGER_OFFSETS = [
  "lg:mt-0",
  "lg:mt-0",
  "lg:mt-0",
  "lg:mt-0",
  "lg:mt-0",
];

function PerkCard({ perk, index, shouldReduceMotion }) {
  const palette = CARD_PALETTES[index % CARD_PALETTES.length];
  const renderEmblem = EMBLEM_COMPONENTS[index % EMBLEM_COMPONENTS.length];
  const offsetClass = STAGGER_OFFSETS[index % STAGGER_OFFSETS.length];
  const description = perk.text ?? perk.desc ?? perk.description ?? "";

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: {
          duration: shouldReduceMotion ? 0 : 0.52,
          delay: shouldReduceMotion ? 0 : Math.min(index * 0.06, 0.24),
          ease: EASE_EDITORIAL,
        },
      }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -6,
              transition: { duration: 0.24, ease: EASE_EDITORIAL },
            }
      }
      viewport={{ once: true, amount: "some" }}
      className={`${palette.surface} ${palette.ink} ${offsetClass} h-full rounded-3xl p-6 md:p-7 flex flex-col justify-between will-change-transform`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-lg overflow-hidden ${palette.emblemRing}`}
          aria-hidden="true"
        >
          {renderEmblem({ className: "w-full h-full !rounded-none block" })}
        </div>
        <h3 className="font-display text-2xl sm:text-[1.65rem] font-semibold tracking-[-0.02em] leading-[1.12] pt-0.5">
          {perk.title}
        </h3>
      </div>

      <p
        className={`mt-6 font-body text-[0.9375rem] sm:text-base leading-relaxed ${palette.body}`}
      >
        {description}
      </p>
    </motion.article>
  );
}

function FlagshipStageCard({ index, shouldReduceMotion }) {
  const palette = CARD_PALETTES[index % CARD_PALETTES.length];
  const offsetClass = STAGGER_OFFSETS[index % STAGGER_OFFSETS.length];
  const registerHref = EVENT?.registerUrl || "#register";

  return (
    <motion.a
      href={registerHref}
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: {
          duration: shouldReduceMotion ? 0 : 0.52,
          delay: shouldReduceMotion ? 0 : Math.min(index * 0.06, 0.24),
          ease: EASE_EDITORIAL,
        },
      }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -6,
              transition: { duration: 0.24, ease: EASE_EDITORIAL },
            }
      }
      viewport={{ once: true, amount: "some" }}
      className={`${palette.surface} ${palette.ink} ${offsetClass} group h-full rounded-3xl p-6 md:p-7 flex flex-col justify-between will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f07c2e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b0e13]`}
    >
      <div className="flex items-start gap-4">
        <div
          className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-lg bg-[#f07c2e] text-[#101318] flex items-center justify-center"
          aria-hidden="true"
        >
          <ArrowUpRight className="w-6 h-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        <h3 className="font-display text-2xl sm:text-[1.65rem] font-semibold tracking-[-0.02em] leading-[1.12] pt-0.5">
          Campus Flagship Stage
        </h3>
      </div>

      <div className="mt-6 space-y-4">
        <p
          className={`font-body text-[0.9375rem] sm:text-base leading-relaxed ${palette.body}`}
        >
          Demo your working prototype live at{" "}
          {EVENT?.university ?? "Medicaps University, Indore"} under{" "}
          {EVENT?.umbrella ?? "Moonstone 2027"} and leave with real-world
          portfolio proof.
        </p>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#f07c2e]">
          <span>Claim your spot</span>
          <ArrowUpRight
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </motion.a>
  );
}

export function PerksSection() {
  const shouldReduceMotion = useReducedMotion();
  const perks = Array.isArray(PERKS) ? PERKS : [];

  if (perks.length === 0) return null;

  const showHighlightCard = perks.length === 4;

  return (
    <section
      id="perks"
      aria-labelledby="perks-heading"
      className="relative overflow-hidden bg-[#0b0e13] py-16 sm:py-20 lg:py-24 px-5 md:px-8"
    >
      {/* Subtle curved lunar rim glow cradling the bottom of the perks band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[280px] sm:h-[340px] lg:h-[400px]"
      >
        <img
          src="/assets/lunar-perks-rim.jpg"
          alt=""
          width={1600}
          height={900}
          loading="lazy"
          decoding="async"
          className="block h-full w-full select-none object-cover object-bottom opacity-[0.52] mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0e13] via-[#0b0e13]/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b0e13]/75 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 items-stretch">
        <div className="flex flex-col justify-start lg:pt-6 lg:pr-6 pb-2 lg:pb-0">
          <KineticHeading
            as="h2"
            id="perks-heading"
            lines={["What You Will", "Get"]}
            className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-[-0.025em] leading-[1.03] text-[#f2ede4]"
          />
          <motion.p
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
              transition: {
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : 0.14,
                ease: EASE_EDITORIAL,
              },
            }}
            viewport={{ once: true, amount: "some" }}
            className="mt-5 max-w-[26ch] font-body text-base sm:text-[1.0625rem] leading-relaxed text-[#b8c2cc]"
          >
            Everything waiting for you at MoonHack 2.0.
          </motion.p>
        </div>

        {perks.map((perk, index) => (
          <PerkCard
            key={perk.code ?? perk.title ?? index}
            perk={perk}
            index={index}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}

        {showHighlightCard && (
          <FlagshipStageCard
            index={perks.length}
            shouldReduceMotion={shouldReduceMotion}
          />
        )}
      </div>
    </section>
  );
}

export default PerksSection;
