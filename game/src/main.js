// The Last Light of Marrow Bay — bootstrap and game loop.
// One painted scene, one walkable path, one story: light the lamp before
// the Merryweather reaches the rocks. Staged screenshots for the dossier
// come from ?shot=title|cover|puzzle|ending, each a real render of this code.

import { newGameState, VIEW_W, VIEW_H, queueDialogue } from './state.js';
import { drawScene } from './scene.js';
import { drawWren, drawPip } from './characters.js';
import { drawHotspotGlows, drawHoverLabel, hotspotAt } from './hotspots.js';
import { drawDialogueBox } from './dialogue.js';
import { drawInventoryStrip, drawHeldItem } from './inventory.js';
import { drawFireflies, drawTitleScreen, drawEndingOverlay } from './effects.js';
import { createInput, arriveAtHotspot } from './input.js';
import { STORY } from './puzzles.js';
import { playStep } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusLine = document.getElementById('status');

const state = newGameState();
const input = createInput(canvas, state);

const WALK_SPEED = 0.24; // pixels per millisecond: brisk, never a wait
let lastStepAt = 0;

function update(dt, t) {
  const wren = state.wren;
  if (wren.targetX !== null) {
    const dx = wren.targetX - wren.x;
    const step = WALK_SPEED * dt;
    wren.facing = dx >= 0 ? 1 : -1;
    if (Math.abs(dx) <= step) {
      wren.x = wren.targetX;
      wren.targetX = null;
      wren.walking = false;
      arriveAtHotspot(state);
    } else {
      wren.x += Math.sign(dx) * step;
      wren.walking = true;
      if (t - lastStepAt > 260) {
        lastStepAt = t;
        playStep();
      }
    }
  } else {
    wren.walking = false;
  }
  // Pip settles once his good deed is done.
  if (state.flags.catFed && state.pip.mood === 'fed' && state.flags.keyTaken) {
    state.pip.mood = 'asleep';
  }
  // The ending overlay takes over once the lamp's lines are read.
  if (state.flags.lampLit && !state.dialogueOpen && state.screen === 'play') {
    state.screen = 'won';
  }
  // The status line keeps screen readers on the story.
  if (state.currentLine) {
    statusLine.textContent = `${state.currentLine.speaker}: ${state.currentLine.line}`;
  }
}

function render(t) {
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  drawScene(ctx, state, t);
  drawFireflies(ctx, t);
  drawPip(ctx, state.pip, t);
  drawWren(ctx, state.wren, t);
  if (state.screen === 'play') {
    drawHotspotGlows(ctx, state, t, input.hovered);
    drawInventoryStrip(ctx, state, t);
    drawDialogueBox(ctx, state);
    drawHoverLabel(ctx, input.hovered, state.selected ? itemName(state.selected) : null, input.mx, input.my);
    drawHeldItem(ctx, state, input.mx, input.my);
  } else if (state.screen === 'title') {
    drawTitleScreen(ctx, state, t);
  } else if (state.screen === 'won') {
    drawEndingOverlay(ctx, state, t);
  }
}

function itemName(id) {
  const names = { matches: 'Matches', fish: 'Dried Fish', key: 'Brass Key', oil: 'Oil Can' };
  return names[id] || id;
}

// Clicking the ending overlay starts a fresh night.
canvas.addEventListener('click', () => {
  if (state.screen !== 'won') return;
  const fresh = newGameState();
  Object.assign(state, fresh);
  state.screen = 'title';
});

// ---- Staged shots: the dossier's screenshots, each a real render --------
function stageShot(shot) {
  state.screen = 'play';
  state.startedAt = performance.now();
  if (shot === 'title') {
    state.screen = 'title';
    return;
  }
  if (shot === 'puzzle') {
    // Wren beside Pip, fish in hand, Pip asking for it.
    state.wren.x = 780;
    state.wren.facing = 1;
    state.selected = 'fish';
    queueDialogue(state, STORY.pipHungry);
    return;
  }
  if (shot === 'cover') {
    // Mid-game, at its richest: door open, oil in hand, lamp waiting.
    state.wren.x = 420;
    state.wren.facing = 1;
    state.flags.catFed = true;
    state.flags.keyFound = true;
    state.flags.keyTaken = true;
    state.flags.doorOpen = true;
    state.flags.oilTaken = true;
    state.inventory = ['matches', 'oil'];
    state.pip.mood = 'asleep';
    // Stage the cursor over the lamp room, so the cover also shows the
    // hover label — the cursor that says what answers back.
    input.mx = 300;
    input.my = 150;
    input.hovered = hotspotAt(state, 300, 150);
    queueDialogue(state, [{ speaker: 'Wren', line: 'Oil in, one spark, and the light lives again. The lamp is waiting — and so is the ship.' }]);
    return;
  }
  if (shot === 'ending') {
    state.flags.catFed = true;
    state.flags.keyTaken = true;
    state.flags.doorOpen = true;
    state.flags.oilTaken = true;
    state.flags.lampOiled = true;
    state.flags.lampLit = true;
    state.inventory = ['matches'];
    state.elapsedMs = 214000;
    state.steps = 6;
    state.screen = 'won';
    state.endingAt = performance.now() - 4000;
    return;
  }
}

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) stageShot(shot);
else queueDialogue(state, STORY.intro);

let last = performance.now();
function frame(now) {
  const dt = Math.min(50, now - last);
  last = now;
  update(dt, now);
  render(now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
