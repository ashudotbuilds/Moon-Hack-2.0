import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function StaticMoonFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="relative h-56 w-56 overflow-hidden rounded-full bg-[#101318] sm:h-64 sm:w-64 lg:h-72 lg:w-72">
        <div className="absolute -left-10 -top-6 h-full w-full rounded-full bg-[#dfd7c8]" />
      </div>
    </div>
  );
}

/**
 * Interactive 3D Moon powered by official NASA LRO (Lunar Reconnaissance Orbiter)
 * equirectangular albedo + LOLA elevation bump textures.
 * - Click/touch and drag to spin with damped inertia
 * - Pointer-reactive sunlight angle + ledger hover phase coupling + scroll eclipse
 * - Dynamic frustum fitting guarantees the tilted orbital ring is never clipped
 */
export function LunarReliefCanvas({
  phaseOffset = 0,
  eclipseProgress = 0,
  eclipseProgressRef,
  onInteract,
  className = "",
}) {
  const mountRef = useRef(null);
  const phaseRef = useRef(phaseOffset);
  const eclipseRef = useRef(eclipseProgress);
  const externalEclipseRef = useRef(eclipseProgressRef);
  const onInteractRef = useRef(onInteract);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    phaseRef.current = phaseOffset;
  }, [phaseOffset]);

  useEffect(() => {
    eclipseRef.current = eclipseProgress;
  }, [eclipseProgress]);

  useEffect(() => {
    externalEclipseRef.current = eclipseProgressRef;
  }, [eclipseProgressRef]);

  useEffect(() => {
    onInteractRef.current = onInteract;
  }, [onInteract]);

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
    const isCoarsePointer =
      window.matchMedia?.("(pointer: coarse)").matches ?? false;

    const scene = new THREE.Scene();
    const initialW = container.clientWidth || 440;
    const initialH = container.clientHeight || 440;
    const useLightMesh = initialW < 420 || isCoarsePointer;
    const sphereSegments = useLightMesh ? 48 : 96;

    const FOV = 32;
    const camera = new THREE.PerspectiveCamera(FOV, initialW / initialH, 0.1, 25);

    const fitCamera = (w, h) => {
      const aspect = Math.max(0.5, w / Math.max(1, h));
      camera.aspect = aspect;
      const vFovRad = (FOV * Math.PI) / 180;
      const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * aspect);
      const minHalfFov = Math.min(vFovRad / 2, hFovRad / 2);
      const fitRadius = 1.72;
      camera.position.set(0, 0, fitRadius / Math.sin(minHalfFov));
      camera.updateProjectionMatrix();
    };
    fitCamera(initialW, initialH);

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, isCoarsePointer ? 1.5 : 2)
    );
    renderer.setSize(initialW, initialH);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    let disposed = false;

    // Load official NASA LRO photographic albedo + LOLA elevation bump map
    const loader = new THREE.TextureLoader();
    const albedoTex = loader.load("/assets/moon-lroc-albedo.webp", () => {
      if (!disposed && reduceMotion) renderOnce();
    });
    albedoTex.colorSpace = THREE.SRGBColorSpace;
    albedoTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const bumpTex = loader.load("/assets/moon-lroc-bump.webp", () => {
      if (!disposed && reduceMotion) renderOnce();
    });
    bumpTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const moonRadius = 1.08;
    const moonGeo = new THREE.SphereGeometry(
      moonRadius,
      sphereSegments,
      sphereSegments
    );
    const moonMat = new THREE.MeshStandardMaterial({
      map: albedoTex,
      bumpMap: bumpTex,
      bumpScale: 0.032,
      roughness: 0.96,
      metalness: 0.0,
    });
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    // Orient iconic nearside maria (Mare Tranquillitatis / Imbrium) toward viewer
    moonMesh.rotation.set(0.1, -1.65, 0.06);
    scene.add(moonMesh);

    // Studio astronomical lighting: crisp solar key + subtle cool earthshine
    const keyLight = new THREE.DirectionalLight(0xfffaf2, 3.15);
    keyLight.position.set(-4.2, 1.3, 2.5);
    scene.add(keyLight);

    const earthshine = new THREE.HemisphereLight(0x2c3a4e, 0x090b10, 0.2);
    scene.add(earthshine);

    const rimLight = new THREE.DirectionalLight(0xf07c2e, 0.32);
    rimLight.position.set(3.4, -0.9, -2.6);
    scene.add(rimLight);

    // Unclipped razor-thin architectural orbital ring + minimal signal-orange beacon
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
      opacity: 0.22,
    });
    const orbitRing = new THREE.LineLoop(ringGeo, ringMat);
    orbitGroup.add(orbitRing);

    const satGeo = new THREE.SphereGeometry(0.032, 16, 16);
    const satMat = new THREE.MeshBasicMaterial({ color: 0xf07c2e });
    const satMesh = new THREE.Mesh(satGeo, satMat);
    orbitGroup.add(satMesh);
    scene.add(orbitGroup);

    // Interaction state (zero React state updates per frame)
    let isDragging = false;
    let hasInteracted = false;
    let lastX = 0;
    let lastY = 0;
    let velY = 0;
    let velX = 0;
    let cursorAz = 0;
    let cursorEl = 0;
    let currentAz = -0.94;
    let currentEl = 0.24;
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
      const rawEclipse =
        externalEclipseRef.current?.current ?? eclipseRef.current ?? 0;
      const eclipse = Math.max(0, Math.min(1, rawEclipse));
      const targetAz = -0.94 + cursorAz + (phaseRef.current || 0) - eclipse * 1.5;
      const targetEl = 0.24 + cursorEl - eclipse * 0.2;
      const alpha = 1 - Math.exp(-4.8 * dt);
      currentAz += (targetAz - currentAz) * alpha;
      currentEl += (targetEl - currentEl) * alpha;

      const dist = 5.6;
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
        moonMesh.rotation.y += velY + 0.048 * dt;
        moonMesh.rotation.x = Math.max(
          -0.6,
          Math.min(0.6, moonMesh.rotation.x + velX)
        );
      }

      satAngle += dt * 0.32;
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
      if (!hasInteracted) {
        hasInteracted = true;
        onInteractRef.current?.();
      }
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
      cursorAz = Math.max(-0.55, Math.min(0.55, cursorAz + dx * 0.0022));
      cursorEl = Math.max(-0.28, Math.min(0.28, cursorEl - dy * 0.0014));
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
      disposed = true;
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
