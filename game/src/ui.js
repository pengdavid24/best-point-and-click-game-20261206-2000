// Emberwick Light — the page around the painting: dialogue panel with a
// typewriter, verb buttons, the sentence line, and the inventory strip of
// painted slots. All DOM; the scene itself stays on canvas.

import { ITEMS } from './state.js';
import { paintItemIcon } from './paint-items.js';

const SPEAKER_COLORS = {
  Mara: '#f0c979',
  Biscuit: '#ffab5e',
  Gull: '#cfe0ee',
};

let els = null;
let dlg = { lines: [], index: 0, typing: false, choices: null, onChoice: null, onDone: null, instant: false };
// The typewriter interval lives outside `dlg`: showLines replaces the whole
// dialogue object, and a timer stored on it would be orphaned — still writing
// the old line over the new one. One module-level timer, always cleared first.
let typeTimer = null;

function stopTyping() {
  if (typeTimer !== null) {
    clearInterval(typeTimer);
    typeTimer = null;
  }
}

export function initUI(handlers) {
  els = {
    speaker: document.getElementById('dlg-speaker'),
    text: document.getElementById('dlg-text'),
    choices: document.getElementById('dlg-choices'),
    dialogue: document.getElementById('dialogue'),
    sentence: document.getElementById('sentence'),
    inventory: document.getElementById('inventory'),
    label: document.getElementById('hotspot-label'),
    sceneName: document.getElementById('scene-name'),
    status: document.getElementById('status'),
    help: document.getElementById('help-overlay'),
    ending: document.getElementById('ending-overlay'),
    endingStats: document.getElementById('ending-stats'),
    endingCat: document.getElementById('ending-cat'),
    fade: document.getElementById('fade'),
  };
  els.dialogue.addEventListener('click', () => advanceDialogue());
  document.querySelectorAll('#verbs button').forEach((btn) => {
    btn.addEventListener('click', () => handlers.onVerb(btn.dataset.verb));
  });
  document.getElementById('btn-help').addEventListener('click', () => toggleHelp(true));
  document.getElementById('btn-help-close').addEventListener('click', () => toggleHelp(false));
  document.getElementById('btn-mute').addEventListener('click', () => handlers.onMute());
  document.getElementById('btn-restart').addEventListener('click', () => handlers.onRestart());
  document.getElementById('btn-again').addEventListener('click', () => handlers.onRestart());
}

function renderLine() {
  const line = dlg.lines[dlg.index];
  if (!line) return;
  els.speaker.textContent = line.who;
  els.speaker.style.color = SPEAKER_COLORS[line.who] || '#f0c979';
  els.choices.innerHTML = '';
  stopTyping();
  if (dlg.instant) {
    els.text.textContent = line.text;
    dlg.typing = false;
    maybeShowChoices();
    return;
  }
  dlg.typing = true;
  let shown = 0;
  els.text.textContent = '';
  const mine = setInterval(() => {
    shown += 2;
    els.text.textContent = line.text.slice(0, shown);
    if (shown >= line.text.length) {
      clearInterval(mine);
      if (typeTimer === mine) typeTimer = null;
      dlg.typing = false;
      maybeShowChoices();
    }
  }, 14);
  typeTimer = mine;
}

function maybeShowChoices() {
  if (dlg.index !== dlg.lines.length - 1 || !dlg.choices) return;
  els.choices.innerHTML = '';
  for (const choice of dlg.choices) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = choice.label;
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const cb = dlg.onChoice;
      dlg.choices = null;
      els.choices.innerHTML = '';
      if (cb) cb(choice.action);
    });
    els.choices.appendChild(btn);
  }
}

/** Speak a queue of lines, then offer choices or finish. */
export function showLines(lines, options) {
  const opts = options || {};
  stopTyping();
  dlg = {
    lines,
    index: 0,
    typing: false,
    choices: opts.choices || null,
    onChoice: opts.onChoice || null,
    onDone: opts.onDone || null,
    instant: !!opts.instant,
  };
  renderLine();
  const last = lines[lines.length - 1];
  if (last) els.status.textContent = `${last.who}: ${last.text}`;
}

/** Click/Space: finish the line, move to the next, or close the conversation. */
export function advanceDialogue() {
  if (dlg.typing) {
    stopTyping();
    dlg.typing = false;
    els.text.textContent = dlg.lines[dlg.index].text;
    maybeShowChoices();
    return;
  }
  if (dlg.choices && dlg.index === dlg.lines.length - 1 && els.choices.children.length > 0) return;
  if (dlg.index < dlg.lines.length - 1) {
    dlg.index += 1;
    renderLine();
    return;
  }
  const done = dlg.onDone;
  dlg.onDone = null;
  if (done) done();
}

export function dialogueBusy() {
  return dlg.typing || (dlg.choices && els.choices.children.length > 0);
}

/** Rebuild the inventory strip: painted icons, names, selection ring. */
export function renderInventory(state, onItemClick) {
  els.inventory.innerHTML = '';
  for (const id of state.inventory) {
    const slot = document.createElement('button');
    slot.type = 'button';
    slot.className = 'inv-slot' + (state.selectedItem === id ? ' selected' : '');
    slot.title = ITEMS[id].label;
    const icon = document.createElement('canvas');
    icon.width = 48;
    icon.height = 48;
    paintItemIcon(icon.getContext('2d'), id, 48);
    const name = document.createElement('div');
    name.className = 'inv-name';
    name.textContent = ITEMS[id].label;
    slot.appendChild(icon);
    slot.appendChild(name);
    slot.addEventListener('click', () => onItemClick(id));
    els.inventory.appendChild(slot);
  }
  for (let i = state.inventory.length; i < 6; i += 1) {
    const empty = document.createElement('div');
    empty.className = 'inv-empty';
    empty.textContent = '\u00b7';
    els.inventory.appendChild(empty);
  }
}

export function setSentence(text) {
  els.sentence.textContent = text;
}

export function setVerbUI(verb) {
  document.querySelectorAll('#verbs button').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.verb === verb);
  });
}

/** The floating label over a hovered hotspot, positioned in scene percentages. */
export function showHotspotLabel(text, xPct, yPct) {
  els.label.textContent = text;
  els.label.style.left = `${xPct}%`;
  els.label.style.top = `${yPct}%`;
  els.label.hidden = false;
}

export function hideHotspotLabel() {
  els.label.hidden = true;
}

export function setSceneName(title) {
  els.sceneName.textContent = title;
}

export function toggleHelp(show) {
  els.help.hidden = !show;
}

export function helpOpen() {
  return !els.help.hidden;
}

export function showEnding(statsText, catText) {
  els.endingStats.textContent = statsText;
  els.endingCat.textContent = catText;
  els.ending.hidden = false;
}

export function hideEnding() {
  els.ending.hidden = true;
}

export function fadeTo(opacity) {
  els.fade.style.opacity = String(opacity);
}
