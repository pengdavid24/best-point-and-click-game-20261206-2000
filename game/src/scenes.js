// Emberwick Light — the three scenes and everything in them a player can point at.
// Coordinates are in the 960x540 scene space the painters draw in. Each hotspot
// knows its label, where Mara walks to use it, and the verb a plain click means.

export const SCENE_W = 960;
export const SCENE_H = 540;

function hs(id, name, x, y, w, h, walkX, walkY, verb, extra) {
  return Object.assign({ id, name, x, y, w, h, walkTo: { x: walkX, y: walkY }, verb }, extra || {});
}

export const SCENES = {
  cottage: {
    title: 'The keeper\u2019s cottage',
    walk: { minX: 70, maxX: 915, minY: 420, maxY: 505 },
    entry: { x: 430, y: 455 },
    hotspots: [
      hs('fireplace', 'fireplace', 38, 185, 175, 225, 245, 462, 'look'),
      hs('kettle', 'kettle', 148, 340, 58, 55, 245, 462, 'look'),
      hs('table', 'table', 375, 320, 255, 95, 500, 462, 'look'),
      hs('logbook', 'logbook', 428, 278, 92, 48, 475, 462, 'look'),
      hs('fish', 'pickled herring', 538, 292, 66, 42, 565, 462, 'take', {
        visible: (s) => !s.flags.tookFish,
      }),
      hs('rug', 'rug', 325, 442, 320, 62, 480, 470, 'look'),
      hs('cat', 'Biscuit the cat', 428, 392, 88, 66, 500, 468, 'talk', {
        visible: (s) => s.cat.scene === 'cottage',
      }),
      hs('window', 'window', 698, 112, 158, 185, 770, 458, 'look'),
      hs('door', 'door to the cliff path', 872, 175, 78, 250, 905, 458, 'use', { exit: 'cliff' }),
    ],
  },
  cliff: {
    title: 'The cliff path',
    walk: { minX: 55, maxX: 920, minY: 425, maxY: 505 },
    entry: { x: 130, y: 460 },
    hotspots: [
      hs('ship', 'the Meridian', 240, 222, 500, 98, 520, 455, 'look'),
      hs('cottageDoor', 'cottage door', 42, 245, 92, 185, 105, 458, 'use', { exit: 'cottage' }),
      hs('shed', 'shed', 198, 232, 168, 192, 285, 462, 'use'),
      hs('oilCan', 'can of lamp oil', 262, 360, 50, 56, 285, 462, 'take', {
        visible: (s) => s.flags.shedOpen && !s.flags.tookOil,
      }),
      hs('flowerpot', 'flowerpot', 362, 392, 42, 42, 385, 462, 'look'),
      hs('rope', 'coil of rope', 442, 326, 60, 58, 470, 462, 'take', {
        visible: (s) => !s.flags.tookRope,
      }),
      hs('gull', 'gull', 572, 296, 64, 62, 600, 460, 'look'),
      hs('gap', 'broken handrail', 638, 352, 100, 98, 612, 462, 'look'),
      hs('catCliff', 'Biscuit the cat', 128, 398, 78, 60, 170, 462, 'talk', {
        visible: (s) => s.cat.scene === 'cliff',
      }),
      hs('lighthouseDoor', 'lighthouse door', 828, 295, 66, 140, 858, 460, 'use', { exit: 'lamp' }),
      hs('lighthouse', 'the lighthouse', 788, 60, 150, 240, 858, 460, 'look'),
    ],
  },
  lamp: {
    title: 'The lamp room',
    walk: { minX: 70, maxX: 905, minY: 428, maxY: 505 },
    entry: { x: 130, y: 462 },
    hotspots: [
      hs('stairs', 'stairs down', 38, 315, 78, 150, 95, 460, 'use', { exit: 'cliff' }),
      hs('chalkboard', 'chalkboard', 88, 145, 168, 140, 190, 460, 'look'),
      hs('lamp', 'the lamp', 392, 118, 178, 268, 480, 472, 'use'),
      hs('drawer', 'wick drawer', 438, 388, 88, 38, 480, 472, 'look'),
      hs('crank', 'crank', 582, 295, 84, 100, 605, 468, 'use'),
      hs('gallery', 'gallery window', 698, 105, 205, 200, 795, 460, 'look'),
      hs('catLamp', 'Biscuit the cat', 718, 242, 82, 62, 770, 462, 'talk', {
        visible: (s) => s.cat.scene === 'lamp',
      }),
    ],
  },
};

/** Hotspots of a scene that exist right now (some appear as the story moves). */
export function visibleHotspots(state) {
  return SCENES[state.scene].hotspots.filter((h) => !h.visible || h.visible(state));
}

/** The topmost visible hotspot under a point, or null. Later entries sit on top. */
export function hotspotAt(state, x, y) {
  const list = visibleHotspots(state);
  for (let i = list.length - 1; i >= 0; i -= 1) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

/** Keep a walking target inside the scene's floor — and on Mara's side of the gap. */
export function clampWalk(state, x, y) {
  const w = SCENES[state.scene].walk;
  let maxX = w.maxX;
  if (state.scene === 'cliff' && !state.flags.ropeTied) maxX = Math.min(maxX, 632);
  return {
    x: Math.max(w.minX, Math.min(maxX, x)),
    y: Math.max(w.minY, Math.min(w.maxY, y)),
  };
}

/** Depth scale for a figure standing at floor height y: nearer reads larger. */
export function scaleAt(state, y) {
  const w = SCENES[state.scene].walk;
  const t = (y - w.minY) / Math.max(1, w.maxY - w.minY);
  return 0.78 + t * 0.34;
}
