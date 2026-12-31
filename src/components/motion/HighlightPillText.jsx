import { Fragment, useMemo, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const PILL_PALETTES = {
  mint: { bg: "#a3e6b0", ink: "#101318" },
  sky: { bg: "#93c5fd", ink: "#101318" },
  cyan: { bg: "#38d9f5", ink: "#101318" },
  rose: { bg: "#f9a8d4", ink: "#101318" },
  amber: { bg: "#fde68a", ink: "#101318" },
  orange: { bg: "#f07c2e", ink: "#101318" },
  cream: { bg: "#f2ede4", ink: "#101318" },
};

const SCROLL_SPRING = {
  stiffness: 260,
  damping: 36,
  mass: 0.28,
  restDelta: 0.001,
};

function parseSegments(segments) {
  if (!Array.isArray(segments) || segments.length === 0) {
    return { paragraphs: [], totalTokens: 0 };
  }

  const paragraphs = [[]];
  let totalTokens = 0;
  let pendingSpace = false;

  const ensureCurrentParagraph = () => paragraphs[paragraphs.length - 1];

  const startNewParagraph = () => {
    if (ensureCurrentParagraph().length > 0) {
      paragraphs.push([]);
    }
    pendingSpace = false;
  };

  for (const segment of segments) {
    if (!segment || typeof segment.text !== "string") continue;

    const rawText = segment.text.replace(/\r\n/g, "\n");
    if (rawText.length === 0) continue;

    const palette =
      typeof segment.highlight === "string" &&
      Object.prototype.hasOwnProperty.call(PILL_PALETTES, segment.highlight)
        ? PILL_PALETTES[segment.highlight]
        : null;

    if (palette) {
      const hasLeadingSpace = /^\s/.test(rawText);
      const hasTrailingSpace = /\s$/.test(rawText);
      const trimmed = rawText.trim();

      if (rawText.includes("\n\n") && trimmed.length === 0) {
        startNewParagraph();
        continue;
      }

      if (trimmed.length === 0) {
        pendingSpace = true;
        continue;
      }

      const current = ensureCurrentParagraph();
      current.push({
        type: "token",
        text: trimmed,
        highlight: segment.highlight,
        palette,
        spaceBefore: current.length > 0 && (pendingSpace || hasLeadingSpace),
        index: totalTokens,
      });
      totalTokens += 1;
      pendingSpace = hasTrailingSpace;
      continue;
    }

    const parts = rawText.split(/(\n{2,}|\n|\s+)/);
    for (const part of parts) {
      if (!part) continue;

      if (/^\n{2,}$/.test(part)) {
        startNewParagraph();
        continue;
      }

      if (part === "\n") {
        const current = ensureCurrentParagraph();
        if (current.length > 0) {
          current.push({ type: "br", key: `br-${totalTokens}-${current.length}` });
        }
        pendingSpace = false;
        continue;
      }

      if (/^\s+$/.test(part)) {
        pendingSpace = true;
        continue;
      }

      const current = ensureCurrentParagraph();
      current.push({
        type: "token",
        text: part,
        highlight: null,
        palette: null,
        spaceBefore: current.length > 0 && pendingSpace,
        index: totalTokens,
      });
      totalTokens += 1;
      pendingSpace = false;
    }
  }

  const nonEmptyParagraphs = paragraphs.filter((p) => p.length > 0);
  return { paragraphs: nonEmptyParagraphs, totalTokens };
}

function getRevealWindow(index, total) {
  const safeTotal = Math.max(total, 1);
  const overlap = Math.min(0.14, Math.max(0.035, 3.8 / safeTotal));
  const start = (index / safeTotal) * (1 - overlap);
  const end = Math.min(1, start + overlap);
  const mid = start + (end - start) * 0.45;
  const pillStart = start + (end - start) * 0.2;
  const pillPeak = start + (end - start) * 0.72;
  return { start, mid, pillStart, pillPeak, end };
}

function AnimatedWord({ token, total, progress }) {
  const { start, mid, end } = getRevealWindow(token.index, total);

  const capsuleOpacity = useTransform(progress, [start, mid, end], [1, 0.35, 0]);
  const capsuleScale = useTransform(progress, [start, end], [1, 0.92]);
  const wordOpacity = useTransform(progress, [start, mid, end], [0, 0.45, 1]);
  const wordY = useTransform(progress, [start, end], [3, 0]);

  return (
    <span className="relative inline-block align-baseline mx-[0.06em] leading-[1.2]">
      <motion.span
        aria-hidden="true"
        style={{ opacity: capsuleOpacity, scale: capsuleScale }}
        className="pointer-events-none absolute -inset-x-[0.09em] -inset-y-[0.02em] rounded-full bg-[#2a2e36]"
      />
      <motion.span
        style={{ opacity: wordOpacity, y: wordY }}
        className="relative inline-block"
      >
        {token.text}
      </motion.span>
    </span>
  );
}

function AnimatedPill({ token, total, progress }) {
  const { start, mid, pillStart, pillPeak, end } = getRevealWindow(
    token.index,
    total
  );

  const capsuleOpacity = useTransform(progress, [start, mid], [1, 0]);
  const capsuleScale = useTransform(progress, [start, mid], [1, 0.94]);
  const pillOpacity = useTransform(progress, [pillStart, end], [0, 1]);
  const pillScale = useTransform(
    progress,
    [start, pillPeak, end],
    [0.92, 1.05, 1]
  );
  const textOpacity = useTransform(progress, [pillStart, end], [0, 1]);

  return (
    <motion.span
      style={{ scale: pillScale }}
      className="relative inline-block align-baseline mx-[0.08em] px-[0.56em] py-[0.12em] font-semibold leading-[1.18] tracking-[-0.01em] max-w-full"
    >
      <motion.span
        aria-hidden="true"
        style={{ opacity: capsuleOpacity, scale: capsuleScale }}
        className="pointer-events-none absolute inset-0 rounded-full bg-[#2a2e36]"
      />
      <motion.span
        aria-hidden="true"
        style={{ opacity: pillOpacity, backgroundColor: token.palette.bg }}
        className="pointer-events-none absolute inset-0 rounded-full"
      />
      <motion.span
        style={{ opacity: textOpacity, color: token.palette.ink }}
        className="relative z-10 inline-block"
      >
        {token.text}
      </motion.span>
    </motion.span>
  );
}

function StaticParagraphs({ paragraphs, className }) {
  return (
    <div className={className}>
      {paragraphs.map((items, pIndex) => (
        <p
          key={`p-${pIndex}`}
          className={`leading-[1.95] ${pIndex > 0 ? "mt-[1.15em]" : ""}`}
        >
          {items.map((item) => {
            if (item.type === "br") {
              return <br key={item.key} />;
            }

            return (
              <Fragment key={`tok-${item.index}`}>
                {item.spaceBefore ? " " : null}
                {item.palette ? (
                  <span
                    style={{
                      backgroundColor: item.palette.bg,
                      color: item.palette.ink,
                    }}
                    className="inline-block align-baseline mx-[0.08em] px-[0.56em] py-[0.12em] rounded-full font-semibold leading-[1.18] tracking-[-0.01em] max-w-full"
                  >
                    {item.text}
                  </span>
                ) : (
                  <span className="inline-block align-baseline mx-[0.06em] leading-[1.2]">
                    {item.text}
                  </span>
                )}
              </Fragment>
            );
          })}
        </p>
      ))}
    </div>
  );
}

function ScrollRevealParagraphs({ paragraphs, totalTokens, className }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.92", "end 0.72"],
  });
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);

  return (
    <div ref={containerRef} className={className}>
      {paragraphs.map((items, pIndex) => (
        <p
          key={`p-${pIndex}`}
          className={`leading-[1.95] ${pIndex > 0 ? "mt-[1.15em]" : ""}`}
        >
          {items.map((item) => {
            if (item.type === "br") {
              return <br key={item.key} />;
            }

            return (
              <Fragment key={`tok-${item.index}`}>
                {item.spaceBefore ? " " : null}
                {item.palette ? (
                  <AnimatedPill
                    token={item}
                    total={totalTokens}
                    progress={smoothProgress}
                  />
                ) : (
                  <AnimatedWord
                    token={item}
                    total={totalTokens}
                    progress={smoothProgress}
                  />
                )}
              </Fragment>
            );
          })}
        </p>
      ))}
    </div>
  );
}

/**
 * Scroll-linked word reveal with rounded dark placeholder capsules and
 * solid highlight pill badges (inspired by Hackwave's About statement).
 *
 * @param {object} props
 * @param {Array<{ text: string, highlight?: "mint" | "sky" | "cyan" | "orange" | "amber" | "cream" | "rose" }>} props.segments
 * @param {string} [props.className]
 */
export function HighlightPillText({ segments = [], className = "" }) {
  const shouldReduceMotion = useReducedMotion();
  const { paragraphs, totalTokens } = useMemo(
    () => parseSegments(segments),
    [segments]
  );

  if (totalTokens === 0) {
    return null;
  }

  if (shouldReduceMotion) {
    return <StaticParagraphs paragraphs={paragraphs} className={className} />;
  }

  return (
    <ScrollRevealParagraphs
      paragraphs={paragraphs}
      totalTokens={totalTokens}
      className={className}
    />
  );
}

export default HighlightPillText;
