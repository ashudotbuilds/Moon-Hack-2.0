import * as THREE from "three";

const W = 512;
const H = 320;

const C = {
  void: "#0b0e13",
  navy: "#08253a",
  teal: "#0a4f61",
  cyan: "#38d9f5",
  orange: "#f07c2e",
  cream: "#f2ede4",
  muted: "#8ea0b2",
  line: "rgba(56, 217, 245, 0.22)",
};

function drawFrameChrome(ctx, label, badge, accent = C.cyan) {
  ctx.fillStyle = "rgba(242, 237, 228, 0.04)";
  ctx.fillRect(0, 0, W, 38);
  ctx.strokeStyle = "rgba(242, 237, 228, 0.12)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 38);
  ctx.lineTo(W, 38);
  ctx.stroke();

  // Status dot
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(20, 19, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = C.cream;
  ctx.font = "600 13px 'JetBrains Mono', monospace";
  ctx.fillText(label, 34, 24);

  if (badge) {
    ctx.fillStyle = accent;
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    const tw = ctx.measureText(badge).width;
    ctx.fillText(badge, W - tw - 18, 23);
  }
}

const PAINTERS = [
  // 0: Autonomous Coding Agent Terminal
  (ctx, t) => {
    ctx.fillStyle = C.void;
    ctx.fillRect(0, 0, W, H);
    drawFrameChrome(ctx, "agent://coder-v2", "ACTIVE", C.cyan);
    const lines = [
      { c: C.orange, s: "$ moonhack run --agent architect" },
      { c: C.muted, s: "→ scanning repo: 42 modules indexed" },
      { c: C.cyan, s: "✓ plan: build orbital telemetry API" },
      { c: C.cream, s: "  write src/agents/planner.ts" },
      { c: C.cream, s: "  write src/routes/telemetry.ts" },
      { c: C.muted, s: "→ running eval suite (18 tests)..." },
      { c: "#7be495", s: "✓ 18/18 passed in 1.42s" },
      { c: C.orange, s: "→ deploying preview build..." },
    ];
    const scroll = Math.floor(t * 0.9) % lines.length;
    ctx.font = "500 14px 'JetBrains Mono', monospace";
    for (let i = 0; i < 8; i++) {
      const item = lines[(i + scroll) % lines.length];
      ctx.fillStyle = item.c;
      ctx.fillText(item.s, 22, 74 + i * 29);
    }
    if (Math.floor(t * 2.5) % 2 === 0) {
      ctx.fillStyle = C.cyan;
      ctx.fillRect(22, 290, 10, 14);
    }
  },

  // 1: Neural Reasoning Graph
  (ctx, t) => {
    ctx.fillStyle = C.navy;
    ctx.fillRect(0, 0, W, H);
    drawFrameChrome(ctx, "neural.graph", "LIVE", C.orange);
    const cols = [90, 210, 330, 440];
    const rows = [
      [110, 190, 260],
      [90, 155, 220, 275],
      [115, 185, 255],
      [145, 225],
    ];
    // Edges
    for (let c = 0; c < cols.length - 1; c++) {
      rows[c].forEach((y1, i) => {
        rows[c + 1].forEach((y2, j) => {
          const pulse = 0.14 + 0.28 * Math.max(0, Math.sin(t * 2.2 - c - i * 0.7 + j * 0.5));
          ctx.strokeStyle = `rgba(56, 217, 245, ${pulse.toFixed(2)})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(cols[c], y1);
          ctx.lineTo(cols[c + 1], y2);
          ctx.stroke();

          // Traveling packet
          if ((i + j + c) % 3 === 0) {
            const p = (t * 0.65 + (i * 0.23 + j * 0.17)) % 1;
            const px = cols[c] + (cols[c + 1] - cols[c]) * p;
            const py = y1 + (y2 - y1) * p;
            ctx.fillStyle = C.orange;
            ctx.beginPath();
            ctx.arc(px, py, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      });
    }
    // Nodes
    cols.forEach((x, c) => {
      rows[c].forEach((y, r) => {
        const g = 0.7 + 0.3 * Math.sin(t * 3 + c + r);
        ctx.fillStyle = c === 3 ? C.orange : C.cream;
        ctx.globalAlpha = g;
        ctx.beginPath();
        ctx.arc(x, y, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = C.cyan;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });
    });
  },

  // 2: CI/CD Automation Pipeline
  (ctx, t) => {
    ctx.fillStyle = "#0e1520";
    ctx.fillRect(0, 0, W, H);
    drawFrameChrome(ctx, "workflow.automate", "4 STAGES", C.cyan);
    const steps = ["TRIGGER", "BUILD", "EVAL", "DEPLOY"];
    const active = Math.floor(t * 0.8) % steps.length;
    const xs = [72, 192, 312, 432];
    const y = 175;

    ctx.strokeStyle = "rgba(242,237,228,0.2)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(xs[0], y);
    ctx.lineTo(xs[3], y);
    ctx.stroke();

    const progX = xs[0] + ((t * 110) % (xs[3] - xs[0]));
    ctx.strokeStyle = C.orange;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(xs[0], y);
    ctx.lineTo(progX, y);
    ctx.stroke();

    steps.forEach((label, i) => {
      const done = i <= active;
      ctx.fillStyle = i === active ? C.orange : done ? C.cyan : C.navy;
      ctx.beginPath();
      ctx.roundRect(xs[i] - 42, y - 34, 84, 68, 12);
      ctx.fill();
      ctx.strokeStyle = done ? C.cream : "rgba(242,237,228,0.28)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = done ? C.void : C.cream;
      ctx.font = "700 12px 'JetBrains Mono', monospace";
      const tw = ctx.measureText(label).width;
      ctx.fillText(label, xs[i] - tw / 2, y + 4);
    });

    ctx.fillStyle = C.muted;
    ctx.font = "500 12px 'JetBrains Mono', monospace";
    ctx.fillText(`pipeline #2027 · status: ${steps[active].toLowerCase()}ing...`, 24, 278);
  },

  // 3: Orbital Lunar Radar
  (ctx, t) => {
    ctx.fillStyle = C.teal;
    ctx.fillRect(0, 0, W, H);
    drawFrameChrome(ctx, "lunar.radar", "LOCKED", C.cream);
    const cx = W / 2;
    const cy = 178;
    [36, 72, 108].forEach((r) => {
      ctx.strokeStyle = "rgba(242,237,228,0.22)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    // Crosshairs
    ctx.beginPath();
    ctx.moveTo(cx - 118, cy);
    ctx.lineTo(cx + 118, cy);
    ctx.moveTo(cx, cy - 118);
    ctx.lineTo(cx, cy + 118);
    ctx.stroke();
    // Sweep line
    const ang = t * 1.4;
    ctx.strokeStyle = C.cyan;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(ang) * 108, cy + Math.sin(ang) * 108);
    ctx.stroke();
    // Ping dots
    [
      [52, -38],
      [-64, 24],
      [20, 74],
    ].forEach(([dx, dy], i) => {
      ctx.fillStyle = i === 0 ? C.orange : C.cream;
      ctx.beginPath();
      ctx.arc(cx + dx, cy + dy, 4.5 + Math.sin(t * 4 + i) * 1.5, 0, Math.PI * 2);
      ctx.fill();
    });
  },

  // 4: Telemetry Waveform
  (ctx, t) => {
    ctx.fillStyle = C.void;
    ctx.fillRect(0, 0, W, H);
    drawFrameChrome(ctx, "signal.telemetry", "60 HZ", C.cyan);
    const waves = [
      { col: C.cyan, amp: 42, freq: 0.022, speed: 2.2, y0: 155 },
      { col: C.orange, amp: 28, freq: 0.035, speed: -1.7, y0: 185 },
      { col: "rgba(242,237,228,0.45)", amp: 18, freq: 0.016, speed: 1.1, y0: 215 },
    ];
    waves.forEach((w) => {
      ctx.strokeStyle = w.col;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let x = 20; x < W - 20; x += 6) {
        const y = w.y0 + Math.sin(x * w.freq + t * w.speed) * w.amp;
        if (x === 20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
    ctx.fillStyle = C.muted;
    ctx.font = "500 12px 'JetBrains Mono', monospace";
    ctx.fillText("latency: 14ms   throughput: 1.8k req/s", 22, 288);
  },

  // 5: Build Metrics Bar Chart
  (ctx, t) => {
    ctx.fillStyle = C.navy;
    ctx.fillRect(0, 0, W, H);
    drawFrameChrome(ctx, "eval.metrics", "+94.2%", "#7be495");
    const count = 12;
    const gap = 36;
    const startX = 48;
    for (let i = 0; i < count; i++) {
      const h = 48 + Math.abs(Math.sin(t * 1.1 + i * 0.55)) * 140;
      ctx.fillStyle = i % 4 === 0 ? C.orange : C.cyan;
      ctx.beginPath();
      ctx.roundRect(startX + i * gap, 268 - h, 22, h, 4);
      ctx.fill();
    }
    ctx.fillStyle = C.cream;
    ctx.font = "700 13px 'JetBrains Mono', monospace";
    ctx.fillText("BENCHMARK PASS RATE · MOONHACK 2.0", 24, 298);
  },

  // 6: Constellation / Multi-Agent Mesh
  (ctx, t) => {
    ctx.fillStyle = "#101620";
    ctx.fillRect(0, 0, W, H);
    drawFrameChrome(ctx, "agent.mesh", "SYNCED", C.orange);
    const pts = [
      [85, 110],
      [190, 92],
      [300, 128],
      [410, 98],
      [140, 210],
      [255, 195],
      [365, 225],
      [445, 190],
    ].map(([x, y], i) => [
      x + Math.sin(t * 0.9 + i) * 14,
      y + Math.cos(t * 0.7 + i * 1.3) * 10,
    ]);
    ctx.strokeStyle = "rgba(56, 217, 245, 0.35)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
        if (d < 155) {
          ctx.beginPath();
          ctx.moveTo(pts[i][0], pts[i][1]);
          ctx.lineTo(pts[j][0], pts[j][1]);
          ctx.stroke();
        }
      }
    }
    pts.forEach(([x, y], i) => {
      ctx.fillStyle = i % 3 === 0 ? C.orange : C.cream;
      ctx.beginPath();
      ctx.arc(x, y, i % 3 === 0 ? 7 : 5, 0, Math.PI * 2);
      ctx.fill();
    });
  },

  // 7: Signal Orange Poster Card (bold editorial rhythm!)
  (ctx, t) => {
    ctx.fillStyle = C.orange;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(16,19,24,0.2)";
    ctx.lineWidth = 2;
    const r = 68 + Math.sin(t * 1.6) * 8;
    ctx.beginPath();
    ctx.arc(W - 90, 140, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = C.void;
    ctx.font = "800 52px 'Archivo', sans-serif";
    ctx.fillText("BUILD", 34, 152);
    ctx.fillText("BEYOND.", 34, 214);
    ctx.font = "700 13px 'JetBrains Mono', monospace";
    ctx.fillText("30 JAN 2027 · MEDICAPS UNIVERSITY", 34, 272);
  },

  // 8: API Architecture Diagram
  (ctx, t) => {
    ctx.fillStyle = C.teal;
    ctx.fillRect(0, 0, W, H);
    drawFrameChrome(ctx, "system.arch", "V2.0", C.cream);
    const boxes = [
      { x: 44, y: 128, w: 112, h: 68, l: "CLIENT", c: C.cream, tc: C.void },
      { x: 200, y: 92, w: 112, h: 60, l: "AGENTS", c: C.orange, tc: C.void },
      { x: 200, y: 184, w: 112, h: 60, l: "API", c: C.void, tc: C.cream },
      { x: 356, y: 128, w: 112, h: 68, l: "CLOUD", c: C.cyan, tc: C.void },
    ];
    ctx.strokeStyle = C.cream;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(156, 162);
    ctx.lineTo(200, 122);
    ctx.moveTo(156, 162);
    ctx.lineTo(200, 214);
    ctx.moveTo(312, 122);
    ctx.lineTo(356, 162);
    ctx.moveTo(312, 214);
    ctx.lineTo(356, 162);
    ctx.stroke();

    boxes.forEach((b) => {
      ctx.fillStyle = b.c;
      ctx.beginPath();
      ctx.roundRect(b.x, b.y, b.w, b.h, 10);
      ctx.fill();
      ctx.fillStyle = b.tc;
      ctx.font = "700 13px 'JetBrains Mono', monospace";
      const tw = ctx.measureText(b.l).width;
      ctx.fillText(b.l, b.x + (b.w - tw) / 2, b.y + b.h / 2 + 5);
    });
    const dotP = (t * 0.7) % 1;
    ctx.fillStyle = C.orange;
    ctx.beginPath();
    ctx.arc(156 + (356 - 156) * dotP, 162 + Math.sin(dotP * Math.PI) * -40, 5, 0, Math.PI * 2);
    ctx.fill();
  },

  // 9: Lunar Horizon Wireframe
  (ctx, t) => {
    ctx.fillStyle = C.void;
    ctx.fillRect(0, 0, W, H);
    drawFrameChrome(ctx, "terrain.scan", "LUNAR", C.orange);
    // Moon arc
    ctx.fillStyle = C.cream;
    ctx.beginPath();
    ctx.arc(W / 2, 130, 44, 0, Math.PI * 2);
    ctx.fill();
    // Perspective grid lines
    ctx.strokeStyle = "rgba(56,217,245,0.4)";
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 6; i++) {
      const y = 165 + i * 24 + ((t * 16) % 24);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    for (let i = -4; i <= 4; i++) {
      ctx.beginPath();
      ctx.moveTo(W / 2 + i * 18, 160);
      ctx.lineTo(W / 2 + i * 95, H);
      ctx.stroke();
    }
  },
];

export function createMoonhackTileTextures() {
  const entries = PAINTERS.map((paint) => {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    paint(ctx, 0);
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.colorSpace = THREE.SRGBColorSpace;
    return { canvas, ctx, paint, texture };
  });

  return {
    textures: entries.map((e) => e.texture),
    update(timeSec) {
      for (let i = 0; i < entries.length; i++) {
        const e = entries[i];
        e.paint(e.ctx, timeSec + i * 0.7);
        e.texture.needsUpdate = true;
      }
    },
    dispose() {
      entries.forEach((e) => e.texture.dispose());
    },
  };
}
