import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Globe, Instagram, Mail, MapPin, Plus, RotateCcw } from "lucide-react";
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

const FAQ_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "teams", label: "Registration & Teams" },
  { id: "event", label: "Event & Venue" },
  { id: "tracks", label: "Tracks & Prizes" },
];

function classifyFaq(question) {
  const q = String(question).toLowerCase();
  if (
    q.includes("who can") ||
    q.includes("complete team") ||
    q.includes("fee") ||
    q.includes("reach the organizers")
  ) {
    return "teams";
  }
  if (q.includes("when and where") || q.includes("bring")) {
    return "event";
  }
  return "tracks";
}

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
      className="tech-word-host tactile-press group inline-flex rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f07c2e]"
    >
      <TechDragBox
        className="h-12 w-12 items-center justify-center rounded-xl"
        frameClassName="-inset-0.5"
      >
        <span
          aria-hidden="true"
          className={`absolute inset-0 rounded-xl transition-shadow duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:shadow-[0_6px_18px_-8px_rgba(16,19,24,0.35)] ${bgClass}`}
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
  const [openKey, setOpenKey] = useState(null);
  const [category, setCategory] = useState("all");
  const shouldReduceMotion = useReducedMotion();

  if (!Array.isArray(FAQS) || FAQS.length === 0) {
    return null;
  }

  const taggedFaqs = FAQS.map((item, idx) => ({
    ...item,
    index: idx,
    category: classifyFaq(item.q),
  }));

  const visibleFaqs =
    category === "all"
      ? taggedFaqs
      : taggedFaqs.filter((item) => item.category === category);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-20 bg-[#0b0e13] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col items-center text-center">
          <motion.h2
            id="faq-heading"
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 14, rotate: -0.8 }
            }
            whileInView={{ opacity: 1, y: 0, rotate: -0.8 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              ease: EDITORIAL_EASE,
            }}
            className="inline-block rotate-[-0.8deg] rounded-full bg-[#f07c2e] px-7 py-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#101318] sm:px-9 sm:py-2.5 sm:text-3xl md:text-4xl"
          >
            Frequently Asked Questions
          </motion.h2>

          <p className="mt-6 max-w-xl font-body text-sm leading-relaxed text-[#b8c2cc] sm:text-base">
            Everything you need to know about MoonHack 2.0. Can&apos;t find what
            you&apos;re looking for? Reach out at{" "}
            <a
              href={`mailto:${EVENT.contactEmail}`}
              className="rounded-sm break-words font-medium text-[#f2ede4] underline decoration-[#f07c2e] decoration-2 underline-offset-4 transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f07c2e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f07c2e]"
            >
              {EVENT.contactEmail}
            </a>
            .
          </p>

          {/* Category Filter Pills with layoutId */}
          <div
            role="tablist"
            aria-label="Filter frequently asked questions"
            className="no-scrollbar mt-8 flex max-w-full flex-nowrap items-center justify-start gap-1.5 overflow-x-auto overscroll-x-contain rounded-2xl border border-white/12 bg-[#101318] p-1.5 pr-6 [mask-image:linear-gradient(to_right,#000_86%,transparent_100%)] sm:justify-center sm:pr-1.5 sm:[mask-image:none]"
          >
            {FAQ_CATEGORIES.map((cat) => {
              const isActive = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setCategory(cat.id);
                    setOpenKey(null);
                  }}
                  className={`focus-ring tactile-press relative inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] transition-[color,transform] duration-150 ${
                    isActive
                      ? "text-[#101318]"
                      : "text-[#b8c2cc] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f2ede4]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="faq-category-pill"
                      aria-hidden="true"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", duration: 0.34, bounce: 0 }
                      }
                      className="absolute inset-0 rounded-xl bg-[#f2ede4]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* GPU-Friendly CSS Grid Accordion (0fr -> 1fr) */}
        <div className="mt-10 space-y-3 sm:mt-12 sm:space-y-3.5">
          {visibleFaqs.map((item) => {
            const isOpen = openKey === item.q;
            const buttonId = `faq-trigger-${item.index}`;
            const panelId = `faq-panel-${item.index}`;

            return (
              <div
                key={item.q}
                className={`relative overflow-hidden rounded-2xl border transition-colors duration-150 ${
                  isOpen
                    ? "border-[#f07c2e] bg-[#f2ede4] text-[#101318]"
                    : "border-transparent bg-[#f2ede4] text-[#101318]"
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenKey(isOpen ? null : item.q)}
                    className="tactile-press group flex min-h-[56px] w-full items-center justify-between gap-4 px-4 py-4 text-left transition-[background-color,color,transform] duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#e9e2d6] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#f07c2e] sm:px-7 sm:py-5"
                  >
                    <span className="font-display text-base font-semibold leading-snug tracking-[-0.01em] text-[#101318] sm:text-lg">
                      {item.q}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-[transform,color] duration-200 ease-editorial ${
                        isOpen
                          ? "rotate-45 text-[#a94208]"
                          : "rotate-0 text-[#49505a] [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[#101318]"
                      }`}
                    >
                      <Plus className="h-5 w-5" strokeWidth={2.2} />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-[250ms] ease-editorial ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`border-t border-[#101318]/10 px-4 pb-4 pt-3.5 transition-opacity duration-200 sm:px-7 sm:pb-6 sm:pt-4 ${
                        isOpen ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <p className="font-body text-[15px] leading-relaxed text-[#49505a] sm:text-base">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const shouldReduceMotion = useReducedMotion();
  const [hasMoved, setHasMoved] = useState(false);
  const [resetCount, setResetCount] = useState(0);

  useEffect(() => {
    const onMoved = () => setHasMoved(true);
    window.addEventListener("moonhack:footer-moved", onMoved);
    return () => window.removeEventListener("moonhack:footer-moved", onMoved);
  }, []);

  const handleResetLayout = () => {
    window.dispatchEvent(new Event("moonhack:footer-reset"));
    setResetCount((c) => c + 1);
    setHasMoved(false);
  };

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    EVENT.venue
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
    <footer className="bg-[#0b0e13] px-4 pb-24 pt-12 sm:px-8 sm:pt-16 md:pb-10 lg:px-12">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.5,
          ease: EDITORIAL_EASE,
        }}
        className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[2rem] bg-[#f2ede4] px-4 py-12 text-center text-[#101318] sm:rounded-[2.5rem] sm:px-12 sm:py-20 md:py-24"
      >
        {/* Interactive ShapeGrid Background (glow=0 avoids shadowBlur cost per frame) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <ShapeGrid
            shape="square"
            direction="diagonal"
            lineColor="rgba(16, 19, 24, 0.08)"
            hoverColor="#f07c2e"
            hoverFillColor="#f07c2e"
            fillOpacity={0.1}
            cellSize={44}
            speed={0.32}
            glow={0}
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
            <div className="h-[clamp(4.25rem,18vw,13.5rem)] w-full max-w-[1040px]">
              <TechText
                key={resetCount}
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
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:mt-7 sm:gap-x-8 lg:gap-x-9">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    draggable={false}
                    onDragStart={(event) => event.preventDefault()}
                    className="tech-word-host tactile-press inline-flex min-h-[40px] items-center rounded-sm py-1.5 font-display text-base font-semibold uppercase tracking-[0.08em] text-[#101318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f07c2e] sm:min-h-0"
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
                )
              )}
            </div>
          </div>

          {/* Official Partner Logos (Draggable with TechDragBox) */}
          <div
            aria-label="Medicaps University, Moonstone 2027, and Techno Clubs"
            className="mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-x-8 gap-y-5 border-t border-[#101318]/12 pt-10 sm:mt-14 sm:gap-x-12"
          >
            <TechDragBox
              className="items-center justify-center p-1"
              frameClassName="-inset-x-2 -inset-y-1.5"
            >
              <img
                src="/assets/logos/medicaps-university.png"
                alt="Medicaps University"
                width={372}
                height={95}
                loading="lazy"
                decoding="async"
                draggable={false}
                onDragStart={(event) => event.preventDefault()}
                className="h-8 w-auto select-none object-contain opacity-85 brightness-0 sm:h-9"
              />
            </TechDragBox>
            <TechDragBox
              className="items-center justify-center p-1"
              frameClassName="-inset-x-2 -inset-y-1.5"
            >
              <img
                src="/assets/logos/moonstone-3.webp"
                alt="Moonstone 2027"
                width={1594}
                height={277}
                loading="lazy"
                decoding="async"
                draggable={false}
                onDragStart={(event) => event.preventDefault()}
                className="h-7 w-auto select-none object-contain sm:h-9"
              />
            </TechDragBox>
            <TechDragBox
              className="items-center justify-center p-1"
              frameClassName="-inset-x-2 -inset-y-1.5"
            >
              <img
                src="/assets/logos/techno-clubs.png"
                alt="Techno Clubs, Medicaps University"
                width={118}
                height={142}
                loading="lazy"
                decoding="async"
                draggable={false}
                onDragStart={(event) => event.preventDefault()}
                className="h-11 w-auto select-none object-contain opacity-90 sm:h-12"
              />
            </TechDragBox>
          </div>

          {/* Copyright */}
          <div className="mt-12 flex flex-col items-center gap-4 sm:mt-14">
            <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 font-body text-[13px] tracking-[0.01em] text-[#49505a]">
              {COPYRIGHT_PARTS.map((part, index) => (
                <span key={part} className="inline-flex items-center gap-x-2.5">
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="select-none text-[#49505a]/70"
                    >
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
                className="tech-word-host tactile-press group inline-flex items-center rounded-sm text-[13px] font-medium text-[#101318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f07c2e]"
              >
                <TechDragBox className="font-body text-[13px] font-medium tracking-[0.01em] underline decoration-[#f07c2e]/60 underline-offset-4 transition-colors duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[#a94208] [@media(hover:hover)_and_(pointer:fine)]:group-hover:decoration-[#a94208]">
                  Made by Ashutosh Singh
                </TechDragBox>
              </a>
              <TechDragBox
                className="rounded-full border border-[#101318]/15 bg-[#101318]/[0.035] px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#49505a]"
                frameClassName="-inset-0.5"
              >
                V6.0.3
              </TechDragBox>
              <button
                type="button"
                onClick={handleResetLayout}
                title="Drag any footer item freely — click to reset positions"
                className={`focus-ring tactile-press inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.1em] transition-[background-color,border-color,color,transform] duration-150 sm:min-h-0 ${
                  hasMoved
                    ? "border-[#101318] bg-[#101318] text-[#f2ede4] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#f07c2e] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#101318]"
                    : "border-[#101318]/20 bg-[#f2ede4] text-[#49505a] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#101318] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#101318]"
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Layout</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
