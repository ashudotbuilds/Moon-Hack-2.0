import { motion, useReducedMotion } from "framer-motion";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const STAGGER_SECONDS = 0.06;
const REVEAL_DURATION = 0.65;

/**
 * Editorial mask-reveal heading component.
 * Animates lines (when `lines` is provided) or words (from `text`)
 * up out of clipped containers with zero layout shift.
 */
export function KineticHeading({
  as: Tag = "h2",
  text = "",
  lines,
  className = "",
  delay = 0,
  once = true,
  immediate = false,
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion();

  const hasLines = Array.isArray(lines) && lines.length > 0;
  const units = hasLines
    ? lines.map((line) => String(line)).filter((line) => line.trim().length > 0)
    : typeof text === "string"
      ? text.trim().split(/\s+/).filter(Boolean)
      : [];

  if (units.length === 0) {
    return null;
  }

  const accessibleText = hasLines ? units.join(" ") : text.trim();
  const hasExternalLabel = Boolean(rest["aria-label"] || rest["aria-labelledby"]);
  const isInlineTag = Tag === "span";

  const containerVariants = {
    hidden: {},
    visible: {
      transition: shouldReduceMotion
        ? { delayChildren: 0, staggerChildren: 0 }
        : {
            delayChildren: delay,
            staggerChildren: STAGGER_SECONDS,
          },
    },
  };

  const itemVariants = shouldReduceMotion
    ? {
        hidden: { y: "0%", opacity: 1 },
        visible: { y: "0%", opacity: 1, transition: { duration: 0 } },
      }
    : {
        hidden: { y: "110%", opacity: 0 },
        visible: {
          y: "0%",
          opacity: 1,
          transition: {
            duration: REVEAL_DURATION,
            ease: EASE_EDITORIAL,
          },
        },
      };

  const animationProps = immediate
    ? { initial: "hidden", animate: "visible" }
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once, amount: "some" },
      };

  return (
    <Tag className={className} {...rest}>
      {!hasExternalLabel && <span className="sr-only">{accessibleText}</span>}
      <motion.span
        aria-hidden="true"
        className={isInlineTag ? "inline" : "block"}
        variants={containerVariants}
        {...animationProps}
      >
        {units.map((unit, index) => (
          <span key={`${unit}-${index}`} className={hasLines ? "block" : "inline"}>
            <span
              className={
                hasLines
                  ? "block overflow-hidden pb-[0.08em] -mb-[0.08em]"
                  : "inline-block overflow-hidden align-top pb-[0.08em] -mb-[0.08em]"
              }
            >
              <motion.span
                className={hasLines ? "block" : "inline-block"}
                variants={itemVariants}
              >
                {unit}
              </motion.span>
            </span>
            {!hasLines && index < units.length - 1 ? " " : null}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

export default KineticHeading;
