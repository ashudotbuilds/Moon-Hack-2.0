import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { KineticHeading } from "@/components/motion/KineticHeading.jsx";
import { AUDIENCE, DIFFERENTIATORS, RULES } from "@/config/moonhackConfig.js";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const VIEWPORT_CONFIG = { once: true, amount: "some" };

function getDiffCellClasses(idx) {
  const smColumn =
    idx % 2 === 1
      ? "sm:border-l sm:border-[#101318]/15 sm:pl-7 sm:pr-0"
      : "sm:border-l-0 sm:pl-0 sm:pr-7";

  const lgMod = idx % 4;
  let lgColumn = "lg:border-l lg:border-[#101318]/15 lg:px-7";
  if (lgMod === 0) {
    lgColumn = "lg:border-l-0 lg:pl-0 lg:pr-7";
  } else if (lgMod === 3) {
    lgColumn = "lg:border-l lg:border-[#101318]/15 lg:pl-7 lg:pr-0";
  }

  return `border-t border-[#101318]/15 py-7 sm:py-9 ${smColumn} ${lgColumn}`;
}

export function AudienceAndRules() {
  const shouldReduceMotion = useReducedMotion();
  const audience = Array.isArray(AUDIENCE) ? AUDIENCE : [];
  const differentiators = Array.isArray(DIFFERENTIATORS) ? DIFFERENTIATORS : [];
  const rules = Array.isArray(RULES) ? RULES : [];

  const getRevealProps = (delay = 0, yOffset = 18) =>
    shouldReduceMotion
      ? { initial: false, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: yOffset },
          whileInView: { opacity: 1, y: 0 },
          viewport: VIEWPORT_CONFIG,
          transition: {
            duration: 0.52,
            delay,
            ease: EASE_EDITORIAL,
          },
        };

  return (
    <section
      id="audience"
      className="relative z-10 bg-[#0b0e13] px-3 py-8 sm:px-5 sm:py-12 md:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1440px] rounded-[2rem] bg-[#f2ede4] px-6 py-20 text-[#101318] sm:rounded-[2.5rem] sm:px-10 sm:py-24 md:px-14 lg:px-20 lg:py-28">
        {/* ------------------------------------------------------------------ */}
        {/* 1. Who Should Build                                                */}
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
                {...getRevealProps(0.1, 14)}
                className="max-w-md text-pretty text-base leading-relaxed text-[#49505a] lg:col-span-4 lg:col-start-9 lg:pb-1"
              >
                MoonHack 2.0 brings together passionate students eager to explore
                emerging technology, break down real challenges, and ship
                working ideas under deadline.
              </motion.p>
            </div>

            <ol className="mt-14 border-b border-[#101318]/15 lg:mt-16">
              {audience.map((item, idx) => (
                <motion.li
                  key={item.title ?? idx}
                  {...getRevealProps(idx * 0.045, 16)}
                  className="group grid grid-cols-1 items-baseline gap-y-2 border-t border-[#101318]/15 py-6 sm:py-8 md:grid-cols-12 md:gap-x-8"
                >
                  <span className="font-mono text-sm font-bold tabular-nums tracking-[0.12em] text-[#49505a] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#a94208] md:col-span-1">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#101318] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 motion-reduce:transform-none sm:text-3xl md:col-span-5">
                    {item.title}
                  </h3>
                  <p className="max-w-xl text-pretty text-sm leading-relaxed text-[#49505a] sm:text-base md:col-span-6">
                    {item.text}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* 2. What Makes It Different                                         */}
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
                {...getRevealProps(0.1, 14)}
                className="max-w-md text-pretty text-base leading-relaxed text-[#49505a] lg:col-span-4 lg:col-start-9 lg:pb-1"
              >
                Built for makers who want more than a certificate—hands-on
                engineering, real problem statements, mentorship, and pitch-ready
                execution.
              </motion.p>
            </div>

            <div className="mt-14 grid grid-cols-1 border-b border-[#101318]/15 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
              {differentiators.map((item, idx) => (
                <motion.article
                  key={item.code ?? item.title ?? idx}
                  {...getRevealProps((idx % 4) * 0.05, 16)}
                  className={getDiffCellClasses(idx)}
                >
                  <h3 className="font-display text-xl font-semibold leading-[1.2] tracking-[-0.02em] text-[#101318]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-[#49505a]">
                    {item.text}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* 3. Participant Rules & Eligibility                                 */}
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
            <div className="lg:col-span-4">
              <KineticHeading
                as="h2"
                text="Rules & eligibility."
                className="font-display text-4xl font-semibold leading-[1.0] tracking-[-0.03em] text-[#101318] sm:text-5xl"
              />
              <motion.p
                {...getRevealProps(0.1, 14)}
                className="mt-5 max-w-sm text-pretty text-sm leading-relaxed text-[#49505a] sm:text-base"
              >
                Six clear ground rules to keep the sprint fair, original, and
                focused on shipping working demos.
              </motion.p>
            </div>

            <ul className="grid grid-cols-1 border-b border-[#101318]/15 sm:grid-cols-2 sm:gap-x-10 lg:col-span-8 lg:gap-x-12">
              {rules.map((rule, idx) => {
                const isOrange = idx % 2 === 0;
                return (
                  <motion.li
                    key={rule.num ?? rule.title ?? idx}
                    {...getRevealProps(idx * 0.04, 14)}
                    className="flex items-start gap-4 border-t border-[#101318]/15 py-6 sm:py-7"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        isOrange
                          ? "bg-[#f07c2e] text-[#101318]"
                          : "bg-[#08253a] text-[#f2ede4]"
                      }`}
                    >
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="font-mono text-[11px] font-bold tabular-nums tracking-[0.14em] text-[#49505a]">
                          {rule.num ?? String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.015em] text-[#101318]">
                          {rule.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-pretty text-sm leading-relaxed text-[#49505a]">
                        {rule.text}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export default AudienceAndRules;
