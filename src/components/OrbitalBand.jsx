import { useEffect, useState } from "react";
import CurvedLoop from "@/components/reactbits/CurvedLoop.jsx";

export default function OrbitalBand() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(max-width: 639px)").matches ?? false;
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(max-width: 639px)");
    const onChange = (event) => setIsMobile(event.matches);
    setIsMobile(mq.matches);
    if (mq.addEventListener) {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  return (
    <div
      className="relative flex min-h-[54px] flex-col justify-center overflow-x-clip border-y border-white/10 bg-[#0b0e13] py-4 select-none sm:min-h-0 sm:py-6 md:py-8"
      aria-label="MoonHack 2.0 highlights ticker"
    >
      <CurvedLoop
        marqueeText="MoonHack 2.0 · Build Beyond Limits · 30 Jan 2027 · Medicaps University · Moonstone 2027"
        speed={1.7}
        curveAmount={isMobile ? 56 : 76}
        shape="wave"
        direction="left"
        interactive
        pauseOnHover
        scrollBoost={0.75}
        edgeFade={0.16}
        color="#f2ede4"
        fontSize={isMobile ? 82 : 62}
        fontWeight={800}
        letterSpacing={0.04}
        separator="◆"
        separatorColor="#f07c2e"
      />
      <p
        aria-hidden="true"
        className="mt-1 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-[#b8c2cc] sm:text-xs"
      >
        <span className="sm:hidden">Swipe or scroll to accelerate</span>
        <span className="hidden sm:inline">Drag or scroll to accelerate</span>
      </p>
    </div>
  );
}
