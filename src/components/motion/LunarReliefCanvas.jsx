import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const VERTEX_SHADER = `
  varying vec3 vObjPos;
  varying vec3 vNormalWorld;
  varying vec3 vViewPos;

  void main() {
    vObjPos = normalize(position);
    vNormalWorld = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec3 uLightDir;
  uniform float uRoughness;

  varying vec3 vObjPos;
  varying vec3 vNormalWorld;
  varying vec3 vViewPos;

  // Compact 3D Simplex Noise (Ashima Arts)
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float lunarHeight(vec3 p) {
    // Low-frequency maria basins
    float maria = snoise(p * 1.45) * 0.5 + snoise(p * 2.9) * 0.25;
    // Crater rim ridges (ridged multifractal)
    float c1 = 1.0 - abs(snoise(p * 3.8 + vec3(1.7, -0.4, 2.3)));
    float c2 = 1.0 - abs(snoise(p * 7.6 + vec3(-2.1, 1.3, -0.8)));
    float c3 = 1.0 - abs(snoise(p * 15.2 + vec3(0.4, 2.7, -1.6)));
    float craters = pow(c1, 2.4) * 0.42 + pow(c2, 2.2) * 0.22 + pow(c3, 1.9) * 0.09;
    float fine = snoise(p * 26.0) * 0.035;
    return maria * 0.26 + craters + fine;
  }

  float orenNayar(vec3 n, vec3 l, vec3 v, float rough) {
    float nDotL = max(dot(n, l), 0.0);
    float nDotV = max(dot(n, v), 0.0);
    float sigma2 = rough * rough;
    float A = 1.0 - 0.5 * (sigma2 / (sigma2 + 0.33));
    float B = 0.45 * (sigma2 / (sigma2 + 0.09));
    vec3 lProj = normalize(l - n * dot(n, l));
    vec3 vProj = normalize(v - n * dot(n, v));
    float gamma = max(dot(lProj, vProj), 0.0);
    float alpha = max(acos(clamp(nDotL, -1.0, 1.0)), acos(clamp(nDotV, -1.0, 1.0)));
    float beta = min(acos(clamp(nDotL, -1.0, 1.0)), acos(clamp(nDotV, -1.0, 1.0)));
    return nDotL * (A + B * gamma * sin(alpha) * tan(beta));
  }

  void main() {
    vec3 baseN = normalize(vNormalWorld);
    vec3 V = normalize(vViewPos);
    vec3 L = normalize(uLightDir);

    // Finite-difference surface normal perturbation in object space
    float eps = 0.014;
    vec3 up = abs(vObjPos.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 T = normalize(cross(up, vObjPos));
    vec3 B = normalize(cross(vObjPos, T));

    float hC = lunarHeight(vObjPos);
    float hT = lunarHeight(normalize(vObjPos + T * eps));
    float hB = lunarHeight(normalize(vObjPos + B * eps));

    vec3 bumpN = normalize(baseN - (T * (hT - hC) + B * (hB - hC)) * 18.0);
    float diffuse = orenNayar(bumpN, L, V, uRoughness);
    float macroNL = dot(baseN, L);

    // Subtle maria albedo difference
    float albedoNoise = smoothstep(-0.35, 0.55, snoise(vObjPos * 1.55));
    vec3 highlands = vec3(0.922, 0.894, 0.843); // #ebe4d7 warm cream stone
    vec3 midSlope  = vec3(0.755, 0.720, 0.665); // dusty stone
    vec3 mariaDark = vec3(0.565, 0.545, 0.515); // quiet basalt
    vec3 litBase   = mix(mariaDark, mix(midSlope, highlands, smoothstep(0.2, 0.85, hC)), albedoNoise);

    // Deep ink umbra with cool earthshine crater relief
    vec3 umbraInk  = vec3(0.063, 0.075, 0.094); // #101318
    vec3 earthshine = vec3(0.115, 0.145, 0.188);
    vec3 darkSide = mix(umbraInk, earthshine, smoothstep(0.0, 0.7, hC) * 0.65);

    // Sharp terminator blend + razor-thin burnt-orange mineral grazing warmth
    float termMask = smoothstep(-0.08, 0.12, macroNL);
    float warmBand = smoothstep(-0.06, 0.05, macroNL) * (1.0 - smoothstep(0.05, 0.22, macroNL));
    vec3 warmAccent = vec3(0.84, 0.36, 0.08); // subtle mineral amber

    vec3 litColor = litBase * (0.14 + 0.96 * diffuse);
    vec3 color = mix(darkSide, litColor, termMask);
    color += warmAccent * warmBand * 0.28 * smoothstep(0.15, 0.85, hC);

    // Crisp hairline ink contour along silhouette so lit limb reads cleanly on #f2ede4 cream
    float fresnel = 1.0 - max(dot(baseN, V), 0.0);
    float limbEdge = smoothstep(0.74, 0.98, fresnel);
    color = mix(color, umbraInk, limbEdge * 0.48);

    gl_FragColor = vec4(color, 1.0);
  }
`;

function StaticMoonFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="relative h-64 w-64 rounded-full bg-[#101318] sm:h-72 sm:w-72 lg:h-80 lg:w-80 overflow-hidden">
        <div className="absolute -left-12 -top-8 h-full w-full rounded-full bg-[#dfd7c8]" />
        <span className="absolute right-8 top-10 h-2.5 w-2.5 rounded-full bg-[#f07c2e]" />
      </div>
    </div>
  );
}

/**
 * Interactive procedural Three.js Lunar Relief Sculpture.
 * - Oren-Nayar dusty regolith shading with real-time crater normal perturbation
 * - Click-and-drag inertia rotation
 * - Pointer-reactive sunlight angle + external phaseOffset / eclipseProgress props
 * - Pauses rAF automatically offscreen / hidden tab / prefers-reduced-motion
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
    const initialW = container.clientWidth || 400;
    const initialH = container.clientHeight || 400;
    const camera = new THREE.PerspectiveCamera(34, initialW / initialH, 0.1, 20);
    camera.position.set(0, 0, 4.75);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initialW, initialH);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    // Moon Sphere
    const moonGeo = new THREE.SphereGeometry(1.26, 96, 96);
    const lightDir = new THREE.Vector3(-0.78, 0.28, 0.56).normalize();
    const moonMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: {
        uLightDir: { value: lightDir.clone() },
        uRoughness: { value: 0.86 },
      },
    });
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    moonMesh.rotation.set(0.12, -0.4, 0.08);
    scene.add(moonMesh);

    // Hairline Architectural Orbital Ring + Signal Orange Satellite Node
    const orbitGroup = new THREE.Group();
    orbitGroup.rotation.set(0.38, -0.1, -0.24);
    const ringPoints = [];
    const ringSegments = 128;
    const ringRadius = 1.6;
    for (let i = 0; i < ringSegments; i += 1) {
      const a = (i / ringSegments) * Math.PI * 2;
      ringPoints.push(new THREE.Vector3(Math.cos(a) * ringRadius, 0, Math.sin(a) * ringRadius));
    }
    const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPoints);
    const ringMat = new THREE.LineBasicMaterial({
      color: 0x101318,
      transparent: true,
      opacity: 0.24,
    });
    const orbitRing = new THREE.LineLoop(ringGeo, ringMat);
    orbitGroup.add(orbitRing);

    const satGeo = new THREE.SphereGeometry(0.036, 16, 16);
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
    let currentAz = -0.82;
    let currentEl = 0.28;
    let satAngle = 0.72;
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
      const targetAz = -0.82 + cursorAz + (phaseRef.current || 0) - eclipse * 1.4;
      const targetEl = 0.28 + cursorEl - eclipse * 0.22;
      const alpha = 1 - Math.exp(-4.8 * dt);
      currentAz += (targetAz - currentAz) * alpha;
      currentEl += (targetEl - currentEl) * alpha;

      const cosEl = Math.cos(currentEl);
      moonMat.uniforms.uLightDir.value.set(
        Math.sin(currentAz) * cosEl,
        Math.sin(currentEl),
        Math.cos(currentAz) * cosEl
      ).normalize();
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
        moonMesh.rotation.y += velY + 0.045 * dt;
        moonMesh.rotation.x = Math.max(
          -0.6,
          Math.min(0.6, moonMesh.rotation.x + velX)
        );
      }

      satAngle += dt * 0.34;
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

    // Pointer drag handlers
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
      if (isDragging) {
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
      }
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
      cursorAz = (e.clientX / window.innerWidth - 0.5) * 0.72;
      cursorEl = -(e.clientY / window.innerHeight - 0.5) * 0.36;
    };

    const onVisibility = () => {
      tabVisible = !document.hidden;
      if (tabVisible) startLoop();
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width === 0 || rect.height === 0) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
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
      aria-label="Interactive 3D lunar relief sculpture — drag to rotate"
      className={`relative touch-pan-y select-none ${className}`.trim()}
    >
      {webglFailed && <StaticMoonFallback />}
    </div>
  );
}

export default LunarReliefCanvas;
