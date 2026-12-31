const BADGE_W = 800;
const BADGE_H = 1125;

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function getInitials(name = "") {
  return name
    .replace(/^(Dr\.|Prof\.)\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawCoverTop(ctx, img, x, y, w, h) {
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / boxRatio;
    sy = 0;
  }

  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function wrapText(ctx, text, maxWidth) {
  const words = String(text || "").split(/\s+/);
  const lines = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function createOrganiserBadgeFront(person) {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback fonts if font loading fails
    }
  }

  const canvas = document.createElement("canvas");
  canvas.width = BADGE_W;
  canvas.height = BADGE_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const isFaculty = person.group === "Faculty Mentors";

  // Base background
  const bg = ctx.createLinearGradient(0, 0, 0, BADGE_H);
  bg.addColorStop(0, isFaculty ? "#0c2233" : "#111622");
  bg.addColorStop(1, "#0b0e13");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, BADGE_W, BADGE_H);

  // Subtle accent bar on top below lanyard slot
  ctx.fillStyle = isFaculty ? "#38d9f5" : "#f07c2e";
  ctx.fillRect(0, 126, BADGE_W, 5);

  // Header label row
  ctx.font = "700 22px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#f2ede4";
  ctx.textAlign = "left";
  ctx.fillText("MOONHACK 2.0", 54, 186);

  ctx.font = "600 18px 'JetBrains Mono', monospace";
  ctx.fillStyle = isFaculty ? "#38d9f5" : "#f07c2e";
  ctx.textAlign = "right";
  ctx.fillText(isFaculty ? "FACULTY PASS" : "ORGANISER PASS", BADGE_W - 54, 186);

  // Portrait frame
  const px = 54;
  const py = 224;
  const pw = BADGE_W - 108;
  const ph = 640;

  ctx.save();
  roundRect(ctx, px, py, pw, ph, 28);
  ctx.clip();

  const img = await loadImage(person.photo);
  if (img) {
    drawCoverTop(ctx, img, px, py, pw, ph);
  } else {
    const phBg = ctx.createLinearGradient(px, py, px + pw, py + ph);
    phBg.addColorStop(0, "#162436");
    phBg.addColorStop(1, "#0b0e13");
    ctx.fillStyle = phBg;
    ctx.fillRect(px, py, pw, ph);

    ctx.font = "800 160px 'Archivo', sans-serif";
    ctx.fillStyle = "rgba(242, 237, 228, 0.9)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(getInitials(person.name), px + pw / 2, py + ph / 2 - 20);
    ctx.textBaseline = "alphabetic";
  }

  // Soft bottom vignette on photo
  const vig = ctx.createLinearGradient(0, py + ph - 160, 0, py + ph);
  vig.addColorStop(0, "rgba(11, 14, 19, 0)");
  vig.addColorStop(1, "rgba(11, 14, 19, 0.72)");
  ctx.fillStyle = vig;
  ctx.fillRect(px, py + ph - 160, pw, 160);
  ctx.restore();

  // Frame border
  ctx.strokeStyle = "rgba(242, 237, 228, 0.16)";
  ctx.lineWidth = 2;
  roundRect(ctx, px, py, pw, ph, 28);
  ctx.stroke();

  // Name
  ctx.textAlign = "left";
  ctx.fillStyle = "#f2ede4";
  ctx.font = "800 46px 'Archivo', sans-serif";
  const nameLines = wrapText(ctx, person.name, BADGE_W - 108).slice(0, 2);
  let textY = nameLines.length > 1 ? 918 : 936;
  nameLines.forEach((line) => {
    ctx.fillText(line, 54, textY);
    textY += 50;
  });

  // Role pill
  const roleLabel = String(person.role || (isFaculty ? "Faculty Mentor" : "Core Team")).toUpperCase();
  ctx.font = "700 18px 'JetBrains Mono', monospace";
  const roleW = ctx.measureText(roleLabel).width + 36;
  const roleY = textY - 22;

  ctx.fillStyle = isFaculty ? "rgba(56, 217, 245, 0.16)" : "rgba(240, 124, 46, 0.18)";
  roundRect(ctx, 54, roleY, roleW, 42, 21);
  ctx.fill();

  ctx.fillStyle = isFaculty ? "#38d9f5" : "#f07c2e";
  ctx.fillText(roleLabel, 72, roleY + 27);

  // Footer meta
  ctx.font = "500 17px 'JetBrains Mono', monospace";
  ctx.fillStyle = "rgba(184, 194, 204, 0.72)";
  ctx.fillText("TECHNO CLUBS · MEDICAPS UNIVERSITY", 54, BADGE_H - 36);

  return canvas.toDataURL("image/png");
}

