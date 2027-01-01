import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight } from "lucide-react";
import { EVENT } from "@/config/moonhackConfig.js";
import MagneticButton from "@/components/motion/MagneticButton.jsx";
import LunarReliefCanvas from "@/components/motion/LunarReliefCanvas.jsx";

gsap.registerPlugin(SplitText, ScrollTrigger);

const DIGIT_SPRING = { type: "spring", duration: 0.28, bounce: 0 };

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

function InlineDigit({ value, reduceMotion }) {
  return (
    <span className="relative inline-flex h-[1.15em] w-[0.62em] items-center justify-center overflow-hidden tabular-nums">
      <AnimatePresence initial={false}>
        <motion.span
          key={value}
          initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { y: "-100%", opacity: 0 }}
          transition={reduceMotion ? { duration: 0 } : DIGIT_SPRING}
          className="absolute inset-0 flex items-center justify-center leading-none"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function InlineCountdown({ targetISO, reduceMotion }) {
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

  const pad = (n) => String(n).padStart(2, "0");
  const dStr = pad(timeLeft.days);
  const hStr = pad(timeLeft.hours);
  const mStr = pad(timeLeft.minutes);
  const sStr = pad(timeLeft.seconds);

  const ariaLabel = timeLeft.expired
    ? "Kickoff window reached"
    : `Countdown to MoonHack 2.0: ${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes, ${timeLeft.seconds} seconds remaining`;

  return (
    <span
      role="timer"
      aria-live="off"
      aria-label={ariaLabel}
      className="hero-ledger-ink inline-flex items-baseline gap-1 font-mono text-lg font-bold leading-none tracking-[-0.02em] text-[#101318] transition-colors duration-200 sm:text-xl"
    >
      <span className="inline-flex items-center">
        {dStr.split("").map((ch, i) => (
          <InlineDigit key={`d-${dStr.length}-${i}`} value={ch} reduceMotion={reduceMotion} />
        ))}
        <span className="ml-0.5 text-xs font-medium opacity-75">d</span>
      </span>
      <span aria-hidden="true" className="opacity-45">:</span>
      <span className="inline-flex items-center">
        {hStr.split("").map((ch, i) => (
          <InlineDigit key={`h-${i}`} value={ch} reduceMotion={reduceMotion} />
        ))}
        <span className="ml-0.5 text-xs font-medium opacity-75">h</span>
      </span>
      <span aria-hidden="true" className="opacity-45">:</span>
      <span className="inline-flex items-center">
        {mStr.split("").map((ch, i) => (
          <InlineDigit key={`m-${i}`} value={ch} reduceMotion={reduceMotion} />
        ))}
        <span className="ml-0.5 text-xs font-medium opacity-75">m</span>
      </span>
      <span aria-hidden="true" className="opacity-45">:</span>
      <span className="hero-ledger-accent inline-flex items-center text-[#a94208] transition-colors duration-200">
        {sStr.split("").map((ch, i) => (
          <InlineDigit key={`s-${i}`} value={ch} reduceMotion={reduceMotion} />
        ))}
        <span className="ml-0.5 text-xs font-medium opacity-85">s</span>
      </span>
    </span>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const moonWrapRef = useRef(null);
  const ledgerRuleRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const ledgerCellsRef = useRef(null);
  const splitCharsRef = useRef([]);

  const shouldReduceMotion = useReducedMotion();
  const [hoveredPhase, setHoveredPhase] = useState(0);
  const [eclipseProgress, setEclipseProgress] = useState(0);

  // Sync entrance with IntroShutter curtains parting
  const [shutterReady, setShutterReady] = useState(() => {
    if (typeof window === "undefined") return true;
    return Boolean(window.__moonhackShutterDone);
  });

  useEffect(() => {
    if (shouldReduceMotion || window.__moonhackShutterDone) {
      setShutterReady(true);
      return undefined;
    }
    const handleOpen = () => setShutterReady(true);
    window.addEventListener("moonhack:shutter-open", handleOpen, { once: true });
    const fallback = window.setTimeout(handleOpen, 4200);
    return () => {
      window.removeEventListener("moonhack:shutter-open", handleOpen);
      window.clearTimeout(fallback);
    };
  }, [shouldReduceMotion]);

  // GSAP 3.15 SplitText entrance choreography + subtle eclipse handoff
  useEffect(() => {
    const hero = heroRef.current;
    const title = titleRef.current;
    if (!hero || !title) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!shutterReady) {
          gsap.set([title, subRef.current, ctaRef.current, moonWrapRef.current], {
            autoAlpha: 0,
          });
          if (ledgerRuleRef.current) {
            gsap.set(ledgerRuleRef.current, { scaleX: 0 });
          }
          if (ledgerCellsRef.current) {
            gsap.set(ledgerCellsRef.current.children, { autoAlpha: 0, y: 12 });
          }
          return;
        }

        const lines = title.querySelectorAll(".hero-split-line");
        const split = SplitText.create(lines, {
          type: "chars",
          mask: "chars",
        });
        splitCharsRef.current = split.chars || [];

        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.set(title, { autoAlpha: 1 })
          .fromTo(
            moonWrapRef.current,
            { autoAlpha: 0, scale: 0.94 },
            { autoAlpha: 1, scale: 1, duration: 0.78, ease: "power3.out" },
            0
          )
          .fromTo(
            split.chars,
            { yPercent: 108 },
            { yPercent: 0, duration: 0.7, stagger: { each: 0.024, from: "start" } },
            0.05
          )
          .fromTo(
            ledgerRuleRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.62, ease: "power3.out" },
            0.12
          )
          .fromTo(
            subRef.current,
            { autoAlpha: 0, y: 12 },
            { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" },
            0.22
          )
          .fromTo(
            ctaRef.current,
            { autoAlpha: 0, y: 12 },
            { autoAlpha: 1, y: 0, duration: 0.48, ease: "power3.out" },
            0.28
          );

        if (ledgerCellsRef.current) {
          tl.fromTo(
            ledgerCellsRef.current.children,
            { autoAlpha: 0, y: 12 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.45,
              stagger: { each: 0.045, from: "start" },
              ease: "power3.out",
            },
            0.3
          );
        }

        // Scroll eclipse sweep into Manifesto
        ScrollTrigger.create({
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.25,
          onUpdate: (self) => {
            setEclipseProgress(self.progress);
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          [title, subRef.current, ctaRef.current, moonWrapRef.current],
          { autoAlpha: 1, clearProps: "transform" }
        );
        if (ledgerRuleRef.current) {
          gsap.set(ledgerRuleRef.current, { scaleX: 1 });
        }
        if (ledgerCellsRef.current) {
          gsap.set(ledgerCellsRef.current.children, { autoAlpha: 1, y: 0 });
        }
      });
    }, hero);

    return () => {
      splitCharsRef.current = [];
      ctx.revert();
    };
  }, [shutterReady]);

  // Subtle proximity character lift over display wordmark (desktop fine-pointer)
  const handleTitlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType === "touch") return;
    const chars = splitCharsRef.current;
    if (!chars.length) return;
    const pointerX = e.clientX;
    chars.forEach((charEl) => {
      const rect = charEl.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const dist = Math.abs(pointerX - centerX);
      const lift = dist < 110 ? -((1 - dist / 110) * 5) : 0;
      gsap.to(charEl, {
        y: lift,
        duration: 0.26,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
  };

  const handleTitlePointerLeave = () => {
    const chars = splitCharsRef.current;
    if (!chars.length) return;
    gsap.to(chars, {
      y: 0,
      duration: 0.38,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <section
      ref={heroRef}
      id="top"
      aria-label="MoonHack 2.0 Hero"
      className="relative z-10 flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip bg-[#f2ede4] text-[#101318]"
    >
      {/* Main 12-Column Swiss Poster Stage */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-6 px-5 pt-24 pb-8 sm:px-8 sm:pt-28 lg:grid-cols-12 lg:gap-8 lg:pt-24 lg:pb-6">
        {/* Left: Monumental Display Typography & Dual Actions */}
        <div className="flex flex-col items-start text-left lg:col-span-7">
          <h1
            ref={titleRef}
            aria-label={EVENT.name}
            onPointerMove={handleTitlePointerMove}
            onPointerLeave={handleTitlePointerLeave}
            className="select-none font-display font-extrabold uppercase leading-[0.83] tracking-[-0.045em] text-[#101318]"
          >
            <span className="hero-split-line block text-[clamp(4rem,13.5vw,9.2rem)]">
              MOON
            </span>
            <span className="mt-[0.03em] flex items-end">
              <span className="hero-split-line inline-block text-[clamp(4rem,13.5vw,9.2rem)]">
                HACK
              </span>
              <span className="hero-split-line ml-[0.12em] inline-block text-[clamp(3.05rem,9.8vw,7rem)] text-[#a94208]">
                2.0
              </span>
            </span>
          </h1>

          <p
            ref={subRef}
            className="mt-5 max-w-[44ch] text-pretty font-body text-base leading-relaxed text-[#49505a] sm:mt-6 sm:text-lg"
          >
            Build beyond limits — a 12-hour on-campus hackathon where student
            squads engineer and pitch working software prototypes.
          </p>

          {/* Disciplined 2-Action CTA Row */}
          <div
            ref={ctaRef}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-8"
          >
            <MagneticButton
              href={EVENT.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="dark"
              slotLabel={EVENT.registrationsOpenLabel}
              className="min-h-[48px] px-7 py-3.5 text-sm font-semibold"
            />

            <a
              href="#tracks"
              className="focus-ring hero-link-rule inline-flex items-center gap-1.5 border-b border-[#101318]/35 pb-1 font-body text-sm font-semibold text-[#101318] transition-colors duration-200 hover:text-[#a94208]"
            >
              <span>Explore Tracks</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: Interactive Procedural Three.js Lunar Relief Sculpture */}
        <div
          ref={moonWrapRef}
          className="relative flex w-full items-center justify-center lg:col-span-5"
        >
          <LunarReliefCanvas
            phaseOffset={hoveredPhase}
            eclipseProgress={eclipseProgress}
            className="h-[290px] w-full max-w-[520px] sm:h-[360px] lg:h-[460px]"
          />
        </div>
      </div>

      {/* Bottom Full-Bleed Architectural Event Ledger */}
      <div className="relative w-full">
        <div
          ref={ledgerRuleRef}
          aria-hidden="true"
          className="h-px w-full origin-left bg-[#101318]/18"
        />

        <div
          ref={ledgerCellsRef}
          onPointerLeave={() => setHoveredPhase(0)}
          className="mx-auto grid w-full max-w-7xl grid-cols-1 divide-y divide-[#101318]/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {/* Cell 1: Date & Sprint */}
          <a
            href="#timeline"
            onPointerEnter={() => setHoveredPhase(-0.48)}
            onFocus={() => setHoveredPhase(-0.48)}
            className="hero-ledger-cell focus-ring relative flex flex-col justify-between gap-2 overflow-hidden rounded-none px-5 py-4 text-left sm:px-6 sm:py-5"
          >
            <span
              aria-hidden="true"
              className="hero-ledger-curtain pointer-events-none absolute inset-0 -z-0 bg-[#101318]"
            />
            <span className="hero-ledger-muted relative z-10 font-mono text-xs font-medium tracking-[0.02em] text-[#49505a] transition-colors duration-200">
              Date &amp; Sprint
            </span>
            <span className="hero-ledger-ink relative z-10 font-display text-lg font-bold leading-tight tracking-[-0.02em] text-[#101318] transition-colors duration-200 sm:text-xl">
              {EVENT.dateLabel}
            </span>
            <span className="hero-ledger-muted relative z-10 font-mono text-xs tracking-[0.02em] text-[#49505a] transition-colors duration-200">
              {EVENT.timeLabel}
            </span>
          </a>

          {/* Cell 2: Venue */}
          <a
            href="#register"
            onPointerEnter={() => setHoveredPhase(-0.14)}
            onFocus={() => setHoveredPhase(-0.14)}
            className="hero-ledger-cell focus-ring relative flex flex-col justify-between gap-2 overflow-hidden rounded-none px-5 py-4 text-left sm:border-l sm:border-[#101318]/15 sm:px-6 sm:py-5 lg:border-l-0"
          >
            <span
              aria-hidden="true"
              className="hero-ledger-curtain pointer-events-none absolute inset-0 -z-0 bg-[#101318]"
            />
            <span className="hero-ledger-muted relative z-10 font-mono text-xs font-medium tracking-[0.02em] text-[#49505a] transition-colors duration-200">
              Venue
            </span>
            <span className="hero-ledger-ink relative z-10 font-display text-lg font-bold leading-tight tracking-[-0.02em] text-[#101318] transition-colors duration-200 sm:text-xl">
              Medicaps University
            </span>
            <span className="hero-ledger-muted relative z-10 font-mono text-xs tracking-[0.02em] text-[#49505a] transition-colors duration-200">
              {EVENT.venueShort}
            </span>
          </a>

          {/* Cell 3: Squad & Fee */}
          <a
            href="#rules"
            onPointerEnter={() => setHoveredPhase(0.24)}
            onFocus={() => setHoveredPhase(0.24)}
            className="hero-ledger-cell focus-ring relative flex flex-col justify-between gap-2 overflow-hidden rounded-none px-5 py-4 text-left sm:border-t sm:border-[#101318]/15 sm:px-6 sm:py-5 lg:border-t-0"
          >
            <span
              aria-hidden="true"
              className="hero-ledger-curtain pointer-events-none absolute inset-0 -z-0 bg-[#101318]"
            />
            <span className="hero-ledger-muted relative z-10 font-mono text-xs font-medium tracking-[0.02em] text-[#49505a] transition-colors duration-200">
              Squad &amp; Entry
            </span>
            <span className="hero-ledger-accent relative z-10 font-display text-lg font-bold leading-tight tracking-[-0.02em] text-[#a94208] transition-colors duration-200 sm:text-xl">
              {EVENT.fee}
            </span>
            <span className="hero-ledger-muted relative z-10 font-mono text-xs tracking-[0.02em] text-[#49505a] transition-colors duration-200">
              {EVENT.teamRule}
            </span>
          </a>

          {/* Cell 4: Live Countdown */}
          <a
            href="#register"
            onPointerEnter={() => setHoveredPhase(0.62)}
            onFocus={() => setHoveredPhase(0.62)}
            className="hero-ledger-cell focus-ring relative flex flex-col justify-between gap-2 overflow-hidden rounded-none px-5 py-4 text-left sm:border-l sm:border-t sm:border-[#101318]/15 sm:px-6 sm:py-5 lg:border-l-0 lg:border-t-0"
          >
            <span
              aria-hidden="true"
              className="hero-ledger-curtain pointer-events-none absolute inset-0 -z-0 bg-[#101318]"
            />
            <span className="hero-ledger-muted relative z-10 font-mono text-xs font-medium tracking-[0.02em] text-[#49505a] transition-colors duration-200">
              Kickoff Countdown
            </span>
            <div className="relative z-10">
              <InlineCountdown
                targetISO={EVENT.startISO}
                reduceMotion={shouldReduceMotion}
              />
            </div>
            <span className="hero-ledger-muted relative z-10 font-mono text-xs tracking-[0.02em] text-[#49505a] transition-colors duration-200">
              Stage 1 closes 18 Jan
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
