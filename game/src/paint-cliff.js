// Emberwick Light — scene two: the cliff path in the rain. Cottage behind,
// shed and fence along the way, the gap where the handrail rotted, the dark
// tower ahead, and the Meridian coming in over a rough sea.

import { vgrad, glow, brushwork, paintStormSky, paintSea, paintRain, paintShip, paintLighthouseTower } from './paint-sky.js';
import { paintCat } from './paint-actors.js';

function paintCottageOutside(ctx, t) {
  ctx.fillStyle = '#6e5a4c';
  ctx.fillRect(0, 258, 172, 186);
  brushwork(ctx, 0, 258, 172, 186, '#57463a', 0.22, 30, 61);
  ctx.fillStyle = '#33405e';
  ctx.beginPath();
  ctx.moveTo(-8, 262);
  ctx.lineTo(86, 214);
  ctx.lineTo(180, 262);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(128, 218, 20, 34);
  ctx.strokeStyle = 'rgba(220,228,240,0.4)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(138, 214);
  ctx.quadraticCurveTo(146 + Math.sin(t * 1.8) * 5, 196, 156, 184);
  ctx.stroke();
  // Lit window.
  glow(ctx, 140, 322, 60, 'rgba(255,190,100,0.5)', 0.5);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(122, 300, 36, 44);
  ctx.strokeStyle = '#3a2c1c';
  ctx.lineWidth = 4;
  ctx.strokeRect(122, 300, 36, 44);
  ctx.beginPath();
  ctx.moveTo(140, 300);
  ctx.lineTo(140, 344);
  ctx.stroke();
  // Door.
  ctx.fillStyle = '#5d4028';
  ctx.fillRect(42, 292, 64, 152);
  ctx.strokeStyle = 'rgba(30,20,12,0.55)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(42 + i * 16, 292);
    ctx.lineTo(42 + i * 16, 444);
    ctx.stroke();
  }
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(96, 372, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2c1c';
  ctx.fillRect(34, 284, 80, 10);
}

