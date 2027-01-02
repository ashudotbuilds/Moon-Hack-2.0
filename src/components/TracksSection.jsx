import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import { TRACKS } from "@/config/moonhackConfig.js";
import KineticHeading from "@/components/motion/KineticHeading.jsx";
import Folder from "@/components/reactbits/Folder.jsx";
import SpotlightCard from "@/components/reactbits/SpotlightCard.jsx";
import TrueFocus from "@/components/reactbits/TrueFocus.jsx";
import OrbitEmblem from "@/components/emblems/OrbitEmblem.jsx";
import CraterEmblem from "@/components/emblems/CraterEmblem.jsx";
import SignalEmblem from "@/components/emblems/SignalEmblem.jsx";
import LaunchEmblem from "@/components/emblems/LaunchEmblem.jsx";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const TRACK_VISUALS = {
  "ai-automation": {
    Emblem: OrbitEmblem,
    accent: "#38d9f5",
    surface: "#08253a",
    shortLabel: "AI",
  },
  "web-cloud": {
    Emblem: CraterEmblem,
    accent: "#38d9f5",
    surface: "#0a4f61",
    shortLabel: "Web",
  },
  "smart-campus": {
    Emblem: SignalEmblem,
    accent: "#f07c2e",
    surface: "#101318",
    shortLabel: "Campus",
  },
  "open-innovation": {
    Emblem: LaunchEmblem,
    accent: "#f07c2e",
    surface: "#08253a",
    shortLabel: "Open",
  },
};

