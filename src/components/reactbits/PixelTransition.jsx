import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";

/**
 * React Bits PixelTransition (solid editorial block dissolve on hover/tap).
 * Uses GSAP opacity stagger on pre-rendered tiles — zero layout shift.
 */
export function PixelTransition({
  firstContent,
  secondContent,
  gridSize = 6,
  pixelColor = "#f07c2e",
  animationStepDuration = 0.24,
  className = "",
  aspectRatio = "100%",
  active: controlledActive,
}) {
  const [internalActive, setInternalActive] = useState(false);
  const containerRef = useRef(null);
  const pixelGridRef = useRef(null);
  const activeLayerRef = useRef(null);
  const delayedCallRef = useRef(null);

  const isActive =
    controlledActive !== undefined ? controlledActive : internalActive;

  const isReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const tiles = useMemo(() => {
    const size = 100 / gridSize;
    const arr = [];
    for (let row = 0; row < gridSize; row += 1) {
      for (let col = 0; col < gridSize; col += 1) {
        arr.push({
          key: `${row}-${col}`,
          top: `${row * size}%`,
          left: `${col * size}%`,
          size: `${size + 0.35}%`,
        });
      }
    }
    return arr;
  }, [gridSize]);

  useEffect(() => {
    const grid = pixelGridRef.current;
    const second = activeLayerRef.current;
    if (!grid || !second) return undefined;

    const nodes = grid.querySelectorAll(".pixel-tile");
    gsap.killTweensOf(nodes);
    delayedCallRef.current?.kill();

    if (isReducedMotion()) {
      gsap.set(nodes, { opacity: 0 });
      gsap.to(second, {
        opacity: isActive ? 1 : 0,
        duration: 0.16,
        ease: "power2.out",
      });
      return undefined;
    }

    const total = nodes.length;
    const staggerDuration = animationStepDuration / total;

    gsap.set(nodes, { opacity: 0 });
    gsap.to(nodes, {
      opacity: 1,
      duration: 0.04,
      stagger: { each: staggerDuration, from: "random" },
    });

    delayedCallRef.current = gsap.delayedCall(animationStepDuration, () => {
      gsap.set(second, { opacity: isActive ? 1 : 0 });
      gsap.to(nodes, {
        opacity: 0,
        duration: 0.06,
        stagger: { each: staggerDuration, from: "random" },
      });
    });

    return () => {
      delayedCallRef.current?.kill();
    };
  }, [isActive, animationStepDuration]);

  const handlePointerEnter = (event) => {
    if (controlledActive !== undefined) return;
    if (event.pointerType === "mouse") {
      setInternalActive(true);
    }
  };

  const handlePointerLeave = (event) => {
    if (controlledActive !== undefined) return;
    if (event.pointerType === "mouse") {
      setInternalActive(false);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden ${className}`.trim()}
      style={{ paddingTop: aspectRatio }}
    >
      <div className="absolute inset-0 h-full w-full">{firstContent}</div>
      <div
        ref={activeLayerRef}
        className="absolute inset-0 h-full w-full"
        style={{ opacity: 0, pointerEvents: isActive ? "auto" : "none" }}
      >
        {secondContent}
      </div>
      <div
        ref={pixelGridRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      >
        {tiles.map((tile) => (
          <div
            key={tile.key}
            className="pixel-tile absolute"
            style={{
              top: tile.top,
              left: tile.left,
              width: tile.size,
              height: tile.size,
              backgroundColor: pixelColor,
              opacity: 0,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default PixelTransition;
