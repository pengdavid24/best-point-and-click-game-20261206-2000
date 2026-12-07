// Emberwick Light — scene three: the lamp room. The great Fresnel lens on its
// pedestal, the crank that turns it, Mara's chalkboard order on the wall, and
// the storm — with the Meridian in it — beyond the gallery glass.

import { vgrad, glow, brushwork, roundRect, paintSea, paintShip } from './paint-sky.js';
import { paintCat } from './paint-actors.js';

function paintGalleryWindow(ctx, state, t, x, y, w, h, withShip) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  vgrad(ctx, x, y, w, h * 0.58, [
    [0, '#1d2c4e'],
    [0.8, '#5a5570'],
    [1, '#b07a52'],
  ]);
  paintSea(ctx, x, y + h * 0.58, w, h * 0.42, t);
  if (withShip) {
    const shipX = x + 20 + state.shipProgress * (w - 44);
    paintShip(ctx, shipX, y + h * 0.56, 0.55, t);
  }
  ctx.strokeStyle = 'rgba(200,220,245,0.3)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 12; i += 1) {
    const rx = x + ((i * 47 + t * 70) % w);
    const ry = y + ((i * 59 + t * 150) % h);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 2, ry + 10);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = '#141c2e';
  ctx.lineWidth = 7;
  ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
}

function paintChalkboard(ctx, state) {
  const f = state.flags;
  ctx.fillStyle = '#3a2c1c';
  ctx.fillRect(84, 141, 176, 148);
  ctx.fillStyle = '#24352e';
  ctx.fillRect(92, 149, 160, 132);
  brushwork(ctx, 92, 149, 160, 132, '#31463c', 0.3, 24, 101);
  ctx.fillStyle = '#f3e7cf';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('LAMP ORDER', 116, 172);
  ctx.font = '13.5px Georgia, serif';
  const rows = [
    [f.lampGlassOpen || f.lampFilled, 'glass open'],
    [f.lampFilled, 'oil in'],
    [f.lampLit, 'flame lit'],
    [f.lampGlassClosed, 'glass closed'],
    [f.lampTurning, 'crank turned'],
  ];
  rows.forEach(([done, label], i) => {
    const y = 196 + i * 17;
    ctx.fillStyle = done ? '#ffd98a' : '#cfe0d8';
    ctx.fillText(done ? '\u2713' : '\u00b7', 104, y);
    ctx.fillText(label, 122, y);
    if (done) {
      ctx.strokeStyle = 'rgba(255,217,138,0.5)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(120, y - 4);
      ctx.lineTo(120 + label.length * 7.2, y - 4);
      ctx.stroke();
    }
  });
  ctx.fillStyle = '#e8e0d0';
  ctx.fillRect(228, 272, 14, 4);
}

