import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Globe, Instagram, Mail, MapPin } from "lucide-react";
import { EVENT, FAQS } from "@/config/moonhackConfig.js";
import TechText from "@/components/reactbits/TechText.jsx";
import ShapeGrid from "@/components/reactbits/ShapeGrid.jsx";
import TechDragBox from "@/components/motion/TechDragBox.jsx";
import "./FaqAndFooter.css";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

const FOOTER_LINKS = [
  { label: "HOME", href: "#top" },
  { label: "ABOUT", href: "#about" },
  { label: "TRACKS", href: "#tracks" },
  { label: "TIMELINE", href: "#timeline" },
  { label: "PERKS", href: "#perks" },
  { label: "ORGANISERS", href: "#/organisers" },
  { label: "FAQ", href: "#faq" },
  { label: "CONTACT", href: "#contact" },
  { label: "REGISTER", href: "#register" },
];

const COPYRIGHT_PARTS = [
  "\u00A9 2027 MoonHack 2.0",
  "Techno Clubs",
  "Moonstone 2027",
  "Medicaps University, Indore.",
];

function TechIconLink({
  label,
  title,
  href,
  icon: Icon,
  iconClass,
  bgClass,
  external,
}) {
  return (
    <a
      href={href}
      title={title}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      draggable={false}
      onDragStart={(event) => event.preventDefault()}
      className="tech-word-host group inline-flex rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f07c2e]"
    >
      <TechDragBox
        className="h-12 w-12 items-center justify-center rounded-xl"
        frameClassName="-inset-0.5"
      >
        <span
          aria-hidden="true"
          className={`absolute inset-0 rounded-xl transition-shadow duration-200 group-hover:shadow-[0_6px_18px_-8px_rgba(16,19,24,0.35)] ${bgClass}`}
        />
        <Icon
          className={`relative h-5 w-5 ${iconClass}`}
          strokeWidth={1.9}
          aria-hidden="true"
        />
      </TechDragBox>
    </a>
  );
}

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
      className="relative bg-[#0b0e13] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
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
      label: "Follow MoonHack 2.0 on Instagram",
      title: "@moonhack2.0",
      href: "https://www.instagram.com/moonhack2.0?jplx=ZDNlZDc0MzIxNw==",
      icon: Instagram,
      bgClass: "bg-[#fce7f3]",
      iconClass: "text-[#be185d]",
      external: true,
    },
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
          <h2>
            <TechDragBox className="font-display text-[13px] font-bold uppercase tracking-[0.2em] text-[#101318]">
              NAVIGATION
            </TechDragBox>
          </h2>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 sm:mt-7 sm:gap-x-10 lg:gap-x-14">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  draggable={false}
                  onDragStart={(event) => event.preventDefault()}
                  className="tech-word-host inline-flex items-center rounded-sm py-1.5 font-display text-base font-semibold uppercase tracking-[0.08em] text-[#101318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f07c2e]"
                >
                  <TechDragBox>{link.label}</TechDragBox>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Connect */}
        <div className="mt-12 sm:mt-14">
          <h2>
            <TechDragBox className="font-display text-[13px] font-bold uppercase tracking-[0.2em] text-[#101318]">
              CONNECT
            </TechDragBox>
          </h2>
          <div className="mt-5 flex items-center justify-center gap-4">
            {connectItems.map(
              ({ label, title, href, icon, iconClass, bgClass, external }) => (
                <TechIconLink
                  key={label}
                  label={label}
                  title={title}
                  href={href}
                  icon={icon}
                  iconClass={iconClass}
                  bgClass={bgClass}
                  external={external}
                />
              ),
            )}
          </div>
        </div>

        {/* Official Partner Logos */}
        <div
          aria-label="Medicaps University, Moonstone 2027, and Techno Clubs"
          className="mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-x-8 gap-y-5 border-t border-[#101318]/12 pt-10 sm:mt-14 sm:gap-x-12"
        >
          <img
            src="/assets/logos/medicaps-university.png"
            alt="Medicaps University"
            loading="lazy"
            decoding="async"
            className="h-8 w-auto select-none object-contain opacity-85 brightness-0 sm:h-9"
          />
          <img
            src="/assets/logos/moonstone-3.png"
            alt="Moonstone 2027"
            loading="lazy"
            decoding="async"
            className="h-7 w-auto select-none object-contain sm:h-9"
          />
          <img
            src="/assets/logos/techno-clubs.png"
            alt="Techno Clubs, Medicaps University"
            loading="lazy"
            decoding="async"
            className="h-11 w-auto select-none object-contain opacity-90 sm:h-12"
          />
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col items-center gap-4 sm:mt-14">
          <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 font-body text-[13px] tracking-[0.01em] text-[#49505a]">
            {COPYRIGHT_PARTS.map((part, index) => (
              <span key={part} className="inline-flex items-center gap-x-2.5">
                {index > 0 && (
                  <span aria-hidden="true" className="select-none text-[#49505a]/70">
                    &middot;
                  </span>
                )}
                <TechDragBox className="font-body text-[13px] tracking-[0.01em]">
                  {part}
                </TechDragBox>
              </span>
            ))}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <a
              href="https://ashu.is-a.dev/"
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              onDragStart={(event) => event.preventDefault()}
              className="tech-word-host group inline-flex items-center rounded-sm text-[13px] font-medium text-[#101318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f07c2e]"
            >
              <TechDragBox className="font-body text-[13px] font-medium tracking-[0.01em] underline decoration-[#f07c2e]/60 underline-offset-4 transition-colors duration-200 group-hover:text-[#a94208] group-hover:decoration-[#a94208]">
                Made by Ashutosh Singh
              </TechDragBox>
            </a>
            <TechDragBox
              className="rounded-full border border-[#101318]/15 bg-[#101318]/[0.035] px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#49505a]"
              frameClassName="-inset-0.5"
            >
              V3.6.4
            </TechDragBox>
          </div>
        </div>
        </div>
      </motion.div>
    </footer>
  );
}
