// Emberwick Light — boot and the main loop: walking, hovering, acting, scene
// changes, and painting the frame (scene, hotspot glows, keeper). The story
// logic lives in puzzles.js; this file only moves Mara and the clock.

import { createState, ITEMS } from './state.js';
import { SCENES, visibleHotspots, hotspotAt, clampWalk, scaleAt } from './scenes.js';
import { OPENING, catVerdict } from './dialogue.js';
import { actOnHotspot, answerCat, examineItem, useItemAlone, enterScene } from './puzzles.js';
import { paintCottage } from './paint-cottage.js';
import { paintCliff } from './paint-cliff.js';
import { paintLampRoom } from './paint-lamp.js';
import { paintKeeper } from './paint-actors.js';
import { roundRect } from './paint-sky.js';
import { playSfx, playStep, setMuted, isMuted, wakeAudio } from './audio.js';
import { initUI, showLines, advanceDialogue, renderInventory, setSentence, setVerbUI, showHotspotLabel, hideHotspotLabel, setSceneName, toggleHelp, helpOpen, showEnding, hideEnding, fadeTo } from './ui.js';
import { attachInput, keys } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');

let state = createState();
let hovered = null;
let forcedHoverId = null;
let pending = null;
let transitioning = false;
let stepTick = 0;
let elapsed = 0;

const ENTRIES = {
  'cottage>cliff': { x: 132, y: 460 },
  'cliff>cottage': { x: 872, y: 460 },
  'cliff>lamp': { x: 132, y: 464 },
  'lamp>cliff': { x: 848, y: 462 },
};

function verbWord(verb) {
  return verb.charAt(0).toUpperCase() + verb.slice(1);
}

function sentenceFor(hotspot) {
  if (state.selectedItem) return `Use ${ITEMS[state.selectedItem].label} with ${hotspot.name}`;
  const verb = state.verb || hotspot.verb;
  if (verb === 'talk') return `Talk to ${hotspot.name}`;
  return `${verbWord(verb)} ${hotspot.name}`;
}

function refreshSentence() {
  const active = forcedHoverId
    ? visibleHotspots(state).find((x) => x.id === forcedHoverId) || hovered
    : hovered;
  if (active) setSentence(sentenceFor(active));
  else if (state.selectedItem) setSentence(`Use ${ITEMS[state.selectedItem].label} with\u2026`);
  else if (state.verb) setSentence(`${verbWord(state.verb)}\u2026`);
  else setSentence('Walk to\u2026');
}

function refreshHoverLabel() {
  const h = forcedHoverId
    ? visibleHotspots(state).find((x) => x.id === forcedHoverId) || hovered
    : hovered;
  if (!h) {
    hideHotspotLabel();
    return;
  }
  const cx = ((h.x + h.w / 2) / 960) * 100;
  const cy = (h.y / 540) * 100;
  showHotspotLabel(sentenceFor(h), cx, Math.max(4, cy));
}

function walkTo(x, y) {
  const target = clampWalk(state, x, y);
  state.keeper.tx = target.x;
  state.keeper.ty = target.y;
}

function applyResult(result) {
  if (result.sfx) playSfx(result.sfx);
  renderInventory(state, onItemClick);
  refreshHoverLabel();
  refreshSentence();
  const finish = () => {
    if (result.won) {
      const minutes = Math.max(1, Math.round((Date.now() - state.startedAt) / 60000));
      const hints = state.flags.hintsUsed;
      showEnding(
        `The evening took ${minutes} minute${minutes === 1 ? '' : 's'} of storm${hints ? `, and ${hints} look${hints === 1 ? '' : 's'} at the watch` : ', without once consulting the watch'}.`,
        catVerdict(state),
      );
    }
  };
  if (result.goto) {
    transitionTo(result.goto, () => {
      showLines(result.lines, { onDone: finish });
    });
    return;
  }
  showLines(result.lines, {
    choices: result.choices || null,
    onChoice: (action) => applyResult(answerCat(state, action)),
    onDone: finish,
  });
}

function transitionTo(sceneId, after) {
  if (transitioning) return;
  transitioning = true;
  fadeTo(1);
  const from = state.scene;
  setTimeout(() => {
    enterScene(state, sceneId);
    const entry = ENTRIES[`${from}>${sceneId}`] || SCENES[sceneId].entry;
    state.keeper.x = entry.x;
    state.keeper.y = entry.y;
    state.keeper.tx = entry.x;
    state.keeper.ty = entry.y;
    state.keeper.dir = entry.x < 480 ? 1 : -1;
    pending = null;
    hovered = null;
    setSceneName(SCENES[sceneId].title);
    renderInventory(state, onItemClick);
    refreshSentence();
    fadeTo(0);
    transitioning = false;
    if (after) after();
  }, 300);
}

function runPending() {
  const action = pending;
  pending = null;
  const result = actOnHotspot(state, action.hotspot, action.verb, action.item);
  // An object put to work goes back in the pocket: after using the matches to
  // light the lamp, the next plain click on the lamp closes its glass instead
  // of offering the matches again.
  if (action.item) state.selectedItem = null;
  applyResult(result);
}

function onPress(x, y) {
  wakeAudio();
  if (transitioning || helpOpen()) return;
  forcedHoverId = null;
  const hotspot = hotspotAt(state, x, y);
  if (hotspot) {
    const verb = state.selectedItem ? 'use' : state.verb || hotspot.verb;
    pending = { hotspot, verb, item: state.selectedItem };
    walkTo(hotspot.walkTo.x, hotspot.walkTo.y);
    const dx = state.keeper.tx - state.keeper.x;
    if (Math.abs(dx) > 4) state.keeper.dir = dx > 0 ? 1 : -1;
    playSfx('click');
  } else {
    pending = null;
    walkTo(x, y);
  }
  refreshSentence();
}

