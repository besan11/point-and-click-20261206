// The things in the scene you can click. Each hotspot has a walk-to point
// (Wren walks there first, then the action answers at once), a label the
// cursor shows, and a glow ring so it looks usable at a glance. Hotspots
// whose story is done fade out of the list.

import { VIEW_W } from './state.js';

export const HOTSPOTS = [
  {
    id: 'lamp',
    name: 'The dark lantern room',
    verb: 'Look at',
    // The lamp room at the top of the lighthouse.
    x: 270, y: 120, w: 110, h: 110,
    walkTo: { x: 320, y: 560 },
    visible: (s) => !s.flags.lampLit,
  },
  {
    id: 'door',
    name: 'The cottage door',
    verb: 'Open',
    x: 1020, y: 448, w: 58, h: 80,
    walkTo: { x: 1000, y: 556 },
    visible: () => true,
  },
  {
    id: 'pip',
    name: 'Pip the lantern cat',
    verb: 'Talk to',
    x: 878, y: 470, w: 70, h: 64,
    walkTo: { x: 830, y: 556 },
    visible: () => true,
  },
  {
    id: 'barrel',
    name: 'The oil barrel',
    verb: 'Look at',
    x: 884, y: 496, w: 44, h: 36,
    walkTo: { x: 860, y: 556 },
    visible: (s) => !s.flags.oilTaken,
  },
  {
    id: 'key',
    name: 'The brass key',
    verb: 'Take',
    x: 984, y: 512, w: 36, h: 32,
    walkTo: { x: 960, y: 556 },
    visible: (s) => s.flags.keyFound && !s.flags.keyTaken,
  },
  {
    id: 'ship',
    name: 'The Merryweather',
    verb: 'Look at',
    x: 496, y: 400, w: 130, h: 70,
    walkTo: { x: 560, y: 560 },
    visible: (s) => !s.flags.lampLit,
  },
  {
    id: 'boat',
    name: 'The old rowboat',
    verb: 'Look at',
    x: 60, y: 640, w: 120, h: 40,
    walkTo: { x: 200, y: 580 },
    visible: () => true,
  },
];

export function visibleHotspots(state) {
  return HOTSPOTS.filter((h) => h.visible(state));
}

export function hotspotAt(state, x, y) {
  for (const h of visibleHotspots(state)) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function drawHotspotGlows(ctx, state, t, hovered) {
  for (const h of visibleHotspots(state)) {
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h / 2;
    const pulse = 0.35 + Math.sin(t * 0.003 + cx) * 0.15;
    const isHovered = hovered && hovered.id === h.id;
    ctx.strokeStyle = isHovered ? 'rgba(255, 220, 130, 0.95)' : `rgba(255, 220, 130, ${pulse})`;
    ctx.lineWidth = isHovered ? 3 : 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, h.w / 2 + 8, h.h / 2 + 8, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // A small dot marks the exact click point.
    ctx.fillStyle = isHovered ? '#ffe9a8' : 'rgba(255, 233, 168, 0.8)';
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawHoverLabel(ctx, hovered, selected, mx, my) {
  if (!hovered) return;
  const item = selected ? ` with ${selected}` : '';
  const text = `${hovered.verb} ${hovered.name}${item}`;
  ctx.font = '600 16px Georgia, serif';
  const w = ctx.measureText(text).width + 24;
  const x = Math.min(Math.max(mx + 18, 8), VIEW_W - w - 8);
  const y = Math.max(my - 34, 8);
  ctx.fillStyle = 'rgba(20, 16, 32, 0.88)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, 30, 8);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 220, 130, 0.7)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText(text, x + 12, y + 20);
}
