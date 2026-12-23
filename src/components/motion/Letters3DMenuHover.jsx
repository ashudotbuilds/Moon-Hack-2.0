import "./Letters3DMenuHover.css";

/**
 * 3D rolling-letter hover effect for navigation drawer links.
 * Uses pure GPU-accelerated CSS 3D rotateX with per-character stagger.
 */
export default function Letters3DMenuHover({
  text,
  hoverColor = "#f07c2e",
  className = "",
}) {
  const chars = Array.from(String(text ?? ""));

  return (
    <span
      className={`letters-3d-wrap ${className}`}
      style={{ "--letters-hover-color": hoverColor }}
    >
      <span className="sr-only">{text}</span>
      {chars.map((char, index) => (
        <span
          key={`${char}-${index}`}
          aria-hidden="true"
          className="letters-3d-cell"
          style={{ "--char-index": index }}
        >
          <span className="letters-3d-face letters-3d-front">
            {char === " " ? "\u00A0" : char}
          </span>
          <span className="letters-3d-face letters-3d-bottom">
            {char === " " ? "\u00A0" : char}
          </span>
        </span>
      ))}
    </span>
  );
}