function onHover(x, y) {
  if (x < 0) {
    hovered = null;
  } else {
    hovered = hotspotAt(state, x, y);
  }
  canvas.style.cursor = hovered ? 'pointer' : 'default';
  refreshHoverLabel();
  refreshSentence();
}

function onVerb(verb) {
  wakeAudio();
  state.verb = state.verb === verb ? null : verb;
  if (state.verb) state.selectedItem = null;
  setVerbUI(state.verb);
  renderInventory(state, onItemClick);
  playSfx('click');
  refreshHoverLabel();
  refreshSentence();
}

function onItemClick(id) {
  wakeAudio();
  if (state.verb === 'look') {
    applyResult(examineItem(state, id));
    return;
  }
  if (state.selectedItem === id) {
    applyResult(useItemAlone(state, id));
    return;
  }
  state.selectedItem = id;
  state.verb = null;
  setVerbUI(null);
  renderInventory(state, onItemClick);
  playSfx('click');
  refreshHoverLabel();
  refreshSentence();
}

function onEscape() {
  state.selectedItem = null;
  state.verb = null;
  pending = null;
  setVerbUI(null);
  renderInventory(state, onItemClick);
  refreshHoverLabel();
  refreshSentence();
}

function onRestart() {
  state = createState();
  pending = null;
  hovered = null;
  forcedHoverId = null;
  hideEnding();
  toggleHelp(false);
  setVerbUI(null);
  setSceneName(SCENES.cottage.title);
  renderInventory(state, onItemClick);
  refreshSentence();
  showLines(OPENING, {});
  playSfx('click');
}

function onMute() {
  setMuted(!isMuted());
  document.getElementById('btn-mute').textContent = isMuted() ? 'Sound: off' : 'Sound: on';
}

function update(dt) {
  elapsed += dt;
  if (!state.flags.won) state.shipProgress = Math.min(0.97, state.shipProgress + dt / 520);
  else state.shipProgress = Math.min(0.99, state.shipProgress + dt / 900);

  const keeper = state.keeper;
  // Arrow-key walking overrides the click target.
  let kx = 0;
  let ky = 0;
  if (keys.left) kx -= 1;
  if (keys.right) kx += 1;
  if (keys.up) ky -= 1;
  if (keys.down) ky += 1;
  if (kx !== 0 || ky !== 0) {
    pending = null;
    walkTo(keeper.x + kx * 60, keeper.y + ky * 26);
  }

  const dx = keeper.tx - keeper.x;
  const dy = keeper.ty - keeper.y;
  const dist = Math.hypot(dx, dy);
  keeper.walking = dist > 4;
  if (keeper.walking) {
    const speed = 205;
    const step = Math.min(dist, speed * dt);
    keeper.x += (dx / dist) * step;
    keeper.y += (dy / dist) * step;
    if (Math.abs(dx) > 3) keeper.dir = dx > 0 ? 1 : -1;
    keeper.phase += dt * 1.6;
    stepTick += dt;
    if (stepTick > 0.34) {
      stepTick = 0;
      playStep();
    }
  } else if (pending) {
    runPending();
  }
}

function paintHotspotGlows(t) {
  const list = visibleHotspots(state);
  const active = forcedHoverId ? list.find((h) => h.id === forcedHoverId) : hovered;
  list.forEach((h, i) => {
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h;
    const pulse = 0.5 + Math.sin(t * 2.6 + i * 1.3) * 0.5;
    ctx.save();
    ctx.globalAlpha = 0.35 + pulse * 0.3;
    ctx.fillStyle = '#f0c979';
    ctx.beginPath();
    ctx.arc(cx, cy - 4, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.18 + pulse * 0.14;
    ctx.strokeStyle = '#f0c979';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(cx, cy - 4, 10 + pulse * 4, 4.5 + pulse * 1.6, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  });
  if (active) {
    ctx.save();
    ctx.strokeStyle = 'rgba(240,201,121,0.95)';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = 'rgba(240,201,121,0.10)';
    roundRect(ctx, active.x - 3, active.y - 3, active.w + 6, active.h + 6, 10);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

function paint() {
  const t = elapsed;
  if (state.scene === 'cottage') paintCottage(ctx, state, t);
  else if (state.scene === 'cliff') paintCliff(ctx, state, t);
  else paintLampRoom(ctx, state, t);
  paintHotspotGlows(t);
  const keeper = state.keeper;
  paintKeeper(ctx, keeper.x, keeper.y, scaleAt(state, keeper.y), keeper.dir, keeper.phase, keeper.walking, state.scene !== 'cottage', t);
}

let lastTime = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  update(dt);
  paint();
  requestAnimationFrame(frame);
}

initUI({
  onVerb,
  onMute,
  onRestart,
});
attachInput(canvas, {
  onHover,
  onPress,
  onAdvance: () => advanceDialogue(),
  onEscape,
  onVerb,
  onHelp: () => toggleHelp(!helpOpen()),
  onMute,
  onRestart,
});

setSceneName(SCENES.cottage.title);
renderInventory(state, onItemClick);
refreshSentence();

const shotName = new URLSearchParams(window.location.search).get('shot');
if (shotName) {
  const staged = stageShot(shotName, state);
  forcedHoverId = staged.hoverId;
  setSceneName(SCENES[state.scene].title);
  renderInventory(state, onItemClick);
  refreshHoverLabel();
  refreshSentence();
  showLines(staged.lines, { instant: true });
  if (staged.ending) {
    showEnding(
      'The evening took 6 minutes of storm, and 1 look at the watch.',
      catVerdict(state),
    );
  }
  elapsed = 3.2;
} else {
  showLines(OPENING, {});
}

requestAnimationFrame(frame);
