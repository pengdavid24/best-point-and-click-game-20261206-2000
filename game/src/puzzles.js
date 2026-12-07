// Emberwick Light — the puzzle chain: every hotspot action, item use, and the
// lamp-lighting sequence. Pure state-in, result-out (lines to speak, a sound to
// play, a scene to enter), so the whole evening can be walked in a test harness.
// The chain follows the story: herring moves the cat, the cat guards the key,
// the key opens the shed, the rope mends the path, the oil and matches light
// the lamp, and the crank turns it into a warning.

import { ITEMS, addItem, removeItem, hasItem, shipReport, nextHint } from './state.js';
import { LOGBOOK_PAGES, catTalk, catReply, ENDING_LINES } from './dialogue.js';

function say(who, text) {
  return { who, text };
}
function result(lines, extra) {
  return Object.assign({ lines: Array.isArray(lines) ? lines : [lines] }, extra || {});
}
function mara(text, extra) {
  return result([say('Mara', text)], extra);
}

/** Side effects of stepping into a scene: entry spot, and Biscuit following once fed. */
export function enterScene(state, sceneId) {
  state.scene = sceneId;
  if (state.flags.catFed) {
    state.cat.scene = sceneId;
    state.cat.spot = sceneId === 'lamp' ? 'sill' : sceneId === 'cliff' ? 'doorstep' : 'fireplace';
  }
}

/** Looking at a carried object; the watch answers with the ship and a hint. */
export function examineItem(state, itemId) {
  if (itemId === 'watch') {
    state.flags.hintsUsed += 1;
    return result([
      say('Mara', `The Meridian is ${shipReport(state)}. And my next job is clear enough: ${nextHint(state)}`),
    ], { sfx: 'tick' });
  }
  return mara(ITEMS[itemId].look);
}

/** Using a carried object on its own, with nothing targeted. */
export function useItemAlone(state, itemId) {
  switch (itemId) {
    case 'watch':
      return examineItem(state, itemId);
    case 'matches':
      return mara('Save the storm matches for the lamp wick. The fire is lit, and I am not lighting anything else by accident.');
    case 'fish':
      return mara('I could eat the herring myself. Or I could trade it to a cat who is sitting on something. The cat, I think.');
    case 'brassKey':
      return mara('The shed padlock, out on the cliff path. That is this key\u2019s whole purpose tonight.');
    case 'rope':
      return mara('For the broken handrail at the gap in the path. Tie it fast, then cross like I mean it.');
    case 'oilCan':
      return mara('Straight into the lamp\u2019s reservoir, once its glass stands open. In that order.');
    default:
      return mara('Not on its own.');
  }
}

/** Biscuit answers a dialogue choice; the talk choices come back for more questions. */
export function answerCat(state, action) {
  const lines = catReply(state, action);
  if (action === 'cat-end') return result(lines, { sfx: 'meow' });
  const talk = catTalk(state);
  return result(lines, { choices: talk.choices, sfx: 'meow' });
}

function feedCat(state) {
  state.flags.catFed = true;
  removeItem(state, 'fish');
  state.cat.spot = 'fireplace';
  return result([
    say('Mara', 'One pickled herring, Biscuit. Fair trade for the rug?'),
    say('Biscuit', 'Mrrrow! (He takes the herring to the hearth with enormous dignity, and the rug is suddenly, pointedly, unoccupied.)'),
  ], { sfx: 'meow' });
}

