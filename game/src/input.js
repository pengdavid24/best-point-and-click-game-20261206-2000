// Emberwick Light — mouse and keyboard: pointer position in scene coordinates,
// clicks that walk and use, verb keys, and arrow-key walking. The main loop
// reads `keys` each frame; everything else arrives through handlers.

export const keys = { left: false, right: false, up: false, down: false };

const VERB_KEYS = { 1: 'look', 2: 'take', 3: 'use', 4: 'talk' };

function scenePoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 960,
    y: ((event.clientY - rect.top) / rect.height) * 540,
  };
}

export function attachInput(canvas, handlers) {
  canvas.addEventListener('pointermove', (event) => {
    const p = scenePoint(canvas, event);
    handlers.onHover(p.x, p.y);
  });
  canvas.addEventListener('pointerdown', (event) => {
    const p = scenePoint(canvas, event);
    handlers.onPress(p.x, p.y);
  });
  canvas.addEventListener('pointerleave', () => handlers.onHover(-1, -1));

  window.addEventListener('keydown', (event) => {
    const k = event.key;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') keys.left = true;
    else if (k === 'ArrowRight' || k === 'd' || k === 'D') keys.right = true;
    else if (k === 'ArrowUp' || k === 'w' || k === 'W') keys.up = true;
    else if (k === 'ArrowDown' || k === 's' || k === 'S') keys.down = true;
    else if (k === ' ') {
      event.preventDefault();
      handlers.onAdvance();
    } else if (k === 'Escape') handlers.onEscape();
    else if (VERB_KEYS[k]) handlers.onVerb(VERB_KEYS[k]);
    else if (k === 'h' || k === 'H') handlers.onHelp();
    else if (k === 'm' || k === 'M') handlers.onMute();
    else if (k === 'r' || k === 'R') handlers.onRestart();
  });
  window.addEventListener('keyup', (event) => {
    const k = event.key;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') keys.left = false;
    else if (k === 'ArrowRight' || k === 'd' || k === 'D') keys.right = false;
    else if (k === 'ArrowUp' || k === 'w' || k === 'W') keys.up = false;
    else if (k === 'ArrowDown' || k === 's' || k === 'S') keys.down = false;
  });
}
