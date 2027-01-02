import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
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
    <span className="relative inline-flex h-[1.15em] w-[0.58em] items-center justify-center overflow-hidden tabular-nums sm:w-[0.62em]">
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
      className="hero-ledger-ink inline-flex items-baseline gap-[1px] font-mono text-[13px] font-bold leading-none tracking-[-0.02em] text-[#101318] transition-[color] duration-200 min-[375px]:text-[15px] sm:gap-1 sm:text-xl"
    >
      <span className="inline-flex items-center">
        {dStr.split("").map((ch, i) => (
          <InlineDigit key={`d-${dStr.length}-${i}`} value={ch} reduceMotion={reduceMotion} />
        ))}
        <span className="ml-px text-[11px] font-medium opacity-75 sm:ml-0.5 sm:text-xs">d</span>
      </span>
      <span aria-hidden="true" className="opacity-45">:</span>
      <span className="inline-flex items-center">
        {hStr.split("").map((ch, i) => (
          <InlineDigit key={`h-${i}`} value={ch} reduceMotion={reduceMotion} />
        ))}
        <span className="ml-px text-[11px] font-medium opacity-75 sm:ml-0.5 sm:text-xs">h</span>
      </span>
      <span aria-hidden="true" className="opacity-45">:</span>
      <span className="inline-flex items-center">
        {mStr.split("").map((ch, i) => (
          <InlineDigit key={`m-${i}`} value={ch} reduceMotion={reduceMotion} />
        ))}
        <span className="ml-px text-[11px] font-medium opacity-75 sm:ml-0.5 sm:text-xs">m</span>
      </span>
      <span aria-hidden="true" className="opacity-45">:</span>
      <span className="hero-ledger-accent inline-flex items-center text-[#a94208] transition-[color] duration-200">
        {sStr.split("").map((ch, i) => (
          <InlineDigit key={`s-${i}`} value={ch} reduceMotion={reduceMotion} />
        ))}
        <span className="ml-px text-[11px] font-medium opacity-85 sm:ml-0.5 sm:text-xs">s</span>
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
  const entranceTlRef = useRef(null);
  const eclipseProgressRef = useRef(0);

  const shouldReduceMotion = useReducedMotion();
  const [hoveredPhase, setHoveredPhase] = useState(0);
  const [moonInteracted, setMoonInteracted] = useState(false);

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

  // Build SplitText & paused GSAP entrance timeline ONCE (no re-split on shutterReady)
  useLayoutEffect(() => {
    const hero = heroRef.current;
    const title = titleRef.current;
    if (!hero || !title) return undefined;

    let splitInstance = null;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const shouldStartHidden = !window.__moonhackShutterDone;
        if (shouldStartHidden) {
          gsap.set([title, subRef.current, ctaRef.current, moonWrapRef.current], {
            autoAlpha: 0,
          });
          if (ledgerRuleRef.current) {
            gsap.set(ledgerRuleRef.current, { scaleX: 0 });
          }
          if (ledgerCellsRef.current) {
            gsap.set(ledgerCellsRef.current.children, { autoAlpha: 0, y: 12 });
          }
        }

        const lines = title.querySelectorAll(".hero-split-line");
        splitInstance = SplitText.create(lines, {
          type: "chars",
          mask: "chars",
        });
        splitCharsRef.current = splitInstance.chars || [];

        const tl = gsap.timeline({
          paused: true,
          defaults: { ease: "power4.out" },
        });

        tl.set(title, { autoAlpha: 1 }, 0)
          .fromTo(
            moonWrapRef.current,
            { autoAlpha: 0, scale: 0.94 },
            { autoAlpha: 1, scale: 1, duration: 0.78, ease: "power3.out" },
            0
          )
          .fromTo(
            splitInstance.chars,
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

        entranceTlRef.current = tl;

        // Scroll eclipse sweep into Manifesto — ref mutation only, ZERO React re-renders
        ScrollTrigger.create({
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.25,
          onUpdate: (self) => {
            eclipseProgressRef.current = self.progress;
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        entranceTlRef.current = null;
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
      entranceTlRef.current = null;
      splitCharsRef.current = [];
      if (splitInstance) {
        splitInstance.revert();
      }
      ctx.revert();
    };
  }, []);

  // Trigger timeline playback once shutter opens (or snap to end on reduced motion)
  useEffect(() => {
    const tl = entranceTlRef.current;
    if (!tl) return;
    if (shouldReduceMotion) {
      tl.progress(1).pause();
      return;
    }
    if (shutterReady) {
      tl.play();
    }
  }, [shutterReady, shouldReduceMotion]);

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

  const handleMoonInteract = () => {
    setMoonInteracted(true);
  };

  return (
    <section
      ref={heroRef}
      id="top"
      aria-label="MoonHack 2.0 Hero"
      className="relative z-10 flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip bg-[#f2ede4] text-[#101318]"
    >
      {/* Main 12-Column Swiss Poster Stage */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-4 px-5 pt-20 pb-4 sm:gap-6 sm:px-8 sm:pt-28 sm:pb-8 lg:grid-cols-12 lg:gap-8 lg:pt-24 lg:pb-6">
        {/* Left: Monumental Display Typography & Dual Actions */}
        <div className="flex flex-col items-start text-left lg:col-span-7">
          <h1
            ref={titleRef}
            aria-label={EVENT.name}
            onPointerMove={handleTitlePointerMove}
            onPointerLeave={handleTitlePointerLeave}
            className="select-none font-display font-extrabold uppercase leading-[0.86] tracking-[-0.04em] text-[#101318]"
          >
            <span className="hero-split-line block text-[clamp(3.15rem,14.5vw,5.4rem)] lg:text-[clamp(5.2rem,8.8vw,9.2rem)]">
              MOON
            </span>
            <span className="mt-[0.03em] flex items-end">
              <span className="hero-split-line inline-block text-[clamp(3.15rem,14.5vw,5.4rem)] lg:text-[clamp(5.2rem,8.8vw,9.2rem)]">
                HACK
              </span>
              <span className="hero-split-line ml-[0.12em] inline-block text-[clamp(2.4rem,10.5vw,4.1rem)] text-[#a94208] lg:text-[clamp(4rem,6.6vw,7rem)]">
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
            className="mt-7 flex w-full flex-col items-stretch gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-4"
          >
            <MagneticButton
              href={EVENT.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="dark"
              slotLabel={EVENT.registrationsOpenLabel}
              className="min-h-[48px] w-full px-7 py-3.5 text-sm font-semibold sm:w-auto"
            />

            <a
              href="#tracks"
              className="focus-ring hero-link-rule inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-full border border-[#101318]/25 px-6 font-body text-sm font-semibold text-[#101318] transition-[color,background-color,transform] duration-200 active:scale-[0.98] active:bg-[#e6ddd0] sm:min-h-0 sm:w-auto sm:justify-start sm:rounded-none sm:border-0 sm:border-b sm:border-[#101318]/35 sm:px-0 sm:pb-1 sm:active:bg-transparent [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#a94208]"
            >
              <span className="sm:hidden">Explore 4 Tracks</span>
              <span className="hidden sm:inline">Explore Tracks</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: Interactive Procedural Three.js Lunar Relief Sculpture */}
        <div
          ref={moonWrapRef}
          className="relative flex w-full items-center justify-center lg:col-span-5"
        >
          <div
            className="relative w-full max-w-[520px]"
            onPointerDown={handleMoonInteract}
          >
            <LunarReliefCanvas
              phaseOffset={hoveredPhase}
              eclipseProgressRef={eclipseProgressRef}
              onInteract={handleMoonInteract}
              className="h-[205px] w-full sm:h-[320px] lg:h-[460px]"
            />
            <button
              type="button"
              onClick={handleMoonInteract}
              aria-hidden={moonInteracted}
              tabIndex={moonInteracted ? -1 : 0}
              className={`moon-orbit-hint focus-ring absolute bottom-2 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-[#101318]/85 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#f2ede4] backdrop-blur-sm transition-opacity duration-200 ${
                moonInteracted ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
            >
              Drag to orbit
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Full-Bleed Architectural 2x2 / 4x1 Event Ledger */}
      <div className="relative w-full">
        <div
          ref={ledgerRuleRef}
          aria-hidden="true"
          className="h-px w-full origin-left bg-[#101318]/25"
        />

        <div
          ref={ledgerCellsRef}
          onPointerLeave={() => setHoveredPhase(0)}
          className="mx-auto grid w-full max-w-7xl grid-cols-2 lg:grid-cols-4"
        >
          {/* Cell 1: Date & Sprint */}
          <a
            href="#timeline"
            onPointerEnter={() => setHoveredPhase(-0.48)}
            onPointerDown={() => setHoveredPhase(-0.48)}
            onFocus={() => setHoveredPhase(-0.48)}
            className="hero-ledger-cell focus-ring relative flex flex-col justify-start gap-1.5 overflow-hidden rounded-none border-b border-[#101318]/15 px-3.5 py-3 text-left sm:gap-2 sm:px-6 sm:py-5 lg:border-b-0"
          >
            <span
              aria-hidden="true"
              className="hero-ledger-curtain pointer-events-none absolute inset-0 -z-0 bg-[#101318]"
            />
            <span className="hero-ledger-muted relative z-10 font-mono text-[11px] font-medium tracking-[0.02em] text-[#49505a] transition-[color] duration-200 sm:text-xs">
              Date &amp; Sprint
            </span>
            <span className="hero-ledger-ink relative z-10 font-display text-[15px] font-bold leading-tight tracking-[-0.02em] text-[#101318] transition-[color] duration-200 sm:text-xl">
              {EVENT.dateLabel}
            </span>
            <span className="hero-ledger-muted relative z-10 font-mono text-[11px] tracking-[0.02em] text-[#49505a] transition-[color] duration-200 sm:text-xs">
              {EVENT.timeLabel}
            </span>
          </a>

          {/* Cell 2: Venue */}
          <a
            href="#register"
            onPointerEnter={() => setHoveredPhase(-0.14)}
            onPointerDown={() => setHoveredPhase(-0.14)}
            onFocus={() => setHoveredPhase(-0.14)}
            className="hero-ledger-cell focus-ring relative flex flex-col justify-start gap-1.5 overflow-hidden rounded-none border-b border-l border-[#101318]/15 px-3.5 py-3 text-left sm:gap-2 sm:px-6 sm:py-5 lg:border-b-0"
          >
            <span
              aria-hidden="true"
              className="hero-ledger-curtain pointer-events-none absolute inset-0 -z-0 bg-[#101318]"
            />
            <span className="hero-ledger-muted relative z-10 font-mono text-[11px] font-medium tracking-[0.02em] text-[#49505a] transition-[color] duration-200 sm:text-xs">
              Venue
            </span>
            <span className="hero-ledger-ink relative z-10 font-display text-[15px] font-bold leading-tight tracking-[-0.02em] text-[#101318] transition-[color] duration-200 sm:text-xl">
              Medicaps University
            </span>
            <span className="hero-ledger-muted relative z-10 font-mono text-[11px] tracking-[0.02em] text-[#49505a] transition-[color] duration-200 sm:text-xs">
              {EVENT.venueShort}
            </span>
          </a>

          {/* Cell 3: Squad & Fee */}
          <a
            href="#rules"
            onPointerEnter={() => setHoveredPhase(0.24)}
            onPointerDown={() => setHoveredPhase(0.24)}
            onFocus={() => setHoveredPhase(0.24)}
            className="hero-ledger-cell focus-ring relative flex flex-col justify-start gap-1.5 overflow-hidden rounded-none border-[#101318]/15 px-3.5 py-3 text-left sm:gap-2 sm:px-6 sm:py-5 lg:border-l"
          >
            <span
              aria-hidden="true"
              className="hero-ledger-curtain pointer-events-none absolute inset-0 -z-0 bg-[#101318]"
            />
            <span className="hero-ledger-muted relative z-10 font-mono text-[11px] font-medium tracking-[0.02em] text-[#49505a] transition-[color] duration-200 sm:text-xs">
              Squad &amp; Entry
            </span>
            <span className="hero-ledger-accent relative z-10 font-display text-[15px] font-bold leading-tight tracking-[-0.02em] text-[#a94208] transition-[color] duration-200 sm:text-xl">
              {EVENT.fee}
            </span>
            <span className="hero-ledger-muted relative z-10 font-mono text-[11px] tracking-[0.02em] text-[#49505a] transition-[color] duration-200 sm:text-xs">
              {EVENT.teamRule}
            </span>
          </a>

          {/* Cell 4: Live Countdown */}
          <a
            href="#register"
            onPointerEnter={() => setHoveredPhase(0.62)}
            onPointerDown={() => setHoveredPhase(0.62)}
            onFocus={() => setHoveredPhase(0.62)}
            className="hero-ledger-cell focus-ring relative flex flex-col justify-start gap-1.5 overflow-hidden rounded-none border-l border-[#101318]/15 px-3.5 py-3 text-left sm:gap-2 sm:px-6 sm:py-5"
          >
            <span
              aria-hidden="true"
              className="hero-ledger-curtain pointer-events-none absolute inset-0 -z-0 bg-[#101318]"
            />
            <span className="hero-ledger-muted relative z-10 font-mono text-[11px] font-medium tracking-[0.02em] text-[#49505a] transition-[color] duration-200 sm:text-xs">
              Kickoff Countdown
            </span>
            <div className="relative z-10">
              <InlineCountdown
                targetISO={EVENT.startISO}
                reduceMotion={shouldReduceMotion}
              />
            </div>
            <span className="hero-ledger-muted relative z-10 font-mono text-[11px] tracking-[0.02em] text-[#49505a] transition-[color] duration-200 sm:text-xs">
              Stage 1 closes 18 Jan
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
