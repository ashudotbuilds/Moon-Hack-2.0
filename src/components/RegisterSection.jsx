import { useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail, RotateCw } from "lucide-react";
import { EVENT } from "@/config/moonhackConfig.js";
import MagneticButton from "@/components/motion/MagneticButton.jsx";
import KineticHeading from "@/components/motion/KineticHeading.jsx";
import TactileTilt from "@/components/motion/TactileTilt.jsx";
import LunarCountdown from "@/components/reactbits/LunarCountdown.jsx";
import ScrollVelocity from "@/components/reactbits/ScrollVelocity.jsx";

function computeMissionSerial(callsign) {
  const clean = (callsign || "").trim().toUpperCase();
  if (!clean) return "MH2-2701";
  let hash = 0;
  for (let i = 0; i < clean.length; i += 1) {
    hash = (hash * 31 + clean.charCodeAt(i)) % 9000;
  }
  return `MH2-${String(1000 + hash)}`;
}

function BarcodeSVG({ seed }) {
  const bars = useMemo(() => {
    const str = seed || "MH2-2701";
    const list = [];
    let x = 0;
    for (let i = 0; i < 28; i += 1) {
      const code = str.charCodeAt(i % str.length);
      const w = ((code + i * 7) % 3) + 1.5;
      if (i % 2 === 0 || (code + i) % 5 === 0) {
        list.push({ x, w });
      }
      x += w + 2.2;
    }
    return { list, total: x };
  }, [seed]);

  return (
    <svg
      viewBox={`0 0 ${Math.ceil(bars.total)} 38`}
      className="h-9 w-full max-w-[200px]"
      aria-hidden="true"
    >
      {bars.list.map((bar, idx) => (
        <rect
          key={idx}
          x={bar.x}
          y="0"
          width={bar.w}
          height="38"
          fill="#101318"
        />
      ))}
    </svg>
  );
}

