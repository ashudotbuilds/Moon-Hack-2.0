import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Copy, Mail, Phone } from "lucide-react";
import { CONTACTS, EVENT } from "@/config/moonhackConfig.js";
import KineticHeading from "@/components/motion/KineticHeading.jsx";
import TactileTilt from "@/components/motion/TactileTilt.jsx";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

function ParticipantsIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width="48"
      height="48"
      fill="none"
      className="h-12 w-12 shrink-0"
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="12" fill="#101318" />
      <path d="M12 16 C12 13.8 13.8 12 16 12 H28 C30.2 12 32 13.8 32 16 V24 C32 26.2 30.2 28 28 28 H20 L14 33 V28 H16 C13.8 28 12 26.2 12 24 Z" fill="#f2ede4" />
      <path d="M24 28 V30 C24 31.7 25.3 33 27 33 H32 L36 36.5 V33 C37.1 33 38 32.1 38 31 V24 C38 22.3 36.7 21 35 21 H32" stroke="#38d9f5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="18" cy="20" r="1.8" fill="#101318" />
      <circle cx="22.5" cy="20" r="1.8" fill="#f07c2e" />
      <circle cx="27" cy="20" r="1.8" fill="#101318" />
    </svg>
  );
}

function SponsorsIcon() {
  return (
    <img
      src="/assets/icons/sponsorship.png"
      alt=""
      width={48}
      height={48}
      loading="lazy"
      decoding="async"
      aria-hidden="true"
      className="h-12 w-12 shrink-0 select-none object-contain invert"
    />
  );
}

function OverallIcon() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f2ede4] p-2"
    >
      <img
        src="/assets/icons/overall-coordination.png"
        alt=""
        width={32}
        height={32}
        loading="lazy"
        decoding="async"
        className="h-full w-full select-none object-contain"
      />
    </span>
  );
}

const CARD_STYLES = {
  general: {
    surface: "bg-[#f2ede4] text-[#101318]",
    muted: "text-[#49505a]",
    rule: "border-t border-[#101318]/15",
    tba: "text-[#49505a] bg-[#101318]/[0.06]",
    phone:
      "text-[#101318] active:bg-[#101318]/[0.08] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#101318]/[0.06] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#a94208]",
    copyBtn:
      "border-[#101318]/20 text-[#49505a] active:bg-[#101318]/[0.06] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#101318]",
    copiedText: "text-[#a94208]",
    Icon: ParticipantsIcon,
  },
  sponsors: {
    surface: "bg-[#08253a] text-[#f2ede4]",
    muted: "text-[#d2e4ee]",
    rule: "border-t border-[#f2ede4]/15",
    tba: "text-[#d2e4ee] bg-[#f2ede4]/10",
    phone:
      "text-[#38d9f5] active:bg-white/10 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/[0.08] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f2ede4]",
    copyBtn:
      "border-white/25 text-[#d2e4ee] active:bg-white/10 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#38d9f5] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f2ede4]",
    copiedText: "text-[#f07c2e]",
    Icon: SponsorsIcon,
  },
  overall: {
    surface: "bg-[#0a4f61] text-[#f2ede4]",
    muted: "text-[#d5e3e7]",
    rule: "border-t border-[#f2ede4]/20",
    tba: "text-[#e3edf0] bg-[#08253a]/45",
    phone:
      "text-[#f2ede4] active:bg-white/10 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/[0.08] [@media(hover:hover)_and_(pointer:fine)]:hover:underline [@media(hover:hover)_and_(pointer:fine)]:hover:decoration-[#f07c2e] [@media(hover:hover)_and_(pointer:fine)]:hover:underline-offset-4",
    copyBtn:
      "border-white/25 text-[#e3edf0] active:bg-white/10 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f2ede4]",
    copiedText: "text-[#f2ede4]",
    Icon: OverallIcon,
  },
};

function sanitizeTel(phone) {
  return String(phone).replace(/[^+\d]/g, "");
}

