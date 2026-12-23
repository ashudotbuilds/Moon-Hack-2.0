import { useRef, useState } from "react";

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
 * Wraps a whole word/element with a hover-only Tech measurement frame.
 * Nothing animates until hovered/focused; the frame then appears around the
 * entire element and the element can be dragged around as one unit.
 */
export default function TechDragBox({
  children,
  className = "",
  frameClassName = "-inset-x-2 -inset-y-1.5",
  accentColor = "#f07c2e",
  dragEnabled = true,
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const offsetRef = useRef(offset);
  const dragRef = useRef(null);
  const justDraggedRef = useRef(false);

  const updateOffset = (next) => {
    offsetRef.current = next;
    setOffset(next);
  };

  const handlePointerDown = (event) => {
    if (!dragEnabled) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (dragRef.current) return;
    justDraggedRef.current = false;
    dragRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: offsetRef.current.x,
      originY: offsetRef.current.y,
      moved: false,
    };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* pointer capture is best-effort */
    }
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) > 4) {
      drag.moved = true;
      setDragging(true);
    }
    if (!drag.moved) return;
    event.preventDefault();
    updateOffset({ x: drag.originX + dx, y: drag.originY + dy });
  };

  const handlePointerEnd = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    if (drag.moved) justDraggedRef.current = true;
    dragRef.current = null;
    setDragging(false);
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      /* pointer capture is best-effort */
    }
  };

  const handleClickCapture = (event) => {
    if (!justDraggedRef.current) return;
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <span
      className={`tech-word inline-flex select-none touch-pan-y ${
        dragging ? "is-dragging" : ""
      } ${className}`.trim()}
      style={{
        "--tech-word-accent": accentColor,
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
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
