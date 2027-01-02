import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PERKS, EVENT } from "@/config/moonhackConfig.js";
import { KineticHeading } from "@/components/motion/KineticHeading.jsx";
import TactileTilt from "@/components/motion/TactileTilt.jsx";
import SpotlightCard from "@/components/reactbits/SpotlightCard.jsx";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const PERK_ICONS = [
  { src: "/assets/icons/mentorship.png", invert: false },
  { src: "/assets/icons/certificates.png", invert: true },
  { src: "/assets/icons/prizes-swag.png", invert: true },
  { src: "/assets/icons/networking.png", invert: false },
];

const CARD_PALETTES = [
  {
    surfaceHex: "#08253a",
    surface: "bg-[#08253a]",
    ink: "text-[#f2ede4]",
    body: "text-[#cdd6df]",
    iconBox: "bg-[#f2ede4] text-[#08253a]",
    isDark: true,
    spotlight: "#38d9f5",
  },
  {
    surfaceHex: "#d5f3f7",
    surface: "bg-[#d5f3f7]",
    ink: "text-[#08253a]",
    body: "text-[#163142]",
    iconBox: "bg-[#0a4f61] text-[#f2ede4]",
    isDark: false,
  },
  {
    surfaceHex: "#f2ede4",
    surface: "bg-[#f2ede4]",
    ink: "text-[#101318]",
    body: "text-[#49505a]",
    iconBox: "bg-[#101318] text-[#f2ede4]",
    isDark: false,
  },
  {
    surfaceHex: "#0a4f61",
    surface: "bg-[#0a4f61]",
    ink: "text-[#f2ede4]",
    body: "text-[#e3edf0]",
    iconBox: "bg-[#f2ede4] text-[#0a4f61]",
    isDark: true,
    spotlight: "#f2ede4",
  },
];

function PerkCard({ perk, index, shouldReduceMotion }) {
  const palette = CARD_PALETTES[index % CARD_PALETTES.length];
  const iconSpec = PERK_ICONS[index % PERK_ICONS.length];
  const description = perk.text ?? perk.desc ?? perk.description ?? "";
  const isPrizes = perk.code === "03";

  const content = (
    <div className="relative z-10 flex h-full min-h-[210px] flex-col p-6 sm:min-h-[250px] sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <span
          aria-hidden="true"
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl p-2 sm:h-12 sm:w-12 ${palette.iconBox}`}
        >
          <img
            src={iconSpec.src}
            alt=""
            width={32}
            height={32}
            loading="lazy"
            decoding="async"
            className={`h-full w-full select-none object-contain ${iconSpec.invert ? "brightness-0 invert" : ""}`}
          />
        </span>

        {isPrizes && (
          <span className="inline-flex items-center rounded-full bg-[#101318] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#f07c2e]">
            Revealing Soon
          </span>
        )}
      </div>

      <h3 className="mt-5 font-display text-2xl font-semibold leading-[1.15] tracking-[-0.02em]">
        {perk.title}
      </h3>

      <p
        className={`mt-3 font-body text-[0.95rem] leading-relaxed ${palette.body}`}
      >
        {description}
      </p>
    </div>
  );

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.48,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.06, 0.24),
        ease: EASE_EDITORIAL,
      }}
      className="h-full"
    >
      <TactileTilt maxTilt={4.5} className="h-full">
        {palette.isDark ? (
          <SpotlightCard
            theme="dark"
            spotlightColor={palette.spotlight}
            intensity={0.07}
            borderGlow={0.38}
            spotlightSize={220}
            grain={0}
            flare={false}
            style={{
              "--spotlight-card-surface": palette.surfaceHex,
              "--spotlight-card-border": "rgba(242, 237, 228, 0.14)",
              padding: 0,
            }}
            className={`h-full rounded-3xl ${palette.ink}`}
          >
            {content}
          </SpotlightCard>
        ) : (
          <article
            className={`${palette.surface} ${palette.ink} h-full rounded-3xl border border-[#101318]/12 transition-colors duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e]/50`}
          >
            {content}
          </article>
        )}
      </TactileTilt>
    </motion.div>
  );
}

function FlagshipStageCard({ index, shouldReduceMotion }) {
  const registerHref = EVENT?.registerUrl || "#register";

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.48,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.06, 0.24),
        ease: EASE_EDITORIAL,
      }}
      className="h-full"
    >
      <TactileTilt maxTilt={4.5} className="h-full">
        <a
          href={registerHref}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="target"
          className="focus-ring group flex h-full min-h-[210px] flex-col rounded-3xl border border-[#101318]/15 bg-[#f07c2e] p-6 text-[#101318] transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.985] sm:min-h-[250px] sm:p-7 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#f2ede4]"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#101318] p-2 sm:h-12 sm:w-12"
          >
            <img
              src="/assets/icons/campus-stage.png"
              alt=""
              width={32}
              height={32}
              loading="lazy"
              decoding="async"
              className="h-full w-full select-none object-contain brightness-0 invert"
            />
          </span>

          <h3 className="mt-5 font-display text-2xl font-bold leading-[1.15] tracking-[-0.02em]">
            Campus Flagship Stage
          </h3>

          <p className="mt-3 font-body text-[0.95rem] leading-relaxed text-[#101318]/90">
            Demo your working prototype live at{" "}
            {EVENT?.university ?? "Medicaps University, Indore"} under{" "}
            {EVENT?.umbrella ?? "Moonstone 2027"} and leave with real-world
            portfolio proof.
          </p>

          <span className="mt-auto inline-flex w-fit items-center gap-1.5 border-b border-[#101318]/40 pb-0.5 pt-5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#101318]">
            <span>Claim your spot</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </a>
      </TactileTilt>
    </motion.div>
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
      className="relative scroll-mt-20 overflow-hidden bg-[#0b0e13] px-5 py-14 sm:px-8 sm:py-20 lg:py-24"
    >
      {/* Subtle curved lunar rim glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[280px] sm:h-[340px] lg:h-[400px]"
      >
        <img
          src="/assets/lunar-perks-rim.webp"
          alt=""
          width={1344}
          height={756}
          loading="lazy"
          decoding="async"
          className="block h-full w-full select-none object-cover object-bottom opacity-[0.5] mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0e13] via-[#0b0e13]/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b0e13]/75 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        <div className="flex flex-col justify-start pb-2 lg:pt-6 lg:pr-6 lg:pb-0">
          <KineticHeading
            as="h2"
            id="perks-heading"
            lines={["What You Will", "Get"]}
            className="font-display text-4xl font-semibold leading-[1.03] tracking-[-0.025em] text-[#f2ede4] sm:text-5xl lg:text-[3.35rem]"
          />
          <motion.p
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.44,
              delay: shouldReduceMotion ? 0 : 0.12,
              ease: EASE_EDITORIAL,
            }}
            className="mt-5 max-w-[26ch] font-body text-base leading-relaxed text-[#b8c2cc] sm:text-[1.0625rem]"
          >
            Everything waiting for your squad at MoonHack 2.0.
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
