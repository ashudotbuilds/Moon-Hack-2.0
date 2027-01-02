import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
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
const SHEET_EASE = [0.32, 0.72, 0, 1];

function useIsMobileSheet() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(max-width: 1023px)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  return isMobile;
}

export default function OrganiserDetailModal({ person, onClose }) {
  const shouldReduceMotion = useReducedMotion();
  const isMobileSheet = useIsMobileSheet();
  const [badgeImages, setBadgeImages] = useState({ front: "", back: "" });
  const desktopCloseButtonRef = useRef(null);
  const mobileCloseButtonRef = useRef(null);
  const triggerRef = useRef(null);
  const dragAnimRef = useRef(null);
  const dragY = useMotionValue(0);
  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    startY: 0,
    lastY: 0,
    lastTime: 0,
    velocity: 0,
  });

  const isOpen = Boolean(person);

  // Notify MobileBottomDock / global chrome whenever modal opens or closes (including unmount)
  useEffect(() => {
    if (!isOpen) return undefined;
    window.dispatchEvent(
      new CustomEvent("moonhack:modal-toggle", { detail: { open: true } }),
    );
    return () => {
      window.dispatchEvent(
        new CustomEvent("moonhack:modal-toggle", { detail: { open: false } }),
      );
    };
  }, [isOpen]);

  // Reset drag offset whenever a modal opens or breakpoint switches to desktop
  useEffect(() => {
    if (isOpen || !isMobileSheet) {
      dragAnimRef.current?.stop?.();
      dragY.set(0);
    }
    return () => {
      dragAnimRef.current?.stop?.();
    };
  }, [isOpen, isMobileSheet, dragY, person?.id]);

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
    triggerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const rafId = window.requestAnimationFrame(() => {
      const mobileNow = window.matchMedia("(max-width: 1023px)").matches;
      const targetBtn = mobileNow
        ? mobileCloseButtonRef.current
        : desktopCloseButtonRef.current;
      targetBtn?.focus({ preventScroll: true });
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

  const handleDragPointerDown = (e) => {
    if (!isMobileSheet) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (e.target instanceof Element && e.target.closest("button")) return;

    dragAnimRef.current?.stop?.();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const now = performance.now();
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startY: e.clientY,
      lastY: e.clientY,
      lastTime: now,
      velocity: 0,
    };
  };

  const handleDragPointerMove = (e) => {
    const s = dragStateRef.current;
    if (!s.active || e.pointerId !== s.pointerId) return;

    const now = performance.now();
    const dt = Math.max(1, now - s.lastTime);
    const rawDelta = e.clientY - s.startY;
    const instantV = (e.clientY - s.lastY) / dt;
    s.velocity = s.velocity * 0.4 + instantV * 0.6;
    s.lastY = e.clientY;
    s.lastTime = now;

    if (shouldReduceMotion) return;
    const nextY = rawDelta >= 0 ? rawDelta : -Math.pow(-rawDelta, 0.72) * 2.1;
    dragY.set(nextY);
  };

  const handleDragPointerEnd = (e) => {
    const s = dragStateRef.current;
    if (!s.active || e.pointerId !== s.pointerId) return;
    s.active = false;

    const deltaY = e.clientY - s.startY;
    const velocity = s.velocity;

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (deltaY > 110 || velocity > 0.45) {
      onClose();
      return;
    }

    if (shouldReduceMotion) {
      dragY.set(0);
      return;
    }

    dragAnimRef.current = animate(dragY, 0, {
      type: "spring",
      duration: 0.35,
      bounce: 0,
    });
  };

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

  const sheetInitial = shouldReduceMotion
    ? { opacity: 0 }
    : isMobileSheet
      ? { y: "100%" }
      : { opacity: 0, y: 14, scale: 0.96 };

  const sheetAnimate = shouldReduceMotion
    ? { opacity: 1 }
    : isMobileSheet
      ? { y: 0 }
      : { opacity: 1, y: 0, scale: 1 };

  const sheetExit = shouldReduceMotion
    ? { opacity: 0 }
    : isMobileSheet
      ? {
          y: "100%",
          transition: { duration: 0.28, ease: SHEET_EASE },
        }
      : {
          opacity: 0,
          y: 8,
          scale: 0.97,
          transition: { duration: 0.18, ease: EDITORIAL_EASE },
        };

  const sheetTransition = shouldReduceMotion
    ? { duration: 0 }
    : isMobileSheet
      ? { duration: 0.36, ease: SHEET_EASE }
      : { duration: 0.28, ease: EDITORIAL_EASE };

  return (
    <AnimatePresence>
      {person && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="organiser-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: shouldReduceMotion ? 0 : isMobileSheet ? 0.24 : 0.16,
              ease: isMobileSheet ? SHEET_EASE : EDITORIAL_EASE,
            },
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : isMobileSheet ? 0.28 : 0.22,
            ease: isMobileSheet ? SHEET_EASE : EDITORIAL_EASE,
          }}
          className="fixed inset-0 z-[100] flex h-[100dvh] w-screen items-end justify-center overflow-hidden bg-[#06080c]/95 p-0 backdrop-blur-sm lg:items-center lg:px-10 lg:py-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          {/* Desktop Close Button (outside transformed sheet wrapper) */}
          <button
            ref={desktopCloseButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close organiser details"
            className="focus-ring fixed right-6 top-6 z-[110] hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#101318] text-[#f2ede4] transition-[color,border-color,transform] duration-150 ease-out active:scale-[0.95] lg:inline-flex [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f07c2e]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Outer Motion Wrapper: handles entry/exit transition only */}
          <motion.div
            initial={sheetInitial}
            animate={sheetAnimate}
            exit={sheetExit}
            transition={sheetTransition}
            className="relative w-full min-w-0 lg:max-w-[1120px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Inner Motion Surface: handles 1:1 pointer drag-to-dismiss on < lg */}
            <motion.div
              style={{ y: dragY }}
              className="w-full max-h-[92dvh] overflow-y-auto overscroll-contain rounded-t-[2rem] border-t border-white/15 bg-[#0b0e13] px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:max-h-none lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0"
            >
              {/* Mobile Drag Handle Zone & Close Button (< lg only) */}
              <div
                onPointerDown={handleDragPointerDown}
                onPointerMove={handleDragPointerMove}
                onPointerUp={handleDragPointerEnd}
                onPointerCancel={handleDragPointerEnd}
                style={{ touchAction: "none" }}
                className="relative mb-2 flex min-h-[44px] w-full cursor-grab items-center justify-center select-none active:cursor-grabbing lg:hidden"
              >
                <span
                  aria-hidden="true"
                  className="mx-auto h-1.5 w-11 rounded-full bg-white/25"
                />
                <button
                  ref={mobileCloseButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close organiser details"
                  className="focus-ring absolute right-0 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#101318] text-[#f2ede4] transition-[color,border-color,transform] duration-150 ease-out active:scale-[0.95] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f07c2e]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative grid w-full min-w-0 grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-8">
                {/* Left Side: Interactive 3D Lanyard Badge */}
                <div className="relative h-[270px] w-full min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#0b0e13] sm:h-[320px] lg:col-span-5 lg:h-[min(560px,82dvh)]">
                  <Lanyard
                    key={person.id}
                    frontImage={badgeImages.front}
                    backImage={badgeImages.back}
                    cardColor="#0b0e13"
                    strapColor="#11151d"
                    finish="glossy"
                    metal="silver"
                    size={isMobileSheet ? 0.56 : 0.62}
                    strapLength={isMobileSheet ? 0.24 : 0.34}
                    cornerRadius={0.28}
                    breeze={0.45}
                    intro={!shouldReduceMotion}
                    observeVisibility={false}
                  />
                  <p className="pointer-events-none absolute inset-x-0 bottom-2.5 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[#b8c2cc]/70">
                    {isMobileSheet ? "Drag to swing · Tap to flip" : "Drag to swing · Click to flip"}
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
                    className="w-full p-5 sm:p-8 lg:p-10"
                  >
                    <div className="relative z-10 flex flex-col gap-5 sm:gap-6">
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
                          className="mt-3.5 font-display text-[clamp(1.65rem,4vw,3rem)] font-black uppercase leading-[0.98] tracking-[-0.03em] text-[#f2ede4] sm:mt-4"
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
                          className="focus-ring inline-flex min-h-[42px] w-fit items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 font-mono text-xs tabular-nums tracking-[0.06em] text-[#f2ede4] transition-[color,border-color,transform] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e]/60 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f07c2e]"
                        >
                          <Phone
                            className="h-4 w-4 shrink-0 text-[#f07c2e]"
                            aria-hidden="true"
                          />
                          <span className="whitespace-nowrap">
                            {person.phone}
                          </span>
                        </a>
                      )}

                      {/* Socials */}
                      <div className="border-t border-white/10 pt-5">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#b8c2cc]/70">
                          Connect
                        </span>
                        <div className="mt-3.5 flex flex-wrap gap-2.5">
                          {socialItems.map(
                            ({ label, href, icon: Icon, isEmail }) => (
                              <a
                                key={label}
                                href={href}
                                target={isEmail ? undefined : "_blank"}
                                rel={isEmail ? undefined : "noopener noreferrer"}
                                className="focus-ring group inline-flex min-h-[42px] max-w-full items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 font-body text-sm font-medium text-[#f2ede4] transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:border-white/30 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/[0.09]"
                              >
                                <Icon
                                  className="h-4 w-4 shrink-0 text-[#b8c2cc] transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[#f2ede4]"
                                  aria-hidden="true"
                                />
                                <span className="min-w-0 max-w-[220px] truncate">
                                  {label}
                                </span>
                                {!isEmail && (
                                  <ArrowUpRight
                                    className="h-3.5 w-3.5 shrink-0 text-[#b8c2cc]/60 transition-[transform,color] duration-150 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[#f2ede4]"
                                    aria-hidden="true"
                                  />
                                )}
                              </a>
                            ),
                          )}

                          {!person.socials?.instagram && (
                            <a
                              href="https://www.instagram.com/medicaps_technoclubs/?hl=en"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="focus-ring group inline-flex min-h-[42px] max-w-full items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 font-body text-sm font-medium text-[#f2ede4] transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e]/50 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/[0.09]"
                            >
                              <Instagram
                                className="h-4 w-4 shrink-0 text-[#f07c2e]"
                                aria-hidden="true"
                              />
                              <span className="min-w-0 truncate">
                                @medicaps_technoclubs
                              </span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 shrink-0 text-[#b8c2cc]/60 transition-transform duration-150 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
