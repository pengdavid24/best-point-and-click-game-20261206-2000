// Emberwick Light — shared painting helpers: storm sky, sea, rain, the ship,
// and the small brushwork that makes flat canvas shapes read as a painted scene.
// Every scene painter builds from these.

export function mulberry(seed) {
  let a = seed >>> 0;
  return function next() {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function vgrad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function glow(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
}

/** Short translucent strokes over a region: the painterly grain of walls and sky. */
export function brushwork(ctx, x, y, w, h, color, alpha, count, seed) {
  const rnd = mulberry(seed);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i += 1) {
    const bx = x + rnd() * w;
    const by = y + rnd() * h;
    const len = 14 + rnd() * 42;
    ctx.lineWidth = 2 + rnd() * 5;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + len, by + (rnd() - 0.5) * 7);
    ctx.stroke();
  }
  ctx.restore();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Dusk storm sky: indigo overhead, a bruised band, one amber slit at the horizon. */
export function paintStormSky(ctx, w, horizonY, t) {
  vgrad(ctx, 0, 0, w, horizonY, [
    [0, '#141f3a'],
    [0.45, '#2b3f66'],
    [0.75, '#5a5570'],
    [0.93, '#b07a52'],
    [1, '#e8a558'],
  ]);
  brushwork(ctx, 0, 0, w, horizonY * 0.7, '#3d5484', 0.16, 60, 41);
  brushwork(ctx, 0, horizonY * 0.55, w, horizonY * 0.4, '#8a6a6e', 0.12, 40, 97);
  // Scudding cloud banks, drifting with time.
  ctx.save();
  ctx.fillStyle = 'rgba(16,24,44,0.55)';
  for (let i = 0; i < 5; i += 1) {
    const cx = ((i * 260 + t * (14 + i * 3)) % (w + 320)) - 160;
    const cy = 26 + i * 26;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 150, 20, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 70, cy + 8, 110, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  glow(ctx, w * 0.82, 54, 90, 'rgba(220,228,255,0.5)', 0.35);
}

/** The sea: layered swell lines and whitecaps that travel. */
export function paintSea(ctx, x, y, w, h, t) {
  vgrad(ctx, x, y, w, h, [
    [0, '#2c4a6e'],
    [0.3, '#1e3654'],
    [1, '#12233a'],
  ]);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  for (let row = 0; row < 7; row += 1) {
    const ry = y + 8 + row * (h / 7);
    ctx.strokeStyle = row % 2 ? 'rgba(150,190,225,0.20)' : 'rgba(190,220,245,0.28)';
    ctx.lineWidth = 1.6 + row * 0.25;
    ctx.beginPath();
    for (let px = x; px <= x + w; px += 12) {
      const py = ry + Math.sin(px * 0.02 + t * 1.6 + row * 1.7) * 3.2;
      if (px === x) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  const rnd = mulberry(7);
  ctx.fillStyle = 'rgba(235,245,255,0.5)';
  for (let i = 0; i < 26; i += 1) {
    const cx = x + ((rnd() * w + t * 22 * (0.5 + rnd())) % w);
    const cy = y + rnd() * h;
    ctx.fillRect(cx, cy, 7 + rnd() * 10, 1.8);
  }
  ctx.restore();
}

/** Slanting rain, two depths. Deterministic streaks fall with time. */
export function paintRain(ctx, w, h, t, alpha) {
  ctx.save();
  ctx.strokeStyle = 'rgba(200,220,245,0.5)';
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (let i = 0; i < 90; i += 1) {
    const rx = ((i * 137.5 + t * 340) % (w + 80)) - 40;
    const ry = (i * 89.3 + t * 620) % (h + 40);
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 5, ry + 13);
  }
  ctx.stroke();
  ctx.restore();
}

/** The Meridian: a mail steamer with one lit lamp, pitching on the swell. */
export function paintShip(ctx, x, y, scale, t) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.3) * 2.5 * scale);
  ctx.rotate(Math.sin(t * 0.9) * 0.02);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#101a2c';
  ctx.beginPath();
  ctx.moveTo(-58, 0);
  ctx.lineTo(58, 0);
  ctx.lineTo(44, 14);
  ctx.lineTo(-40, 14);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(-34, -12, 52, 12);
  ctx.fillRect(22, -20, 10, 20);
  ctx.fillRect(-48, -26, 3, 26);
  ctx.fillRect(40, -26, 3, 26);
  ctx.strokeStyle = 'rgba(16,26,44,0.9)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-46, -26);
  ctx.lineTo(0, -6);
  ctx.lineTo(41, -26);
  ctx.stroke();
  glow(ctx, 0, -8, 26, 'rgba(255,205,120,0.85)', 0.8);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(-2.5, -11, 5, 5);
  ctx.fillStyle = 'rgba(255,217,138,0.85)';
  ctx.fillRect(-28, -9, 4, 4);
  ctx.fillRect(-16, -9, 4, 4);
  ctx.fillRect(-4, -9, 4, 4);
  ctx.restore();
}

/** Emberwick tower from outside: banded stone, gallery, and the lamp (dark or turning). */
export function paintLighthouseTower(ctx, x, baseY, height, t, lampTurning) {
  const topY = baseY - height;
  const wBase = height * 0.34;
  const wTop = height * 0.22;
  ctx.save();
  // Tapered tower with red bands.
  for (let i = 0; i < 5; i += 1) {
    const y0 = baseY - (height * (i + 1)) / 5;
    const y1 = baseY - (height * i) / 5;
    const w0 = wBase + ((wTop - wBase) * (i + 1)) / 5;
    const w1 = wBase + ((wTop - wBase) * i) / 5;
    ctx.fillStyle = i % 2 ? '#a33b34' : '#e8e0d0';
    ctx.beginPath();
    ctx.moveTo(x - w1 / 2, y1);
    ctx.lineTo(x + w1 / 2, y1);
    ctx.lineTo(x + w0 / 2, y0);
    ctx.lineTo(x - w0 / 2, y0);
    ctx.closePath();
    ctx.fill();
  }
  brushwork(ctx, x - wBase / 2, topY, wBase, height, '#5a4a3a', 0.1, 26, 55);
  // Gallery and lamp room.
  ctx.fillStyle = '#232c42';
  ctx.fillRect(x - wTop * 0.72, topY - 8, wTop * 1.44, 8);
  ctx.fillStyle = lampTurning ? '#ffca6a' : '#2c3a58';
  ctx.fillRect(x - wTop * 0.42, topY - 34, wTop * 0.84, 26);
  ctx.strokeStyle = '#141c2e';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - wTop * 0.42, topY - 34, wTop * 0.84, 26);
  ctx.beginPath();
  ctx.moveTo(x, topY - 34);
  ctx.lineTo(x, topY - 8);
  ctx.stroke();
  ctx.fillStyle = '#1a2338';
  ctx.beginPath();
  ctx.moveTo(x - wTop * 0.55, topY - 34);
  ctx.lineTo(x, topY - 52);
  ctx.lineTo(x + wTop * 0.55, topY - 34);
  ctx.closePath();
  ctx.fill();
  if (lampTurning) {
    const ang = Math.sin(t * 0.55) * 0.5;
    ctx.save();
    ctx.globalAlpha = 0.34;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.moveTo(x, topY - 21);
    ctx.lineTo(x - 430, topY - 21 - Math.sin(ang) * 120 - 46);
    ctx.lineTo(x - 430, topY - 21 - Math.sin(ang) * 120 + 46);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    glow(ctx, x, topY - 21, 60, 'rgba(255,215,130,0.9)', 0.8);
  }
  ctx.restore();
}