function CopyButton({ value, label, className = "", copiedClassName = "text-[#f07c2e]" }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      try {
        navigator.vibrate?.(8);
      } catch {}
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard permission optional */
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      className={`focus-ring tactile-press inline-flex min-h-[38px] min-w-[78px] shrink-0 items-center justify-center gap-1 rounded-lg border px-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] transition-[color,border-color,background-color,transform] duration-150 ${className}`.trim()}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.92 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.14 }}
            className={`inline-flex items-center gap-1 ${copiedClassName}`}
          >
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Copied</span>
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.92 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.14 }}
            className="inline-flex items-center gap-1"
          >
            <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Copy</span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const groups = Array.isArray(CONTACTS) ? CONTACTS : [];

  if (groups.length === 0) return null;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 bg-[#0b0e13] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col items-center text-center">
          <KineticHeading
            id="contact-heading"
            as="h2"
            text="Get in Touch"
            className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.025em] text-[#f2ede4] sm:text-5xl"
          />
          <div className="mt-4 flex max-w-full flex-wrap items-center justify-center gap-2 text-pretty font-body text-sm leading-relaxed text-[#b8c2cc] sm:text-base">
            <span>Have a question before kickoff? Email</span>
            <a
              href={`mailto:${EVENT.contactEmail}`}
              className="focus-ring inline-flex max-w-full items-center gap-1.5 font-medium text-[#f2ede4] underline decoration-[#f07c2e] decoration-2 underline-offset-4 transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f07c2e]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="break-all min-[380px]:break-normal">{EVENT.contactEmail}</span>
            </a>
            <CopyButton
              value={EVENT.contactEmail}
              label="email address"
              className="border-white/20 bg-[#151b24] text-[#b8c2cc] active:bg-white/10 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f2ede4]"
              copiedClassName="text-[#f07c2e]"
            />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {groups.map((group, idx) => {
            const style = CARD_STYLES[group.id] ?? CARD_STYLES.general;
            const { Icon } = style;

            return (
              <motion.div
                key={group.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.44,
                  delay: shouldReduceMotion ? 0 : idx * 0.06,
                  ease: EASE_EDITORIAL,
                }}
                className="h-full"
              >
                <TactileTilt maxTilt={3.5} className="h-full">
                  <article
                    className={`flex h-full flex-col rounded-3xl p-5 sm:p-8 ${style.surface}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-4">
                        <Icon />
                        <h3 className="font-display text-xl font-bold leading-tight tracking-[-0.02em]">
                          {group.label}
                        </h3>
                      </div>
                    </div>

                    <p
                      className={`mt-4 text-pretty font-body text-sm leading-relaxed ${style.muted}`}
                    >
                      {group.desc}
                    </p>

                    <ul className="mt-6 flex-1">
                      {group.people.map((person) => {
                        const hasPhone = Boolean(
                          person.phone && person.phone.trim()
                        );
                        return (
                          <li
                            key={person.name}
                            className={`flex flex-col gap-2 py-4 ${style.rule}`}
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <div className="font-display text-[17px] font-semibold leading-tight tracking-[-0.01em]">
                                {person.name}
                              </div>
                              {person.role && (
                                <div
                                  className={`font-mono text-xs uppercase tracking-[0.08em] ${style.muted}`}
                                >
                                  {person.role}
                                </div>
                              )}
                            </div>

                            {hasPhone ? (
                              <div className="flex items-center justify-between gap-2">
                                <a
                                  href={`tel:${sanitizeTel(person.phone)}`}
                                  className={`focus-ring -ml-2.5 inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg px-2.5 font-mono text-xs font-semibold tabular-nums transition-[color,background-color,transform] duration-150 ease-out active:scale-[0.97] ${style.phone}`}
                                >
                                  <Phone
                                    className="h-3.5 w-3.5 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span className="whitespace-nowrap">{person.phone}</span>
                                </a>
                                <CopyButton
                                  value={person.phone}
                                  label={`${person.name}'s phone number`}
                                  className={style.copyBtn}
                                  copiedClassName={style.copiedText}
                                />
                              </div>
                            ) : (
                              <span
                                className={`w-fit rounded-full px-2.5 py-1 font-mono text-xs font-medium tracking-[0.06em] ${style.tba}`}
                              >
                                TBA
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </article>
                </TactileTilt>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