function cottageAction(state, id, verb, item) {
  const f = state.flags;
  switch (id) {
    case 'fireplace':
      if (item === 'matches') return mara('The fire is already lit. One flame at a time tonight.');
      if (verb === 'use') return result([
        say('Mara', 'A poke for the fire. It settles, sparks, and minds its manners.'),
        ...(f.catFed ? [say('Biscuit', 'Purr. (He is toasting his herring. Do not judge him.)')] : []),
      ], { sfx: 'click' });
      return mara('Peat and driftwood, burning low and steady. The cottage smells of salt and woodsmoke.');
    case 'kettle':
      if (verb === 'use') return mara(f.won ? 'Kettle on. Tea, at last, with the light turning overhead.' : 'Kettle\u2019s full and waiting. Tea when the light turns — that is the rule I just made.');
      return mara('The kettle, blackened by a hundred evenings. It sings a little before it boils.');
    case 'table':
      return mara(f.tookFish
        ? 'The table: logbook, candle, and an empty herring plate. Supper has been reassigned.'
        : 'The table: my logbook, a candle, and tonight\u2019s herring on a plate. One of these is bait.');
    case 'logbook': {
      const page = LOGBOOK_PAGES[f.readLogbook % LOGBOOK_PAGES.length];
      f.readLogbook += 1;
      return result([
        say('Mara', `Last night\u2019s handwriting, mine: \u201C${page}\u201D`),
      ], { sfx: 'page' });
    }
    case 'fish':
      if (verb === 'look') return mara('One pickled herring, gleaming. Biscuit has been pretending not to look at it for an hour.');
      f.tookFish = true;
      addItem(state, 'fish');
      return result([say('Mara', 'Herring acquired. Somewhere, a cat\u2019s ears just turned toward me.')], { sfx: 'pickup' });
    case 'rug':
      if (!f.catFed) {
        if (verb === 'look') return mara('The good rug, faded red. Biscuit sits in the exact middle of it, and the middle is where the lump is.');
        return result([
          say('Mara', 'Biscuit. Budge.'),
          say('Biscuit', 'Mrrp. (He does not budge. Kings do not budge; they are negotiated with.)'),
        ], { sfx: 'meow' });
      }
      if (!f.rugLifted) {
        f.rugLifted = true;
        return result([say('Mara', 'Under the rug — a brass key, warm as toast. The shed key. Biscuit, you old safe.')], { sfx: 'pickup' });
      }
      if (!f.hasKey) {
        f.hasKey = true;
        addItem(state, 'brassKey');
        return result([say('Mara', 'Brass key in pocket. The shed on the cliff path is next.')], { sfx: 'pickup' });
      }
      return mara('Just rug now. The treasure has been claimed.');
    case 'cat':
      if (item === 'fish' || (verb === 'use' && hasItem(state, 'fish'))) return feedCat(state);
      if (verb === 'look') return mara(f.catFed
        ? 'Biscuit, herring-fed and hearth-warmed. He will follow me now, out of pure professional interest.'
        : 'Biscuit, orange as a buoy, sitting on the rug like it owes him money. He is sitting on something. He always is.');
      if (verb === 'take') return result([
        say('Biscuit', 'Mrrp. (Fourteen pounds of cat declines to be taken.)'),
      ], { sfx: 'meow' });
      f.talkedCat += 1;
      return result(catTalk(state).lines, { choices: catTalk(state).choices, sfx: 'meow' });
    case 'window':
      return mara(`Rain needling the glass. Out there the Meridian is ${shipReport(state)} — and Emberwick Light is dark. Not for long.`);
    case 'door':
      return result([say('Mara', 'Coat on, collar up. Out into the weather.')], { goto: 'cliff', sfx: 'door' });
    default:
      return mara('Nothing doing.');
  }
}

