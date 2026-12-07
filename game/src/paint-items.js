// Emberwick Light — the inventory icons: each carried object painted small,
// so the strip at the bottom of the screen reads at a glance in a screenshot.

/** Paint one inventory object into a square icon canvas context. */
export function paintItemIcon(ctx, id, size) {
  const s = size / 48;
  ctx.save();
  ctx.scale(s, s);
  ctx.lineCap = 'round';
  if (id === 'matches') {
    ctx.fillStyle = '#a33b34';
    ctx.fillRect(8, 16, 32, 18);
    ctx.fillStyle = '#e8e0d0';
    ctx.fillRect(11, 19, 26, 8);
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(16, 6, 3, 14);
    ctx.fillRect(24, 4, 3, 16);
    ctx.fillRect(31, 7, 3, 13);
    ctx.fillStyle = '#e8a558';
    ctx.beginPath();
    ctx.arc(25.5, 4, 3.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f7e3c2';
    ctx.font = 'bold 7px Georgia, serif';
    ctx.fillText('STORM', 13, 32);
  } else if (id === 'watch') {
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(24, 6, 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#d9a441';
    ctx.beginPath();
    ctx.arc(24, 27, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f7eedd';
    ctx.beginPath();
    ctx.arc(24, 27, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3a3f4a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(24, 27);
    ctx.lineTo(24, 19);
    ctx.moveTo(24, 27);
    ctx.lineTo(30, 30);
    ctx.stroke();
    ctx.fillStyle = '#3a3f4a';
    ctx.fillRect(23, 16, 2, 3);
    ctx.fillRect(23, 35, 2, 3);
  } else if (id === 'fish') {
    ctx.fillStyle = '#7d94a8';
    ctx.beginPath();
    ctx.moveTo(6, 24);
    ctx.quadraticCurveTo(20, 12, 34, 20);
    ctx.lineTo(43, 13);
    ctx.lineTo(40, 24);
    ctx.lineTo(43, 35);
    ctx.lineTo(34, 28);
    ctx.quadraticCurveTo(20, 36, 6, 24);
    ctx.fill();
    ctx.fillStyle = '#aebfd0';
    ctx.beginPath();
    ctx.ellipse(20, 24, 10, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1c2733';
    ctx.beginPath();
    ctx.arc(12, 22, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(28,39,51,0.6)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(18, 17);
    ctx.quadraticCurveTo(15, 24, 18, 31);
    ctx.stroke();
  } else if (id === 'brassKey') {
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(14, 24, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(21, 24);
    ctx.lineTo(42, 24);
    ctx.stroke();
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(36, 24);
    ctx.lineTo(36, 32);
    ctx.moveTo(42, 24);
    ctx.lineTo(42, 34);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,240,200,0.8)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(22, 22.5);
    ctx.lineTo(40, 22.5);
    ctx.stroke();
  } else if (id === 'rope') {
    ctx.strokeStyle = '#b08a4f';
    ctx.lineWidth = 4.4;
    for (let r = 15; r >= 5; r -= 5) {
      ctx.beginPath();
      ctx.arc(23, 25, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = '#8a683a';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(36, 32);
    ctx.quadraticCurveTo(43, 36, 44, 42);
    ctx.stroke();
  } else if (id === 'oilCan') {
    ctx.fillStyle = '#4a6b7a';
    ctx.fillRect(13, 16, 22, 24);
    ctx.fillStyle = '#38525f';
    ctx.fillRect(13, 16, 22, 5);
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(20, 10, 8, 7);
    ctx.strokeStyle = '#4a6b7a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(35, 22);
    ctx.quadraticCurveTo(43, 20, 43, 12);
    ctx.stroke();
    ctx.fillStyle = '#e8e0d0';
    ctx.fillRect(16, 26, 16, 9);
    ctx.fillStyle = '#38525f';
    ctx.font = 'bold 6.5px Georgia, serif';
    ctx.fillText('OIL', 19, 33);
  }
  ctx.restore();
}
