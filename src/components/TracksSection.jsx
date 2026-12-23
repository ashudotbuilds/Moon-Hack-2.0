import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TRACKS } from "@/config/moonhackConfig.js";
import KineticHeading from "@/components/motion/KineticHeading.jsx";
import OrbitEmblem from "@/components/emblems/OrbitEmblem.jsx";
import CraterEmblem from "@/components/emblems/CraterEmblem.jsx";
import SignalEmblem from "@/components/emblems/SignalEmblem.jsx";
import LaunchEmblem from "@/components/emblems/LaunchEmblem.jsx";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const TRACK_THEMES = [
  {
    surface: "bg-[#08253a] text-[#f2ede4]",
    codeBadge: "bg-[#f2ede4] text-[#08253a]",
    counter: "text-[#f2ede4]/80",
    tagline: "text-[#38d9f5]",
    body: "text-[#f2ede4]/85",
    label: "text-[#f2ede4]/75",
    chip: "bg-[#f2ede4]/10 text-[#f2ede4]",
    rule: "border-[#f2ede4]/15",
    action: "text-[#f2ede4] hover:text-[#38d9f5] focus-visible:outline-[#f07c2e]",
    panelFocus: "focus-visible:outline-[#f07c2e]",
    emblemFrame: "bg-[#08253a] ring-1 ring-[#f2ede4]/20",
    Emblem: OrbitEmblem,
  },
  {
    surface: "bg-[#0a4f61] text-[#f2ede4]",
    codeBadge: "bg-[#f2ede4] text-[#0a4f61]",
    counter: "text-[#f2ede4]/80",
    tagline: "text-[#38d9f5]",
    body: "text-[#f2ede4]/90",
    label: "text-[#f2ede4]/80",
    chip: "bg-[#08253a]/30 text-[#f2ede4]",
    rule: "border-[#f2ede4]/20",
    action: "text-[#f2ede4] hover:text-[#38d9f5] focus-visible:outline-[#f07c2e]",
    panelFocus: "focus-visible:outline-[#f07c2e]",
    emblemFrame: "bg-[#0a4f61] ring-1 ring-[#f2ede4]/20",
    Emblem: CraterEmblem,
  },
  {
    surface: "bg-[#101318] text-[#f2ede4]",
    codeBadge: "bg-[#f07c2e] text-[#101318]",
    counter: "text-[#f2ede4]/80",
    tagline: "text-[#f07c2e]",
    body: "text-[#f2ede4]/85",
    label: "text-[#f2ede4]/75",
    chip: "bg-[#f2ede4]/10 text-[#f2ede4]",
    rule: "border-[#f2ede4]/15",
    action: "text-[#f2ede4] hover:text-[#f07c2e] focus-visible:outline-[#f07c2e]",
    panelFocus: "focus-visible:outline-[#f07c2e]",
    emblemFrame: "bg-[#101318] ring-1 ring-[#f2ede4]/20",
    Emblem: SignalEmblem,
  },
  {
    surface: "bg-[#f07c2e] text-[#101318]",
    codeBadge: "bg-[#101318] text-[#f2ede4]",
    counter: "text-[#101318]",
    tagline: "text-[#101318]",
    body: "text-[#101318]",
    label: "text-[#101318]",
    chip: "bg-[#f2ede4] text-[#101318]",
    rule: "border-[#101318]/20",
    action: "text-[#101318] hover:text-[#08253a] focus-visible:outline-[#101318]",
    panelFocus: "focus-visible:outline-[#101318]",
    emblemFrame: "bg-[#f07c2e] ring-1 ring-[#101318]/20",
    Emblem: LaunchEmblem,
  },
];

const THEME_BY_ID = {
  "ai-automation": 0,
  "web-cloud": 1,
  "smart-campus": 2,
  "open-innovation": 3,
};

