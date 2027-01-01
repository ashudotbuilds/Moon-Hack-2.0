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

/**
 * Free-form draggable Tech measurement wrapper (zero React re-renders via GSAP).
 * Elements stay wherever visitors drop them, and glide smoothly back to (0, 0)
 * whenever the footer's "Reset Layout" event (`moonhack:footer-reset`) fires.
 */
export default function TechDragBox({
  children,
  className = "",
  frameClassName = "-inset-x-2 -inset-y-1.5",
  accentColor = "#f07c2e",
  dragEnabled = true,
}) {
  const elRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef(null);
  const justDraggedRef = useRef(false);

  useEffect(() => {
    const onReset = () => {
      posRef.current = { x: 0, y: 0 };
      const el = elRef.current;
      if (!el) return;
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: reduce ? 0 : 0.55,
        ease: "power3.out",
        overwrite: true,
      });
    };

    window.addEventListener("moonhack:footer-reset", onReset);
    return () => {
      window.removeEventListener("moonhack:footer-reset", onReset);
      if (elRef.current) gsap.killTweensOf(elRef.current);
    };
  }, []);

  const handlePointerDown = (event) => {
    if (!dragEnabled) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (dragRef.current) return;
    justDraggedRef.current = false;
    dragRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: posRef.current.x,
      originY: posRef.current.y,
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
      window.dispatchEvent(new Event("moonhack:footer-moved"));
    }
    if (!drag.moved) return;
    event.preventDefault();
    const nextX = drag.originX + dx;
    const nextY = drag.originY + dy;
    posRef.current = { x: nextX, y: nextY };
    if (elRef.current) {
      gsap.set(elRef.current, { x: nextX, y: nextY });
    }
  };

  const handlePointerEnd = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    if (drag.moved) justDraggedRef.current = true;
    dragRef.current = null;
    elRef.current?.classList.remove("is-dragging");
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
