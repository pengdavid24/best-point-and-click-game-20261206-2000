// Emberwick Light — scene one: the keeper's cottage. A warm room against the
// storm: fireplace and kettle, the table with logbook and herring, the rug
// Biscuit is sitting on, a window full of weather, and the door to the cliff.

import { vgrad, glow, brushwork, roundRect, paintShip } from './paint-sky.js';
import { paintCat } from './paint-actors.js';

function paintFlame(ctx, x, y, w, h, t, seed) {
  const flick = 1 + Math.sin(t * 11 + seed) * 0.12 + Math.sin(t * 23 + seed * 2) * 0.07;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, flick);
  const layers = [
    ['rgba(232,110,40,0.85)', 1],
    ['rgba(247,160,60,0.9)', 0.68],
    ['rgba(255,214,120,0.95)', 0.4],
  ];
  for (const [color, k] of layers) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-w * k * 0.5, 0);
    ctx.quadraticCurveTo(-w * k * 0.42, -h * k * 0.55, Math.sin(t * 7 + seed) * 3, -h * k);
    ctx.quadraticCurveTo(w * k * 0.42, -h * k * 0.55, w * k * 0.5, 0);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function paintFireplace(ctx, t) {
  // Stone chimney breast.
  ctx.fillStyle = '#6e5a4c';
  ctx.fillRect(38, 150, 175, 262);
  brushwork(ctx, 38, 150, 175, 262, '#57463a', 0.25, 40, 12);
  brushwork(ctx, 38, 150, 175, 262, '#8a7460', 0.18, 30, 23);
  ctx.strokeStyle = 'rgba(40,30,22,0.35)';
  ctx.lineWidth = 1.4;
  for (let y = 176; y < 410; y += 26) {
    ctx.beginPath();
    ctx.moveTo(38, y);
    ctx.lineTo(213, y);
    ctx.stroke();
  }
  // Firebox.
  ctx.fillStyle = '#1d120b';
  roundRect(ctx, 62, 292, 92, 118, 10);
  ctx.fill();
  glow(ctx, 108, 360, 120, 'rgba(255,150,60,0.55)', 0.5 + Math.sin(t * 9) * 0.06);
  ctx.fillStyle = '#3a2415';
  ctx.fillRect(74, 392, 68, 10);
  ctx.fillRect(82, 382, 52, 9);
  paintFlame(ctx, 108, 398, 56, 74, t, 1);
  paintFlame(ctx, 90, 400, 30, 46, t, 5);
  paintFlame(ctx, 126, 400, 28, 40, t, 9);
  ctx.fillStyle = '#ffb35c';
  for (let i = 0; i < 6; i += 1) {
    const ex = 80 + ((i * 37 + Math.floor(t * 3) * 13) % 56);
    const ey = 396 - ((i * 23 + Math.floor(t * 6) * 7) % 30);
    ctx.fillRect(ex, ey, 2.4, 2.4);
  }
  // Mantel with clock, jar, and a framed sketch of the tower.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(30, 268, 191, 14);
  ctx.fillStyle = '#5d4028';
  ctx.fillRect(30, 268, 191, 4);
  ctx.fillStyle = '#2e2a33';
  ctx.fillRect(66, 232, 34, 36);
  ctx.fillStyle = '#f3e7cf';
  ctx.beginPath();
  ctx.arc(83, 250, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2e2a33';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(83, 250);
  ctx.lineTo(83, 242);
  ctx.moveTo(83, 250);
  ctx.lineTo(89, 253);
  ctx.stroke();
  ctx.fillStyle = '#7d94a8';
  ctx.fillRect(118, 240, 16, 28);
  ctx.fillStyle = '#a33b34';
  ctx.fillRect(120, 234, 12, 7);
  ctx.fillStyle = '#3a2c1c';
  ctx.fillRect(152, 228, 44, 40);
  ctx.fillStyle = '#cfe0ee';
  ctx.fillRect(156, 232, 36, 32);
  ctx.fillStyle = '#a33b34';
  ctx.fillRect(170, 240, 8, 20);
  ctx.fillStyle = '#e8e0d0';
  ctx.fillRect(170, 246, 8, 5);
  // Kettle on the hearth.
  ctx.fillStyle = '#232833';
  ctx.beginPath();
  ctx.ellipse(176, 380, 24, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(162, 356, 28, 10);
  ctx.strokeStyle = '#232833';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(196, 374);
  ctx.quadraticCurveTo(208, 366, 204, 356);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(230,240,250,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(204, 352);
  ctx.quadraticCurveTo(200 + Math.sin(t * 2.4) * 3, 340, 206, 330);
  ctx.stroke();
}

function paintTable(ctx, state, t) {
  const f = state.flags;
  // Tabletop and legs.
  ctx.fillStyle = '#5d4028';
  ctx.fillRect(375, 322, 255, 14);
  ctx.fillStyle = '#6e4e30';
  ctx.fillRect(375, 322, 255, 5);
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(392, 336, 14, 80);
  ctx.fillRect(600, 336, 14, 80);
  ctx.fillRect(392, 392, 222, 8);
  // Candle in a brass holder.
  glow(ctx, 404, 292, 52, 'rgba(255,200,110,0.5)', 0.5);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(394, 316, 20, 7);
  ctx.fillStyle = '#f3e7cf';
  ctx.fillRect(400, 296, 8, 21);
  paintFlame(ctx, 404, 297, 9, 16, t, 3);
  // The logbook, open.
  ctx.fillStyle = '#5a2e2e';
  roundRect(ctx, 428, 306, 92, 18, 3);
  ctx.fill();
  ctx.fillStyle = '#f3e7cf';
  ctx.beginPath();
  ctx.moveTo(432, 308);
  ctx.quadraticCurveTo(452, 300, 473, 307);
  ctx.quadraticCurveTo(494, 300, 516, 308);
  ctx.lineTo(516, 322);
  ctx.quadraticCurveTo(494, 315, 473, 321);
  ctx.quadraticCurveTo(452, 315, 432, 322);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,70,50,0.55)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(438, 309 + i * 4);
    ctx.lineTo(468, 308 + i * 4);
    ctx.moveTo(480, 308 + i * 4);
    ctx.lineTo(510, 309 + i * 4);
    ctx.stroke();
  }
  ctx.strokeStyle = '#5a2e2e';
  ctx.beginPath();
  ctx.moveTo(473, 307);
  ctx.lineTo(473, 321);
  ctx.stroke();
  // Herring on a plate, until taken.
  if (!f.tookFish) {
    ctx.fillStyle = '#dfe6ee';
    ctx.beginPath();
    ctx.ellipse(571, 320, 34, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7d94a8';
    ctx.beginPath();
    ctx.moveTo(545, 316);
    ctx.quadraticCurveTo(562, 306, 580, 313);
    ctx.lineTo(594, 306);
    ctx.lineTo(591, 316);
    ctx.lineTo(594, 324);
    ctx.lineTo(580, 319);
    ctx.quadraticCurveTo(562, 325, 545, 316);
    ctx.fill();
    ctx.fillStyle = '#aebfd0';
    ctx.beginPath();
    ctx.ellipse(564, 315, 11, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1c2733';
    ctx.beginPath();
    ctx.arc(551, 314, 1.8, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#dfe6ee';
    ctx.beginPath();
    ctx.ellipse(571, 320, 34, 8, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Mug and a small stack of charts.
  ctx.fillStyle = '#a33b34';
  ctx.fillRect(610, 306, 14, 16);
  ctx.strokeStyle = '#a33b34';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(627, 314, 5, -1.2, 1.2);
  ctx.stroke();
}

function paintWindow(ctx, state, t) {
  const x = 698;
  const y = 112;
  const w = 158;
  const h = 185;
  ctx.fillStyle = '#3a2c1c';
  ctx.fillRect(x - 8, y - 8, w + 16, h + 16);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  vgrad(ctx, x, y, w, h * 0.62, [
    [0, '#22355c'],
    [0.8, '#6a5a6e'],
    [1, '#c9854e'],
  ]);
  vgrad(ctx, x, y + h * 0.62, w, h * 0.38, [
    [0, '#2c4a6e'],
    [1, '#12233a'],
  ]);
  const shipX = x + 24 + state.shipProgress * (w - 40);
  paintShip(ctx, shipX, y + h * 0.6, 0.42, t);
  ctx.strokeStyle = 'rgba(200,220,245,0.35)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 14; i += 1) {
    const rx = x + ((i * 41 + t * 60) % w);
    const ry = y + ((i * 53 + t * 130) % h);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 2, ry + 9);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = '#3a2c1c';
  ctx.lineWidth = 6;
  ctx.strokeRect(x, y, w, h);
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
  // Curtains.
  ctx.fillStyle = 'rgba(163,59,52,0.85)';
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 4);
  ctx.lineTo(x + 26, y - 4);
  ctx.quadraticCurveTo(x + 12, y + h * 0.5, x + 20, y + h + 4);
  ctx.lineTo(x - 4, y + h + 4);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + w + 4, y - 4);
  ctx.lineTo(x + w - 26, y - 4);
  ctx.quadraticCurveTo(x + w - 12, y + h * 0.5, x + w - 20, y + h + 4);
  ctx.lineTo(x + w + 4, y + h + 4);
  ctx.closePath();
  ctx.fill();
}

function paintRugAndCat(ctx, state, t) {
  const f = state.flags;
  // The rug: faded red with a border pattern and fringe.
  ctx.fillStyle = '#8a3a34';
  roundRect(ctx, 325, 442, 320, 62, 8);
  ctx.fill();
  ctx.strokeStyle = '#c9854e';
  ctx.lineWidth = 3;
  roundRect(ctx, 337, 450, 296, 46, 6);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(240,201,121,0.5)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 8; i += 1) {
    const dx = 360 + i * 36;
    ctx.beginPath();
    ctx.moveTo(dx, 462);
    ctx.lineTo(dx + 9, 473);
    ctx.lineTo(dx, 484);
    ctx.lineTo(dx - 9, 473);
    ctx.closePath();
    ctx.stroke();
  }
  ctx.strokeStyle = '#e8d9b8';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 12; i += 1) {
    ctx.beginPath();
    ctx.moveTo(330 + i * 27, 504);
    ctx.lineTo(328 + i * 27, 512);
    ctx.stroke();
  }
  if (f.rugLifted) {
    // A lifted corner, folded back.
    ctx.fillStyle = '#a34a42';
    ctx.beginPath();
    ctx.moveTo(325, 504);
    ctx.lineTo(392, 504);
    ctx.lineTo(325, 462);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#7a2f2a';
    ctx.beginPath();
    ctx.moveTo(325, 504);
    ctx.lineTo(366, 504);
    ctx.lineTo(325, 478);
    ctx.closePath();
    ctx.fill();
  }
  if (f.rugLifted && !f.hasKey) {
    // The brass key, glinting.
    glow(ctx, 520, 472, 26, 'rgba(255,220,140,0.7)', 0.7);
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(508, 472, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(514, 472);
    ctx.lineTo(536, 472);
    ctx.moveTo(530, 472);
    ctx.lineTo(530, 479);
    ctx.moveTo(536, 472);
    ctx.lineTo(536, 480);
    ctx.stroke();
  }
  if (state.cat.scene === 'cottage') {
    if (f.catFed) paintCat(ctx, 262, 482, 1.05, true, t);
    else paintCat(ctx, 472, 466, 1.15, false, t);
  }
}

/** The whole cottage, behind the keeper. */
export function paintCottage(ctx, state, t) {
  // Plaster wall and beams.
  vgrad(ctx, 0, 0, 960, 412, [
    [0, '#7a5a40'],
    [0.6, '#8a6248'],
    [1, '#75543c'],
  ]);
  brushwork(ctx, 0, 0, 960, 412, '#5f4430', 0.16, 90, 31);
  brushwork(ctx, 0, 0, 960, 412, '#a87e58', 0.12, 70, 47);
  ctx.fillStyle = '#3f2b18';
  ctx.fillRect(0, 34, 960, 26);
  ctx.fillStyle = '#54391f';
  ctx.fillRect(0, 34, 960, 6);
  ctx.fillRect(240, 60, 18, 60);
  ctx.fillRect(660, 60, 18, 60);
  // Shelf with jars and a spare lantern, high on the wall.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(250, 150, 180, 10);
  ctx.fillStyle = '#7d94a8';
  ctx.fillRect(268, 122, 20, 28);
  ctx.fillStyle = '#a33b34';
  ctx.fillRect(298, 128, 16, 22);
  ctx.fillStyle = '#232833';
  ctx.fillRect(330, 118, 22, 32);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(336, 126, 10, 14);
  ctx.fillStyle = '#5d7a4a';
  ctx.beginPath();
  ctx.ellipse(392, 138, 20, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  // Floorboards.
  vgrad(ctx, 0, 412, 960, 128, [
    [0, '#5d4028'],
    [1, '#42301e'],
  ]);
  ctx.strokeStyle = 'rgba(30,20,12,0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i += 1) {
    const y = 424 + i * 20;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(960, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(30,20,12,0.3)';
  for (let i = 0; i < 9; i += 1) {
    ctx.beginPath();
    ctx.moveTo(60 + i * 110, 412);
    ctx.lineTo(30 + i * 115, 540);
    ctx.stroke();
  }
  paintFireplace(ctx, t);
  paintTable(ctx, state, t);
  paintWindow(ctx, state, t);
  // Coat hook with a spare oilskin, beside the door.
  ctx.fillStyle = '#3a2c1c';
  ctx.fillRect(664, 210, 10, 10);
  ctx.fillStyle = '#2f7d84';
  ctx.beginPath();
  ctx.moveTo(658, 222);
  ctx.lineTo(680, 222);
  ctx.lineTo(686, 300);
  ctx.lineTo(652, 300);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e9b93c';
  ctx.beginPath();
  ctx.ellipse(669, 214, 14, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  // The door to the cliff path.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(872, 175, 78, 250);
  ctx.fillStyle = '#5d4028';
  ctx.fillRect(878, 181, 66, 238);
  ctx.strokeStyle = 'rgba(30,20,12,0.55)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(878 + i * 16.5, 181);
    ctx.lineTo(878 + i * 16.5, 419);
    ctx.stroke();
  }
  ctx.fillStyle = '#2e2a33';
  ctx.fillRect(878, 240, 66, 8);
  ctx.fillRect(878, 360, 66, 8);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(888, 302, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cfe0ee';
  ctx.fillRect(896, 200, 30, 36);
  ctx.strokeStyle = '#3a2c1c';
  ctx.lineWidth = 3;
  ctx.strokeRect(896, 200, 30, 36);
  paintRugAndCat(ctx, state, t);
  // Firelight wash and vignette.
  glow(ctx, 140, 330, 340, 'rgba(255,160,80,0.35)', 0.4);
  const vg = ctx.createRadialGradient(480, 270, 260, 480, 270, 640);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(10,6,4,0.38)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, 960, 540);
}
