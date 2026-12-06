// The dialogue box: a painted panel at the bottom of the screen with the
// speaker's name and one line at a time. Lines appear whole at once —
// nothing in this game makes you wait — and a click advances to the next.

import { VIEW_W, VIEW_H, advanceDialogue } from './state.js';

export function drawDialogueBox(ctx, state) {
  if (!state.dialogueOpen || !state.currentLine) return;
  const { speaker, line } = state.currentLine;
  const x = 90;
  const y = VIEW_H - 178;
  const w = VIEW_W - 180;
  const h = 78;
  ctx.fillStyle = 'rgba(18, 14, 30, 0.92)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = '#c9a35a';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Speaker's name tab.
  ctx.fillStyle = '#c9a35a';
  ctx.beginPath();
  ctx.roundRect(x + 14, y - 14, 150, 28, 6);
  ctx.fill();
  ctx.fillStyle = '#1c1420';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText(speaker.toUpperCase(), x + 26, y + 5);
  // The line itself, wrapped to the panel.
  ctx.fillStyle = '#f2ead8';
  ctx.font = 'italic 19px Georgia, serif';
  const words = line.split(' ');
  let row = '';
  let ly = y + 34;
  for (const word of words) {
    const test = row ? `${row} ${word}` : word;
    if (ctx.measureText(test).width > w - 48 && row) {
      ctx.fillText(row, x + 24, ly);
      row = word;
      ly += 24;
    } else {
      row = test;
    }
  }
  if (row) ctx.fillText(row, x + 24, ly);
  // "Click to continue" when more lines wait.
  if (state.dialogue.length > 0) {
    ctx.fillStyle = '#c9a35a';
    ctx.font = '13px Georgia, serif';
    ctx.fillText('click to continue ▸', x + w - 140, y + h - 10);
  }
}

export function dialogueClicked(state) {
  // Clicking anywhere while a line shows advances it; returns true when a
  // click was spent on dialogue so the game does not also walk.
  if (!state.dialogueOpen) return false;
  advanceDialogue(state);
  return true;
}
