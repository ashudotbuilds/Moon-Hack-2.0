import CurvedLoop from "@/components/reactbits/CurvedLoop.jsx";

export default function OrbitalBand() {
  return (
    <div
      className="relative overflow-x-clip border-y border-white/10 bg-[#0b0e13] py-6 md:py-8 select-none"
      aria-label="MoonHack 2.0 highlights ticker"
    >
      <CurvedLoop
        marqueeText="MoonHack 2.0 · Build Beyond Limits · 30 Jan 2027 · Medicaps University · Moonstone 2027"
        speed={1.7}
        curveAmount={76}
        shape="wave"
        direction="left"
        interactive
        pauseOnHover
        scrollBoost={0.75}
        edgeFade={0.16}
        color="#f2ede4"
        fontSize={62}
        fontWeight={800}
        letterSpacing={0.04}
        separator="◆"
        separatorColor="#f07c2e"
      />
      <p
        aria-hidden="true"
        className="mt-1 text-center font-mono text-xs uppercase tracking-[0.16em] text-[#b8c2cc]"
      >
        Drag or scroll to accelerate
      </p>
    </div>
  );
}