function paintLamp(ctx, state, t) {
  const f = state.flags;
  const cx = 481;
  // Pedestal and reservoir.
  ctx.fillStyle = '#232c42';
  ctx.fillRect(cx - 62, 352, 124, 74);
  ctx.fillStyle = '#2e3a56';
  ctx.fillRect(cx - 62, 352, 124, 10);
  ctx.fillStyle = '#8a6420';
  ctx.fillRect(cx - 34, 322, 68, 34);
  ctx.fillStyle = '#a87c2e';
  ctx.fillRect(cx - 34, 322, 68, 7);
  if (f.lampFilled) {
    ctx.fillStyle = '#5a4320';
    ctx.fillRect(cx - 28, 334, 56, 16);
  }
  // Wick drawer in the pedestal.
  ctx.fillStyle = '#1a2338';
  ctx.fillRect(438, 388, 88, 38);
  ctx.strokeStyle = '#42558a';
  ctx.lineWidth = 2;
  ctx.strokeRect(438, 388, 88, 38);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(482, 407, 5, 0, Math.PI * 2);
  ctx.fill();
  // The lens: brass rings and concentric Fresnel arcs.
  const lensY = 150;
  const lensH = 168;
  const lensGrad = ctx.createLinearGradient(cx - 70, lensY, cx + 70, lensY);
  if (f.lampLit) {
    lensGrad.addColorStop(0, '#c98a3a');
    lensGrad.addColorStop(0.5, '#ffe9a8');
    lensGrad.addColorStop(1, '#c98a3a');
  } else {
    lensGrad.addColorStop(0, '#3d5a74');
    lensGrad.addColorStop(0.5, '#7d94a8');
    lensGrad.addColorStop(1, '#3d5a74');
  }
  ctx.fillStyle = lensGrad;
  roundRect(ctx, cx - 68, lensY, 136, lensH, 16);
  ctx.fill();
  ctx.strokeStyle = f.lampLit ? 'rgba(160,100,30,0.65)' : 'rgba(30,50,70,0.6)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i += 1) {
    const ry = lensY + 16 + i * 22;
    ctx.beginPath();
    ctx.ellipse(cx, ry, 62 - Math.abs(i - 3) * 5, 8, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = '#8a6420';
  ctx.lineWidth = 4;
  roundRect(ctx, cx - 68, lensY, 136, lensH, 16);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - 68, lensY + lensH / 2);
  ctx.lineTo(cx + 68, lensY + lensH / 2);
  ctx.stroke();
  // Flame at the heart of the lens.
  if (f.lampLit) {
    const flick = 1 + Math.sin(t * 12) * 0.1;
    ctx.save();
    ctx.translate(cx, lensY + lensH - 18);
    ctx.scale(1, flick);
    ctx.fillStyle = 'rgba(247,160,60,0.95)';
    ctx.beginPath();
    ctx.moveTo(-11, 0);
    ctx.quadraticCurveTo(-8, -34, 0, -52);
    ctx.quadraticCurveTo(8, -34, 11, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,230,160,0.98)';
    ctx.beginPath();
    ctx.moveTo(-5.5, 0);
    ctx.quadraticCurveTo(-4, -20, 0, -32);
    ctx.quadraticCurveTo(4, -20, 5.5, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    glow(ctx, cx, lensY + lensH / 2, 230, 'rgba(255,205,120,0.6)', 0.55);
  }
  // Glass door: swung open, or closed over the lens.
  if (f.lampGlassOpen) {
    ctx.save();
    ctx.translate(cx - 68, lensY);
    ctx.transform(0.32, 0.06, 0, 1, 0, 0);
    ctx.fillStyle = 'rgba(180,215,240,0.22)';
    ctx.fillRect(-52, 0, 52, lensH);
    ctx.strokeStyle = '#8a6420';
    ctx.lineWidth = 3;
    ctx.strokeRect(-52, 0, 52, lensH);
    ctx.restore();
  } else if (f.lampLit) {
    ctx.fillStyle = 'rgba(255,240,200,0.10)';
    roundRect(ctx, cx - 68, lensY, 136, lensH, 16);
    ctx.fill();
  }
  // Cap and vent.
  ctx.fillStyle = '#232c42';
  ctx.beginPath();
  ctx.moveTo(cx - 56, lensY);
  ctx.lineTo(cx, lensY - 30);
  ctx.lineTo(cx + 56, lensY);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(cx - 6, lensY - 44, 12, 16);
}

function paintCrank(ctx, state, t) {
  const f = state.flags;
  const cx = 624;
  const cy = 345;
  ctx.fillStyle = '#232c42';
  ctx.fillRect(cx - 10, cy + 30, 20, 60);
  ctx.fillRect(cx - 26, cy + 86, 52, 10);
  const ang = f.lampTurning ? t * 1.1 : 0.6;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(ang);
  ctx.strokeStyle = '#8a6420';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(0, 0, 36, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 5;
  for (let i = 0; i < 4; i += 1) {
    const a = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 36, Math.sin(a) * 36);
    ctx.stroke();
  }
  ctx.fillStyle = '#5d4028';
  ctx.beginPath();
  ctx.arc(36, 0, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(cx, cy, 8, 0, Math.PI * 2);
  ctx.fill();
  // Drive chain to the lamp pedestal.
  ctx.strokeStyle = 'rgba(120,130,150,0.7)';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(cx - 30, cy + 20);
  ctx.lineTo(545, 380);
  ctx.stroke();
  ctx.setLineDash([]);
}

/** The whole lamp room, behind the keeper. */
export function paintLampRoom(ctx, state, t) {
  const f = state.flags;
  // Curved iron wall.
  vgrad(ctx, 0, 0, 960, 430, [
    [0, '#2c3852'],
    [0.7, '#37466a'],
    [1, '#2a3550'],
  ]);
  brushwork(ctx, 0, 0, 960, 430, '#232c42', 0.2, 70, 111);
  ctx.strokeStyle = 'rgba(16,22,38,0.5)';
  ctx.lineWidth = 2;
  for (let x = 120; x < 960; x += 120) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.quadraticCurveTo(x + 14, 215, x, 430);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(217,164,65,0.5)';
  for (let x = 120; x < 960; x += 120) {
    for (let y = 40; y < 420; y += 60) {
      ctx.beginPath();
      ctx.arc(x + 4, y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  paintGalleryWindow(ctx, state, t, 698, 105, 205, 200, true);
  paintGalleryWindow(ctx, state, t, 560, 105, 120, 150, false);
  paintChalkboard(ctx, state);
  // Stairs door.
  ctx.fillStyle = '#232c42';
  ctx.fillRect(38, 315, 78, 150);
  ctx.strokeStyle = '#141c2e';
  ctx.lineWidth = 3;
  ctx.strokeRect(38, 315, 78, 150);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(62, 332, 30, 40);
  ctx.strokeRect(62, 332, 30, 40);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(104, 395, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cfe0ee';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.fillText('DOWN', 58, 452);
  // Iron plate floor.
  vgrad(ctx, 0, 430, 960, 110, [
    [0, '#2e3a56'],
    [1, '#1d2740'],
  ]);
  ctx.strokeStyle = 'rgba(16,22,38,0.6)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= 960; x += 120) {
    ctx.beginPath();
    ctx.moveTo(x, 430);
    ctx.lineTo(x - 20, 540);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, 478);
  ctx.lineTo(960, 478);
  ctx.stroke();
  if (f.lampTurning) {
    // The beam, sweeping through the gallery glass.
    const sweep = Math.sin(t * 0.55);
    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.moveTo(481, 232);
    ctx.lineTo(960, 150 + sweep * 90);
    ctx.lineTo(960, 250 + sweep * 90);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 0.32;
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.moveTo(481, 232);
    ctx.lineTo(960, 178 + sweep * 90);
    ctx.lineTo(960, 222 + sweep * 90);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 0.16;
    ctx.beginPath();
    ctx.moveTo(481, 232);
    ctx.lineTo(0, 300 - sweep * 70);
    ctx.lineTo(0, 380 - sweep * 70);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  paintLamp(ctx, state, t);
  paintCrank(ctx, state, t);
  if (state.cat.scene === 'lamp') paintCat(ctx, 758, 302, 0.95, false, t);
  if (!f.lampLit) {
    // Lantern light pools around Mara in the dark room.
    glow(ctx, state.keeper.x, state.keeper.y - 60, 190, 'rgba(255,205,120,0.4)', 0.4);
  } else {
    glow(ctx, 481, 260, 420, 'rgba(255,205,120,0.3)', 0.35);
  }
}