export function createOrganiserBadgeBack(person) {
  const canvas = document.createElement("canvas");
  canvas.width = BADGE_W;
  canvas.height = BADGE_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const isFaculty = person.group === "Faculty Mentors";
  const accent = isFaculty ? "#38d9f5" : "#f07c2e";

  ctx.fillStyle = "#0b0e13";
  ctx.fillRect(0, 0, BADGE_W, BADGE_H);

  // Subtle decorative border
  ctx.strokeStyle = "rgba(242, 237, 228, 0.12)";
  ctx.lineWidth = 2;
  roundRect(ctx, 36, 130, BADGE_W - 72, BADGE_H - 166, 30);
  ctx.stroke();

  // Accent bar
  ctx.fillStyle = accent;
  roundRect(ctx, 76, 210, 88, 10, 5);
  ctx.fill();

  // Title
  ctx.fillStyle = "#f2ede4";
  ctx.font = "900 76px 'Archivo', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("MOONHACK", 76, 320);
  ctx.fillStyle = accent;
  ctx.fillText("2.0", 76, 404);

  ctx.fillStyle = "#b8c2cc";
  ctx.font = "500 26px 'Host Grotesk', sans-serif";
  ctx.fillText("Moonstone 2027 · Techno Clubs", 76, 470);
  ctx.fillText("Medicaps University, Indore", 76, 510);

  // Divider
  ctx.strokeStyle = "rgba(242, 237, 228, 0.12)";
  ctx.beginPath();
  ctx.moveTo(76, 590);
  ctx.lineTo(BADGE_W - 76, 590);
  ctx.stroke();

  // Event details
  ctx.fillStyle = accent;
  ctx.font = "700 18px 'JetBrains Mono', monospace";
  ctx.fillText("DATE", 76, 650);
  ctx.fillText("VENUE", 76, 760);

  ctx.fillStyle = "#f2ede4";
  ctx.font = "600 28px 'Host Grotesk', sans-serif";
  ctx.fillText("30th January 2027 · 9 AM – 9 PM", 76, 694);
  ctx.fillText("MII Seminar Hall + Q Block", 76, 804);

  // Minimal badge code & bars
  const barsY = 930;
  let bx = 76;
  const pattern = [6, 4, 10, 3, 5, 8, 4, 12, 3, 6, 4, 9, 5, 4, 11, 3, 7, 4, 6, 10, 4, 5, 8, 3];
  ctx.fillStyle = "rgba(242, 237, 228, 0.78)";
  pattern.forEach((w, i) => {
    if (i % 2 === 0) ctx.fillRect(bx, barsY, w * 3.1, 68);
    bx += w * 3.1 + 8;
  });

  ctx.fillStyle = "rgba(184, 194, 204, 0.72)";
  ctx.font = "600 18px 'JetBrains Mono', monospace";
  ctx.fillText(String(person.id || "TC-2027").toUpperCase(), 76, 1034);

  ctx.textAlign = "right";
  ctx.fillText("30.01.2027", BADGE_W - 76, 1034);

  return canvas.toDataURL("image/png");
}
