import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import {
  EVENT,
  CONTACTS,
  FACULTY_MENTORS,
  CORE_ORGANISERS,
} from "@/config/moonhackConfig.js";
import ProfileCard from "@/components/reactbits/ProfileCard.jsx";
import LaserFlow from "@/components/reactbits/LaserFlow.jsx";

const OrganiserDetailModal = lazy(
  () => import("@/components/OrganiserDetailModal.jsx"),
);

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

const CONTACT_BY_NAME = new Map(
  CONTACTS.flatMap((group) =>
    group.people.map((p) => [p.name.toLowerCase(), { phone: p.phone, team: group.label }]),
  ),
);

function enrichOrganiser(person, group) {
  if (!person.name) {
    return {
      ...person,
      group,
      role: "",
      phone: "",
      bio: "",
    };
  }
  const contact = CONTACT_BY_NAME.get(person.name.toLowerCase());
  const isFaculty = group === "Faculty Mentors";
  return {
    ...person,
    group,
    role: person.role || (isFaculty ? "Faculty Mentor" : "Core Team"),
    phone: person.phone || contact?.phone || "",
    bio:
      person.bio ||
      (isFaculty
        ? `${person.name} serves as ${person.role || "Faculty Mentor"} for ${EVENT.host} at ${EVENT.university}, guiding student leaders and championing hands-on innovation for ${EVENT.name}.`
        : `${person.name} is part of the ${EVENT.host} organizing committee behind ${EVENT.name}${contact?.team ? ` — supporting ${contact.team.toLowerCase()}` : ""} and helping craft an unforgettable 12-hour builder experience at ${EVENT.university}.`),
  };
}

