import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EVENT } from "@/config/moonhackConfig.js";
import MagneticButton from "@/components/motion/MagneticButton.jsx";
import KineticHeading from "@/components/motion/KineticHeading.jsx";

const UNIT_DEFS = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Mins" },
  { key: "seconds", label: "Secs" },
];

function getTimeRemaining(targetMs) {
  if (!Number.isFinite(targetMs)) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { total: diff, days, hours, minutes, seconds, expired: false };
}

function formatUnit(value) {
  return String(value).padStart(2, "0");
}

export function RegisterSection() {
  const targetMs = useMemo(() => Date.parse(EVENT.startISO), []);
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(targetMs));

  useEffect(() => {
    if (!Number.isFinite(targetMs)) return undefined;

    const tick = () => {
      const next = getTimeRemaining(targetMs);
      setTimeLeft(next);
      return next.expired;
    };

    if (tick()) return undefined;
    const intervalId = window.setInterval(() => {
      if (tick()) {
        window.clearInterval(intervalId);
      }
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [targetMs]);

  const timerAriaLabel = timeLeft.expired
    ? `Countdown ended for ${EVENT.name} on ${EVENT.dateLabel}`
    : `Countdown to ${EVENT.name} kickoff on ${EVENT.dateLabel}: ${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes remaining`;

  return (
    <section
      id="register"
      aria-labelledby="register-heading"
      className="relative isolate overflow-hidden border-t border-[#f2ede4]/10 bg-[#0b0e13] text-[#f2ede4]"
    >
      {/* Bottom lunar horizon artwork (transparent-sky PNG blended smoothly into #0b0e13) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[190px] select-none sm:h-[250px] lg:h-[300px]"
      >
        <img
          src="/assets/lunar-horizon.png"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-bottom opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0e13] via-[#0b0e13]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0e13]/65 via-transparent to-[#0b0e13]/65" />
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0b0e13]/75 to-transparent" />
      </div>

      {/* Upper high-contrast obsidian scrim keeping copy and controls >= 10:1 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#0b0e13] via-[#0b0e13]/90 to-transparent"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 pt-16 pb-28 text-center sm:px-8 sm:pt-20 sm:pb-36 lg:pt-24 lg:pb-40">
        <div className="inline-flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-[#b8c2cc]">
          <span aria-hidden="true" className="h-px w-6 bg-[#f07c2e]" />
          <span>{EVENT.umbrella}</span>
          <span aria-hidden="true" className="h-px w-6 bg-[#f07c2e]" />
        </div>

        <KineticHeading
          id="register-heading"
          as="h2"
          text="Ready to Build Beyond Limits?"
          className="mx-auto mt-6 max-w-[16ch] font-display text-4xl font-semibold leading-[1.03] tracking-[-0.025em] text-[#f2ede4] text-balance sm:text-5xl md:text-6xl lg:text-[4.25rem]"
        />

        <p className="mx-auto mt-6 max-w-2xl font-body text-base leading-relaxed text-[#d2d9e1] sm:text-lg">
          {EVENT.dateLabel} · {EVENT.timeLabel} · {EVENT.venue}.
        </p>

        {/* Key Registration Details: Fee + Team Rules */}
        <div className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <span className="inline-flex items-center rounded-full bg-[#f07c2e] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#101318]">
            Fee: {EVENT.fee}
          </span>
          <span className="inline-flex items-center rounded-full border border-[#f2ede4]/25 bg-[#151b24] px-4 py-1.5 font-mono text-xs font-medium tracking-[0.06em] text-[#f2ede4]">
            {EVENT.teamRule}
          </span>
        </div>

        {/* Compact solid countdown tiles */}
        <div className="mx-auto mt-10 max-w-md sm:mt-12 sm:max-w-lg">
          <div
            role="timer"
            aria-live="off"
            aria-label={timerAriaLabel}
            className="grid grid-cols-4 gap-2.5 sm:gap-3.5"
          >
            {UNIT_DEFS.map(({ key, label }) => (
              <div
                key={key}
                className="flex flex-col items-center justify-center rounded-xl border border-[#f2ede4]/15 bg-[#151b24] px-2 py-3.5 sm:px-4 sm:py-4"
              >
                <span className="font-mono text-2xl font-semibold leading-none tracking-tight text-[#f2ede4] tabular-nums sm:text-3xl md:text-4xl">
                  {formatUnit(timeLeft[key])}
                </span>
                <span className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#b8c2cc]">
                  {label}
                </span>
              </div>
            ))}
          </div>
          {timeLeft.expired && (
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-[#b8c2cc]">
              Kickoff window reached
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:mt-12 sm:flex-row sm:gap-4">
          <MagneticButton
            as="a"
            href={EVENT.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="orange"
            className="w-full px-7 py-3.5 text-sm font-semibold sm:w-auto"
          >
            <span>{EVENT.registrationsOpenLabel}</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </MagneticButton>

          <a
            href="#tracks"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#f2ede4]/30 bg-[#0b0e13] px-7 py-3.5 font-body text-sm font-medium leading-none tracking-[0.01em] text-[#f2ede4] whitespace-nowrap no-underline transition-colors duration-300 ease-editorial hover:border-[#f2ede4] hover:bg-[#f2ede4] hover:text-[#101318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f07c2e] sm:w-auto"
          >
            <span>Explore Tracks</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 transition-transform duration-300 ease-editorial group-hover:translate-x-0.5"
            />
          </a>
        </div>

        <p className="mt-6 font-mono text-xs tracking-[0.02em] text-[#b8c2cc]">
          Direct contact:{" "}
          <a
            href={`mailto:${EVENT.contactEmail}`}
            className="text-[#f2ede4] underline decoration-[#f2ede4]/35 underline-offset-4 transition-colors duration-200 hover:decoration-[#f07c2e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f07c2e]"
          >
            {EVENT.contactEmail}
          </a>
        </p>
      </div>
    </section>
  );
}

export default RegisterSection;