export function RegisterSection() {
  const shouldReduceMotion = useReducedMotion();
  const [callsign, setCallsign] = useState("");
  const [flipped, setFlipped] = useState(false);
  const swipeStartRef = useRef(null);

  const serial = useMemo(() => computeMissionSerial(callsign), [callsign]);
  const displaySquad = callsign.trim() ? callsign.trim().toUpperCase() : "YOUR SQUAD";

  const handlePassPointerDown = (e) => {
    if (e.pointerType === "mouse") return;
    if (e.target.closest?.("a, button, input, textarea, select, label")) return;
    swipeStartRef.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };

  const handlePassPointerUp = (e) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) >= 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      setFlipped((prev) => !prev);
      try {
        navigator.vibrate?.(10);
      } catch {
        // Haptics unavailable on this device
      }
    }
  };

  const handlePassPointerCancel = () => {
    swipeStartRef.current = null;
  };

  return (
    <section
      id="register"
      aria-labelledby="register-heading"
      className="relative isolate overflow-x-clip border-t border-[#f2ede4]/10 bg-[#0b0e13] text-[#f2ede4]"
    >
      {/* Top ScrollVelocity Ribbon */}
      <div className="border-b border-white/10 bg-[#101318] py-3.5">
        <ScrollVelocity
          texts={[
            "Register your squad",
            "Stage 1 closes 18 Jan",
            "30 Jan 2027 on campus",
            "₹500 per team",
          ]}
          baseVelocity={1.8}
          itemClassName="font-mono text-xs font-bold tracking-[0.04em] text-[#f2ede4]"
          separatorClassName="text-[#f07c2e]"
        />
      </div>

      {/* Subtle Bottom Lunar Horizon Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[160px] select-none sm:h-[200px] lg:h-[240px]"
      >
        <img
          src="/assets/lunar-horizon.webp"
          alt=""
          width={1080}
          height={368}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-bottom opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0e13] via-[#0b0e13]/45 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        {/* Heading + Personalizer */}
        <div className="text-center">
          <div className="inline-flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#b8c2cc]">
            <span aria-hidden="true" className="h-px w-6 bg-[#f07c2e]" />
            <span>{EVENT.umbrella} &middot; Boarding Pass</span>
            <span aria-hidden="true" className="h-px w-6 bg-[#f07c2e]" />
          </div>

          <KineticHeading
            id="register-heading"
            as="h2"
            text="Ready to Build Beyond Limits?"
            className="mx-auto mt-4 max-w-[18ch] font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-[#f2ede4]"
          />

          {/* Squad Callsign Input */}
          <div className="mx-auto mt-7 flex max-w-md flex-col items-center gap-2 sm:flex-row">
            <label htmlFor="squad-callsign" className="sr-only">
              Preview your squad callsign on the boarding pass
            </label>
            <input
              id="squad-callsign"
              type="text"
              value={callsign}
              maxLength={24}
              onChange={(e) => setCallsign(e.target.value)}
              placeholder="Type Squad Callsign (preview)..."
              autoComplete="off"
              className="focus-ring w-full rounded-xl border border-white/20 bg-[#151b24] px-4 py-2.5 font-mono text-[16px] text-[#f2ede4] placeholder:text-[#b8c2cc] sm:text-sm"
            />
            <button
              type="button"
              onClick={() => setFlipped((prev) => !prev)}
              className="focus-ring inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-white/20 bg-[#101318] px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#f2ede4] transition-[border-color,color,transform] duration-150 ease-out active:scale-[0.97] sm:w-auto [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f07c2e]"
            >
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{flipped ? "Show Front" : "Flip Pass"}</span>
            </button>
          </div>
        </div>

        {/* 3D Flippable Perforated Boarding Pass */}
        <div
          className="mt-8"
          onPointerDown={handlePassPointerDown}
          onPointerUp={handlePassPointerUp}
          onPointerCancel={handlePassPointerCancel}
        >
          <TactileTilt maxTilt={shouldReduceMotion ? 0 : 2.5}>
            <div className="pass-perspective">
              <div className={`pass-inner ${flipped ? "is-flipped" : ""}`}>
                {/* FRONT FACE */}
                <div
                  inert={flipped ? "" : undefined}
                  aria-hidden={flipped}
                  className={`pass-face relative grid grid-cols-1 overflow-hidden rounded-3xl border border-[#f2ede4]/20 bg-[#f2ede4] text-[#101318] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] lg:grid-cols-12 ${
                    flipped ? "pointer-events-none" : ""
                  }`}
                >
                  {/* Top & Bottom Perforation Punchout Notches (desktop seam at col 8/12) */}
                  <span
                    aria-hidden="true"
                    className="hidden h-7 w-7 rounded-full bg-[#0b0e13] lg:block lg:absolute lg:left-[66.6667%] lg:top-[-14px] lg:-translate-x-1/2 lg:z-20"
                  />
                  <span
                    aria-hidden="true"
                    className="hidden h-7 w-7 rounded-full bg-[#0b0e13] lg:block lg:absolute lg:left-[66.6667%] lg:bottom-[-14px] lg:-translate-x-1/2 lg:z-20"
                  />

                  {/* Main Pass Body (8 cols) */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#08253a] pb-3 text-[#08253a]">
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.12em]">
                        {EVENT.name} &middot; Boarding Pass
                      </span>
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0a4f61]">
                        {serial}
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#49505a]">
                          Squad Callsign
                        </span>
                        <p className="mt-1 truncate font-display text-2xl font-bold uppercase tracking-[-0.02em] text-[#101318] sm:text-3xl">
                          {displaySquad}
                        </p>
                      </div>

                      <div>
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#49505a]">
                          Launch Date &amp; Time
                        </span>
                        <p className="mt-1 font-body text-sm font-semibold text-[#101318]">
                          {EVENT.dateLabel} &middot; {EVENT.timeLabel}
                        </p>
                      </div>

                      <div>
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#49505a]">
                          Venue
                        </span>
                        <p className="mt-1 font-body text-sm font-semibold text-[#101318]">
                          {EVENT.venue}
                        </p>
                      </div>

                      <div>
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#49505a]">
                          Crew Rule
                        </span>
                        <p className="mt-1 font-body text-sm font-semibold text-[#101318]">
                          {EVENT.teamRule}
                        </p>
                      </div>

                      <div>
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#49505a]">
                          Registration Fee
                        </span>
                        <p className="mt-1 inline-flex rounded-full bg-[#f07c2e] px-3 py-0.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#101318]">
                          {EVENT.fee}
                        </p>
                      </div>
                    </div>

                    {/* Odometer Countdown inside Pass */}
                    <LunarCountdown
                      targetISO={EVENT.startISO}
                      variant="light"
                      label={`Countdown to ${EVENT.name}`}
                      className="mt-6"
                    />
                  </div>

                  {/* Perforated Action Stub (4 cols) */}
                  <div className="relative flex flex-col justify-between gap-6 border-t-2 border-dashed border-[#101318]/25 bg-[#ebe4d8] p-6 sm:p-8 lg:col-span-4 lg:border-l-2 lg:border-t-0">
                    {/* Mobile horizontal seam perforation punchout notches */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-3.5 -top-3.5 z-20 h-7 w-7 rounded-full bg-[#0b0e13] lg:hidden"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-3.5 -top-3.5 z-20 h-7 w-7 rounded-full bg-[#0b0e13] lg:hidden"
                    />
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#49505a]">
                        <span>Gate 02</span>
                        <span>Orbital Deck</span>
                      </div>

                      <div className="mt-4 flex flex-col items-start border-y border-[#101318]/20 py-4">
                        <BarcodeSVG seed={serial} />
                        <span className="mt-2 font-mono text-xs font-bold tracking-[0.14em] text-[#101318] tabular-nums">
                          {serial} &middot; 30-01-2027
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <MagneticButton
                        as="a"
                        href={EVENT.registerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="dark"
                        data-cursor="target"
                        className="min-h-[46px] w-full px-6 py-3 text-sm font-bold"
                      >
                        <span>{EVENT.registrationsOpenLabel}</span>
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                      </MagneticButton>

                      <a
                        href="#tracks"
                        className="focus-ring group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#101318]/25 bg-[#f2ede4] px-5 py-2.5 font-body text-sm font-semibold text-[#101318] transition-[border-color,color,transform] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#a94208]"
                      >
                        <span>Explore Tracks</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 transition-transform duration-150 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
                        />
                      </a>
                    </div>
                  </div>
                </div>

                {/* BACK FACE */}
                <div
                  inert={!flipped ? "" : undefined}
                  aria-hidden={!flipped}
                  className={`pass-face pass-face-back flex flex-col justify-between overflow-hidden rounded-3xl border border-[#f07c2e]/40 bg-[#08253a] p-6 text-[#f2ede4] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] sm:p-8 lg:p-10 ${
                    !flipped ? "pointer-events-none" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#f07c2e]">
                      Mission Manifest &middot; {serial}
                    </span>
                    <button
                      type="button"
                      onClick={() => setFlipped(false)}
                      className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/20 px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#f2ede4] transition-[border-color,transform] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e]"
                    >
                      <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Front</span>
                    </button>
                  </div>

                  <div className="my-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#38d9f5]">
                        Event-Day Entry Check
                      </h3>
                      <ul className="mt-3 space-y-2 font-body text-sm leading-relaxed text-[#d2d9e1]">
                        <li>&bull; Valid College ID card compulsory for every member</li>
                        <li>&bull; Laptop, charger &amp; required hardware/peripherals</li>
                        <li>&bull; Stage 1 closes 18 Jan &middot; Shortlist 21 Jan</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#38d9f5]">
                        Final Submission Deliverables
                      </h3>
                      <ul className="mt-3 space-y-2 font-body text-sm leading-relaxed text-[#d2d9e1]">
                        <li>&bull; Working GitHub repository link</li>
                        <li>&bull; Pitch PPT + 2&ndash;3 min demo video</li>
                        <li>&bull; Declare any AI tools used in your build</li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 font-mono text-[11px] text-[#b8c2cc]">
                    <span>22.6209&deg; N, 75.8036&deg; E &middot; Medicaps University, Indore</span>
                    <a
                      href={`mailto:${EVENT.contactEmail}`}
                      className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 text-[#f2ede4] underline decoration-[#f07c2e] underline-offset-4 transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f07c2e]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{EVENT.contactEmail}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </TactileTilt>
        </div>

        <p className="mt-6 text-center font-mono text-xs tracking-[0.02em] text-[#b8c2cc]">
          Direct contact:{" "}
          <a
            href={`mailto:${EVENT.contactEmail}`}
            className="text-[#f2ede4] underline decoration-[#f07c2e]/60 underline-offset-4 transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f07c2e]"
          >
            {EVENT.contactEmail}
          </a>
        </p>
      </div>
    </section>
  );
}

export default RegisterSection;
