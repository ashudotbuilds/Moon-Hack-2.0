import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import KineticHeading from "@/components/motion/KineticHeading.jsx";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export function TracksSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="tracks"
      aria-labelledby="ps-heading"
      className="relative scroll-mt-20 bg-[#f2ede4] text-[#101318] px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.52, ease: EASE_EDITORIAL }}
          className="rounded-3xl bg-[#08253a] px-7 py-14 text-center text-[#f2ede4] sm:px-12 sm:py-20 lg:px-16"
        >
          <span
            role="status"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#f07c2e] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#101318]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#101318]"
            />
            Releasing Soon
          </span>

          <KineticHeading
            id="ps-heading"
            as="h2"
            text="Problem Statements"
            className="mx-auto mt-6 font-display text-4xl font-bold leading-[1.02] tracking-[-0.025em] text-[#f2ede4] sm:text-5xl lg:text-6xl"
          />

          <p className="mx-auto mt-5 max-w-xl text-pretty font-body text-base leading-relaxed text-[#cdd6df] sm:text-lg">
            Official problem statements will be announced soon — stay tuned
            before Stage 1 closes on 18 Jan 2027.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#timeline"
              className="group inline-flex items-center gap-2 rounded-full bg-[#f2ede4] px-6 py-3 font-body text-sm font-semibold text-[#101318] transition-colors duration-200 hover:bg-[#f07c2e] hover:text-[#101318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f07c2e]"
            >
              <span>View Timeline</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default TracksSection;
