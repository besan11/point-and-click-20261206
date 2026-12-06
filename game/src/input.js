// Mouse and keyboard: hover tracking, the cursor that says what answers
// back, and click-to-walk. A click on a hotspot sends Wren walking there;
// the action answers the moment she arrives, never before, never late.

import { hotspotAt } from './hotspots.js';
import { slotAt } from './inventory.js';
import { dialogueClicked } from './dialogue.js';
import { talkTo, useItemOn, takeKey } from './puzzles.js';
import { ITEMS, advanceDialogue } from './state.js';
import { ensureAudio, playPickup, playPurr, playUnlock, playIgnite } from './audio.js';

export function createInput(canvas, state) {
  const input = { mx: 0, my: 0, hovered: null, hoveredSlot: null };

  function toGameCoords(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * 1280,
      y: ((event.clientY - rect.top) / rect.height) * 720,
    };
  }

  function refreshHover() {
    if (state.screen !== 'play') {
      input.hovered = null;
      input.hoveredSlot = null;
      return;
    }
    input.hovered = hotspotAt(state, input.mx, input.my);
    input.hoveredSlot = slotAt(state, input.mx, input.my);
    const over = input.hovered || input.hoveredSlot;
    canvas.style.cursor = over ? 'pointer' : 'default';
  }

  canvas.addEventListener('mousemove', (event) => {
    const p = toGameCoords(event);
    input.mx = p.x;
    input.my = p.y;
    refreshHover();
  });

  canvas.addEventListener('click', (event) => {
    ensureAudio();
    const p = toGameCoords(event);
    input.mx = p.x;
    input.my = p.y;
    if (state.screen === 'title') {
      state.screen = 'play';
      state.startedAt = performance.now();
      return;
    }
    if (state.screen === 'won') {
      return; // The ending overlay's own click is handled by main.js.
    }
    // A line showing spends the click: read on, don't walk.
    if (dialogueClicked(state)) return;
    const slot = slotAt(state, p.x, p.y);
    if (slot) {
      state.selected = state.selected === slot.id ? null : slot.id;
      if (state.selected) playPickup();
      return;
    }
    const hotspot = hotspotAt(state, p.x, p.y);
    if (hotspot) {
      if (hotspot.id === 'key') {
        // Walk to the key first, like every other hotspot, then pick it up.
        state.wren.targetX = hotspot.walkTo.x;
        state.pending = { kind: 'takeKey', hotspot };
        return;
      }
      // Walk to the hotspot first; the action waits at the end of the walk.
      state.wren.targetX = hotspot.walkTo.x;
      state.pending = {
        kind: state.selected ? 'use' : 'talk',
        hotspot,
        itemId: state.selected,
      };
      state.selected = null;
      return;
    }
    // Open ground: just walk there. Wren never leaves the path.
    state.wren.targetX = Math.max(180, Math.min(1180, p.x));
    state.pending = null;
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') state.selected = null;
    if ((event.key === ' ' || event.key === 'Enter') && state.screen === 'play') {
      if (state.dialogueOpen) {
        advanceDialogue(state);
        event.preventDefault();
      }
    }
  });

  return input;
}

// Runs when Wren arrives at a hotspot's walk-to point.
export function arriveAtHotspot(state) {
  const pending = state.pending;
  state.pending = null;
  if (!pending) return;
  state.steps += 1;
  if (pending.kind === 'takeKey') {
    takeKey(state);
    playPickup();
    return;
  }
  if (pending.kind === 'use' && pending.itemId) {
    useItemOn(state, pending.itemId, pending.hotspot);
    if (pending.hotspot.id === 'pip' && state.flags.catFed) playPurr();
    if (pending.hotspot.id === 'door' && state.flags.doorOpen) playUnlock();
    if (pending.hotspot.id === 'lamp' && state.flags.lampLit) playIgnite();
  } else {
    talkTo(state, pending.hotspot);
  }
}

export function hotspotName(state, hovered) {
  if (!hovered) return '';
  return `${hovered.verb} ${hovered.name}`;
}

export { ITEMS };
