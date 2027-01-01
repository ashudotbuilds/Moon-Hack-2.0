import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EVENT } from "@/config/moonhackConfig.js";
import StaggeredMenu from "@/components/reactbits/StaggeredMenu.jsx";

const MENU_ITEMS = [
  { label: "Home", ariaLabel: "Go to home section", link: "#top" },
  { label: "About", ariaLabel: "About MoonHack 2.0", link: "#about" },
  { label: "Tracks", ariaLabel: "View hackathon tracks", link: "#tracks" },
  { label: "Timeline", ariaLabel: "View event timeline", link: "#timeline" },
  { label: "Perks", ariaLabel: "View perks and prizes", link: "#perks" },
  { label: "Rules", ariaLabel: "Eligibility and rules", link: "#rules" },
  { label: "Organisers", ariaLabel: "Meet the organisers", link: "#/organisers" },
  { label: "FAQ", ariaLabel: "Frequently asked questions", link: "#faq" },
  { label: "Register", ariaLabel: "Register your team", link: "#register" },
];

const QUICK_LINKS = [
  { id: "about", label: "About", href: "#about" },
  { id: "tracks", label: "Tracks", href: "#tracks" },
  { id: "timeline", label: "Timeline", href: "#timeline" },
  { id: "rules", label: "Rules", href: "#rules" },
  { id: "faq", label: "FAQ", href: "#faq" },
];

const TRACKED_SECTIONS = [
  "top",
  "manifesto",
  "about",
  "tracks",
  "timeline",
  "perks",
  "rules",
  "register",
  "faq",
  "contact",
];

const SOCIAL_ITEMS = [
  { label: "Instagram", link: "https://www.instagram.com/moonhack2.0?jplx=ZDNlZDc0MzIxNw==" },
  { label: "Techno Clubs", link: "https://www.instagram.com/medicaps_technoclubs/?hl=en" },
  { label: "Email", link: `mailto:${EVENT.contactEmail}` },
];

export default function Navbar({ route = "home" }) {
  const isOrganisers = route === "organisers";
  const shouldReduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    if (isOrganisers || typeof window === "undefined") {
      setActiveSection("");
      return undefined;
    }

    const elements = TRACKED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter(Boolean);
    if (elements.length === 0) return undefined;

    const visibleMap = new Map();

    const pickActive = () => {
      let bestId = "";
      let bestRatio = 0;
      for (const id of TRACKED_SECTIONS) {
        const entry = visibleMap.get(id);
        if (entry && entry > bestRatio) {
          bestRatio = entry;
          bestId = id;
        }
      }
      if (bestId) {
        setActiveSection(bestId);
      } else if (window.scrollY < 200) {
        setActiveSection("top");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }
        pickActive();
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isOrganisers]);

  const logo = (
    <a
      href="#top"
      className="focus-ring tactile-press pointer-events-auto inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-[#101318] px-4 py-2.5 text-[#f2ede4] transition-colors duration-200 hover:border-white/25"
      aria-label="MoonHack 2.0 Home"
    >
      <span className="inline-flex items-baseline gap-1.5">
        <span className="font-display text-sm font-bold uppercase tracking-[0.06em] sm:text-[15px]">
          MOONHACK
        </span>
        <span className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#f07c2e]">
          2.0
        </span>
      </span>
      <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
      <span className="hidden items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#b8c2cc] sm:inline-flex">
        <span className="h-1.5 w-1.5 rounded-full bg-[#f07c2e]" aria-hidden="true" />
        <span>30 Jan</span>
      </span>
    </a>
  );

  const actions = (
    <>
      {!isOrganisers && (
        <nav
          aria-label="Quick section jump"
          className="hidden items-center gap-0.5 xl:flex"
        >
          {QUICK_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`focus-ring relative rounded-lg px-2.5 py-1.5 font-body text-[13px] font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-[#f2ede4]"
                    : "text-[#b8c2cc] hover:text-[#f2ede4]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    aria-hidden="true"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", duration: 0.36, bounce: 0 }
                    }
                    className="absolute inset-0 -z-10 rounded-lg border border-white/10 bg-white/[0.1]"
                  />
                )}
                <span className="relative inline-flex items-center gap-1.5">
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#f07c2e]"
                    />
                  )}
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>
      )}

      {!isOrganisers && (
        <span className="hidden h-4 w-px bg-white/15 xl:inline-block" aria-hidden="true" />
      )}

      <a
        href={isOrganisers ? "#top" : "#/organisers"}
        className="focus-ring tactile-press hidden rounded-lg px-1.5 py-1 font-body text-sm font-semibold tracking-wide text-[#f2ede4]/90 transition-colors duration-200 hover:text-[#38d9f5] sm:inline-block"
      >
        {isOrganisers ? "Home" : "Organisers"}
      </a>

      <span className="hidden h-4 w-px bg-white/15 sm:inline-block" aria-hidden="true" />

      <a
        href="#register"
        className="focus-ring tactile-press inline-flex items-center rounded-xl bg-[#f07c2e] px-3 py-1.5 font-body text-[13px] font-bold tracking-wide text-[#101318] transition-colors duration-150 hover:bg-[#f2ede4]"
      >
        Register
      </a>

      <span className="h-4 w-px bg-white/15" aria-hidden="true" />
    </>
  );

  return (
    <StaggeredMenu
      position="right"
      isFixed={true}
      items={MENU_ITEMS}
      socialItems={SOCIAL_ITEMS}
      displaySocials={true}
      displayItemNumbering={true}
      colors={["#08253a", "#0a4f61", "#f07c2e"]}
      accentColor="#f07c2e"
      menuButtonColor="#f2ede4"
      openMenuButtonColor="#f2ede4"
      changeMenuColorOnOpen={false}
      closeOnClickAway={true}
      headerLeft={logo}
      headerActions={actions}
      headerRightClassName="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#101318] py-1.5 pl-3 pr-2.5 text-[#f2ede4]"
    />
  );
}
