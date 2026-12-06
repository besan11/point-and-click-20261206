// The inventory strip along the bottom of the screen: wooden slots, one per
// object Wren carries, with a painted icon for each. Click a slot to hold the
// object over the cursor, then click a hotspot to use it there. Click again
// to put it away. The strip always shows at least two objects.

import { VIEW_W, VIEW_H, ITEMS } from './state.js';

export const STRIP = { y: VIEW_H - 84, slot: 64, gap: 10 };

export function stripSlots(state) {
  const total = state.inventory.length * (STRIP.slot + STRIP.gap) - STRIP.gap;
  const startX = (VIEW_W - total) / 2;
  return state.inventory.map((id, i) => ({
    id,
    x: startX + i * (STRIP.slot + STRIP.gap),
    y: STRIP.y,
    w: STRIP.slot,
    h: STRIP.slot,
  }));
}

export function slotAt(state, x, y) {
  for (const slot of stripSlots(state)) {
    if (x >= slot.x && x <= slot.x + slot.w && y >= slot.y && y <= slot.y + slot.h) return slot;
  }
  return null;
}

export function drawItemIcon(ctx, id, cx, cy, s) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  if (id === 'matches') {
    ctx.fillStyle = '#c23a2e';
    ctx.fillRect(-14, -8, 28, 16);
    ctx.fillStyle = '#f2ead8';
    ctx.fillRect(-14, -8, 28, 4);
    ctx.fillStyle = '#e8c25a';
    for (let i = -1; i <= 1; i++) {
      ctx.fillRect(i * 8 - 1, -14, 2, 8);
      ctx.fillStyle = '#c23a2e';
      ctx.fillRect(i * 8 - 2, -17, 4, 4);
      ctx.fillStyle = '#e8c25a';
    }
  } else if (id === 'fish') {
    ctx.fillStyle = '#b98a4a';
    ctx.beginPath();
    ctx.ellipse(0, 0, 16, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(24, -8);
    ctx.lineTo(24, 8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2c2620';
    ctx.beginPath();
    ctx.arc(-9, -2, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a6a3a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-2, -6);
    ctx.lineTo(-2, 6);
    ctx.moveTo(4, -6);
    ctx.lineTo(4, 6);
    ctx.stroke();
  } else if (id === 'key') {
    ctx.strokeStyle = '#e8c25a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-8, 0, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(18, 0);
    ctx.moveTo(12, 0);
    ctx.lineTo(12, 7);
    ctx.moveTo(17, 0);
    ctx.lineTo(17, 7);
    ctx.stroke();
  } else if (id === 'oil') {
    ctx.fillStyle = '#5a6a7a';
    ctx.beginPath();
    ctx.moveTo(-12, -6);
    ctx.lineTo(10, -6);
    ctx.lineTo(14, 12);
    ctx.lineTo(-14, 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3a4a5a';
    ctx.fillRect(-4, -14, 8, 8);
    ctx.strokeStyle = '#3a4a5a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(12, -4);
    ctx.lineTo(20, -12);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawInventoryStrip(ctx, state, t) {
  // The strip's wooden backboard.
  const slots = stripSlots(state);
  const boardX = slots.length ? slots[0].x - 14 : VIEW_W / 2 - 60;
  const boardW = slots.length ? slots[slots.length - 1].x + STRIP.slot + 14 - boardX : 120;
  ctx.fillStyle = 'rgba(30, 22, 16, 0.9)';
  ctx.beginPath();
  ctx.roundRect(boardX, STRIP.y - 10, boardW, STRIP.slot + 22, 10);
  ctx.fill();
  ctx.strokeStyle = '#c9a35a';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  for (const slot of slots) {
    const selected = state.selected === slot.id;
    ctx.fillStyle = selected ? '#4a3a22' : '#2c2118';
    ctx.beginPath();
    ctx.roundRect(slot.x, slot.y, slot.w, slot.h, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffe9a8' : '#8a6a3a';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.stroke();
    drawItemIcon(ctx, slot.id, slot.x + slot.w / 2, slot.y + slot.h / 2 - 6, 1);
    ctx.fillStyle = '#e8dcc8';
    ctx.font = '12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(ITEMS[slot.id].name, slot.x + slot.w / 2, slot.y + slot.h - 6);
    ctx.textAlign = 'left';
  }
}

export function drawHeldItem(ctx, state, mx, my) {
  if (!state.selected) return;
  ctx.save();
  ctx.globalAlpha = 0.95;
  drawItemIcon(ctx, state.selected, mx + 22, my - 18, 0.9);
  ctx.restore();
}
