// The light touches: fireflies drifting over the grass, sparkles when the
// lamp catches, and the ending overlay — the beam, the safe ship, and the
// words the night ends on.

import { VIEW_W, VIEW_H } from './state.js';

const fireflies = [];
for (let i = 0; i < 14; i++) {
  fireflies.push({
    x: 60 + Math.random() * 1160,
    y: 540 + Math.random() * 130,
    phase: Math.random() * Math.PI * 2,
    speed: 0.4 + Math.random() * 0.8,
  });
}

export function drawFireflies(ctx, t) {
  for (const f of fireflies) {
    const x = f.x + Math.sin(t * 0.0004 * f.speed + f.phase) * 18;
    const y = f.y + Math.cos(t * 0.0006 * f.speed + f.phase) * 8;
    const glow = 0.25 + 0.55 * Math.max(0, Math.sin(t * 0.002 * f.speed + f.phase));
    ctx.fillStyle = `rgba(220, 255, 150, ${glow})`;
    ctx.beginPath();
    ctx.arc(x, y, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawTitleScreen(ctx, state, t) {
  // The painted scene behind, dimmed, with the title laid over it.
  ctx.fillStyle = 'rgba(10, 10, 26, 0.45)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('THE LAST LIGHT', VIEW_W / 2, 210);
  ctx.fillText('OF MARROW BAY', VIEW_W / 2, 272);
  ctx.strokeStyle = '#c9a35a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(VIEW_W / 2 - 220, 300);
  ctx.lineTo(VIEW_W / 2 + 220, 300);
  ctx.stroke();
  ctx.fillStyle = '#f2ead8';
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText('A point and click tale in one dusk — feed the cat, find the key,', VIEW_W / 2, 340);
  ctx.fillText('open the cottage, and light the lamp before the ship reaches the rocks.', VIEW_W / 2, 368);
  const pulse = 0.6 + Math.sin(t * 0.004) * 0.4;
  ctx.fillStyle = `rgba(255, 233, 168, ${pulse})`;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('— click anywhere to begin —', VIEW_W / 2, 440);
  ctx.fillStyle = 'rgba(242, 234, 216, 0.7)';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Click a glowing ring to walk there · Click an inventory object, then a ring, to use it · Click a line to read on', VIEW_W / 2, 640);
  ctx.textAlign = 'left';
}

export function drawEndingOverlay(ctx, state, t) {
  const lit = state.flags.lampLit;
  if (!lit) return;
  // Once the last line is read, the night belongs to the light.
  const since = performance.now() - (state.endingAt || performance.now());
  const alpha = Math.min(1, since / 2500);
  ctx.fillStyle = `rgba(10, 12, 30, ${0.45 * alpha})`;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = `rgba(255, 233, 168, ${alpha})`;
  ctx.font = 'bold 46px Georgia, serif';
  ctx.fillText('THE LIGHT IS LIT', VIEW_W / 2, 300);
  ctx.fillStyle = `rgba(242, 234, 216, ${alpha})`;
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillText('The Merryweather turns for the bay, safe in the beam.', VIEW_W / 2, 344);
  ctx.fillText('Pip purrs. Marrow Bay keeps its promise — because of you.', VIEW_W / 2, 374);
  const secs = Math.max(0, Math.round(state.elapsedMs / 1000));
  ctx.font = '16px Georgia, serif';
  ctx.fillText(`Lit in ${secs}s · ${state.steps} deeds done · click to play again`, VIEW_W / 2, 430);
  ctx.textAlign = 'left';
}