export function TracksSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState(TRACKS[0]?.id ?? "");
  const [folderOpen, setFolderOpen] = useState(false);

  const carouselRef = useRef(null);
  const pillStripRef = useRef(null);
  const cardRefs = useRef([]);
  const pillRefs = useRef([]);
  const scrollRafRef = useRef(null);
  const programmaticTimerRef = useRef(null);
  const isProgrammaticScrollRef = useRef(false);
  const lastChangeSourceRef = useRef("init");

  const centerPillForIndex = useCallback(
    (index, instant = false) => {
      const strip = pillStripRef.current;
      const btn = pillRefs.current[index];
      if (!strip || !btn) return;
      const targetLeft =
        btn.offsetLeft - strip.clientWidth / 2 + btn.clientWidth / 2;
      const maxLeft = Math.max(0, strip.scrollWidth - strip.clientWidth);
      strip.scrollTo({
        left: Math.min(maxLeft, Math.max(0, targetLeft)),
        behavior: shouldReduceMotion || instant ? "auto" : "smooth",
      });
    },
    [shouldReduceMotion]
  );

  const scrollCarouselToIndex = useCallback(
    (index, instant = false) => {
      const carousel = carouselRef.current;
      const card = cardRefs.current[index];
      if (!carousel || !card) return;
      const targetLeft =
        card.offsetLeft - (carousel.clientWidth - card.offsetWidth) / 2;
      const maxLeft = Math.max(0, carousel.scrollWidth - carousel.clientWidth);
      isProgrammaticScrollRef.current = true;
      if (programmaticTimerRef.current) {
        window.clearTimeout(programmaticTimerRef.current);
      }
      carousel.scrollTo({
        left: Math.min(maxLeft, Math.max(0, targetLeft)),
        behavior: shouldReduceMotion || instant ? "auto" : "smooth",
      });
      programmaticTimerRef.current = window.setTimeout(
        () => {
          isProgrammaticScrollRef.current = false;
        },
        shouldReduceMotion || instant ? 50 : 520
      );
    },
    [shouldReduceMotion]
  );

  const selectTrack = useCallback((trackId, source = "control") => {
    if (!TRACKS.some((t) => t.id === trackId)) return;
    lastChangeSourceRef.current = source;
    setSelectedId(trackId);
  }, []);

  // Listen for Hero emblem jumps
  useEffect(() => {
    const onSelect = (event) => {
      const targetId = event.detail?.trackId;
      if (targetId && TRACKS.some((t) => t.id === targetId)) {
        selectTrack(targetId, "external");
      }
    };
    window.addEventListener("moonhack:select-track", onSelect);
    return () => window.removeEventListener("moonhack:select-track", onSelect);
  }, [selectTrack]);

  // Keyboard shortcuts 1–4 when user is not typing in an input
  useEffect(() => {
    const onKeyDown = (event) => {
      const tag = event.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const num = Number(event.key);
      if (num >= 1 && num <= TRACKS.length) {
        const next = TRACKS[num - 1];
        if (next) selectTrack(next.id, "keyboard");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectTrack]);

  // Keep mobile pill strip & snap carousel synced when selectedId changes externally/via pill tap
  useEffect(() => {
    const index = TRACKS.findIndex((t) => t.id === selectedId);
    if (index < 0) return;
    const source = lastChangeSourceRef.current;
    if (source === "init") return;
    centerPillForIndex(index);
    if (source !== "swipe") {
      scrollCarouselToIndex(index);
    }
  }, [selectedId, centerPillForIndex, scrollCarouselToIndex]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current) window.cancelAnimationFrame(scrollRafRef.current);
      if (programmaticTimerRef.current) {
        window.clearTimeout(programmaticTimerRef.current);
      }
    };
  }, []);

  const handleCarouselScroll = () => {
    if (isProgrammaticScrollRef.current) return;
    if (scrollRafRef.current) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const carousel = carouselRef.current;
      if (!carousel) return;
      const viewportCenter = carousel.scrollLeft + carousel.clientWidth / 2;
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;
      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - viewportCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      const nextTrack = TRACKS[closestIdx];
      if (nextTrack && nextTrack.id !== selectedId) {
        lastChangeSourceRef.current = "swipe";
        setSelectedId(nextTrack.id);
      }
    });
  };

  const activeIndex = Math.max(
    0,
    TRACKS.findIndex((t) => t.id === selectedId)
  );
  const activeTrack = TRACKS[activeIndex] ?? TRACKS[0] ?? null;
  const activeVisual = activeTrack
    ? TRACK_VISUALS[activeTrack.id] ?? TRACK_VISUALS["ai-automation"]
    : null;

  const folderItems = TRACKS.map((track, idx) => ({
    code: `0${idx + 1}`,
    title: TRACK_VISUALS[track.id]?.shortLabel ?? track.title.split(" ")[0],
    bg:
      idx === 0
        ? "#08253a"
        : idx === 1
          ? "#0a4f61"
          : idx === 2
            ? "#d5f3f7"
            : "#f2ede4",
    ink: idx <= 1 ? "#f2ede4" : "#101318",
  }));

  return (
    <section
      id="tracks"
      aria-labelledby="tracks-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-[#f2ede4] px-5 py-16 text-[#101318] sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Top Banner: Official Problem Statements Releasing Soon + Interactive Folder */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
          className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#101318]/15 bg-[#08253a] px-6 py-10 text-[#f2ede4] sm:px-10 sm:py-12 lg:grid-cols-[1fr_auto]"
        >
          <div className="text-center lg:text-left">
            <KineticHeading
              id="tracks-heading"
              as="h2"
              text="Tracks & Problem Statements"
              className="font-display text-3xl font-bold leading-[1.04] tracking-[-0.025em] text-[#f2ede4] sm:text-4xl lg:text-5xl"
            />

            <p className="mt-4 max-w-[60ch] text-pretty font-body text-sm leading-relaxed text-[#d2e4ee] sm:text-base">
              Official problem statements are{" "}
              <span className="inline-flex items-center gap-1 rounded bg-[#f07c2e] px-2 py-0.5 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#101318]">
                <Lock className="h-3 w-3" aria-hidden="true" />
                Releasing Soon
              </span>{" "}
              before Stage 1 closes on{" "}
              <strong className="font-semibold text-[#f2ede4]">18 Jan 2027</strong>.
              Explore the 4 build tracks and example directions below to prep
              your squad.
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Folder
              items={folderItems}
              color="#f07c2e"
              tabColor="#c95d16"
              label="PS VAULT"
              open={folderOpen}
              onToggle={(next) => setFolderOpen(next)}
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#d2e4ee]">
              {folderOpen ? "Statements drop before 18 Jan" : "Tap folder to peek"}
            </span>
          </div>
        </motion.div>

        {/* Mobile / Tablet: Synced Pill Strip + Horizontal Snap Dossier Carousel */}
        {activeTrack && (
          <div className="mt-6 lg:hidden">
            <div className="flex items-center gap-3">
              <div
                ref={pillStripRef}
                role="tablist"
                aria-label="Hackathon build tracks"
                className="no-scrollbar relative flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto overscroll-x-contain py-1 pr-6 [mask-image:linear-gradient(to_right,#000_86%,transparent_100%)] sm:[mask-image:none]"
              >
                {TRACKS.map((track, idx) => {
                  const isSelected = track.id === activeTrack.id;
                  const shortLabel =
                    TRACK_VISUALS[track.id]?.shortLabel ??
                    track.title.split(" ")[0];
                  return (
                    <button
                      key={track.id}
                      id={`mobile-track-tab-${track.id}`}
                      ref={(el) => {
                        pillRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`mobile-track-card-${track.id}`}
                      onClick={() => selectTrack(track.id, "pill")}
                      className={`focus-ring relative inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-[color,border-color,transform] duration-150 ease-out active:scale-[0.97] ${
                        isSelected
                          ? "border-[#101318] text-[#f2ede4]"
                          : "border-[#101318]/18 bg-[#ebe4d8]/80 text-[#101318] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#101318]/40"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="mobile-track-pill"
                          aria-hidden="true"
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { type: "spring", duration: 0.34, bounce: 0 }
                          }
                          className="absolute inset-0 rounded-full bg-[#101318]"
                        />
                      )}
                      <span className="relative z-10 whitespace-nowrap">
                        {shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              ref={carouselRef}
              onScroll={handleCarouselScroll}
              className="no-scrollbar relative -mx-5 mt-3 flex snap-x snap-mandatory gap-3.5 overflow-x-auto overscroll-x-contain px-5 pb-3 pt-1 sm:-mx-8 sm:px-8"
            >
              {TRACKS.map((track, idx) => {
                const visual =
                  TRACK_VISUALS[track.id] ?? TRACK_VISUALS["ai-automation"];
                const CardEmblem = visual.Emblem;
                return (
                  <article
                    key={track.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    id={`mobile-track-card-${track.id}`}
                    role="tabpanel"
                    aria-labelledby={`mobile-track-tab-${track.id}`}
                    className="flex w-[86vw] max-w-[360px] shrink-0 snap-center flex-col justify-between gap-5 rounded-3xl border border-[#101318]/18 bg-[#0b0e13] p-5 text-[#f2ede4] sm:p-6"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-[#f2ede4]">
                            {track.title}
                          </h3>
                        </div>

                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/15">
                          <CardEmblem
                            showBadge={false}
                            className="block h-full w-full"
                          />
                        </div>
                      </div>

                      <p className="mt-2.5 font-mono text-[12px] font-medium leading-snug tracking-[0.02em] text-[#38d9f5]">
                        {track.tagline}
                      </p>

                      <p className="mt-3.5 font-body text-sm leading-relaxed text-[#d2d9e1]">
                        {track.desc}
                      </p>

                      <div className="mt-4 border-t border-white/12 pt-4">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#d2d9e1]">
                          Example Build Directions
                        </p>
                        <ul className="mt-2.5 divide-y divide-white/10 border-y border-white/10">
                          {track.examples.map((ex) => (
                            <li
                              key={ex}
                              className="flex items-start gap-2.5 py-2.5 font-body text-[13px] leading-snug text-[#f2ede4]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#f07c2e]"
                              />
                              <span>{ex}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <a
                      href="#register"
                      className="focus-ring group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#f07c2e] px-5 py-2.5 font-body text-sm font-bold text-[#101318] transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#f2ede4]"
                    >
                      <span>Register for this Track</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Desktop: Interactive 2-Pane Track Dossier Explorer */}
        {activeTrack && activeVisual && (
          <div className="hidden lg:mt-8 lg:grid lg:grid-cols-12 lg:gap-8">
            {/* Left Index Tabs */}
            <div
              role="tablist"
              aria-label="Hackathon build tracks"
              aria-orientation="vertical"
              className="flex flex-col gap-2.5 lg:col-span-5"
            >
              {TRACKS.map((track, idx) => {
                const isSelected = track.id === activeTrack.id;
                const visual = TRACK_VISUALS[track.id];
                const SmallEmblem = visual?.Emblem ?? OrbitEmblem;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    id={`track-tab-${track.id}`}
                    aria-selected={isSelected}
                    aria-controls={`track-panel-${track.id}`}
                    onClick={() => selectTrack(track.id, "desktop")}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown") {
                        e.preventDefault();
                        selectTrack(
                          TRACKS[(idx + 1) % TRACKS.length].id,
                          "desktop"
                        );
                      } else if (e.key === "ArrowUp") {
                        e.preventDefault();
                        selectTrack(
                          TRACKS[(idx - 1 + TRACKS.length) % TRACKS.length].id,
                          "desktop"
                        );
                      }
                    }}
                    className={`focus-ring group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-[color,border-color,transform] duration-150 ease-out active:scale-[0.985] ${
                      isSelected
                        ? "border-[#101318] text-[#f2ede4]"
                        : "border-[#101318]/15 bg-[#ebe4d8]/75 text-[#101318] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#101318]/40"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="track-dossier-active"
                        aria-hidden="true"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", duration: 0.38, bounce: 0 }
                        }
                        className="absolute inset-0 -z-0 bg-[#101318]"
                      />
                    )}

                    <span className="relative z-10 h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-black/15">
                      <SmallEmblem
                        showBadge={false}
                        className="block h-full w-full"
                      />
                    </span>

                    <span className="relative z-10 min-w-0 flex-1">
                      <span className="block truncate font-display text-lg font-bold tracking-[-0.02em]">
                        {track.title}
                      </span>
                    </span>

                    <kbd
                      aria-hidden="true"
                      className={`relative z-10 hidden h-6 w-6 shrink-0 items-center justify-center rounded border font-mono text-[11px] font-bold sm:inline-flex ${
                        isSelected
                          ? "border-white/25 bg-white/10 text-[#f2ede4]"
                          : "border-[#101318]/20 bg-[#f2ede4] text-[#49505a]"
                      }`}
                    >
                      {idx + 1}
                    </kbd>
                  </button>
                );
              })}
              <p className="mt-1 hidden px-1 font-mono text-xs uppercase tracking-[0.08em] text-[#49505a] lg:block">
                Press keys [1]&ndash;[4] or arrow keys to switch tracks
              </p>
            </div>

            {/* Right Active Dossier Panel */}
            <div className="lg:col-span-7">
              <SpotlightCard
                theme="dark"
                spotlightColor={activeVisual.accent}
                intensity={0.07}
                borderGlow={0.42}
                spotlightSize={280}
                grain={0}
                flare={false}
                style={{
                  "--spotlight-card-surface": "#0b0e13",
                  "--spotlight-card-border": "rgba(16, 19, 24, 0.18)",
                }}
                className="h-full min-h-[380px] rounded-3xl p-6 text-[#f2ede4] sm:p-8 lg:p-10"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={activeTrack.id}
                    id={`track-panel-${activeTrack.id}`}
                    role="tabpanel"
                    aria-labelledby={`track-tab-${activeTrack.id}`}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 12, scale: 0.99 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -8, scale: 0.99 }
                    }
                    transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                    className="relative z-10 flex h-full flex-col justify-between gap-7"
                  >
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-[#f2ede4] sm:text-4xl">
                            {activeTrack.title}
                          </h3>
                        </div>

                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/15">
                          <activeVisual.Emblem
                            showBadge={false}
                            className="block h-full w-full"
                          />
                        </div>
                      </div>

                      <div className="mt-3 font-mono text-xs font-medium tracking-[0.04em] text-[#38d9f5] sm:text-sm">
                        <TrueFocus
                          sentence={activeTrack.tagline}
                          borderColor="#f07c2e"
                          animationDuration={0.38}
                          pauseBetweenAnimations={2.4}
                          blurAmount={0}
                        />
                      </div>

                      <p className="mt-5 font-body text-base leading-relaxed text-[#d2d9e1]">
                        {activeTrack.desc}
                      </p>

                      {/* Example Directions Blueprint */}
                      <div className="mt-6 border-t border-white/12 pt-5">
                        <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#d2d9e1]">
                          Example Build Directions
                        </p>
                        <ul className="mt-3.5 divide-y divide-white/10 border-y border-white/10">
                          {activeTrack.examples.map((ex) => (
                            <li
                              key={ex}
                              className="flex items-start gap-3 py-3 font-body text-sm text-[#f2ede4]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#f07c2e]"
                              />
                              <span>{ex}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#b8c2cc]">
                        Problem statements lock before 18 Jan 2027
                      </span>
                      <a
                        href="#register"
                        className="focus-ring group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#f07c2e] px-5 py-2.5 font-body text-sm font-bold text-[#101318] transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#f2ede4]"
                      >
                        <span>Register for this Track</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-150 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </SpotlightCard>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default TracksSection;
