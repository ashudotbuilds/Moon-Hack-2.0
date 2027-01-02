import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { EVENT } from "@/config/moonhackConfig.js";

const SHOW_AFTER_PX = 320;
const RING_SIZE = 44;
const RING_CENTER = RING_SIZE / 2;
const RING_RADIUS = 19;
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export function MobileBottomDock({ route = "home" }) {
  const { scrollY, scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const isOrganisers = route === "organisers";

  const [pastThreshold, setPastThreshold] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [obscuredBySection, setObscuredBySection] = useState(false);

  useEffect(() => {
    setPastThreshold(scrollY.get() > SHOW_AFTER_PX);
  }, [scrollY]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const shouldShow = latest > SHOW_AFTER_PX;
    setPastThreshold((prev) => (prev === shouldShow ? prev : shouldShow));
  });

  useEffect(() => {
    const handleMenuToggle = (event) => {
      setMenuOpen(Boolean(event?.detail?.open));
    };
    const handleModalToggle = (event) => {
      setModalOpen(Boolean(event?.detail?.open));
    };

    window.addEventListener("moonhack:menu-toggle", handleMenuToggle);
    window.addEventListener("moonhack:modal-toggle", handleModalToggle);
    return () => {
      window.removeEventListener("moonhack:menu-toggle", handleMenuToggle);
      window.removeEventListener("moonhack:modal-toggle", handleModalToggle);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const intersectingSet = new Set();
    const targets = [
      document.getElementById("register"),
      document.querySelector("footer"),
    ].filter(Boolean);

    if (!targets.length) {
      setObscuredBySection(false);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersectingSet.add(entry.target);
          } else {
            intersectingSet.delete(entry.target);
          }
        });
        setObscuredBySection(intersectingSet.size > 0);
      },
      { threshold: 0.08 }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [route]);

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const visible = pastThreshold && !menuOpen && !modalOpen && !obscuredBySection;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[55] flex justify-center px-3 md:hidden">
      <AnimatePresence>
        {visible && (
          <motion.nav
            key="mobile-bottom-dock"
            aria-label="Quick mobile navigation"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 20 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.14 : 0.26,
              ease: EASE_OUT_EXPO,
            }}
            className="mobile-dock-surface pointer-events-auto flex max-w-[calc(100vw-1.5rem)] items-center gap-1 rounded-full border border-white/15 bg-[#101318]/95 px-1.5 py-1.5 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.65)] backdrop-blur-md"
          >
            {/* Scroll to top with subtle progress ring */}
            <button
              type="button"
              onClick={handleScrollTop}
              aria-label="Scroll to top"
              className="focus-ring relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-[#f2ede4] transition-[background-color,color,transform] duration-150 active:scale-95 active:bg-white/15 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f07c2e]"
            >
              <svg
                aria-hidden="true"
                width={RING_SIZE}
                height={RING_SIZE}
                viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
                className="pointer-events-none absolute inset-0 h-11 w-11 -rotate-90"
              >
                <circle
                  cx={RING_CENTER}
                  cy={RING_CENTER}
                  r={RING_RADIUS}
                  fill="none"
                  stroke="rgba(242, 237, 228, 0.14)"
                  strokeWidth="1.75"
                />
                <motion.circle
                  cx={RING_CENTER}
                  cy={RING_CENTER}
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#f07c2e"
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ pathLength: scrollYProgress }}
                />
              </svg>
              <ArrowUp className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            </button>

            {/* Quick route switch */}
            <a
              href={isOrganisers ? "#top" : "#/organisers"}
              className="focus-ring inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full px-3 font-body text-[13px] font-semibold text-[#f2ede4]/90 transition-[background-color,color,transform] duration-150 active:scale-[0.97] active:bg-white/10 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f07c2e]"
            >
              {isOrganisers ? "Home" : "Team"}
            </a>

            {/* Quick Tracks chip (home route, hidden below 350px) */}
            {!isOrganisers && (
              <a
                href="#tracks"
                className="focus-ring hidden min-h-[44px] items-center justify-center whitespace-nowrap rounded-full px-3 font-body text-[13px] font-semibold text-[#f2ede4]/90 transition-[background-color,color,transform] duration-150 active:scale-[0.97] active:bg-white/10 min-[350px]:inline-flex [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f07c2e]"
              >
                Tracks
              </a>
            )}

            {/* Primary Register CTA */}
            <a
              href={isOrganisers ? EVENT.registerUrl : "#register"}
              {...(isOrganisers
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="focus-ring inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full bg-[#f07c2e] px-4 font-body text-[13px] font-bold text-[#101318] transition-[background-color,transform] duration-150 active:scale-[0.97] active:bg-[#e56e20] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#f2ede4]"
            >
              Register
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}

export default MobileBottomDock;
