import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCheck } from "lucide-react";
import { KineticHeading } from "@/components/motion/KineticHeading.jsx";
import { AUDIENCE, DIFFERENTIATORS, EVENT, RULES } from "@/config/moonhackConfig.js";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const VIEWPORT_CONFIG = { once: true, amount: "some" };

function getDiffCellClasses(idx) {
  const mobileColumn =
    idx % 2 === 1
      ? "border-l border-[#101318]/15 pl-3 pr-0 max-[340px]:border-l-0 max-[340px]:px-0 sm:pl-7 sm:pr-0"
      : "border-l-0 pl-0 pr-3 max-[340px]:px-0 sm:pl-0 sm:pr-7";

  const lgMod = idx % 4;
  let lgColumn = "lg:border-l lg:border-[#101318]/15 lg:px-7";
  if (lgMod === 0) {
    lgColumn = "lg:border-l-0 lg:pl-0 lg:pr-7";
  } else if (lgMod === 3) {
    lgColumn = "lg:border-l lg:border-[#101318]/15 lg:pl-7 lg:pr-0";
  }

  return `group relative min-w-0 border-t border-[#101318]/15 py-5 sm:py-9 ${mobileColumn} ${lgColumn}`;
}

export function AudienceAndRules() {
  const shouldReduceMotion = useReducedMotion();
  const audience = Array.isArray(AUDIENCE) ? AUDIENCE : [];
  const differentiators = Array.isArray(DIFFERENTIATORS) ? DIFFERENTIATORS : [];
  const rules = Array.isArray(RULES) ? RULES : [];

  const [activeRow, setActiveRow] = useState(null);
  const [checkedRules, setCheckedRules] = useState(() => new Set());
  const allVerified = rules.length > 0 && checkedRules.size === rules.length;

  const triggerHaptic = () => {
    try {
      navigator.vibrate?.(10);
    } catch {
      // Haptics unavailable on this device
    }
  };

  const toggleRule = (key) => {
    triggerHaptic();
    setCheckedRules((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const toggleAllRules = () => {
    triggerHaptic();
    if (allVerified) {
      setCheckedRules(new Set());
    } else {
      setCheckedRules(
        new Set(rules.map((r, i) => r.num ?? String(i + 1).padStart(2, "0")))
      );
    }
  };

  const getRevealProps = (delay = 0, yOffset = 16) =>
    shouldReduceMotion
      ? { initial: false, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: yOffset },
          whileInView: { opacity: 1, y: 0 },
          viewport: VIEWPORT_CONFIG,
          transition: {
            duration: 0.48,
            delay,
            ease: EASE_EDITORIAL,
          },
        };

  return (
    <section
      id="audience"
      className="relative z-10 scroll-mt-20 bg-[#0b0e13] px-2.5 py-8 sm:px-5 sm:py-12 md:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1440px] rounded-[2rem] bg-[#f2ede4] px-4 py-14 text-[#101318] sm:rounded-[2.5rem] sm:px-10 sm:py-24 md:px-14 lg:px-20 lg:py-28">
        {/* ------------------------------------------------------------------ */}
        {/* 1. Who Belongs on the Floor (Directional Ink Hover Band)           */}
        {/* ------------------------------------------------------------------ */}
        {audience.length > 0 && (
          <div>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-7">
                <KineticHeading
                  as="h2"
                  text="Who belongs on the floor."
                  className="font-display text-4xl font-semibold leading-[0.98] tracking-[-0.03em] text-[#101318] sm:text-5xl lg:text-[4rem]"
                />
              </div>
              <motion.p
                {...getRevealProps(0.08, 12)}
                className="max-w-md text-pretty text-base leading-relaxed text-[#49505a] lg:col-span-4 lg:col-start-9 lg:pb-1"
              >
                MoonHack 2.0 brings together passionate students eager to explore
                emerging technology, break down real challenges, and ship
                working ideas under deadline.
              </motion.p>
            </div>

            <ol className="mt-12 border-b border-[#101318]/15 lg:mt-16">
              {audience.map((item, idx) => {
                const isActive = activeRow === idx;
                return (
                  <motion.li
                    key={item.title ?? idx}
                    {...getRevealProps(idx * 0.04, 14)}
                    className="roster-row relative overflow-hidden border-t border-[#101318]/15"
                  >
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        setActiveRow((prev) => (prev === idx ? null : idx))
                      }
                      className="focus-ring relative block min-h-[44px] w-full text-left transition-transform duration-150 ease-out active:scale-[0.99]"
                    >
                      {/* Base Light Row */}
                      <div className="grid grid-cols-1 items-baseline gap-y-1.5 px-2.5 py-5 sm:px-4 sm:py-8 md:grid-cols-12 md:gap-x-8">
                        <h3 className="font-display text-xl font-semibold leading-tight tracking-[-0.02em] text-[#101318] sm:text-3xl md:col-span-5">
                          {item.title}
                        </h3>
                        <p className="max-w-xl text-pretty text-sm leading-relaxed text-[#49505a] sm:text-base md:col-span-7">
                          {item.text}
                        </p>
                      </div>

                      {/* Responsive Tap & Pointer-Fine Directional Ink Wipe Overlay */}
                      <div
                        aria-hidden="true"
                        style={
                          isActive
                            ? { clipPath: "inset(0% 0 0% 0)", opacity: 1 }
                            : undefined
                        }
                        className="roster-wipe pointer-events-none absolute inset-0 grid grid-cols-1 items-baseline gap-y-1.5 bg-[#101318] px-2.5 py-5 text-[#f2ede4] sm:px-4 sm:py-8 md:grid-cols-12 md:gap-x-8"
                      >
                        <span className="font-display text-xl font-semibold leading-tight tracking-[-0.02em] text-[#f2ede4] sm:text-3xl md:col-span-5">
                          {item.title}
                        </span>
                        <span className="flex max-w-xl items-center justify-between gap-3 text-pretty text-sm leading-relaxed text-[#d2d9e1] sm:text-base md:col-span-7">
                          <span>{item.text}</span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#f07c2e] sm:h-5 sm:w-5" />
                        </span>
                      </div>
                    </button>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* 2. What Makes It Different (With 01–08 Indices & Hover Rule)       */}
        {/* ------------------------------------------------------------------ */}
        {differentiators.length > 0 && (
          <div
            id="different"
            className={`${
              audience.length > 0 ? "mt-24 pt-16 sm:mt-28 sm:pt-20 lg:mt-32" : ""
            } scroll-mt-24`}
          >
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-7">
                <KineticHeading
                  as="h2"
                  text="What makes it different."
                  className="font-display text-4xl font-semibold leading-[1.0] tracking-[-0.03em] text-[#101318] sm:text-5xl lg:text-[3.5rem]"
                />
              </div>
              <motion.p
                {...getRevealProps(0.08, 12)}
                className="max-w-md text-pretty text-base leading-relaxed text-[#49505a] lg:col-span-4 lg:col-start-9 lg:pb-1"
              >
                Built for makers who want more than a certificate—hands-on
                engineering, real problem statements, mentorship, and pitch-ready
                execution.
              </motion.p>
            </div>

            <div className="mt-12 grid grid-cols-2 border-b border-[#101318]/15 max-[340px]:grid-cols-1 lg:mt-16 lg:grid-cols-4">
              {differentiators.map((item, idx) => (
                  <motion.article
                    key={item.code ?? item.title ?? idx}
                    {...getRevealProps((idx % 4) * 0.05, 14)}
                    className={getDiffCellClasses(idx)}
                  >
                    {/* Animated Top Accent Draw Rule on Hover (pointer-fine only) */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-[-1px] h-[2px] origin-left scale-x-0 bg-[#f07c2e] transition-transform duration-200 ease-editorial [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-x-100"
                    />
                    <h3 className="break-words font-display text-[15px] font-semibold leading-snug tracking-[-0.02em] text-[#101318] sm:text-xl sm:leading-[1.2]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-pretty text-[13px] leading-relaxed text-[#49505a] sm:mt-3 sm:text-sm">
                      {item.text}
                    </p>
                  </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* 3. Interactive Pre-Flight Readiness Checklist & Clearance Stamp    */}
        {/* ------------------------------------------------------------------ */}
        {rules.length > 0 && (
          <div
            id="rules"
            className={`${
              audience.length > 0 || differentiators.length > 0
                ? "mt-24 pt-16 sm:mt-28 sm:pt-20 lg:mt-32"
                : ""
            } scroll-mt-24 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16`}
          >
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <KineticHeading
                as="h2"
                text="Rules & eligibility."
                className="font-display text-4xl font-semibold leading-[1.0] tracking-[-0.03em] text-[#101318] sm:text-5xl"
              />
              <motion.p
                {...getRevealProps(0.08, 12)}
                className="mt-5 max-w-sm text-pretty text-sm leading-relaxed text-[#49505a] sm:text-base"
              >
                Click each protocol to verify your squad&rsquo;s readiness for
                launch day.
              </motion.p>

              {/* Live Verification Meter (Desktop sticky left column) */}
              <div className="mt-6 hidden border-y border-[#101318]/15 py-4 lg:block">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
                  <span className="text-[#101318] tabular-nums">
                    {checkedRules.size} / {rules.length} Verified
                  </span>
                  <button
                    type="button"
                    onClick={toggleAllRules}
                    className="focus-ring inline-flex min-h-[44px] items-center rounded-md border border-[#101318]/20 bg-[#f2ede4] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#101318] transition-[border-color,color,transform] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#a94208]"
                  >
                    {allVerified ? "Reset" : "Verify All"}
                  </button>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#101318]/10">
                  <motion.div
                    className="h-full origin-left rounded-full bg-[#f07c2e]"
                    animate={{
                      scaleX: rules.length ? checkedRules.size / rules.length : 0,
                    }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.28,
                      ease: EASE_EDITORIAL,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {/* Mobile Sticky Compact Verification Bar */}
              <div className="sticky top-[4.5rem] z-20 flex items-center gap-3 rounded-2xl border border-[#101318]/15 bg-[#f2ede4]/95 px-3.5 py-2 shadow-[0_8px_20px_-14px_rgba(16,19,24,0.4)] sm:col-span-2 lg:hidden">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#101318]">
                    <span className="whitespace-nowrap tabular-nums">
                      {checkedRules.size} / {rules.length} Verified
                    </span>
                    <span className="hidden text-[#a94208] sm:inline">
                      {allVerified ? "Ready" : "Checklist"}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#101318]/10">
                    <motion.div
                      className="h-full origin-left rounded-full bg-[#f07c2e]"
                      animate={{
                        scaleX: rules.length
                          ? checkedRules.size / rules.length
                          : 0,
                      }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.28,
                        ease: EASE_EDITORIAL,
                      }}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={toggleAllRules}
                  className="focus-ring inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl border border-[#101318]/20 bg-[#ebe4d8] px-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#101318] transition-[border-color,color,transform] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#a94208]"
                >
                  {allVerified ? "Reset" : "Verify All"}
                </button>
              </div>

              {rules.map((rule, idx) => {
                const key = rule.num ?? String(idx + 1).padStart(2, "0");
                const isChecked = checkedRules.has(key);
                const isOrange = idx % 2 === 0;
                return (
                  <motion.button
                    key={key}
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    onClick={() => toggleRule(key)}
                    {...getRevealProps(idx * 0.035, 12)}
                    className={`focus-ring flex min-h-[44px] w-full flex-col justify-between rounded-2xl border p-5 text-left transition-[border-color,background-color,transform] duration-150 ease-out active:scale-[0.985] sm:p-6 ${
                      isChecked
                        ? "border-[#101318] bg-[#ebe4d8]"
                        : "border-[#101318]/15 bg-[#f7f3ec] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#101318]/35"
                    }`}
                  >
                    <div className="flex w-full items-start gap-3.5">
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ${
                          isChecked
                            ? isOrange
                              ? "border-[#f07c2e] bg-[#f07c2e] text-[#101318]"
                              : "border-[#08253a] bg-[#08253a] text-[#f2ede4]"
                            : "border-[#101318]/30 bg-transparent text-transparent"
                        }`}
                      >
                        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none">
                          <motion.path
                            d="M3.2 8.4L6.4 11.6L12.8 4.8"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={false}
                            animate={{ pathLength: isChecked ? 1 : 0 }}
                            transition={{
                              duration: shouldReduceMotion ? 0 : 0.22,
                              ease: EASE_EDITORIAL,
                            }}
                          />
                        </svg>
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.015em] text-[#101318]">
                          {rule.title}
                        </h3>
                        <p className="mt-1.5 text-pretty text-sm leading-relaxed text-[#49505a]">
                          {rule.text}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}

              {/* 8th Balanced Slot: Pre-Flight Clearance Stamp Panel */}
              <div className="relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-xl bg-[#101318] p-5 text-[#f2ede4] sm:p-6">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#38d9f5]">
                    Flight Clearance
                  </span>
                  <CheckCheck
                    className={`h-4 w-4 transition-[color,opacity] duration-200 ${
                      allVerified
                        ? "text-[#f07c2e] opacity-0 sm:opacity-100"
                        : "text-white/30"
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div className="my-3 space-y-1 font-mono text-xs leading-relaxed text-[#d2d9e1]">
                  <p>Fee: {EVENT.fee}</p>
                  <p>{EVENT.teamRule}</p>
                  <p>Valid College ID compulsory</p>
                </div>

                {allVerified ? (
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 1.3, rotate: -10 }
                    }
                    animate={{ opacity: 1, scale: 1, rotate: -3 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", duration: 0.42, bounce: 0.16 }
                    }
                    className="pointer-events-none absolute right-3 top-3 rounded-lg border-2 border-[#f07c2e] bg-[#101318]/95 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#f07c2e] sm:right-4 sm:top-1/2 sm:-translate-y-1/2 sm:px-3 sm:py-1.5"
                  >
                    Cleared
                  </motion.div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={toggleAllRules}
                    className="focus-ring inline-flex min-h-[44px] items-center rounded-lg border border-white/20 bg-white/[0.06] px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#f2ede4] transition-[border-color,transform] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e]"
                  >
                    {allVerified ? "Clear Stamp" : "Stamp Clearance"}
                  </button>
                  <a
                    href="#register"
                    className="focus-ring inline-flex min-h-[44px] items-center gap-1 px-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#f07c2e] transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f2ede4]"
                  >
                    <span>Register</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default AudienceAndRules;
