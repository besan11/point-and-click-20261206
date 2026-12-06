// The single source of truth for a play session of The Last Light of Marrow Bay.
// Every other module reads this object and asks puzzles.js to change it, so the
// whole game can be staged, saved and replayed from one plain object.

export const VIEW_W = 1280;
export const VIEW_H = 720;

export function newGameState() {
  return {
    // Where the story is: 'title' | 'play' | 'won'
    screen: 'title',
    // Wren's feet position on the cliff path, and where she is walking to.
    wren: { x: 640, y: 560, targetX: null, facing: 1, walking: false, bob: 0 },
    // Pip the cat: idle on the barrel, purring once fed, asleep after the key.
    pip: { mood: 'hungry', x: 905, y: 512 },
    // Story flags. Pip remembers: once fed he never asks for fish again.
    flags: {
      catFed: false,
      keyFound: false,
      keyTaken: false,
      doorOpen: false,
      oilTaken: false,
      lampOiled: false,
      lampLit: false,
    },
    // What Wren carries. The strip always shows at least two objects.
    inventory: ['matches', 'fish'],
    selected: null, // id of the inventory item held over the cursor, or null
    // Dialogue queue: { speaker, line } shown one at a time in the box.
    dialogue: [],
    dialogueOpen: false,
    // A one-line hint under the cursor's label, and the run's own clock.
    hint: '',
    startedAt: 0,
    elapsedMs: 0,
    steps: 0,
    // Cosmetic: fireflies drift, the beam sweeps once the lamp is lit.
    beamAngle: -0.5,
    beamSweep: 0,
  };
}

// The catalogue of things Wren can carry, in strip order.
export const ITEMS = {
  matches: { name: 'Matches', blurb: 'A box of matches, dry as bone.' },
  fish: { name: 'Dried Fish', blurb: 'Salty, stiff, and exactly what a cat wants.' },
  key: { name: 'Brass Key', blurb: 'Warm from Pip’s paws. It fits the cottage door.' },
  oil: { name: 'Oil Can', blurb: 'Lamp oil, sloshing. The lamp is thirsty.' },
};

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function giveItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function takeItem(state, id) {
  const i = state.inventory.indexOf(id);
  if (i >= 0) state.inventory.splice(i, 1);
  if (state.selected === id) state.selected = null;
}

export function queueDialogue(state, lines) {
  for (const line of lines) state.dialogue.push(line);
  if (!state.dialogueOpen) advanceDialogue(state);
}

export function advanceDialogue(state) {
  const next = state.dialogue.shift();
  if (next) {
    state.dialogueOpen = true;
    state.currentLine = next;
  } else {
    state.dialogueOpen = false;
    state.currentLine = null;
  }
}
