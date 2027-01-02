import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// Critically damped spring (zero bounce) for crisp odometer ticks matching MoonHack's restraint.
const DIGIT_SPRING = {
  type: "spring",
  duration: 0.3,
  bounce: 0,
};

function getTimeLeft(targetMs) {
  if (!Number.isFinite(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  const diff = Math.max(0, targetMs - Date.now());
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    expired: false,
  };
}

function DigitReel({ digit, reduceMotion }) {
  return (
    <span className="relative inline-flex h-[1.14em] w-[0.62em] items-center justify-center overflow-hidden tabular-nums">
      <AnimatePresence initial={false}>
        <motion.span
          key={digit}
          initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { y: "-100%", opacity: 0 }}
          transition={reduceMotion ? { duration: 0 } : DIGIT_SPRING}
          className="absolute inset-0 flex items-center justify-center leading-none"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const THEMES = {
  light: {
    tile: "border-0 bg-transparent",
    digit: "text-[#101318]",
    accent: "text-[#a94208]",
    label: "text-[#49505a]",
    expired: "text-[#a94208]",
  },
  dark: {
    tile: "border-[#f2ede4]/12 bg-[#151b24]",
    digit: "text-[#f2ede4]",
    accent: "text-[#f07c2e]",
    label: "text-[#d2d9e1]",
    expired: "text-[#f07c2e]",
  },
};

function CountdownTile({ value, label, minDigits = 2, accent = false, variant = "light", theme, reduceMotion }) {
  const digits = String(value).padStart(minDigits, "0").split("");

  return (
    <div
      className={`min-w-0 flex flex-col items-center justify-center px-2 py-2.5 sm:px-3 sm:py-3 ${
        variant === "light" ? "" : "rounded-xl border"
      } ${theme.tile}`}
    >
      <div
        className={`relative flex items-center justify-center font-mono text-xl font-bold leading-none tracking-tight sm:text-2xl ${
          accent ? theme.accent : theme.digit
        }`}
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, #000 12%, #000 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, #000 12%, #000 88%, transparent 100%)",
        }}
      >
        {digits.map((digit, idx) => (
          <DigitReel
            key={`${label}-${digits.length}-${idx}`}
            digit={digit}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>

      <span
        className={`mt-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] ${theme.label}`}
      >
        {label}
      </span>
    </div>
  );
}

/**
 * Rolling odometer countdown timer for MoonHack 2.0.
 */
export default function LunarCountdown({
  targetISO,
  variant = "light",
  label = "Countdown to MoonHack 2.0 kickoff",
  className = "",
}) {
  const shouldReduceMotion = useReducedMotion();
  const theme = THEMES[variant] ?? THEMES.light;
  const targetMs = useMemo(() => Date.parse(targetISO), [targetISO]);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetMs));

  useEffect(() => {
    if (!Number.isFinite(targetMs)) return undefined;

    const tick = () => {
      const next = getTimeLeft(targetMs);
      setTimeLeft(next);
      return next.expired;
    };

    if (tick()) return undefined;
    const id = window.setInterval(() => {
      if (tick()) window.clearInterval(id);
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  const ariaLabel = timeLeft.expired
    ? `Countdown ended: ${label}`
    : `${label}: ${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes, ${timeLeft.seconds} seconds remaining`;

  const dayMinDigits = Math.max(2, String(timeLeft.days).length);

  return (
    <div className={`w-full ${className}`}>
      <div
        role="timer"
        aria-live="off"
        aria-label={ariaLabel}
        className={`grid grid-cols-4 ${
          variant === "light"
            ? "divide-x divide-[#101318]/15 border-y border-[#101318]/15"
            : "gap-2 sm:gap-2.5"
        }`}
      >
        <CountdownTile
          value={timeLeft.days}
          label="Days"
          minDigits={dayMinDigits}
          variant={variant}
          theme={theme}
          reduceMotion={shouldReduceMotion}
        />
        <CountdownTile
          value={timeLeft.hours}
          label="Hours"
          minDigits={2}
          variant={variant}
          theme={theme}
          reduceMotion={shouldReduceMotion}
        />
        <CountdownTile
          value={timeLeft.minutes}
          label="Mins"
          minDigits={2}
          variant={variant}
          theme={theme}
          reduceMotion={shouldReduceMotion}
        />
        <CountdownTile
          value={timeLeft.seconds}
          label="Secs"
          minDigits={2}
          accent
          variant={variant}
          theme={theme}
          reduceMotion={shouldReduceMotion}
        />
      </div>

      {timeLeft.expired && (
        <p
          className={`mt-2 text-center font-mono text-[11px] uppercase tracking-[0.16em] ${theme.expired}`}
        >
          Kickoff window reached
        </p>
      )}
    </div>
  );
}
