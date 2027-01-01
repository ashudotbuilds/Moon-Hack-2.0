import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Deterministic PRNG so the lunar geography is consistent across renders.
 */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates realistic equirectangular lunar albedo + bump textures on offscreen canvases:
 * - Soft organic lunar maria (basalt seas)
 * - Genuine circular impact craters (bowl depression, raised rim, faint ejecta)
 * - Subtle powdery regolith micro-grain
 */
function createLunarTextures() {
  const width = 1024;
  const height = 512;

  const albedoCanvas = document.createElement("canvas");
  albedoCanvas.width = width;
  albedoCanvas.height = height;
  const aCtx = albedoCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext("2d");

  const rand = mulberry32(20270130);

  // 1. Base warm lunar highland regolith
  aCtx.fillStyle = "#ddd6ca";
  aCtx.fillRect(0, 0, width, height);

  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, width, height);

  // 2. Large soft lunar maria (basalt plains) — wrapped seamlessly across X seam
  const drawWrappedRadial = (ctx, x, y, rX, rY, innerColor, outerColor) => {
    for (const offset of [-width, 0, width]) {
      ctx.save();
      ctx.translate(x + offset, y);
      ctx.scale(1, rY / rX);
      const grad = ctx.createRadialGradient(0, 0, rX * 0.08, 0, 0, rX);
      grad.addColorStop(0, innerColor);
      grad.addColorStop(0.55, innerColor);
      grad.addColorStop(1, outerColor);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, rX, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  };

  // Sculpt realistic lunar seas (cluster on the front-facing hemisphere)
  const mariaCount = 26;
  for (let i = 0; i < mariaCount; i += 1) {
    const x = rand() * width;
    const y = height * (0.18 + rand() * 0.64);
    const r = 48 + rand() * 115;
    const squash = 0.55 + rand() * 0.45;
    const alpha = 0.12 + rand() * 0.16;
    drawWrappedRadial(
      aCtx,
      x,
      y,
      r,
      r * squash,
      `rgba(108, 104, 98, ${alpha.toFixed(3)})`,
      "rgba(108, 104, 98, 0)"
    );
    drawWrappedRadial(
      bCtx,
      x,
      y,
      r,
      r * squash,
      "rgba(106, 106, 106, 0.14)",
      "rgba(128, 128, 128, 0)"
    );
  }

  // Subtle bright highland mottling
  for (let i = 0; i < 36; i += 1) {
    const x = rand() * width;
    const y = rand() * height;
    const r = 30 + rand() * 75;
    drawWrappedRadial(
      aCtx,
      x,
      y,
      r,
      r * (0.65 + rand() * 0.35),
      "rgba(244, 240, 232, 0.12)",
      "rgba(244, 240, 232, 0)"
    );
  }

  // 3. Genuine circular impact craters (latitude-compensated so they stay round on sphere)
  const drawCrater = (x, y, radius, depth) => {
    const lat = (y / height - 0.5) * Math.PI;
    const cosLat = Math.max(0.28, Math.cos(lat));
    const rx = radius / cosLat;
    const ry = radius;

    for (const offset of [-width, 0, width]) {
      const cx = x + offset;
      if (cx + rx * 1.6 < 0 || cx - rx * 1.6 > width) continue;

      // Subtle bright ejecta halo on larger craters
      if (radius > 16) {
        aCtx.save();
        aCtx.translate(cx, y);
        aCtx.scale(rx / ry, 1);
        const ejecta = aCtx.createRadialGradient(0, 0, ry * 0.85, 0, 0, ry * 1.9);
        ejecta.addColorStop(0, `rgba(242, 237, 228, ${(depth * 0.16).toFixed(3)})`);
        ejecta.addColorStop(1, "rgba(242, 237, 228, 0)");
        aCtx.fillStyle = ejecta;
        aCtx.beginPath();
        aCtx.arc(0, 0, ry * 1.9, 0, Math.PI * 2);
        aCtx.fill();
        aCtx.restore();
      }

      // Albedo crater bowl + subtle rim
      aCtx.save();
      aCtx.translate(cx, y);
      aCtx.scale(rx / ry, 1);
      const aGrad = aCtx.createRadialGradient(0, 0, 0, 0, 0, ry * 1.2);
      aGrad.addColorStop(0, `rgba(128, 122, 114, ${(depth * 0.28).toFixed(3)})`);
      aGrad.addColorStop(0.66, `rgba(145, 139, 130, ${(depth * 0.2).toFixed(3)})`);
      aGrad.addColorStop(0.86, `rgba(245, 241, 234, ${(depth * 0.24).toFixed(3)})`);
      aGrad.addColorStop(1, "rgba(245, 241, 234, 0)");
      aCtx.fillStyle = aGrad;
      aCtx.beginPath();
      aCtx.arc(0, 0, ry * 1.2, 0, Math.PI * 2);
      aCtx.fill();
      aCtx.restore();

      // Bump map: depressed floor + bright raised rim ring
      bCtx.save();
      bCtx.translate(cx, y);
      bCtx.scale(rx / ry, 1);
      const bGrad = bCtx.createRadialGradient(0, 0, 0, 0, 0, ry * 1.25);
      bGrad.addColorStop(0, `rgba(60, 60, 60, ${(depth * 0.55).toFixed(3)})`);
      bGrad.addColorStop(0.62, `rgba(82, 82, 82, ${(depth * 0.45).toFixed(3)})`);
      bGrad.addColorStop(0.84, `rgba(220, 220, 220, ${(depth * 0.55).toFixed(3)})`);
      bGrad.addColorStop(0.95, `rgba(175, 175, 175, ${(depth * 0.25).toFixed(3)})`);
      bGrad.addColorStop(1, "rgba(128, 128, 128, 0)");
      bCtx.fillStyle = bGrad;
      bCtx.beginPath();
      bCtx.arc(0, 0, ry * 1.25, 0, Math.PI * 2);
      bCtx.fill();
      bCtx.restore();
    }
  };

  // Large hero craters
  for (let i = 0; i < 24; i += 1) {
    drawCrater(
      rand() * width,
      height * (0.12 + rand() * 0.76),
      15 + rand() * 24,
      0.65 + rand() * 0.35
    );
  }
  // Medium craters
  for (let i = 0; i < 95; i += 1) {
    drawCrater(
      rand() * width,
      height * (0.08 + rand() * 0.84),
      5 + rand() * 11,
      0.45 + rand() * 0.35
    );
  }
  // Micro-craters
  for (let i = 0; i < 260; i += 1) {
    drawCrater(
      rand() * width,
      height * (0.06 + rand() * 0.88),
      1.8 + rand() * 3.8,
      0.3 + rand() * 0.3
    );
  }

  // 4. Fine powdery lunar dust grain
  const imgData = aCtx.getImageData(0, 0, width, height);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const grain = (rand() - 0.5) * 10;
    data[i] = Math.min(255, Math.max(0, data[i] + grain));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + grain));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + grain));
  }
  aCtx.putImageData(imgData, 0, 0);

  const albedoTex = new THREE.CanvasTexture(albedoCanvas);
  albedoTex.colorSpace = THREE.SRGBColorSpace;
  albedoTex.wrapS = THREE.RepeatWrapping;
  albedoTex.wrapT = THREE.ClampToEdgeWrapping;
  albedoTex.anisotropy = 4;

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.ClampToEdgeWrapping;
  bumpTex.anisotropy = 4;

  return { albedoTex, bumpTex };
}

function StaticMoonFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="relative h-56 w-56 rounded-full bg-[#101318] sm:h-64 sm:w-64 lg:h-72 lg:w-72 overflow-hidden">
        <div className="absolute -left-10 -top-6 h-full w-full rounded-full bg-[#dfd7c8]" />
        <span className="absolute right-8 top-10 h-2.5 w-2.5 rounded-full bg-[#f07c2e]" />
      </div>
    </div>
  );
}

/**
 * Physically-lit interactive Three.js Moon with procedural circular-crater lunar textures
 * and unclipped orbital ring.
 */
export function LunarReliefCanvas({
  phaseOffset = 0,
  eclipseProgress = 0,
  className = "",
}) {
  const mountRef = useRef(null);
  const phaseRef = useRef(phaseOffset);
  const eclipseRef = useRef(eclipseProgress);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    phaseRef.current = phaseOffset;
  }, [phaseOffset]);

  useEffect(() => {
    eclipseRef.current = eclipseProgress;
  }, [eclipseProgress]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const isFinePointer =
      window.matchMedia?.("(pointer: fine)").matches ?? false;

    const scene = new THREE.Scene();
    const initialW = container.clientWidth || 440;
    const initialH = container.clientHeight || 440;

    // Fit full 1.56-radius orbital ring cleanly inside frustum at every aspect ratio
    const FOV = 32;
    const camera = new THREE.PerspectiveCamera(FOV, initialW / initialH, 0.1, 25);

    const fitCamera = (w, h) => {
      const aspect = Math.max(0.5, w / Math.max(1, h));
      camera.aspect = aspect;
      const vFovRad = (FOV * Math.PI) / 180;
      const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * aspect);
      const minHalfFov = Math.min(vFovRad / 2, hFovRad / 2);
      // Bounding radius covers 1.54 ring + 0.04 satellite + generous padding
      const fitRadius = 1.72;
      camera.position.set(0, 0, fitRadius / Math.sin(minHalfFov));
      camera.updateProjectionMatrix();
    };
    fitCamera(initialW, initialH);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initialW, initialH);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    // Procedural lunar albedo & crater bump map
    const { albedoTex, bumpTex } = createLunarTextures();

    const moonRadius = 1.06;
    const moonGeo = new THREE.SphereGeometry(moonRadius, 96, 96);
    const moonMat = new THREE.MeshStandardMaterial({
      map: albedoTex,
      bumpMap: bumpTex,
      bumpScale: 0.024,
      roughness: 0.94,
      metalness: 0.0,
    });
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    moonMesh.rotation.set(0.14, -0.55, 0.08);
    scene.add(moonMesh);

    // Physical lighting: warm solar key + deep cool earthshine fill + subtle amber rim
    const keyLight = new THREE.DirectionalLight(0xfff7eb, 2.75);
    keyLight.position.set(-4.2, 1.5, 2.6);
    scene.add(keyLight);

    const earthshine = new THREE.HemisphereLight(0x465872, 0x0b0e13, 0.24);
    scene.add(earthshine);

    const rimLight = new THREE.DirectionalLight(0xf07c2e, 0.42);
    rimLight.position.set(3.2, -1.0, -2.8);
    scene.add(rimLight);

    // Unclipped tilted hairline orbital ring + signal orange satellite node
    const orbitGroup = new THREE.Group();
    orbitGroup.rotation.set(0.42, -0.08, -0.22);

    const ringRadius = 1.48;
    const ringPoints = [];
    const ringSegments = 160;
    for (let i = 0; i < ringSegments; i += 1) {
      const a = (i / ringSegments) * Math.PI * 2;
      ringPoints.push(
        new THREE.Vector3(Math.cos(a) * ringRadius, 0, Math.sin(a) * ringRadius)
      );
    }
    const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPoints);
    const ringMat = new THREE.LineBasicMaterial({
      color: 0x101318,
      transparent: true,
      opacity: 0.26,
    });
    const orbitRing = new THREE.LineLoop(ringGeo, ringMat);
    orbitGroup.add(orbitRing);

    const satGeo = new THREE.SphereGeometry(0.038, 18, 18);
    const satMat = new THREE.MeshBasicMaterial({ color: 0xf07c2e });
    const satMesh = new THREE.Mesh(satGeo, satMat);
    orbitGroup.add(satMesh);
    scene.add(orbitGroup);

    // Interaction state (zero React state updates per frame)
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let velY = 0;
    let velX = 0;
    let cursorAz = 0;
    let cursorEl = 0;
    let currentAz = -0.92;
    let currentEl = 0.28;
    let satAngle = 0.65;
    let visible = true;
    let tabVisible = !document.hidden;
    let rafId = 0;
    let lastTime = performance.now();

    const updateSatellite = () => {
      satMesh.position.set(
        Math.cos(satAngle) * ringRadius,
        0,
        Math.sin(satAngle) * ringRadius
      );
    };
    updateSatellite();

    const updateLight = (dt) => {
      const eclipse = Math.max(0, Math.min(1, eclipseRef.current || 0));
      const targetAz = -0.92 + cursorAz + (phaseRef.current || 0) - eclipse * 1.5;
      const targetEl = 0.28 + cursorEl - eclipse * 0.2;
      const alpha = 1 - Math.exp(-4.8 * dt);
      currentAz += (targetAz - currentAz) * alpha;
      currentEl += (targetEl - currentEl) * alpha;

      const dist = 5.5;
      const cosEl = Math.cos(currentEl);
      keyLight.position.set(
        Math.sin(currentAz) * cosEl * dist,
        Math.sin(currentEl) * dist,
        Math.cos(currentAz) * cosEl * dist
      );
    };

    const renderOnce = () => {
      renderer.render(scene, camera);
    };

    if (reduceMotion) {
      updateLight(1);
      renderOnce();
    }

    const tick = (now) => {
      rafId = 0;
      if (reduceMotion || !visible || !tabVisible) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!isDragging) {
        const decay = Math.exp(-3.2 * dt);
        velY *= decay;
        velX *= decay;
        moonMesh.rotation.y += velY + 0.055 * dt;
        moonMesh.rotation.x = Math.max(
          -0.6,
          Math.min(0.6, moonMesh.rotation.x + velX)
        );
      }

      satAngle += dt * 0.36;
      updateSatellite();
      updateLight(dt);
      renderOnce();

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reduceMotion || rafId || !visible || !tabVisible) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const onPointerDown = (e) => {
      if (reduceMotion) return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = 0;
      velY = 0;
      container.style.cursor = "grabbing";
      try {
        container.setPointerCapture(e.pointerId);
      } catch {
        /* best effort */
      }
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.007;
      velX = dy * 0.005;
      moonMesh.rotation.y += velY;
      moonMesh.rotation.x = Math.max(
        -0.6,
        Math.min(0.6, moonMesh.rotation.x + velX)
      );
    };

    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      container.style.cursor = "grab";
      try {
        container.releasePointerCapture(e.pointerId);
      } catch {
        /* best effort */
      }
    };

    const onWindowMove = (e) => {
      if (reduceMotion || !isFinePointer || isDragging) return;
      cursorAz = (e.clientX / window.innerWidth - 0.5) * 0.65;
      cursorEl = -(e.clientY / window.innerHeight - 0.5) * 0.32;
    };

    const onVisibility = () => {
      tabVisible = !document.hidden;
      if (tabVisible) startLoop();
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width === 0 || rect.height === 0) return;
      fitCamera(rect.width, rect.height);
      renderer.setSize(rect.width, rect.height);
      if (reduceMotion) renderOnce();
    });
    resizeObserver.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible) startLoop();
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    container.style.cursor = reduceMotion ? "default" : "grab";
    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("pointermove", onWindowMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    startLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      io.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("pointermove", onWindowMove);
      document.removeEventListener("visibilitychange", onVisibility);
      albedoTex.dispose();
      bumpTex.dispose();
      moonGeo.dispose();
      moonMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      satGeo.dispose();
      satMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D Moon — drag to rotate"
      className={`relative touch-pan-y select-none ${className}`.trim()}
    >
      {webglFailed && <StaticMoonFallback />}
    </div>
  );
}

export default LunarReliefCanvas;
