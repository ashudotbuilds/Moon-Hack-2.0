import { useCallback, useEffect, useRef } from "react";

/**
 * React Bits ClickSpark (lightweight canvas radial ticks, zero idle rAF).
 * Fires subtle geometric confirmation bursts on pointer clicks.
 */
export function ClickSpark({
  sparkColor = "#f07c2e",
  sparkSize = 10,
  sparkRadius = 20,
  sparkCount = 8,
  duration = 360,
  extraScale = 1.0,
  children,
}) {
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);
  const rafRef = useRef(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const ctx = canvas.getContext("2d");
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const draw = useCallback(
    (timestamp) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) {
        rafRef.current = 0;
        return;
      }

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      sparksRef.current = sparksRef.current.filter((spark) => {
        const elapsed = timestamp - spark.startTime;
        if (elapsed >= duration) return false;

        const progress = elapsed / duration;
        // strong ease-out
        const eased = 1 - Math.pow(1 - progress, 3);
        const distance = eased * sparkRadius * extraScale;
        const lineLength = sparkSize * (1 - eased);

        const x1 = spark.x + distance * Math.cos(spark.angle);
        const y1 = spark.y + distance * Math.sin(spark.angle);
        const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle);
        const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle);

        ctx.strokeStyle = spark.color;
        ctx.globalAlpha = 1 - progress;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        return true;
      });

      ctx.globalAlpha = 1;

      if (sparksRef.current.length > 0) {
        rafRef.current = requestAnimationFrame(draw);
      } else {
        rafRef.current = 0;
      }
    },
    [duration, extraScale, sparkRadius, sparkSize]
  );

  const handlePointerDown = useCallback(
    (event) => {
      if (typeof window === "undefined") return;
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;

      const x = event.clientX;
      const y = event.clientY;
      const now = performance.now();
      const palette = Array.isArray(sparkColor) ? sparkColor : [sparkColor];

      const newSparks = Array.from({ length: sparkCount }, (_, i) => ({
        x,
        y,
        angle: (2 * Math.PI * i) / sparkCount + (i % 2) * 0.08,
        startTime: now,
        color: palette[i % palette.length],
      }));

      sparksRef.current.push(...newSparks);
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(draw);
      }
    },
    [draw, sparkColor, sparkCount]
  );

  return (
    <div ref={containerRef} onPointerDown={handlePointerDown} className="relative">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[65]"
      />
      {children}
    </div>
  );
}

export default ClickSpark;
