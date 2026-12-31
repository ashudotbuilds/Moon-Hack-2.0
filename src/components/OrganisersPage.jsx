import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, ArrowUp } from "lucide-react";
import {
  EVENT,
  CONTACTS,
  FACULTY_MENTORS,
  CORE_ORGANISERS,
} from "@/config/moonhackConfig.js";
import ProfileCard from "@/components/reactbits/ProfileCard.jsx";
import OrganiserDetailModal from "@/components/OrganiserDetailModal.jsx";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

const CONTACT_BY_NAME = new Map(
  CONTACTS.flatMap((group) =>
    group.people.map((p) => [p.name.toLowerCase(), { phone: p.phone, team: group.label }]),
  ),
);

function enrichOrganiser(person, group) {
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
      {/* Hero / Header Band (Dark void) */}
      <section className="relative overflow-hidden bg-[#0b0e13] px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 md:px-10 lg:px-12 lg:pb-24 lg:pt-36">
        <div className="mx-auto max-w-[1320px]">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: EDITORIAL_EASE }}
          >
            <a
              href="#top"
              className="focus-ring group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101318] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f2ede4] transition-[color,border-color,transform] duration-150 ease-out hover:border-[#f07c2e] hover:text-[#f07c2e] active:scale-[0.97]"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              Back to Home
            </a>
          </motion.div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <motion.div
              className="lg:col-span-8"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: 0.05, ease: EDITORIAL_EASE }}
            >
              <h1 className="font-display text-[clamp(2.6rem,7vw,5.75rem)] font-black uppercase leading-[0.94] tracking-[-0.04em] text-[#f2ede4]">
                Meet the <span className="text-[#f07c2e]">Organisers</span>
              </h1>
              <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-[#b8c2cc] sm:text-lg">
                The visionary faculty advisory and the energetic student core
                team behind {EVENT.host} powering {EVENT.name} at{" "}
                {EVENT.university}. Click any card to view their pass &amp;
                details.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.12, ease: EDITORIAL_EASE }}
            >
              <button
                type="button"
                onClick={() => scrollToSection("faculty")}
                className="focus-ring inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#101318] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f2ede4] transition-[color,border-color,transform] duration-150 ease-out hover:border-[#38d9f5] hover:text-[#38d9f5] active:scale-[0.97]"
              >
                <span>Faculty Mentors</span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 tabular-nums text-[#f2ede4]">
                  {faculty.length}
                </span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("executives")}
                className="focus-ring inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#101318] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f2ede4] transition-[color,border-color,transform] duration-150 ease-out hover:border-[#f07c2e] hover:text-[#f07c2e] active:scale-[0.97]"
              >
                <span>Core &amp; Members</span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 tabular-nums text-[#f2ede4]">
                  {core.length}
                </span>
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Faculty Mentors Band (Warm cream canvas) */}
      <section
        id="faculty"
        aria-labelledby="faculty-heading"
        className="scroll-mt-24 bg-[#f2ede4] px-4 py-16 text-[#101318] sm:px-6 sm:py-20 md:px-10 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-col gap-4 border-b border-[#101318]/12 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#a94208]">
                Faculty Advisory
              </span>
              <h2
                id="faculty-heading"
                className="mt-2 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#101318]"
              >
                Faculty Mentors
              </h2>
            </div>
            <p className="max-w-md font-body text-sm leading-relaxed text-[#49505a] sm:text-base">
              Guiding the vision, academic standards, and student leadership of{" "}
              {EVENT.host} at {EVENT.university}.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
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
                  status="Advisory"
                  statusColor="#0c7f99"
                  contactText="Know More"
                  contactIcon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  avatarUrl={mentor.photo}
                  onContactClick={() => setSelectedPerson(mentor)}
                  showUserInfo={true}
                  theme="light"
                  radius={14}
                  holo={0}
                  glare={0.08}
                  tiltStrength={8}
                  parallax={5}
                  intro={true}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core & Members Band (Dark lunar void) */}
      <section
        id="executives"
        aria-labelledby="executives-heading"
        className="scroll-mt-24 bg-[#0b0e13] px-4 py-16 text-[#f2ede4] sm:px-6 sm:py-20 md:px-10 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-col gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#38d9f5]">
                Organizing Committee
              </span>
              <h2
                id="executives-heading"
                className="mt-2 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#f2ede4]"
              >
                Core &amp; Members
              </h2>
            </div>
            <p className="max-w-md font-body text-sm leading-relaxed text-[#b8c2cc] sm:text-base">
              Student leaders, department heads, and executives driving
              operations, design, tech, and outreach.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 xl:grid-cols-4">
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
                  onContactClick={() => setSelectedPerson(member)}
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

          {/* Closing CTA Strip */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-[#08253a] px-6 py-8 sm:mt-20 sm:flex-row sm:items-center sm:px-10 sm:py-10">
            <div>
              <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.025em] text-[#f2ede4] sm:text-3xl">
                Ready for {EVENT.name}?
              </h3>
              <p className="mt-2 max-w-xl font-body text-sm leading-relaxed text-[#b8c2cc] sm:text-base">
                {EVENT.dateLabel} · {EVENT.venueShort} · {EVENT.teamRule}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={EVENT.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#f07c2e] px-5 py-3 font-display text-sm font-bold uppercase tracking-[0.04em] text-[#101318] transition-[background-color,transform] duration-150 ease-out hover:bg-[#f2ede4] active:scale-[0.97]"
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
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f2ede4] transition-[color,border-color,transform] duration-150 ease-out hover:border-[#f2ede4] active:scale-[0.97]"
              >
                Top
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <OrganiserDetailModal
        person={selectedPerson}
        onClose={() => setSelectedPerson(null)}
      />
    </div>
  );
}