export default function OrganisersPage() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [hasOpenedModal, setHasOpenedModal] = useState(false);
  const heroCardRef = useRef(null);

  const openModal = useCallback((person) => {
    setHasOpenedModal(true);
    setSelectedPerson(person);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedPerson(null);
  }, []);
  // Wait for IntroShutter curtains to begin parting on reload so LaserFlow's
  // beam-drop intro always plays visibly instead of hidden behind the shutter.
  const [laserReady, setLaserReady] = useState(() => {
    if (typeof window === "undefined") return false;
    return Boolean(window.__moonhackShutterDone);
  });

  useEffect(() => {
    if (shouldReduceMotion || window.__moonhackShutterDone) {
      setLaserReady(true);
      return undefined;
    }
    const handleOpen = () => setLaserReady(true);
    window.addEventListener("moonhack:shutter-open", handleOpen, { once: true });
    // Safety fallback in case shutter isn't mounted
    const fallback = window.setTimeout(handleOpen, 4000);
    return () => {
      window.removeEventListener("moonhack:shutter-open", handleOpen);
      window.clearTimeout(fallback);
    };
  }, [shouldReduceMotion]);

  const faculty = FACULTY_MENTORS.map((m) => enrichOrganiser(m, "Faculty Mentors"));
  const core = CORE_ORGANISERS.map((m) => enrichOrganiser(m, "Core & Members"));

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0e13] text-[#f2ede4]">
      {/* Compact LaserFlow Hero (fits cleanly in one view with Faculty Mentors peeking below) */}
      <section className="relative flex min-h-[340px] items-end justify-center overflow-hidden bg-[#0b0e13] px-4 pb-6 pt-20 sm:min-h-[460px] sm:px-6 sm:pb-10 sm:pt-28 md:px-10 lg:min-h-[490px] lg:px-12">
        {/* Layer 0: Lunar horizon base texture fading via alpha mask (no opaque box cut) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[150px] sm:h-[240px] lg:h-[280px]"
        >
          <img
            src="/assets/lunar-horizon.webp"
            alt=""
            width={1080}
            height={368}
            loading="eager"
            decoding="async"
            className="block h-full w-full select-none object-cover object-bottom opacity-[0.75]"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 36%, #000 72%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 36%, #000 72%)",
            }}
          />
        </div>

        {/* Layer 1: LaserFlow blended above the lunar horizon so cyan light spills onto the terrain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] mix-blend-screen"
        >
          {laserReady && (
            <LaserFlow
              surfaceRef={heroCardRef}
              beamPosition={0.5}
              color="#38d9f5"
              intensity={1.55}
              beamWidth={1.35}
              flare={1.55}
              spread={2.4}
              spill={1.25}
              fog={0.22}
              dust={1.35}
              streaks={1.3}
              dots={0.9}
              pulse={1.2}
              speed={1.25}
              mouseInteraction
              intro={!shouldReduceMotion}
              paused={shouldReduceMotion}
              theme="dark"
            />
          )}
        </div>

        {/* Soft bottom seam into the Faculty Mentors band */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-14 bg-gradient-to-t from-[#0b0e13] via-[#0b0e13]/60 to-transparent"
        />

        <div
          ref={heroCardRef}
          className="relative z-10 mx-auto mt-6 flex w-full max-w-4xl flex-col items-center rounded-2xl border border-white/10 bg-[#0d1118]/92 px-5 py-6 text-center shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-sm sm:mt-16 sm:px-10 sm:py-10 md:px-12 md:py-11"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: EDITORIAL_EASE }}
          >
            <h1 className="font-display text-[clamp(2rem,6vw,4.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-[#f2ede4] sm:text-[clamp(2.35rem,6vw,4.5rem)]">
              Meet the <span className="text-[#f07c2e]">Organisers</span>
            </h1>

            <p className="mx-auto mt-3 max-w-2xl font-body text-[13.5px] leading-relaxed text-[#b8c2cc] sm:mt-4 sm:text-base">
              The visionary faculty advisory and the energetic student core
              team behind {EVENT.host} powering {EVENT.name} at{" "}
              {EVENT.university}. Click any card to view their pass &amp;
              details.
            </p>
          </motion.div>

          <motion.div
            className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-7 sm:gap-4"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.08, ease: EDITORIAL_EASE }}
          >
            <button
              type="button"
              onClick={() => scrollToSection("faculty")}
              className="focus-ring inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-[#101318] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f2ede4] transition-[color,border-color,transform] duration-150 ease-out active:scale-[0.97] sm:gap-2.5 sm:px-5 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#38d9f5] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#38d9f5]"
            >
              <span>Faculty Mentors</span>
              <span className="rounded-full bg-white/10 px-2 py-0.5 tabular-nums text-[#f2ede4]">
                {faculty.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("executives")}
              className="focus-ring inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-[#101318] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f2ede4] transition-[color,border-color,transform] duration-150 ease-out active:scale-[0.97] sm:gap-2.5 sm:px-5 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f07c2e] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#f07c2e]"
            >
              <span>Core &amp; Members</span>
              <span className="rounded-full bg-white/10 px-2 py-0.5 tabular-nums text-[#f2ede4]">
                {core.length}
              </span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Faculty Mentors Band (Dark obsidian canvas) */}
      <section
        id="faculty"
        aria-labelledby="faculty-heading"
        className="scroll-mt-24 border-t border-white/10 bg-[#0b0e13] px-4 pt-7 pb-14 text-[#f2ede4] sm:px-6 sm:pt-12 sm:pb-20 md:px-10 lg:px-12 lg:pb-24"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="mx-auto flex max-w-2xl flex-col items-center border-b border-white/10 pb-6 text-center sm:pb-8">
            <h2
              id="faculty-heading"
              className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#f2ede4]"
            >
              Faculty Mentors
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-[#b8c2cc] sm:mt-4 sm:text-base">
              Guiding the vision, academic standards, and student leadership of{" "}
              {EVENT.host} at {EVENT.university}.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 max-[339px]:grid-cols-1 sm:mt-10 sm:gap-6 lg:mt-12 lg:grid-cols-4">
            {faculty.map((mentor, idx) => (
              <motion.div
                key={mentor.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
              >
                <ProfileCard
                  name={mentor.name}
                  title={mentor.role}
                  metaLabel={mentor.role}
                  status={mentor.name ? "Advisory" : ""}
                  statusColor="#38d9f5"
                  contactText={mentor.name ? "Know More" : ""}
                  contactIcon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  avatarUrl={mentor.photo}
                  onContactClick={mentor.name ? () => openModal(mentor) : undefined}
                  showUserInfo={Boolean(mentor.name)}
                  theme="dark"
                  radius={14}
                  holo={0}
                  glare={0.08}
                  tiltStrength={mentor.name ? 8 : 0}
                  parallax={mentor.name ? 5 : 0}
                  intro={Boolean(mentor.name)}
                  eager={Boolean(mentor.name)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core & Members Band (Dark obsidian canvas) */}
      <section
        id="executives"
        aria-labelledby="executives-heading"
        className="scroll-mt-24 border-t border-white/10 bg-[#0b0e13] px-4 pt-14 pb-28 text-[#f2ede4] sm:px-6 sm:pt-20 md:px-10 md:pb-20 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="mx-auto flex max-w-2xl flex-col items-center border-b border-white/10 pb-6 text-center sm:pb-8">
            <h2
              id="executives-heading"
              className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#f2ede4]"
            >
              Core &amp; Members
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-[#b8c2cc] sm:mt-4 sm:text-base">
              Student leaders, department heads, and executives driving
              operations, design, tech, and outreach.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 max-[339px]:grid-cols-1 sm:mt-10 sm:gap-6 lg:mt-12 lg:grid-cols-3 xl:grid-cols-4">
            {core.map((member, idx) => (
              <motion.div
                key={member.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.4,
                  delay: shouldReduceMotion ? 0 : (idx % 4) * 0.05,
                  ease: EDITORIAL_EASE,
                }}
              >
                <ProfileCard
                  name={member.name}
                  title={member.role}
                  metaLabel="Techno Clubs"
                  status="Organiser"
                  statusColor="#f07c2e"
                  contactText="Know More"
                  contactIcon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  avatarUrl={member.photo}
                  onContactClick={() => openModal(member)}
                  showUserInfo={true}
                  theme="dark"
                  radius={14}
                  holo={0}
                  glare={0.08}
                  tiltStrength={9}
                  parallax={5}
                  intro={false}
                />
              </motion.div>
            ))}
          </div>

          {/* Centered Closing CTA Strip */}
          <div className="mt-16 flex flex-col items-center justify-center gap-6 rounded-3xl border border-white/10 bg-[#08253a] px-6 py-10 text-center sm:mt-20 sm:px-10 sm:py-12">
            <div className="max-w-xl">
              <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.025em] text-[#f2ede4] sm:text-3xl">
                Ready for {EVENT.name}?
              </h3>
              <p className="mt-2.5 font-body text-sm leading-relaxed text-[#b8c2cc] sm:text-base">
                {EVENT.dateLabel} · {EVENT.venueShort} · {EVENT.teamRule}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={EVENT.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#f07c2e] px-6 py-3 font-display text-sm font-bold uppercase tracking-[0.04em] text-[#101318] transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#f2ede4]"
              >
                Register Team
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() =>
                  window.scrollTo({
                    top: 0,
                    behavior: shouldReduceMotion ? "auto" : "smooth",
                  })
                }
                className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f2ede4] transition-[color,border-color,transform] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f2ede4]"
              >
                Top
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {hasOpenedModal && (
        <Suspense fallback={null}>
          <OrganiserDetailModal
            person={selectedPerson}
            onClose={closeModal}
          />
        </Suspense>
      )}
    </div>
  );
}