export function TracksSection() {
  const tracks = Array.isArray(TRACKS) ? TRACKS : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);
  const shouldReduceMotion = useReducedMotion();

  if (tracks.length === 0) return null;

  const safeIndex = activeIndex < tracks.length ? activeIndex : 0;
  const activeTrack = tracks[safeIndex];
  const nextIndex = (safeIndex + 1) % tracks.length;
  const nextTrack = tracks[nextIndex];
  const themeIndex = THEME_BY_ID[activeTrack.id] ?? safeIndex;
  const theme = TRACK_THEMES[themeIndex % TRACK_THEMES.length];
  const { Emblem } = theme;

  const activeKey = activeTrack.id ?? activeTrack.code ?? String(safeIndex);
  const ideas = activeTrack.examples ?? activeTrack.ideas ?? [];
  const description = activeTrack.desc ?? activeTrack.description ?? "";
  const formattedIndex = String(safeIndex + 1).padStart(2, "0");
  const formattedTotal = String(tracks.length).padStart(2, "0");

  const focusAndSelect = (index) => {
    setActiveIndex(index);
    const nextButton = tabRefs.current[index];
    if (nextButton) {
      nextButton.focus();
    }
  };

  const handleTabKeyDown = (event, index) => {
    const count = tracks.length;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      focusAndSelect((index + 1) % count);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      focusAndSelect((index - 1 + count) % count);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusAndSelect(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusAndSelect(count - 1);
    }
  };

  return (
    <section
      id="tracks"
      aria-labelledby="tracks-heading"
      className="relative scroll-mt-20 bg-[#f2ede4] text-[#101318] px-5 sm:px-8 lg:px-10 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Editorial header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <KineticHeading
              id="tracks-heading"
              as="h2"
              text="Choose Your Frontier"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.025em] leading-[0.98] text-[#101318]"
            />
          </div>

          <p className="max-w-md text-base sm:text-lg leading-relaxed text-[#49505a] lg:text-right text-pretty">
            Four open-ended build lanes for turning a sharp idea into a working
            demo. Pick the problem space that pulls your squad forward.
          </p>
        </div>

        {/* Interactive tab selector with sliding obsidian indicator */}
        <div className="mt-10 sm:mt-12">
          <div
            role="tablist"
            aria-label="MoonHack 2.0 tracks"
            className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[#e5ddd0] p-1.5 lg:grid-cols-4 xl:inline-flex xl:flex-nowrap xl:gap-1 xl:rounded-full"
          >
            {tracks.map((track, idx) => {
              const isActive = idx === safeIndex;
              const trackKey = track.id ?? track.code ?? String(idx);
              const code =
                track.code ?? `TRK ${String(idx + 1).padStart(2, "0")}`;

              return (
                <button
                  key={trackKey}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`track-tab-${trackKey}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`track-panel-${trackKey}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(event) => handleTabKeyDown(event, idx)}
                  className={`relative rounded-xl xl:rounded-full px-3.5 py-3 sm:px-4 xl:px-5 xl:py-2.5 text-left xl:text-center transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f07c2e] ${
                    isActive
                      ? "text-[#f2ede4]"
                      : "text-[#101318]/80 hover:text-[#101318]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="trackActivePill"
                      aria-hidden="true"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-xl xl:rounded-full bg-[#101318]"
                    />
                  )}
                  <span className="relative z-10 flex flex-col xl:flex-row xl:items-center gap-0.5 xl:gap-2">
                    <span
                      className={`font-mono text-[11px] font-bold uppercase tracking-[0.16em] ${
                        isActive ? "text-[#f07c2e]" : "text-[#49505a]"
                      }`}
                    >
                      {code}
                    </span>
                    <span className="font-display text-sm font-semibold leading-snug xl:whitespace-nowrap">
                      {track.title}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected track showcase panel */}
        <div className="mt-6 sm:mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeKey}
              id={`track-panel-${activeKey}`}
              role="tabpanel"
              aria-labelledby={`track-tab-${activeKey}`}
              tabIndex={0}
              initial={
                shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.34, ease: EASE_EDITORIAL }
              }
              className={`rounded-3xl p-7 sm:p-10 lg:p-14 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${theme.surface} ${theme.panelFocus}`}
            >
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-center">
                {/* Copy column */}
                <div className="lg:col-span-8">
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex items-center rounded-full px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] ${theme.codeBadge}`}
                    >
                      {activeTrack.code ?? `TRK ${formattedIndex}`}
                    </span>
                    <span
                      className={`font-mono text-xs font-medium tabular-nums tracking-[0.16em] ${theme.counter}`}
                    >
                      {formattedIndex} / {formattedTotal}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-3xl sm:text-4xl lg:text-[3.25rem] font-bold tracking-[-0.025em] leading-[1.02]">
                    {activeTrack.title}
                  </h3>

                  {activeTrack.tagline && (
                    <p
                      className={`mt-3 font-display text-lg sm:text-xl font-medium tracking-[-0.01em] ${theme.tagline}`}
                    >
                      {activeTrack.tagline}
                    </p>
                  )}

                  {description && (
                    <p
                      className={`mt-5 max-w-2xl text-base sm:text-[17px] leading-relaxed text-pretty ${theme.body}`}
                    >
                      {description}
                    </p>
                  )}

                  {ideas.length > 0 && (
                    <div className="mt-8">
                      <p
                        className={`font-mono text-[11px] font-bold uppercase tracking-[0.2em] ${theme.label}`}
                      >
                        Example Build Ideas
                      </p>
                      <ul className="mt-3.5 flex flex-wrap gap-2.5">
                        {ideas.map((idea) => (
                          <li
                            key={idea}
                            className={`rounded-full px-4 py-2 text-sm font-medium leading-snug ${theme.chip}`}
                          >
                            {idea}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {tracks.length > 1 && nextTrack && (
                    <div
                      className={`mt-9 pt-6 border-t flex flex-wrap items-center justify-between gap-x-6 gap-y-3 ${theme.rule}`}
                    >
                      <span
                        className={`font-mono text-[11px] uppercase tracking-[0.16em] ${theme.label}`}
                      >
                        Open to any stack
                      </span>
                      <button
                        type="button"
                        onClick={() => focusAndSelect(nextIndex)}
                        className={`group inline-flex items-center gap-2 rounded-sm text-left sm:text-right font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${theme.action}`}
                      >
                        <span>Next: {nextTrack.title}</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  )}
                </div>

                {/* Desktop emblem poster */}
                <div className="hidden lg:flex lg:col-span-4 items-center justify-end">
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.95 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.38, delay: 0.05, ease: EASE_EDITORIAL }
                    }
                    className={`w-64 xl:w-72 aspect-square shrink-0 overflow-hidden rounded-2xl ${theme.emblemFrame}`}
                  >
                    <Emblem className="h-full w-full block" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default TracksSection;
