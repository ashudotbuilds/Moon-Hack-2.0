import CurvedLoop from "@/components/reactbits/CurvedLoop.jsx";

export default function OrbitalBand() {
  return (
    <div
      className="relative bg-[#0b0e13] py-6 md:py-10 overflow-x-clip select-none"
      aria-label="MoonHack 2.0 highlights ticker"
    >
      <CurvedLoop
        marqueeText="MOONHACK 2.0 · BUILD BEYOND LIMITS · 30 JAN 2027 · MEDICAPS UNIVERSITY · MOONSTONE 2027"
        speed={1.8}
        curveAmount={90}
        shape="wave"
        direction="left"
        interactive
        pauseOnHover
        scrollBoost={0.8}
        edgeFade={0.18}
        color="#f2ede4"
        fontSize={64}
        fontWeight={800}
        letterSpacing={0.04}
        separator="◆"
        separatorColor="#f07c2e"
      />
    </div>
  );
}
