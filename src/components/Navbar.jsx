import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Letters3DMenuHover from "@/components/motion/Letters3DMenuHover.jsx";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

const DRAWER_LINKS = [
  { index: "01", label: "Home", href: "#top" },
  { index: "02", label: "About", href: "#about" },
  { index: "03", label: "Tracks", href: "#tracks" },
  { index: "04", label: "Timeline", href: "#timeline" },
  { index: "05", label: "Perks", href: "#perks" },
  { index: "06", label: "FAQ", href: "#faq" },
  { index: "07", label: "Register", href: "#register", accent: true },
];

const META_ITEMS = [
  "30th January 2027",
  "Medicaps University, Indore",
  "Moonstone 2027",
  "Techno Clubs",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const toggleRef = useRef(null);
  const drawerRef = useRef(null);
  const wasOpenRef = useRef(false);

  const closeDrawer = () => setOpen(false);

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        toggleRef.current?.focus({ preventScroll: true });
      }
      wasOpenRef.current = false;
      return undefined;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFrame = window.requestAnimationFrame(() => {
      drawerRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const barTransition = {
    duration: shouldReduceMotion ? 0 : 0.3,
    ease: EDITORIAL_EASE,
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 sm:px-6 sm:py-5 md:px-8">
          <a
            href="#top"
            onClick={closeDrawer}
            className="focus-ring pointer-events-auto inline-flex items-baseline gap-1.5 rounded-2xl border border-white/10 bg-[#101318] px-4 py-2.5 text-[#f2ede4] transition-colors duration-200 hover:border-white/25"
            aria-label="MoonHack 2.0 Home"
          >
            <span className="font-display text-sm font-bold uppercase tracking-[0.06em] sm:text-[15px]">
              MOONHACK
            </span>
            <span className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#f07c2e]">
              2.0
            </span>
          </a>

          <div className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-white/10 bg-[#101318] py-2 pl-4 pr-2.5 text-[#f2ede4]">
            <a
              href="#register"
              onClick={closeDrawer}
              className="focus-ring rounded-lg font-body text-sm font-semibold tracking-wide text-[#f2ede4] transition-colors duration-200 hover:text-[#f07c2e]"
            >
              Register
            </a>

            <span className="h-4 w-px bg-white/15" aria-hidden="true" />

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              aria-controls="navigation-drawer"
              className="focus-ring relative flex h-8 w-8 items-center justify-center rounded-xl text-[#f2ede4] transition-colors duration-200 hover:bg-white/10"
            >
              <span className="relative flex h-4 w-[18px] items-center justify-center">
                <motion.span
                  aria-hidden="true"
                  className="absolute block h-[1.5px] w-full rounded-full bg-[#f2ede4]"
                  initial={false}
                  animate={open ? { y: 0, rotate: 45 } : { y: -5, rotate: 0 }}
                  transition={barTransition}
                />
                <motion.span
                  aria-hidden="true"
                  className="absolute block h-[1.5px] w-full rounded-full bg-[#f2ede4]"
                  initial={false}
                  animate={
                    open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }
                  }
                  transition={barTransition}
                />
                <motion.span
                  aria-hidden="true"
                  className="absolute block h-[1.5px] w-full rounded-full bg-[#f2ede4]"
                  initial={false}
                  animate={open ? { y: 0, rotate: -45 } : { y: 5, rotate: 0 }}
                  transition={barTransition}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={drawerRef}
            id="navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            tabIndex={-1}
            className="fixed inset-0 z-40 flex h-[100dvh] w-full flex-col justify-between overflow-y-auto bg-[#0b0e13] px-6 pb-8 pt-24 text-[#f2ede4] outline-none sm:px-10 sm:pt-28 md:px-16 md:pb-10"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { clipPath: "inset(0% 0% 100% 0%)" }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { clipPath: "inset(0% 0% 0% 0%)" }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { clipPath: "inset(0% 0% 100% 0%)" }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.52,
              ease: EDITORIAL_EASE,
            }}
          >
            <nav
              aria-label="Primary navigation"
              className="mx-auto my-auto w-full max-w-[1440px] py-4"
            >
              <ul className="border-t border-white/10">
                {DRAWER_LINKS.map((item, idx) => (
                  <li
                    key={item.href}
                    className="overflow-hidden border-b border-white/10"
                  >
                    <motion.div
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { y: "100%", opacity: 0 }
                      }
                      animate={{ y: "0%", opacity: 1 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0, transition: { duration: 0 } }
                          : {
                              y: "45%",
                              opacity: 0,
                              transition: {
                                duration: 0.22,
                                delay: 0,
                                ease: EDITORIAL_EASE,
                              },
                            }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.44,
                        delay: shouldReduceMotion ? 0 : 0.08 + idx * 0.04,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={closeDrawer}
                        className="group flex items-center justify-between gap-4 py-1.5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f07c2e] sm:py-2"
                      >
                        <span className="flex items-baseline gap-4 sm:gap-7">
                          <span className="font-mono text-[11px] tabular-nums tracking-[0.18em] text-[#b8c2cc]/70 transition-colors duration-200 group-hover:text-[#38d9f5] sm:text-xs">
                            {item.index}
                          </span>
                          <span
                            className={`font-display text-[clamp(2rem,min(8.5vw,6.8vh),4.75rem)] font-bold uppercase leading-[1.02] tracking-[-0.03em] ${
                              item.accent ? "text-[#f07c2e]" : "text-[#f2ede4]"
                            }`}
                          >
                            <Letters3DMenuHover
                              text={item.label}
                              hoverColor={item.accent ? "#f2ede4" : "#f07c2e"}
                            />
                          </span>
                        </span>

                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-5 w-5 shrink-0 text-[#b8c2cc]/50 transition-all duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#38d9f5] sm:h-7 sm:w-7"
                        />
                      </a>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>

            <motion.div
              className="mx-auto w-full max-w-[1440px] border-t border-white/10 pt-5"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 8,
                transition: { duration: shouldReduceMotion ? 0 : 0.18, delay: 0 },
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.36,
                delay: shouldReduceMotion ? 0 : 0.24,
                ease: EDITORIAL_EASE,
              }}
            >
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#b8c2cc] sm:text-xs">
                {META_ITEMS.map((entry, idx) => (
                  <span key={entry} className="inline-flex items-center gap-2.5">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#38d9f5]">
                        ·
                      </span>
                    )}
                    <span>{entry}</span>
                  </span>
                ))}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
