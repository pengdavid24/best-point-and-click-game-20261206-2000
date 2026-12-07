// Emberwick Light — screenshot staging behind ?shot=cover|cliff|lamp|end.
// Each shot plays the real story forward to an honest moment (flags set the way
// play sets them), places Mara, holds a hover label open, and speaks the line
// that moment earns — so a screenshot is the game itself, mid-evening.

import { OPENING, ENDING_LINES } from './dialogue.js';
import { enterScene } from './puzzles.js';

function place(state, x, y, dir) {
  state.keeper.x = x;
  state.keeper.y = y;
  state.keeper.tx = x;
  state.keeper.ty = y;
  state.keeper.dir = dir;
}

function playToShed(state) {
  const f = state.flags;
  f.readLogbook = 3;
  f.tookFish = true;
  f.catFed = true;
  f.rugLifted = true;
  f.hasKey = true;
  f.tookRope = true;
  state.inventory = ['matches', 'watch', 'brassKey', 'rope'];
  state.selectedItem = 'brassKey';
  state.shipProgress = 0.58;
}

function playToLampLit(state) {
  playToShed(state);
  const f = state.flags;
  f.shedOpen = true;
  f.ropeTied = true;
  f.tookOil = true;
  f.lampGlassOpen = false;
  f.lampFilled = true;
  f.lampLit = true;
  f.lampGlassClosed = true;
  f.lampTurning = true;
  f.won = true;
  state.inventory = ['matches', 'watch', 'brassKey'];
  state.selectedItem = null;
  state.shipProgress = 0.72;
}

/**
 * Stage the named screenshot on a fresh state. Returns the hotspot to hold
 * hovered, the dialogue to show, and whether the ending panel is up.
 */
export function stageShot(name, state) {
  if (name === 'cliff') {
    playToShed(state);
    enterScene(state, 'cliff');
    place(state, 238, 464, 1);
    return {
      hoverId: 'shed',
      lines: [{ who: 'Mara', text: 'Locked tight. Good thing a certain cat was guarding the key.' }],
      ending: false,
    };
  }
  if (name === 'lamp') {
    playToLampLit(state);
    enterScene(state, 'lamp');
    place(state, 556, 472, 1);
    return {
      hoverId: 'crank',
      lines: [ENDING_LINES[0]],
      ending: false,
    };
  }
  if (name === 'end') {
    playToLampLit(state);
    enterScene(state, 'lamp');
    place(state, 556, 472, 1);
    return {
      hoverId: 'gallery',
      lines: [ENDING_LINES[1]],
      ending: true,
    };
  }
  // cover: the cottage at the start of the evening.
  place(state, 362, 462, 1);
  state.shipProgress = 0.2;
  return {
    hoverId: 'cat',
    lines: [OPENING[0]],
    ending: false,
  };
}
