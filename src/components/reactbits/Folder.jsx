import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const DOSSIER_EASE = [0.22, 1, 0.36, 1];

const FAN_TRANSFORMS = [
  { x: -58, y: -38, rotate: -14 },
  { x: -18, y: -52, rotate: -4 },
  { x: 24, y: -48, rotate: 6 },
  { x: 60, y: -34, rotate: 15 },
];

/**
 * React Bits Folder (solid archival dossier folder, zero glassmorphism).
 * Opens on click/tap or fine-pointer hover to fan out track spec cards.
 */
export function Folder({
  color = "#f07c2e",
  tabColor = "#c85d17",
  items = [],
  label = "DOSSIER",
  open: controlledOpen,
  onToggle,
  className = "",
}) {
  const shouldReduceMotion = useReducedMotion();
  const [internalOpen, setInternalOpen] = useState(false);
  const [hoverOpen, setHoverOpen] = useState(false);

  const isOpen =
    controlledOpen !== undefined ? controlledOpen : internalOpen || hoverOpen;

  const papers =
    items.length > 0
      ? items.slice(0, 4)
      : [
          { code: "01", title: "AI", bg: "#08253a", ink: "#f2ede4" },
          { code: "02", title: "Web", bg: "#0a4f61", ink: "#f2ede4" },
          { code: "03", title: "Campus", bg: "#d5f3f7", ink: "#08253a" },
          { code: "04", title: "Open", bg: "#f2ede4", ink: "#101318" },
        ];

  const handleClick = () => {
    if (onToggle) {
      onToggle(!isOpen);
    } else {
      setInternalOpen((prev) => !prev);
    }
  };

  const handlePointerEnter = (e) => {
    if (e.pointerType === "mouse") setHoverOpen(true);
  };

  const handlePointerLeave = (e) => {
    if (e.pointerType === "mouse") setHoverOpen(false);
  };

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-label={`${isOpen ? "Close" : "Open"} problem statement dossier folder`}
      onClick={handleClick}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`group relative inline-flex h-[126px] w-[154px] cursor-pointer items-end justify-center bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#f07c2e] ${className}`.trim()}
      style={{ perspective: 900 }}
    >
      {/* Folder Back Plate + Tab */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[96px] rounded-b-xl rounded-tr-xl"
        style={{ backgroundColor: tabColor }}
      >
        <span
          className="absolute -top-[14px] left-0 h-[16px] w-[62px] rounded-t-lg"
          style={{ backgroundColor: tabColor }}
        />
      </span>

      {/* Fanned Spec Cards */}
      {papers.map((item, idx) => {
        const fan = FAN_TRANSFORMS[idx % FAN_TRANSFORMS.length];
        const restingY = -8 - idx * 3;
        const restingRotate = (idx - 1.5) * 2.5;
        return (
          <motion.span
            key={item.code ?? idx}
            aria-hidden="true"
            initial={false}
            animate={
              isOpen
                ? {
                    x: shouldReduceMotion ? fan.x * 0.65 : fan.x,
                    y: shouldReduceMotion ? -26 : fan.y,
                    rotate: shouldReduceMotion ? 0 : fan.rotate,
                    scale: 1,
                  }
                : {
                    x: 0,
                    y: restingY,
                    rotate: shouldReduceMotion ? 0 : restingRotate,
                    scale: 0.94,
                  }
            }
            transition={{
              duration: shouldReduceMotion ? 0.12 : 0.42,
              delay: shouldReduceMotion ? 0 : idx * 0.03,
              ease: DOSSIER_EASE,
            }}
            className="absolute bottom-3 flex h-[74px] w-[58px] flex-col justify-between rounded-md border border-[#101318]/20 p-2 text-left shadow-[0_6px_14px_-8px_rgba(16,19,24,0.45)]"
            style={{
              backgroundColor: item.bg || "#f2ede4",
              color: item.ink || "#101318",
              zIndex: 2 + idx,
            }}
          >
            <span className="font-mono text-[11px] font-bold leading-none opacity-80">
              {item.code}
            </span>
            <span className="font-display text-[11px] font-bold uppercase leading-[1.05] tracking-[-0.01em] truncate">
              {item.title}
            </span>
          </motion.span>
        );
      })}

      {/* Folder Front Pocket Flap */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={
          isOpen
            ? {
                rotateX: shouldReduceMotion ? 0 : -26,
                y: shouldReduceMotion ? 4 : 6,
              }
            : { rotateX: 0, y: 0 }
        }
        transition={{ duration: shouldReduceMotion ? 0.12 : 0.36, ease: DOSSIER_EASE }}
        className="absolute bottom-0 left-0 right-0 z-10 flex h-[84px] flex-col justify-between rounded-xl border border-[#101318]/20 p-3 text-left origin-bottom"
        style={{
          backgroundColor: color,
          transformStyle: "preserve-3d",
        }}
      >
        <span className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#101318]">
            {label}
          </span>
          <span className="h-2 w-2 rounded-full bg-[#101318]" />
        </span>
        <span className="flex items-center justify-between border-t border-[#101318]/20 pt-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#101318]/85">
          <span>18 JAN</span>
          <span>{isOpen ? "OPEN" : "SEALED"}</span>
        </span>
      </motion.span>
    </button>
  );
}

export default Folder;
