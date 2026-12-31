import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  X,
} from "lucide-react";
import { EVENT } from "@/config/moonhackConfig.js";
import Lanyard from "@/components/reactbits/Lanyard.jsx";
import SpotlightCard from "@/components/reactbits/SpotlightCard.jsx";
import {
  createOrganiserBadgeBack,
  createOrganiserBadgeFront,
} from "@/utils/organiserBadge.js";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function OrganiserDetailModal({ person, onClose }) {
  const shouldReduceMotion = useReducedMotion();
  const [badgeImages, setBadgeImages] = useState({ front: "", back: "" });
  const closeButtonRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!person) return undefined;
    let active = true;
    setBadgeImages({ front: person.photo || "", back: "" });

    const back = createOrganiserBadgeBack(person);
    createOrganiserBadgeFront(person).then((front) => {
      if (active) {
        setBadgeImages({ front: front || person.photo || "", back });
      }
    });

    return () => {
      active = false;
    };
  }, [person]);

  useEffect(() => {
    if (!person) return undefined;
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKey);
      triggerRef.current?.focus?.({ preventScroll: true });
      triggerRef.current = null;
    };
  }, [person, onClose]);

  const isFaculty = person?.group === "Faculty Mentors";

  const socialItems = person
    ? [
        person.socials?.linkedin && {
          label: "LinkedIn",
          href: person.socials.linkedin,
          icon: Linkedin,
        },
        person.socials?.instagram && {
          label: "Instagram",
          href: person.socials.instagram,
          icon: Instagram,
        },
        person.socials?.github && {
          label: "GitHub",
          href: person.socials.github,
          icon: Github,
        },
        person.socials?.website && {
          label: "Website",
          href: person.socials.website,
          icon: Globe,
        },
        {
          label: person.email || EVENT.contactEmail,
          href: `mailto:${person.email || EVENT.contactEmail}`,
          icon: Mail,
          isEmail: true,
        },
      ].filter(Boolean)
    : [];

  return (
    <AnimatePresence>
      {person && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="organiser-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: shouldReduceMotion ? 0 : 0.16, ease: EDITORIAL_EASE } }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-[100] flex h-[100dvh] w-screen items-start justify-center overflow-y-auto bg-[#06080c]/95 px-4 py-16 backdrop-blur-sm sm:px-8 lg:items-center lg:overflow-hidden lg:py-6 lg:px-10"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          {/* Close button */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close organiser details"
            className="focus-ring fixed right-4 top-4 z-[110] inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#101318] text-[#f2ede4] transition-[color,border-color,transform] duration-150 ease-out hover:border-[#f07c2e] hover:text-[#f07c2e] active:scale-[0.95] sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: 8,
                    scale: 0.97,
                    transition: { duration: 0.18, ease: EDITORIAL_EASE },
                  }
            }
            transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: EDITORIAL_EASE }}
            className="relative grid w-full min-w-0 max-w-[1120px] grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Side: Interactive 3D Lanyard Badge */}
            <div className="relative h-[min(360px,42dvh)] min-w-0 w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0b0e13] sm:h-[min(460px,62dvh)] lg:col-span-5 lg:h-[min(560px,82dvh)]">
              <Lanyard
                key={person.id}
                frontImage={badgeImages.front}
                backImage={badgeImages.back}
                cardColor="#0b0e13"
                strapColor="#11151d"
                finish="glossy"
                metal="silver"
                size={0.62}
                strapLength={0.34}
                cornerRadius={0.28}
                breeze={0.45}
                intro={!shouldReduceMotion}
              />
              <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[#b8c2cc]/70">
                Drag to swing · Click to flip
              </p>
            </div>

            {/* Right Side: SpotlightCard Details */}
            <div className="min-w-0 lg:col-span-7">
              <SpotlightCard
                theme="dark"
                spotlightColor="#ffffff"
                intensity={0.05}
                spotlightSize={200}
                softness={0.85}
                borderGlow={0.25}
                proximity={0}
                smoothing={0.25}
                grain={0}
                flare={false}
                className="w-full p-6 sm:p-8 lg:p-10"
              >
                <div className="relative z-10 flex flex-col gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${
                          isFaculty
                            ? "bg-[#38d9f5]/15 text-[#38d9f5]"
                            : "bg-[#f07c2e]/15 text-[#f07c2e]"
                        }`}
                      >
                        {person.role}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#b8c2cc]/75">
                        {person.group}
                      </span>
                    </div>

                    <h2
                      id="organiser-modal-title"
                      className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-black uppercase leading-[0.98] tracking-[-0.03em] text-[#f2ede4]"
                    >
                      {person.name}
                    </h2>

                    <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#b8c2cc]/70">
                      {EVENT.host} · {EVENT.university}
                    </p>
                  </div>

                  <p className="max-w-xl font-body text-[15px] leading-relaxed text-[#d4dce5] sm:text-base">
                    {person.bio}
                  </p>

                  {person.phone && (
                    <a
                      href={`tel:${person.phone.replace(/\s+/g, "")}`}
                      className="focus-ring inline-flex w-fit items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 font-mono text-xs tabular-nums tracking-[0.06em] text-[#f2ede4] transition-[color,border-color,transform] duration-150 ease-out hover:border-[#f07c2e]/60 hover:text-[#f07c2e] active:scale-[0.97]"
                    >
                      <Phone className="h-4 w-4 text-[#f07c2e]" aria-hidden="true" />
                      <span>{person.phone}</span>
                    </a>
                  )}

                  {/* Socials */}
                  <div className="border-t border-white/10 pt-5">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#b8c2cc]/70">
                      Connect
                    </span>
                    <div className="mt-3.5 flex flex-wrap gap-2.5">
                      {socialItems.map(({ label, href, icon: Icon, isEmail }) => (
                        <a
                          key={label}
                          href={href}
                          target={isEmail ? undefined : "_blank"}
                          rel={isEmail ? undefined : "noopener noreferrer"}
                          className="focus-ring group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 font-body text-sm font-medium text-[#f2ede4] transition-[background-color,border-color,transform] duration-150 ease-out hover:border-white/30 hover:bg-white/[0.09] active:scale-[0.97]"
                        >
                          <Icon className="h-4 w-4 text-[#b8c2cc] transition-colors duration-150 group-hover:text-[#f2ede4]" aria-hidden="true" />
                          <span className="max-w-[220px] truncate">{label}</span>
                          {!isEmail && (
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#b8c2cc]/60 transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f2ede4]" aria-hidden="true" />
                          )}
                        </a>
                      ))}

                      {!person.socials?.instagram && (
                        <a
                          href="https://www.instagram.com/medicaps_technoclubs/?hl=en"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="focus-ring group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 font-body text-sm font-medium text-[#f2ede4] transition-[background-color,border-color,transform] duration-150 ease-out hover:border-[#f07c2e]/50 hover:bg-white/[0.09] active:scale-[0.97]"
                        >
                          <Instagram className="h-4 w-4 text-[#f07c2e]" aria-hidden="true" />
                          <span>@medicaps_technoclubs</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#b8c2cc]/60 transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