function paintShed(ctx, state) {
  const f = state.flags;
  ctx.fillStyle = '#4e5a52';
  ctx.fillRect(198, 262, 168, 162);
  brushwork(ctx, 198, 262, 168, 162, '#3a463e', 0.25, 34, 71);
  ctx.strokeStyle = 'rgba(20,28,22,0.4)';
  ctx.lineWidth = 1.6;
  for (let x = 218; x < 366; x += 22) {
    ctx.beginPath();
    ctx.moveTo(x, 262);
    ctx.lineTo(x, 424);
    ctx.stroke();
  }
  ctx.fillStyle = '#2c3644';
  ctx.beginPath();
  ctx.moveTo(188, 264);
  ctx.lineTo(282, 230);
  ctx.lineTo(376, 264);
  ctx.closePath();
  ctx.fill();
  if (f.shedOpen) {
    // Open doorway: dark inside, shelves, and the oil can waiting.
    ctx.fillStyle = '#141a16';
    ctx.fillRect(255, 300, 60, 124);
    ctx.fillStyle = '#3a2c1c';
    ctx.fillRect(258, 330, 54, 5);
    ctx.fillStyle = '#7d94a8';
    ctx.fillRect(264, 314, 12, 16);
    ctx.fillStyle = '#a33b34';
    ctx.fillRect(284, 316, 10, 14);
    if (!f.tookOil) {
      ctx.fillStyle = '#4a6b7a';
      ctx.fillRect(272, 374, 30, 42);
      ctx.fillStyle = '#38525f';
      ctx.fillRect(272, 374, 30, 7);
      ctx.fillStyle = '#d9a441';
      ctx.fillRect(282, 364, 10, 11);
      ctx.strokeStyle = '#4a6b7a';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(302, 384);
      ctx.quadraticCurveTo(312, 382, 312, 372);
      ctx.stroke();
      ctx.fillStyle = '#e8e0d0';
      ctx.fillRect(276, 390, 22, 12);
      ctx.fillStyle = '#38525f';
      ctx.font = 'bold 8px Georgia, serif';
      ctx.fillText('OIL', 281, 399);
    }
    // The door, swung wide.
    ctx.fillStyle = '#42544a';
    ctx.beginPath();
    ctx.moveTo(255, 300);
    ctx.lineTo(224, 312);
    ctx.lineTo(224, 424);
    ctx.lineTo(255, 424);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = '#42544a';
    ctx.fillRect(255, 300, 60, 124);
    ctx.strokeStyle = 'rgba(20,28,22,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(275, 300);
    ctx.lineTo(275, 424);
    ctx.moveTo(295, 300);
    ctx.lineTo(295, 424);
    ctx.stroke();
    ctx.fillStyle = '#2e2a33';
    ctx.fillRect(255, 352, 60, 7);
    // Padlock.
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(276, 362, 18, 16);
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(285, 362, 6, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#3a2c1c';
    ctx.beginPath();
    ctx.arc(285, 370, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintFenceAndRope(ctx, state) {
  ctx.fillStyle = '#4a3b2a';
  for (let i = 0; i < 4; i += 1) ctx.fillRect(402 + i * 52, 344, 9, 74);
  ctx.fillRect(396, 356, 168, 8);
  ctx.fillRect(396, 382, 168, 8);
  if (!state.flags.tookRope) {
    ctx.strokeStyle = '#b08a4f';
    ctx.lineWidth = 6;
    for (let r = 20; r >= 7; r -= 6.5) {
      ctx.beginPath();
      ctx.arc(472, 356, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = '#8a683a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(488, 370);
    ctx.quadraticCurveTo(498, 384, 494, 398);
    ctx.stroke();
  }
}

function paintGull(ctx, t) {
  ctx.fillStyle = '#4a3b2a';
  ctx.fillRect(598, 344, 11, 92);
  ctx.fillRect(588, 344, 31, 7);
  const turn = Math.sin(t * 0.7) > 0.4 ? 1 : -1;
  ctx.save();
  ctx.translate(604, 330);
  ctx.fillStyle = '#e8ecf2';
  ctx.beginPath();
  ctx.ellipse(0, 0, 22, 11, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c8d2de';
  ctx.beginPath();
  ctx.ellipse(-3, -3, 16, 7, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8ecf2';
  ctx.beginPath();
  ctx.arc(16 * turn, -10, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a558';
  ctx.beginPath();
  ctx.moveTo(22 * turn, -10);
  ctx.lineTo(31 * turn, -8);
  ctx.lineTo(22 * turn, -6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#22202c';
  ctx.beginPath();
  ctx.arc(18 * turn, -11, 1.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8a558';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-3, 10);
  ctx.lineTo(-3, 15);
  ctx.moveTo(4, 10);
  ctx.lineTo(4, 15);
  ctx.stroke();
  ctx.restore();
}

function paintGap(ctx, state, t) {
  const f = state.flags;
  // The chasm: dark rock falling to foam.
  ctx.fillStyle = '#1a2436';
  ctx.beginPath();
  ctx.moveTo(638, 408);
  ctx.lineTo(738, 408);
  ctx.lineTo(720, 500);
  ctx.lineTo(656, 500);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(235,245,255,0.55)';
  for (let i = 0; i < 5; i += 1) {
    const fx = 656 + i * 16 + Math.sin(t * 2 + i * 2) * 3;
    ctx.fillRect(fx, 486 + (i % 2) * 6, 10, 2.4);
  }
  // Broken rail stubs.
  ctx.fillStyle = '#4a3b2a';
  ctx.fillRect(626, 362, 10, 62);
  ctx.fillRect(736, 362, 10, 62);
  ctx.save();
  ctx.translate(636, 368);
  ctx.rotate(0.5);
  ctx.fillRect(0, 0, 34, 7);
  ctx.restore();
  ctx.save();
  ctx.translate(736, 368);
  ctx.rotate(-0.42);
  ctx.fillRect(-32, 0, 32, 7);
  ctx.restore();
  if (f.ropeTied) {
    // Plank walkway and the rope handrail, humming in the wind.
    ctx.fillStyle = '#5d4028';
    ctx.fillRect(636, 414, 104, 9);
    ctx.fillStyle = '#6e4e30';
    ctx.fillRect(636, 414, 104, 3);
    ctx.strokeStyle = '#b08a4f';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(631, 366);
    ctx.quadraticCurveTo(688, 386 + Math.sin(t * 2.6) * 1.6, 741, 366);
    ctx.stroke();
    ctx.strokeStyle = '#8a683a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(631, 372);
    ctx.quadraticCurveTo(688, 392, 741, 372);
    ctx.stroke();
  }
}

/** The whole cliff path, behind the keeper. */
export function paintCliff(ctx, state, t) {
  const f = state.flags;
  paintStormSky(ctx, 960, 252, t);
  paintSea(ctx, 0, 252, 960, 120, t);
  const shipX = 170 + state.shipProgress * 520;
  paintShip(ctx, shipX, 292, 1.15, t);
  // Headland and path.
  ctx.fillStyle = '#3c4a3e';
  ctx.beginPath();
  ctx.moveTo(0, 372);
  ctx.lineTo(960, 372);
  ctx.lineTo(960, 540);
  ctx.lineTo(0, 540);
  ctx.closePath();
  ctx.fill();
  vgrad(ctx, 0, 372, 960, 168, [
    [0, 'rgba(90,110,80,0.55)'],
    [1, 'rgba(24,34,26,0.55)'],
  ]);
  brushwork(ctx, 0, 380, 960, 160, '#5a6e50', 0.18, 80, 83);
  // Rocks at the sea edge.
  ctx.fillStyle = '#2c3644';
  for (let i = 0; i < 7; i += 1) {
    const rx = 60 + i * 140;
    ctx.beginPath();
    ctx.moveTo(rx, 378);
    ctx.lineTo(rx + 26, 360);
    ctx.lineTo(rx + 54, 378);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(235,245,255,0.4)';
  for (let i = 0; i < 7; i += 1) ctx.fillRect(66 + i * 140, 372, 40, 2.4);
  // Gravel path.
  ctx.fillStyle = '#6e6250';
  ctx.beginPath();
  ctx.moveTo(0, 428);
  ctx.lineTo(960, 428);
  ctx.lineTo(960, 492);
  ctx.lineTo(0, 492);
  ctx.closePath();
  ctx.fill();
  brushwork(ctx, 0, 428, 960, 64, '#8a7a5e', 0.2, 70, 91);
  // Puddles catching the dusk.
  ctx.fillStyle = 'rgba(150,180,220,0.35)';
  ctx.beginPath();
  ctx.ellipse(300, 478, 52, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(560, 486, 66, 8, 0, 0, Math.PI * 2);
  ctx.ellipse(830, 476, 44, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  paintCottageOutside(ctx, t);
  paintShed(ctx, state);
  // Flowerpot with the brave geranium.
  ctx.fillStyle = '#a3552e';
  ctx.beginPath();
  ctx.moveTo(368, 412);
  ctx.lineTo(398, 412);
  ctx.lineTo(393, 434);
  ctx.lineTo(373, 434);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(366, 406, 34, 7);
  ctx.fillStyle = '#4a7a3e';
  ctx.beginPath();
  ctx.ellipse(383, 402, 15, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d94f4f';
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.arc(374 + i * 6, 398 + (i % 2) * 4, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  paintFenceAndRope(ctx, state);
  paintGull(ctx, t);
  paintGap(ctx, state, t);
  paintLighthouseTower(ctx, 863, 444, 352, t, f.lampTurning);
  // Tower door.
  ctx.fillStyle = '#33405e';
  ctx.fillRect(840, 356, 46, 88);
  ctx.strokeStyle = '#1a2338';
  ctx.lineWidth = 3;
  ctx.strokeRect(840, 356, 46, 88);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(878, 402, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(856, 368, 14, 18);
  ctx.strokeRect(856, 368, 14, 18);
  if (state.cat.scene === 'cliff') paintCat(ctx, 168, 458, 0.95, false, t);
  paintRain(ctx, 960, 540, t, 0.5);
}
