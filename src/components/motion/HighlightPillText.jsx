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

  const wordOpacity = useTransform(progress, [start, mid, end], [0.58, 0.8, 1]);
  const wordY = useTransform(progress, [start, end], [2, 0]);

  return (
    <span className="relative inline-block align-baseline mx-[0.04em] leading-[1.25]">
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
  const { start, mid, end } = getRevealWindow(token.index, total);

  const sweepClip = useTransform(
    progress,
    [start, mid, end],
    ["inset(0 100% 0 0 round 9999px)", "inset(0 35% 0 0 round 9999px)", "inset(0 0% 0 0 round 9999px)"]
  );
  const pillScale = useTransform(progress, [start, mid, end], [0.98, 1.02, 1]);

  return (
    <motion.span
      style={{ scale: pillScale }}
      className="relative inline-block align-baseline mx-[0.03em] px-[0.38em] py-[0.06em] font-semibold leading-[1.18] tracking-[-0.01em] max-w-full sm:mx-[0.06em] sm:px-[0.46em] sm:py-[0.08em]"
    >
      {/* Always-legible cream text before highlighter sweep */}
      <span className="relative z-0 inline-block text-[#f2ede4]">
        {token.text}
      </span>

      {/* Solid highlighter pill sweeping left-to-right with dark ink */}
      <motion.span
        aria-hidden="true"
        style={{
          clipPath: sweepClip,
          backgroundColor: token.palette.bg,
          color: token.palette.ink,
        }}
        className="pointer-events-none absolute inset-0 z-10 inline-flex items-center justify-center rounded-full px-[0.38em] py-[0.06em] sm:px-[0.46em] sm:py-[0.08em]"
      >
        {token.text}
      </motion.span>
    </motion.span>
  );
}

function groupNoBreak(items) {
  const groups = [];
  for (const item of items) {
    if (item.type === "br") {
      groups.push({ type: "br", key: item.key });
      continue;
    }
    const isAttachedPunctuation =
      !item.spaceBefore &&
      !item.palette &&
      /^[,.;:!?]+$/.test(item.text) &&
      groups.length > 0 &&
      groups[groups.length - 1].type === "group";

    if (isAttachedPunctuation) {
      groups[groups.length - 1].tokens.push(item);
    } else {
      groups.push({
        type: "group",
        key: `grp-${item.index}`,
        spaceBefore: item.spaceBefore,
        tokens: [item],
      });
    }
  }
  return groups;
}

function StaticParagraphs({ paragraphs, className }) {
  return (
    <div className={className}>
      {paragraphs.map((items, pIndex) => (
        <p
          key={`p-${pIndex}`}
          className={`leading-[1.78] sm:leading-[1.95] ${pIndex > 0 ? "mt-[1.15em]" : ""}`}
        >
          {groupNoBreak(items).map((entry) => {
            if (entry.type === "br") {
              return <br key={entry.key} />;
            }

            return (
              <Fragment key={entry.key}>
                {entry.spaceBefore ? " " : null}
                <span className="inline whitespace-nowrap">
                  {entry.tokens.map((item) =>
                    item.palette ? (
                      <span
                        key={`tok-${item.index}`}
                        style={{
                          backgroundColor: item.palette.bg,
                          color: item.palette.ink,
                        }}
                        className="inline-block align-baseline mx-[0.04em] px-[0.4em] py-[0.08em] rounded-full font-semibold leading-[1.18] tracking-[-0.01em] max-w-full sm:mx-[0.08em] sm:px-[0.56em] sm:py-[0.12em]"
                      >
                        {item.text}
                      </span>
                    ) : (
                      <span
                        key={`tok-${item.index}`}
                        className="inline-block align-baseline mx-[0.06em] leading-[1.2]"
                      >
                        {item.text}
                      </span>
                    )
                  )}
                </span>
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
          className={`leading-[1.78] sm:leading-[1.95] ${pIndex > 0 ? "mt-[1.15em]" : ""}`}
        >
          {groupNoBreak(items).map((entry) => {
            if (entry.type === "br") {
              return <br key={entry.key} />;
            }

            return (
              <Fragment key={entry.key}>
                {entry.spaceBefore ? " " : null}
                <span className="inline whitespace-nowrap">
                  {entry.tokens.map((item) =>
                    item.palette ? (
                      <AnimatedPill
                        key={`tok-${item.index}`}
                        token={item}
                        total={totalTokens}
                        progress={smoothProgress}
                      />
                    ) : (
                      <AnimatedWord
                        key={`tok-${item.index}`}
                        token={item}
                        total={totalTokens}
                        progress={smoothProgress}
                      />
                    )
                  )}
                </span>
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