function cliffAction(state, id, verb, item) {
  const f = state.flags;
  switch (id) {
    case 'ship':
      return mara(`The Meridian, ${shipReport(state)}. Her lamp swings with every wave. She is trusting mine to be lit.`);
    case 'cottageDoor':
      return result([say('Mara', 'Back inside, out of the rain for a breath.')], { goto: 'cottage', sfx: 'door' });
    case 'shed': {
      if (f.shedOpen) return mara('The shed stands open: oil cans, spare wicks, and the smell of tar. Everything a lamp could want.');
      if (item === 'brassKey' || hasItem(state, 'brassKey')) {
        f.shedOpen = true;
        return result([
          say('Mara', 'The brass key turns with a clunk like a harbour bell. Shed open.'),
          ...(f.triedShed ? [say('Mara', 'See, padlock? We could have done this the easy way.')] : []),
        ], { sfx: 'unlock' });
      }
      f.triedShed = true;
      return result([
        say('Mara', 'Padlocked. I rattle it once, for form\u2019s sake. The key is somewhere warm and cat-guarded, if my logbook tells the truth.'),
      ], { sfx: 'rattle' });
    }
    case 'oilCan':
      if (verb === 'look') return mara('A full can of lamp oil, stencilled EMBERWICK. The lamp\u2019s supper.');
      f.tookOil = true;
      addItem(state, 'oilCan');
      return result([say('Mara', 'Oil can in hand. Heavy, sloshing, exactly what the lamp is thirsty for.')], { sfx: 'pickup' });
    case 'flowerpot':
      return mara('A flowerpot with one brave geranium and a snail in residence. No key under it — whatever the storybooks say, I keep mine under the rug.');
    case 'rope':
      if (verb === 'look') return mara('A coil of tarred rope on the fence, kept for exactly the sort of evening this is turning into.');
      f.tookRope = true;
      addItem(state, 'rope');
      return result([say('Mara', 'Rope over my shoulder. The gap in the path is about to get a handrail again.')], { sfx: 'pickup' });
    case 'gull': {
      if (verb === 'talk') {
        return result([
          say('Mara', 'Evening. Seen anything?'),
          say('Gull', 'Kreee! (It has seen everything. It declines to file a report.)'),
        ], { sfx: 'gull' });
      }
      const again = f.gullWatched;
      f.gullWatched = true;
      return mara(again
        ? 'The gull again. It remembers being stared at, and stares back with interest. We are even.'
        : 'A herring gull on the post, riding out the storm like it pays rent here. It watches me the way Biscuit does. Everyone supervises the keeper.');
    }
    case 'gap': {
      if (f.ropeTied) return mara('My rope handrail, tied fast across the gap. It hums a little in the wind. It will hold.');
      if (item === 'rope' || (verb === 'use' && hasItem(state, 'rope'))) {
        f.ropeTied = true;
        removeItem(state, 'rope');
        return result([
          say('Mara', 'Rope round the post, twice round the rail stub, knot like Grandfather taught me. There — a handrail again.'),
        ], { sfx: 'knot' });
      }
      if (verb === 'look') return mara('The path drops away here where the rail rotted through. One slip in this rain and the sea collects a keeper. It wants a rope across it.');
      return mara('I am not jumping that. Not in boots, not in this wind. The gap wants a rope handrail first.');
    }
    case 'lighthouse':
      return mara(f.lampTurning
        ? 'Emberwick Light, turning and sweeping the storm. My tower. My light. Working.'
        : 'Emberwick Light, dark at the top. The lamp room is up there, waiting for oil, flame, and me.');
    case 'lighthouseDoor':
      if (!f.ropeTied) return mara('The lighthouse door is past the gap. First the rope handrail, then the tower.');
      return result([say('Mara', 'Up the tower steps, oil can in hand, storm at my back.')], { goto: 'lamp', sfx: 'door' });
    case 'catCliff':
      if (verb === 'look') return mara('Biscuit on the cottage doorstep, out of the worst of the rain, supervising the path. He follows where the evening goes.');
      f.talkedCat += 1;
      return result(catTalk(state).lines, { choices: catTalk(state).choices, sfx: 'meow' });
    default:
      return mara('Nothing doing.');
  }
}

