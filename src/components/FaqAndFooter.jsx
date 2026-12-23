import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Globe, Mail, MapPin } from "lucide-react";
import { EVENT, FAQS } from "@/config/moonhackConfig.js";
import TechText from "@/components/reactbits/TechText.jsx";
import ShapeGrid from "@/components/reactbits/ShapeGrid.jsx";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

const FOOTER_LINKS = [
  { label: "HOME", href: "#top" },
  { label: "ABOUT", href: "#about" },
  { label: "TRACKS", href: "#tracks" },
  { label: "TIMELINE", href: "#timeline" },
  { label: "PERKS", href: "#perks" },
  { label: "FAQ", href: "#faq" },
  { label: "REGISTER", href: "#register" },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  if (!Array.isArray(FAQS) || FAQS.length === 0) {
    return null;
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-[#0b0e13] px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col items-center text-center">
          <motion.h2
            id="faq-heading"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14, rotate: -0.8 }}
            whileInView={{ opacity: 1, y: 0, rotate: -0.8 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: EDITORIAL_EASE }}
            className="inline-block rotate-[-0.8deg] rounded-full bg-[#f07c2e] px-7 py-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#101318] sm:px-9 sm:py-2.5 sm:text-3xl md:text-4xl"
          >
            Frequently Asked Questions
          </motion.h2>

          <p className="mt-6 max-w-xl font-body text-sm leading-relaxed text-[#b8c2cc] sm:text-base">
            Everything you need to know about MoonHack 2.0. Can&apos;t find what
            you&apos;re looking for? Reach out at{" "}
            <a
              href={`mailto:${EVENT.contactEmail}`}
              className="rounded-sm font-medium text-[#f2ede4] underline decoration-[#f07c2e] decoration-2 underline-offset-4 transition-colors duration-200 hover:text-[#f07c2e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f07c2e]"
            >
              {EVENT.contactEmail}
            </a>
            .
          </p>
        </div>

        <div className="mt-12 space-y-3.5 sm:mt-14 sm:space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const buttonId = `faq-trigger-${idx}`;
            const panelId = `faq-panel-${idx}`;

            return (
              <motion.div
                key={item.q}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.36,
                  delay: shouldReduceMotion ? 0 : idx * 0.04,
                  ease: EDITORIAL_EASE,
                }}
                className="overflow-hidden rounded-2xl bg-[#f2ede4] text-[#101318]"
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-[#e9e2d6] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#f07c2e] sm:px-8 sm:py-6"
                  >
                    <span className="font-display text-base font-semibold leading-snug tracking-[-0.01em] text-[#101318] sm:text-lg">
                      {item.q}
                    </span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.28,
                        ease: EDITORIAL_EASE,
                      }}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#49505a] transition-colors duration-200 group-hover:text-[#101318]"
                    >
                      <ChevronDown className="h-5 w-5" strokeWidth={2} />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { height: "auto", opacity: 1 }
                      }
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{
                        height: {
                          duration: shouldReduceMotion ? 0 : 0.34,
                          ease: EDITORIAL_EASE,
                        },
                        opacity: {
                          duration: shouldReduceMotion ? 0 : 0.22,
                          ease: EDITORIAL_EASE,
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#101318]/10 px-6 pb-6 pt-4 sm:px-8 sm:pb-7">
                        <p className="font-body text-[15px] leading-relaxed text-[#49505a] sm:text-base">
                          {item.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const shouldReduceMotion = useReducedMotion();
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    EVENT.venue,
  )}`;

  const connectItems = [
    {
      label: `Email Techno Clubs at ${EVENT.contactEmail}`,
      title: EVENT.contactEmail,
      href: `mailto:${EVENT.contactEmail}`,
      icon: Mail,
      bgClass: "bg-[#f7e4d4]",
      iconClass: "text-[#c45110]",
      external: false,
    },
    {
      label: "Visit Medicaps University website",
      title: "Medicaps University, Indore",
      href: "https://www.medicaps.ac.in/",
      icon: Globe,
      bgClass: "bg-[#e0f2fe]",
      iconClass: "text-[#0c6f8a]",
      external: true,
    },
    {
      label: `Open ${EVENT.venue} in Google Maps`,
      title: EVENT.venue,
      href: mapUrl,
      icon: MapPin,
      bgClass: "bg-[#dcf5f8]",
      iconClass: "text-[#0a4f61]",
      external: true,
    },
  ];

  return (
    <footer className="bg-[#0b0e13] px-4 pb-6 pt-12 sm:px-8 sm:pb-10 sm:pt-16 lg:px-12">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: EDITORIAL_EASE }}
        className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[2.5rem] bg-[#f2ede4] px-6 py-16 text-center text-[#101318] sm:px-12 sm:py-20 md:py-24"
      >
        {/* Interactive ShapeGrid Background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <ShapeGrid
            shape="square"
            direction="diagonal"
            lineColor="rgba(16, 19, 24, 0.085)"
            hoverColor="#f07c2e"
            hoverFillColor="#f07c2e"
            fillOpacity={0.12}
            cellSize={44}
            speed={0.35}
            glow={0.2}
            fade={0.9}
            tiltX={0}
            tiltY={0}
            rainbow={false}
          />
        </div>

        <div className="relative z-10">
        {/* Oversized Interactive Brand Lockup */}
        <div className="flex justify-center">
          <span className="sr-only">MoonHack 2.0</span>
          <div className="h-[clamp(7rem,18vw,13.5rem)] w-full max-w-[1040px]">
            <TechText
              text="MOONHACK 2.0"
              fontFamily="'Archivo', 'Bricolage Grotesque', sans-serif"
              fontWeight={700}
              fontSize={140}
              letterSpacing={-0.04}
              color="#101318"
              accentColor="#f07c2e"
              reveal="letter"
              dashLength={4}
              dashGap={2}
              specks={15}
              intro="metrics"
              introDuration={1.8}
              clickKick
              draggable
              guides={false}
            />
          </div>
        </div>

        {/* Navigation */}
        <nav aria-label="Footer navigation" className="mt-14 sm:mt-16">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#101318] sm:text-[13px]">
            NAVIGATION
          </h2>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 sm:mt-7 sm:gap-x-10 lg:gap-x-14">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="relative inline-block rounded-sm py-1 font-display text-sm font-semibold uppercase tracking-[0.08em] text-[#101318] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#f07c2e] after:transition-transform after:duration-200 after:ease-editorial hover:after:scale-x-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f07c2e] sm:text-base"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Connect */}
        <div className="mt-12 sm:mt-14">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#101318] sm:text-[13px]">
            CONNECT
          </h2>
          <div className="mt-5 flex items-center justify-center gap-4">
            {connectItems.map(({ label, title, href, icon: Icon, bgClass, iconClass, external }) => (
              <a
                key={label}
                href={href}
                title={title}
                aria-label={label}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-200 ease-editorial hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f07c2e] ${bgClass} ${iconClass}`}
              >
                <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <p className="mt-12 font-body text-xs tracking-[0.01em] text-[#49505a] sm:mt-14 sm:text-[13px]">
          &copy; 2027 MoonHack 2.0 &middot; Techno Clubs &middot; Moonstone 2027
          &middot; Medicaps University, Indore.
          <span className="mt-2 block sm:mt-0 sm:inline">
            {""}
            &middot;{" "}
            <a
              href="https://ashu.is-a.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm font-medium text-[#101318] underline decoration-[#f07c2e]/60 underline-offset-4 transition-colors duration-200 hover:text-[#a94208] hover:decoration-[#a94208] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f07c2e]"
            >
              Made by Ashutosh Singh
            </a>
          </span>
        </p>
        </div>
      </motion.div>
    </footer>
  );
}
