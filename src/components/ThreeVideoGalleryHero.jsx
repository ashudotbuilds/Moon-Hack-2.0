import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ArrowRight } from "lucide-react";
import { EVENT } from "@/config/moonhackConfig.js";
import { createMoonhackTileTextures } from "@/utils/moonhackTileTextures.js";
import MagneticButton from "@/components/motion/MagneticButton.jsx";

const PARAMS = {
  rows: 7,
  columns: 7,
  curvature: 5,
  spacing: 7.6,
  imageWidth: 6.6,
  imageHeight: 4.15,
  depth: 8.5,
  elevation: 0,
  lookAtRange: 18,
  verticalCurvature: 0.42,
};

function calculateRotations(x, y) {
  const a = 1 / (PARAMS.depth * PARAMS.curvature);
  const slopeY = -2 * a * x;
  const rotationY = Math.atan(slopeY);

  const maxYDistance = (PARAMS.rows * PARAMS.spacing) / 2;
  const normalizedY = y / maxYDistance;
  const rotationX = normalizedY * PARAMS.verticalCurvature;

  return { rotationX, rotationY };
}

function calculatePosition(row, col) {
  const x = (col - (PARAMS.columns - 1) / 2) * PARAMS.spacing;
  let y = (row - (PARAMS.rows - 1) / 2) * PARAMS.spacing;
  let z = (x * x) / (PARAMS.depth * PARAMS.curvature);

  const normalizedY = y / ((PARAMS.rows * PARAMS.spacing) / 2);
  z += Math.abs(normalizedY) * normalizedY * PARAMS.verticalCurvature * 5;
  y += PARAMS.elevation;

  const { rotationX, rotationY } = calculateRotations(x, y);
  return { x, y, z, rotationX, rotationY };
}

function useCountdown(targetISO) {
  const compute = () => {
    const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      mins: Math.floor((diff / (1000 * 60)) % 60),
      secs: Math.floor((diff / 1000) % 60),
    };
  };
  const [left, setLeft] = useState(compute);
  useEffect(() => {
    const id = window.setInterval(() => setLeft(compute()), 1000);
    return () => window.clearInterval(id);
  }, [targetISO]);
  return left;
}

