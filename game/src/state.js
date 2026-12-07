// Emberwick Light — game state: what Mara carries, what the evening remembers,
// and the hint ladder her pocket watch reads from. Pure data and small helpers,
// no DOM, so the puzzle chain can be exercised outside the browser.

export const ITEMS = {
  matches: {
    name: 'matches',
    label: 'box of matches',
    look: 'A tin of storm matches. They will light in a gale, the box says. Tonight may test that.',
  },
  watch: {
    name: 'watch',
    label: 'pocket watch',
    look: 'Grandfather\u2019s watch. It ticks louder when the ship gets close. Or when I need a hint.',
  },
  fish: {
    name: 'fish',
    label: 'pickled herring',
    look: 'Tonight\u2019s supper: one pickled herring. Somebody in this cottage loves these more than I do.',
  },
  brassKey: {
    name: 'brassKey',
    label: 'brass key',
    look: 'The shed key, heavy and warm from under the rug. Stamped with a tiny anchor.',
  },
  rope: {
    name: 'rope',
    label: 'coil of rope',
    look: 'Good manila rope, tarred against the weather. Long enough to mend a handrail, or worse.',
  },
  oilCan: {
    name: 'oilCan',
    label: 'can of lamp oil',
    look: 'A full can of lamp oil. Sloshes promisingly. The lamp drinks about a can a night.',
  },
};

export function createState() {
  return {
    scene: 'cottage',
    keeper: { x: 430, y: 452, tx: 430, ty: 452, dir: 1, walking: false, phase: 0 },
    cat: { scene: 'cottage', spot: 'rug', mood: 'proud' },
    inventory: ['matches', 'watch'],
    selectedItem: null,
    verb: null,
    flags: {
      readLogbook: 0,
      tookFish: false,
      catFed: false,
      rugLifted: false,
      hasKey: false,
      triedShed: false,
      shedOpen: false,
      tookRope: false,
      ropeTied: false,
      tookOil: false,
      lampGlassOpen: false,
      lampFilled: false,
      lampLit: false,
      lampGlassClosed: false,
      lampTurning: false,
      gullWatched: false,
      talkedCat: 0,
      hintsUsed: 0,
      won: false,
    },
    startedAt: Date.now(),
    shipProgress: 0.12,
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function addItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}

/** How close the Meridian is, in keeper's language, from the watch and the window. */
export function shipReport(state) {
  const p = state.shipProgress;
  if (p < 0.35) return 'a far light on the horizon';
  if (p < 0.6) return 'halfway in, pitching hard';
  if (p < 0.85) return 'close enough to hear her bell';
  return 'nearly on the rocks';
}

/**
 * The next sensible step, phrased as Mara thinking aloud. The watch speaks this
 * when examined, so hints come from the story, not from a menu.
 */
export function nextHint(state) {
  const f = state.flags;
  if (f.won) return 'The light is turning. Nothing left but tea.';
  if (!f.readLogbook) return 'Start with the logbook on the table. Last night\u2019s keeper — me — wrote down where everything lives.';
  if (!f.tookFish && !f.catFed) return 'Biscuit is sitting on the rug like he owns it. The herring on the table might move him.';
  if (f.tookFish && !f.catFed) return 'Give the herring to Biscuit. He trades fair: supper for whatever he is sitting on.';
  if (f.catFed && !f.rugLifted) return 'Biscuit moved. Now — what was under that rug?';
  if (f.rugLifted && !f.hasKey) return 'Take the brass key from under the rug.';
  if (f.hasKey && !f.tookRope) return 'Out to the cliff path. The handrail by the gap has looked rotten all week — take the rope off the fence.';
  if (f.tookRope && !f.ropeTied) return 'Tie the rope across the gap in the path, where the rail gave way.';
  if (!f.shedOpen) return 'The shed on the cliff path holds the lamp oil. The brass key should fit its padlock.';
  if (f.shedOpen && !f.tookOil) return 'Take the can of lamp oil from the shed.';
  if (!f.lampGlassOpen && !f.lampLit) return 'Up to the lamp room. Open the lamp\u2019s glass first — the chalkboard there lists the order.';
  if (f.lampGlassOpen && !f.lampFilled) return 'Fill the lamp from the oil can while the glass stands open.';
  if (f.lampFilled && !f.lampLit) return 'Strike a storm match and light the wick.';
  if (f.lampLit && !f.lampGlassClosed) return 'Close the glass over the flame before the draught takes it.';
  if (f.lampGlassClosed && !f.lampTurning) return 'Turn the crank. A still light is just a candle; a turning one is a warning.';
  return 'Keep the light turning and watch the Meridian swing wide.';
}