function lampAction(state, id, verb, item) {
  const f = state.flags;
  switch (id) {
    case 'stairs':
      return result([say('Mara', 'Down the tower steps, hand on the rail, rain drumming the glass.')], { goto: 'cliff', sfx: 'door' });
    case 'chalkboard': {
      const step = (done, label) => `${done ? '\u2713' : '\u00b7'} ${label}`;
      return mara(`My own chalk, in capitals: ${step(f.lampGlassOpen || f.lampFilled, 'GLASS OPEN')}  ${step(f.lampFilled, 'OIL IN')}  ${step(f.lampLit, 'FLAME LIT')}  ${step(f.lampGlassClosed, 'GLASS CLOSED')}  ${step(f.lampTurning, 'CRANK TURNED')}. In that order, Mara.`);
    }
    case 'drawer':
      return mara('Spare wicks, trimmed and ready, and a stub of chalk. The wick in the lamp is fresh — I changed it at dusk, before the storm had opinions.');
    case 'gallery':
      return mara(f.lampTurning
        ? `Through the gallery glass: my beam sweeping out, and the Meridian ${shipReport(state)}, swinging wide and safe.`
        : `Through the gallery glass: rain, black water, and the Meridian ${shipReport(state)}. She needs this lamp lit.`);
    case 'catLamp':
      if (verb === 'look') return mara('Biscuit on the gallery sill, tail curled round his paws, watching the sea like a second keeper.');
      f.talkedCat += 1;
      return result(catTalk(state).lines, { choices: catTalk(state).choices, sfx: 'meow' });
    case 'lamp': {
      if (verb === 'look') {
        if (f.lampTurning) return mara('The lamp, lit and turning, throwing its beam across the storm in great slow sweeps.');
        if (f.lampLit) return mara('The lamp burns behind its glass, steady and bright — but still. A still light is a candle. It wants the crank.');
        if (f.lampFilled) return mara('The lamp stands full of oil, glass open, wick dark. It wants a flame.');
        if (f.lampGlassOpen) return mara('The lamp\u2019s glass stands open on an empty reservoir. It wants oil before anything else.');
        return mara('The great lamp: brass, glass, and a Fresnel lens like a frozen wave. Dark, cold, and waiting. Glass first.');
      }
      if (item === 'oilCan') {
        if (!f.lampGlassOpen) return mara('The glass is shut. Oil first requires glass open — chalkboard order, Mara.');
        if (f.lampFilled) return mara('The reservoir is full. More oil would just flood the wick.');
        f.lampFilled = true;
        removeItem(state, 'oilCan');
        return result([say('Mara', 'Oil glugs into the reservoir, dark and sweet-smelling. The wick drinks. Now it wants a flame.')], { sfx: 'pour' });
      }
      if (item === 'matches') {
        if (!f.lampFilled) return mara('A dry wick and a storm match make smoke, not light. Oil first.');
        if (f.lampLit) return mara('Already lit. Save the matches; the night is young and the storm is not done.');
        f.lampLit = true;
        return result([
          say('Mara', 'Strike — hiss — and the wick catches, blooming into a tall, steady flame. There she burns.'),
          say('Biscuit', 'Mrrrow. (He approves of the warm glass already.)'),
        ], { sfx: 'match' });
      }
      if (item) return mara(`The ${ITEMS[item].label} has no business at the lamp. Oil, flame, glass, crank — that is the whole recipe.`);
      // Plain Use walks the chalkboard order one step at a time.
      if (!f.lampGlassOpen && !f.lampLit) {
        f.lampGlassOpen = true;
        return result([say('Mara', 'The lamp\u2019s glass swings open on its brass hinge. Reservoir\u2019s empty. Oil next.')], { sfx: 'click' });
      }
      if (f.lampGlassOpen && !f.lampFilled) return mara('Glass open, reservoir empty. The oil can goes here — if I had it. The shed, Mara. The shed.');
      if (f.lampFilled && !f.lampLit) return mara('Full of oil and ready. A storm match, held steady, is what this wick is waiting for.');
      if (f.lampLit && !f.lampGlassClosed) {
        f.lampGlassClosed = true;
        f.lampGlassOpen = false;
        return result([say('Mara', 'Glass closed over the flame. It steadies, brightens, and stops arguing with the draught. Now the crank.')], { sfx: 'click' });
      }
      return mara('The lamp burns behind closed glass, bright and still. The crank will make it a warning.');
    }
    case 'crank': {
      if (f.lampTurning) return mara('The crank turns smooth and slow, and the beam sweeps the storm. My work is done; the light does the rest.');
      if (f.lampGlassClosed && f.lampLit) {
        f.lampTurning = true;
        f.won = true;
        return result(ENDING_LINES, { sfx: 'win', won: true });
      }
      if (f.lampLit) return mara('Not yet — turning with the glass open would fan the flame out. Close the glass, then crank.');
      return mara('The crank turns the lamp on its clockwork. Turning a dark lamp helps nobody. Light first, then turn.');
    }
    default:
      return mara('Nothing doing.');
  }
}

/**
 * One player action on a hotspot. `verb` is the chosen verb (or the hotspot's
 * default), `item` the inventory object in hand, if any. Returns lines to
 * speak plus optional choices, sfx, goto scene, and the win flag.
 */
export function actOnHotspot(state, hotspot, verb, item) {
  const v = verb || hotspot.verb;
  if (item && hotspot.id !== 'lamp' && hotspot.id !== 'cat' && hotspot.id !== 'shed' && hotspot.id !== 'gap') {
    if (item === 'watch') return examineItem(state, item);
    return mara(`The ${ITEMS[item].label} on the ${hotspot.name}? No. The evening has a shape, and that is not it.`);
  }
  if (state.scene === 'cottage') return cottageAction(state, hotspot.id, v, item);
  if (state.scene === 'cliff') return cliffAction(state, hotspot.id, v, item);
  return lampAction(state, hotspot.id, v, item);
}
