// Emberwick Light — the two figures who carry the story: Mara the keeper in her
// yellow sou'wester and teal oilskin, and Biscuit the orange cat. Both are drawn
// to read by silhouette, with a walking swing for Mara and a tail-flick for Biscuit.

import { glow } from './paint-sky.js';

/**
 * Mara, drawn standing on (x, y) — y is her boot line. `phase` advances while she
 * walks; `dir` is 1 (facing right) or -1. Outdoors she carries her lantern.
 */
export function paintKeeper(ctx, x, y, scale, dir, phase, walking, lantern, t) {
  const bob = walking ? Math.abs(Math.sin(phase * 6)) * 3 : Math.sin(t * 1.4) * 0.7;
  const swing = walking ? Math.sin(phase * 6) : 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * dir, scale);
  // Shadow.
  ctx.fillStyle = 'rgba(8,10,18,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.translate(0, -bob);
  // Boots and legs.
  ctx.fillStyle = '#2e2a33';
  ctx.fillRect(-11 + swing * 7, -34, 9, 30);
  ctx.fillRect(3 - swing * 7, -34, 9, 30);
  ctx.fillStyle = '#191521';
  ctx.fillRect(-13 + swing * 7, -6, 13, 6);
  ctx.fillRect(2 - swing * 7, -6, 13, 6);
  // Oilskin coat: a teal trapezoid with a belt and a storm flap.
  const coatGrad = ctx.createLinearGradient(0, -96, 0, -30);
  coatGrad.addColorStop(0, '#2f7d84');
  coatGrad.addColorStop(1, '#1d545e');
  ctx.fillStyle = coatGrad;
  ctx.beginPath();
  ctx.moveTo(-17, -96);
  ctx.lineTo(17, -96);
  ctx.lineTo(21, -32);
  ctx.lineTo(-21, -32);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(-17, -96, 6, 62);
  ctx.fillStyle = '#143a42';
  ctx.fillRect(-19, -58, 38, 5);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(-3, -58, 6, 5);
  // Arms: the far arm swings, the near arm holds the lantern out when outdoors.
  ctx.strokeStyle = '#25636c';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-14, -90);
  ctx.lineTo(-20 - swing * 5, -58);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(14, -90);
  ctx.lineTo(lantern ? 26 : 20 + swing * 5, lantern ? -64 : -58);
  ctx.stroke();
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath();
  ctx.arc(lantern ? 27 : 20 + swing * 5, lantern ? -62 : -56, 4.5, 0, Math.PI * 2);
  ctx.fill();
  if (lantern) {
    ctx.strokeStyle = '#3a3f4a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(27, -62);
    ctx.lineTo(30, -54);
    ctx.stroke();
    ctx.fillStyle = '#232833';
    ctx.fillRect(23, -54, 14, 18);
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(26, -50, 8, 10);
    glow(ctx, 30, -45, 44, 'rgba(255,205,120,0.55)', 0.55);
  }
  // Red scarf, face, sou'wester.
  ctx.fillStyle = '#b23a2e';
  ctx.fillRect(-11, -104, 22, 9);
  ctx.fillRect(4, -96, 6, 12 + Math.sin(t * 3) * 1.5);
  ctx.fillStyle = '#eec39e';
  ctx.beginPath();
  ctx.arc(0, -110, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5a3a26';
  ctx.beginPath();
  ctx.arc(-4, -104, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#eec39e';
  ctx.beginPath();
  ctx.arc(1, -111, 9.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#22202c';
  ctx.beginPath();
  ctx.arc(5, -111, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e9b93c';
  ctx.beginPath();
  ctx.ellipse(0, -119, 17, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -119, 10.5, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-10.5, -124, 21, 6);
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillRect(-9, -123, 5, 4);
  ctx.restore();
}

/**
 * Biscuit, sitting proud at (x, y) — y is his base line. `loaf` tucks his paws
 * away for the hearth; otherwise he sits upright like a small orange official.
 */
export function paintCat(ctx, x, y, scale, loaf, t) {
  const tail = Math.sin(t * 2.2) * 6;
  const blink = (t % 3.7) < 0.12;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(8,10,18,0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 30, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Tail, curled round with a flicking tip.
  ctx.strokeStyle = '#d97e2b';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(18, -6);
  ctx.quadraticCurveTo(34, -4, 30 + tail * 0.4, -16 - Math.abs(tail));
  ctx.stroke();
  ctx.strokeStyle = '#b95f1c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(28, -8);
  ctx.lineTo(31, -12);
  ctx.stroke();
  // Body.
  const bodyGrad = ctx.createLinearGradient(0, -46, 0, 0);
  bodyGrad.addColorStop(0, '#ef9a3d');
  bodyGrad.addColorStop(1, '#d97e2b');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  if (loaf) {
    ctx.ellipse(0, -14, 30, 16, 0, 0, Math.PI * 2);
  } else {
    ctx.moveTo(-20, 0);
    ctx.quadraticCurveTo(-24, -34, -10, -42);
    ctx.lineTo(12, -42);
    ctx.quadraticCurveTo(24, -30, 20, 0);
    ctx.closePath();
  }
  ctx.fill();
  // Stripes.
  ctx.strokeStyle = 'rgba(160,80,20,0.55)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(-14 + i * 3, -30 + i * 8);
    ctx.lineTo(-4 + i * 3, -28 + i * 8);
    ctx.stroke();
  }
  // Chest and paws.
  ctx.fillStyle = '#f7e3c2';
  ctx.beginPath();
  ctx.ellipse(2, -18, 8, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  if (!loaf) {
    ctx.fillStyle = '#ef9a3d';
    ctx.fillRect(-10, -8, 7, 8);
    ctx.fillRect(4, -8, 7, 8);
  }
  // Head, ears, face.
  const hy = loaf ? -30 : -48;
  ctx.fillStyle = '#ef9a3d';
  ctx.beginPath();
  ctx.moveTo(-12, hy - 6);
  ctx.lineTo(-13, hy - 18);
  ctx.lineTo(-4, hy - 10);
  ctx.closePath();
  ctx.moveTo(12, hy - 6);
  ctx.lineTo(13, hy - 18);
  ctx.lineTo(4, hy - 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f2b8a0';
  ctx.beginPath();
  ctx.moveTo(-11, hy - 8);
  ctx.lineTo(-11.5, hy - 15);
  ctx.lineTo(-6, hy - 10);
  ctx.closePath();
  ctx.moveTo(11, hy - 8);
  ctx.lineTo(11.5, hy - 15);
  ctx.lineTo(6, hy - 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f5a84b';
  ctx.beginPath();
  ctx.arc(0, hy, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f7e3c2';
  ctx.beginPath();
  ctx.ellipse(0, hy + 6, 7, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a4a20';
  ctx.lineWidth = 1.6;
  if (blink) {
    ctx.beginPath();
    ctx.moveTo(-8, hy - 1);
    ctx.lineTo(-3, hy - 1);
    ctx.moveTo(3, hy - 1);
    ctx.lineTo(8, hy - 1);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#2e5d3a';
    ctx.beginPath();
    ctx.arc(-5.5, hy - 1, 2.2, 0, Math.PI * 2);
    ctx.arc(5.5, hy - 1, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#c25e4e';
  ctx.beginPath();
  ctx.moveTo(-2, hy + 4);
  ctx.lineTo(2, hy + 4);
  ctx.lineTo(0, hy + 7);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-13, hy + 5);
  ctx.lineTo(-6, hy + 6);
  ctx.moveTo(13, hy + 5);
  ctx.lineTo(6, hy + 6);
  ctx.stroke();
  ctx.restore();
}