export default function ThreeVideoGalleryHero() {
  const sectionRef = useRef(null);
  const canvasHostRef = useRef(null);
  const titleRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const countdown = useCountdown(EVENT.startISO);
  const pad = (n) => String(n).padStart(2, "0");

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return undefined;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      host.clientWidth / Math.max(1, host.clientHeight),
      0.1,
      1000
    );
    camera.position.set(0, 0, 32);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.setClearColor(0xf2ede4);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    host.appendChild(renderer.domElement);

    // Procedural live MoonHack 2.0 themed CanvasTextures (AI agents, CI/CD, radar, neural graphs, telemetry!)
    const tileBank = createMoonhackTileTextures();
    const sharedGeometry = new THREE.PlaneGeometry(
      PARAMS.imageWidth,
      PARAMS.imageHeight
    );
    const materials = tileBank.textures.map(
      (tex) =>
        new THREE.MeshBasicMaterial({
          map: tex,
          side: THREE.DoubleSide,
        })
    );

    const planes = [];
    for (let row = 0; row < PARAMS.rows; row++) {
      for (let col = 0; col < PARAMS.columns; col++) {
        // Offset each row so identical tiles never line up vertically
        const idx = (row * 3 + col) % materials.length;
        const plane = new THREE.Mesh(sharedGeometry, materials[idx]);
        const { x, y, z, rotationX, rotationY } = calculatePosition(row, col);

        plane.position.set(x, y, z);
        plane.rotation.x = rotationX;
        plane.rotation.y = rotationY;

        plane.userData = {
          basePosition: { x, y, z },
          baseRotation: { x: rotationX, y: rotationY, z: 0 },
          parallaxFactor: Math.random() * 0.45 + 0.55,
          randomOffset: {
            x: Math.random() * 2 - 1,
            y: Math.random() * 2 - 1,
            z: Math.random() * 2 - 1,
          },
          rotationModifier: {
            x: Math.random() * 0.12 - 0.06,
            y: Math.random() * 0.12 - 0.06,
            z: Math.random() * 0.16 - 0.08,
          },
          phaseOffset: Math.random() * Math.PI * 2,
        };

        planes.push(plane);
        scene.add(plane);
      }
    }

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let headerRotationX = 0;
    let headerRotationY = 0;
    let headerTranslateZ = 0;
    const lookAtTarget = new THREE.Vector3(0, 0, 0);

    const onMouseMove = (event) => {
      mouseX = (event.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      mouseY =
        (event.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      if (!prefersReduced) {
        headerRotationX = -mouseY * 20;
        headerRotationY = mouseX * 20;
        headerTranslateZ = Math.abs(mouseX * mouseY) * 38;
      }
    };

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth;
      const h = Math.max(1, host.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId;
    let lastDraw = 0;
    const animate = (now) => {
      rafId = window.requestAnimationFrame(animate);

      const time = now * 0.001;
      // Throttle Canvas2D repaints to ~30fps for super low CPU while keeping WebGL camera at 60fps
      if (!prefersReduced && now - lastDraw > 32) {
        tileBank.update(time);
        lastDraw = now;
      }

      if (titleRef.current && !prefersReduced) {
        titleRef.current.style.transform = `perspective(1000px) rotateX(${headerRotationX}deg) rotateY(${headerRotationY}deg) translateZ(${headerTranslateZ}px)`;
      }

      if (!prefersReduced) {
        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;

        lookAtTarget.x = targetX * PARAMS.lookAtRange;
        lookAtTarget.y = -targetY * PARAMS.lookAtRange;
        lookAtTarget.z =
          (lookAtTarget.x * lookAtTarget.x) / (PARAMS.depth * PARAMS.curvature);

        const mouseDistance = Math.sqrt(targetX * targetX + targetY * targetY);

        for (let i = 0; i < planes.length; i++) {
          const plane = planes[i];
          const {
            basePosition,
            baseRotation,
            parallaxFactor,
            randomOffset,
            rotationModifier,
            phaseOffset,
          } = plane.userData;

          const parallaxX = targetX * parallaxFactor * 2.6 * randomOffset.x;
          const parallaxY = targetY * parallaxFactor * 2.6 * randomOffset.y;
          const oscillation =
            Math.sin(time + phaseOffset) * mouseDistance * 0.1;

          plane.position.x =
            basePosition.x + parallaxX + oscillation * randomOffset.x;
          plane.position.y =
            basePosition.y + parallaxY + oscillation * randomOffset.y;
          plane.position.z =
            basePosition.z + oscillation * randomOffset.z * parallaxFactor;

          plane.rotation.x =
            baseRotation.x +
            targetY * rotationModifier.x * mouseDistance +
            oscillation * rotationModifier.x * 0.2;
          plane.rotation.y =
            baseRotation.y +
            targetX * rotationModifier.y * mouseDistance +
            oscillation * rotationModifier.y * 0.2;
          plane.rotation.z =
            baseRotation.z +
            targetX * targetY * rotationModifier.z * 2 +
            oscillation * rotationModifier.z * 0.3;
        }
      }

      camera.lookAt(lookAtTarget);
      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      tileBank.dispose();
      materials.forEach((m) => m.dispose());
      sharedGeometry.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="MoonHack 2.0 3D Animated Gallery Hero"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#f2ede4] text-[#101318]"
    >
      {/* Full-bleed Three.js 3D curved live-rendered MoonHack tile wall */}
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="absolute inset-0 z-0"
      />

      {/* Crisp cream radial scrim so the centered 3D headline reads effortlessly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 46% 42% at 50% 50%, rgba(242, 237, 228, 0.94) 0%, rgba(242, 237, 228, 0.72) 48%, rgba(242, 237, 228, 0.08) 100%)",
        }}
      />

      {webglFailed && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[#f2ede4]"
        />
      )}

      {/* Centered 3D perspective-tilting headline */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-5 text-center">
        <div
          ref={titleRef}
          className="will-change-transform transition-transform duration-300 ease-out"
          style={{ transformStyle: "preserve-3d" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#f07c2e] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#101318]">
            {EVENT.umbrella} · {EVENT.host}
          </span>

          <h1 className="mt-4 font-display text-[clamp(3.2rem,10.5vw,9.2rem)] font-black uppercase leading-[0.86] tracking-[-0.045em] text-[#101318] select-none">
            <span className="block">MOON</span>
            <span className="inline-flex items-baseline justify-center">
              <span>HACK</span>
              <span className="ml-1 inline-block -rotate-6 text-[0.72em] italic text-[#a94208]">
                2.0
              </span>
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-lg font-mono text-xs font-medium tracking-[0.06em] text-[#101318]/85 sm:text-sm">
            {EVENT.dateLabel} · {EVENT.university}
          </p>

          <div
            aria-label={`Countdown to ${EVENT.dateLabel}`}
            className="mx-auto mt-4 inline-flex items-center gap-2.5 rounded-full bg-[#101318] px-4 py-2 font-mono text-xs font-bold tabular-nums text-[#f2ede4]"
          >
            <span className="text-[#f07c2e]">T−</span>
            <span>{pad(countdown.days)}D</span>
            <span className="opacity-40">:</span>
            <span>{pad(countdown.hours)}H</span>
            <span className="opacity-40">:</span>
            <span>{pad(countdown.mins)}M</span>
            <span className="opacity-40">:</span>
            <span>{pad(countdown.secs)}S</span>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton as="a" href="#register" variant="dark">
              <span>Register Squad</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <a
              href="#tracks"
              className="focus-ring rounded-full border border-[#101318]/30 bg-[#f2ede4]/90 px-5 py-3 font-body text-sm font-semibold text-[#101318] transition-colors hover:border-[#101318] hover:bg-[#101318] hover:text-[#f2ede4]"
            >
              Explore Tracks
            </a>
          </div>
        </div>
      </div>

      {/* Subtle scroll hint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-5 z-10 flex justify-center"
      >
        <span className="rounded-full bg-[#101318]/80 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#f2ede4]">
          Scroll to explore ↓
        </span>
      </div>
    </section>
  );
}
