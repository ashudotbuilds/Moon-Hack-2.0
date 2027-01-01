import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const CORNERS = [
  { left: -2, top: -2 },
  { right: -2, top: -2 },
  { right: -2, bottom: -2 },
  { left: -2, bottom: -2 },
];

const SPECKS = [
  { left: -7, top: 7, width: 4, height: 4 },
  { right: -6, top: -4, width: 3, height: 3 },
  { left: 16, bottom: -7, width: 4, height: 4 },
  { right: 12, bottom: -6, width: 3, height: 3 },
  { right: -10, bottom: 11, width: 5, height: 5 },
];

const MAX_PULL = 26;

/**
 * Tactile spring-back Tech measurement wrapper.
 * Uses GSAP quickTo directly on the DOM node (zero React re-renders per frame)
 * and springs cleanly back to origin on release so navigation links stay usable.
 */
export default function TechDragBox({
  children,
  className = "",
  frameClassName = "-inset-x-2 -inset-y-1.5",
  accentColor = "#f07c2e",
  dragEnabled = true,
}) {
  const elRef = useRef(null);
  const xToRef = useRef(null);
  const yToRef = useRef(null);
  const dragRef = useRef(null);
  const justDraggedRef = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return undefined;
    xToRef.current = gsap.quickTo(el, "x", { duration: 0.12, ease: "power2.out" });
    yToRef.current = gsap.quickTo(el, "y", { duration: 0.12, ease: "power2.out" });
    return () => {
      gsap.killTweensOf(el);
    };
  }, []);

  const isReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const rubberband = (delta) => {
    const sign = delta < 0 ? -1 : 1;
    const abs = Math.abs(delta);
    return sign * ((abs * MAX_PULL * 0.55) / (MAX_PULL + 0.55 * abs));
  };

  const handlePointerDown = (event) => {
    if (!dragEnabled || isReducedMotion()) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (dragRef.current) return;
    justDraggedRef.current = false;
    dragRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* best effort */
    }
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) > 4) {
      drag.moved = true;
      elRef.current?.classList.add("is-dragging");
    }
    if (!drag.moved) return;
    event.preventDefault();
    xToRef.current?.(rubberband(dx));
    yToRef.current?.(rubberband(dy));
  };

  const handlePointerEnd = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    if (drag.moved) justDraggedRef.current = true;
    dragRef.current = null;
    const el = elRef.current;
    el?.classList.remove("is-dragging");
    if (el) {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "power3.out",
        overwrite: true,
      });
    }
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      /* best effort */
    }
  };

  const handleClickCapture = (event) => {
    if (!justDraggedRef.current) return;
    justDraggedRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <span
      ref={elRef}
      className={`tech-word inline-flex select-none touch-pan-y ${className}`.trim()}
      style={{ "--tech-word-accent": accentColor }}
      draggable={false}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onClickCapture={handleClickCapture}
      onDragStart={(event) => event.preventDefault()}
    >
      {children}
      <span
        aria-hidden="true"
        className={`tech-word-frame pointer-events-none absolute ${frameClassName}`.trim()}
      >
        <span className="tech-word-box" />
        {CORNERS.map((pos, index) => (
          <span key={index} className="tech-word-corner" style={pos} />
        ))}
        {SPECKS.map((speck, index) => (
          <span
            key={index}
            className="tech-word-speck"
            style={{
              left: speck.left,
              right: speck.right,
              top: speck.top,
              bottom: speck.bottom,
              width: speck.width,
              height: speck.height,
            }}
          />
        ))}
      </span>
    </span>
  );
}
