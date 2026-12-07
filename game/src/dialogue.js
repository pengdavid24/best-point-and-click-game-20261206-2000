// Emberwick Light — everything said aloud: Mara's opening, Biscuit the cat's
// conversation (he remembers what you did), the logbook's three pages, and the
// words the evening ends with. Lines are { who, text }; choices carry an action
// id that puzzles.js answers.

export const OPENING = [
  { who: 'Mara', text: 'Storm\u2019s rising, Biscuit. The Meridian is coming in blind, and Emberwick Light is dark.' },
  { who: 'Biscuit', text: 'Mrrp.' },
  { who: 'Mara', text: 'Quite. Lamp first, supper second. \u2026You are sitting on something, aren\u2019t you.' },
];

export const LOGBOOK_PAGES = [
  'Oct 12. Lamp drank a full can again. The oil lives in the shed; the shed key lives under the rug, where a certain cat cannot knock it into the sea. \u2014 M.V.',
  'Lamp order, for tired evenings: glass open, oil in, flame lit, glass closed, crank turned. In that order, Mara. \u2014 M.V.',
  'Handrail by the gap in the path is rotten through. Rope\u2019s on the fence. Mend it before the next blow. \u2014 M.V.  (Tonight is the next blow.)',
];

/** Biscuit's greeting changes with what he has seen Mara do. */
export function catGreeting(state) {
  const f = state.flags;
  if (f.lampTurning) return 'Purr. (The light turns. Biscuit approves of the whole evening.)';
  if (f.lampLit) return 'Mrrrow. (Warm glass. He is supervising the flame.)';
  if (f.catFed && f.triedShed) return 'Mrrp. (He saw you rattle the shed padlock. He said nothing. He is saying it now, with his eyes.)';
  if (f.catFed) return 'Purr-purr. (Herring. A fair trade, fairly remembered.)';
  if (f.tookFish) return 'Mrrrow! (He can smell the herring in your pocket. His whole posture is a negotiation.)';
  return 'Mrrp. (He is sitting on the rug the way kings sit on thrones: completely.)';
}

/** The conversation tree: a greeting, then choices Mara can ask. */
export function catTalk(state) {
  const f = state.flags;
  const choices = [
    { label: '\u201CAny ideas, Biscuit?\u201D', action: 'cat-idea' },
    { label: '\u201CStorm\u2019s getting worse.\u201D', action: 'cat-storm' },
  ];
  if (!f.catFed) choices.splice(1, 0, { label: '\u201CYou\u2019re sitting on something.\u201D', action: 'cat-rug' });
  if (f.catFed && !f.hasKey) choices.splice(1, 0, { label: '\u201CWhat was under the rug?\u201D', action: 'cat-rug-after' });
  choices.push({ label: '\u201CBack to work.\u201D', action: 'cat-end' });
  return {
    lines: [
      { who: 'Mara', text: 'Biscuit. A word.' },
      { who: 'Biscuit', text: catGreeting(state) },
    ],
    choices,
  };
}

/** Biscuit's answer to one of Mara's questions; memory makes the answers change. */
export function catReply(state, action) {
  const f = state.flags;
  switch (action) {
    case 'cat-idea':
      if (f.lampTurning) return [{ who: 'Biscuit', text: 'Purr. (Tea, he suggests. And the good chair.)' }];
      if (f.lampLit) return [{ who: 'Biscuit', text: 'Mrrp-mrrp. (Glass closed, crank turned. He has read the chalkboard.)' }];
      if (f.tookOil) return [{ who: 'Biscuit', text: 'Mrrrow. (Up the tower with the oil. He will supervise from the warm spot.)' }];
      if (f.hasKey) return [{ who: 'Biscuit', text: 'Mrrp. (The shed, the oil, the tower. He lists them like a shopping list.)' }];
      if (f.catFed) return [{ who: 'Biscuit', text: 'Mrrp. (He looks at the rug. Then at you. Then at the rug.)' }];
      return [{ who: 'Biscuit', text: 'Mrrp. (He looks at the herring on the table. Then at you. A whole plan, in two looks.)' }];
    case 'cat-rug':
      return [
        { who: 'Biscuit', text: 'Mrrp. (He settles more firmly. Whatever it is, it is his now.)' },
        { who: 'Mara', text: 'Everything in this cottage is negotiable except you. Fine — supper first, then.' },
      ];
    case 'cat-rug-after':
      return [
        { who: 'Biscuit', text: 'Purr. (A key, warm from his keeping. He guarded it all evening. You are welcome.)' },
        { who: 'Mara', text: 'Guarded. Right. Thank you, Biscuit.' },
      ];
    case 'cat-storm':
      return [
        { who: 'Biscuit', text: 'Mrrrow\u2026 (His ears turn to the window, where the Meridian\u2019s light is growing.)' },
        { who: 'Mara', text: 'I hear her too. We\u2019ll have the lamp lit before she needs it. Watch me.' },
      ];
    default:
      return [{ who: 'Biscuit', text: 'Mrrp. (Dismissed, then. He returns to important sitting.)' }];
  }
}

export const ENDING_LINES = [
  { who: 'Mara', text: 'There. Glass closed, crank turning, and Emberwick Light sweeping the storm.' },
  { who: 'Biscuit', text: 'Mrrrow! (Two long blasts from the water — the Meridian has seen the light, and answers.)' },
  { who: 'Mara', text: 'She\u2019s swinging wide of the rocks. Goodnight, Meridian. Mind the channel.' },
];

/** The cat's verdict on the evening, for the ending panel. */
export function catVerdict(state) {
  const f = state.flags;
  if (f.triedShed) return 'Biscuit\u2019s verdict: a fine evening, padlock-rattling notwithstanding. He accepts a second herring as damages.';
  return 'Biscuit\u2019s verdict: a fine evening. The rug, the herring, and the light all ended where they should.';
}
