// Paints the one scene of the game: Marrow Bay at dusk. Everything is drawn
// with canvas gradients and shapes, so the game ships no image files at all.
// The lighthouse lamp room is the focal point: dark and dead while the lamp is
// unlit, warm and beaming once Wren lights it.

import { VIEW_W, VIEW_H } from './state.js';

function sky(ctx, lit) {
  const g = ctx.createLinearGradient(0, 0, 0, 430);
  if (lit) {
    g.addColorStop(0, '#1b2350');
    g.addColorStop(0.55, '#7a4a6e');
    g.addColorStop(1, '#e8965a');
  } else {
    g.addColorStop(0, '#0d1030');
    g.addColorStop(0.55, '#3c2a55');
    g.addColorStop(1, '#c96f3f');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, 430);
  // A low sun, half sunk, and the first stars coming out.
  ctx.fillStyle = '#ffb36b';
  ctx.beginPath();
  ctx.arc(1170, 380, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 190, 110, 0.35)';
  ctx.beginPath();
  ctx.arc(1170, 380, 78, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  const stars = [[80, 60], [210, 110], [330, 48], [470, 90], [600, 40], [760, 80], [900, 46], [1150, 90], [1200, 150], [150, 180], [540, 150]];
  for (const [x, y] of stars) {
    ctx.fillRect(x, y, 2, 2);
  }
  // Slow clouds, purple bellies lit from below.
  ctx.fillStyle = 'rgba(90, 60, 110, 0.55)';
  cloud(ctx, 180, 120, 1.2);
  cloud(ctx, 620, 84, 0.9);
  cloud(ctx, 980, 150, 1.0);
}

function cloud(ctx, x, y, s) {
  ctx.beginPath();
  ctx.ellipse(x, y, 90 * s, 20 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 60 * s, y + 8 * s, 70 * s, 16 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x - 65 * s, y + 10 * s, 60 * s, 14 * s, 0, 0, Math.PI * 2);
  ctx.fill();
}

function sea(ctx, t, lit) {
  const g = ctx.createLinearGradient(0, 400, 0, 520);
  g.addColorStop(0, lit ? '#5a4a72' : '#3a3358');
  g.addColorStop(1, '#1c2140');
  ctx.fillStyle = g;
  ctx.fillRect(0, 400, VIEW_W, 120);
  // Sun road on the water.
  ctx.fillStyle = 'rgba(255, 170, 90, 0.28)';
  for (let i = 0; i < 5; i++) {
    const w = 130 - i * 18;
    ctx.fillRect(1170 - w / 2, 408 + i * 16, w, 5);
  }
  // Wave lines that breathe with time.
  ctx.strokeStyle = 'rgba(200, 210, 255, 0.25)';
  ctx.lineWidth = 2;
  for (let r = 0; r < 4; r++) {
    ctx.beginPath();
    for (let x = 0; x <= VIEW_W; x += 16) {
      const y = 424 + r * 22 + Math.sin(x * 0.02 + t * 0.0012 + r * 1.7) * 3;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // The Merryweather, out on the water, waiting for the light.
  drawShip(ctx, 560, 448, lit);
}

function drawRowboat(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#7a5230';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(110, 0);
  ctx.lineTo(98, 22);
  ctx.lineTo(12, 22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(18, 2, 74, 4);
  ctx.fillRect(38, 8, 34, 4);
  ctx.strokeStyle = '#8a6a3a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(84, 0);
  ctx.lineTo(108, -22);
  ctx.stroke();
  ctx.restore();
}

function drawShip(ctx, x, y, lit) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#141828';
  ctx.beginPath();
  ctx.moveTo(-58, 0);
  ctx.lineTo(58, 0);
  ctx.lineTo(44, 16);
  ctx.lineTo(-44, 16);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#141828';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -52);
  ctx.stroke();
  ctx.fillStyle = lit ? '#ffd98a' : '#e8dcc8';
  ctx.beginPath();
  ctx.moveTo(4, -50);
  ctx.lineTo(34, -30);
  ctx.lineTo(4, -12);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(-14, 2, 5, 5);
  ctx.fillRect(8, 2, 5, 5);
  ctx.restore();
}

function cliffs(ctx) {
  // The headland Wren walks on, grass on top, rock below.
  const g = ctx.createLinearGradient(0, 500, 0, VIEW_H);
  g.addColorStop(0, '#4a5a3a');
  g.addColorStop(0.25, '#3a4a2e');
  g.addColorStop(1, '#232a1e');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, 520);
  ctx.bezierCurveTo(220, 500, 420, 540, 640, 528);
  ctx.bezierCurveTo(860, 516, 1080, 544, VIEW_W, 524);
  ctx.lineTo(VIEW_W, VIEW_H);
  ctx.lineTo(0, VIEW_H);
  ctx.closePath();
  ctx.fill();
  // The cliff face dropping to the sea on the left.
  ctx.fillStyle = '#2c241f';
  ctx.beginPath();
  ctx.moveTo(0, 540);
  ctx.bezierCurveTo(90, 560, 130, 620, 110, VIEW_H);
  ctx.lineTo(0, VIEW_H);
  ctx.closePath();
  ctx.fill();
  // Grass tufts and wildflowers along the path.
  ctx.strokeStyle = '#5d7046';
  ctx.lineWidth = 2;
  for (const [x, y] of [[140, 556], [300, 566], [520, 560], [760, 570], [1120, 556], [60, 600], [1180, 620]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 5, y - 12);
    ctx.moveTo(x, y);
    ctx.lineTo(x + 2, y - 14);
    ctx.moveTo(x, y);
    ctx.lineTo(x + 7, y - 10);
    ctx.stroke();
  }
  ctx.fillStyle = '#e8a2c0';
  for (const [x, y] of [[250, 576], [830, 580], [1060, 570]]) {
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function lighthouse(ctx, lit, t) {
  // The tower: the scene's focal point, striped cream and rust-red.
  ctx.save();
  ctx.translate(150, 0);
  ctx.fillStyle = '#e8dcc8';
  ctx.beginPath();
  ctx.moveTo(96, 520);
  ctx.lineTo(112, 210);
  ctx.lineTo(168, 210);
  ctx.lineTo(184, 520);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a34a3a';
  ctx.beginPath();
  ctx.moveTo(102, 430);
  ctx.lineTo(106, 380);
  ctx.lineTo(174, 380);
  ctx.lineTo(178, 430);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(108, 300);
  ctx.lineTo(111, 252);
  ctx.lineTo(169, 252);
  ctx.lineTo(172, 300);
  ctx.closePath();
  ctx.fill();
  // Gallery rail and lamp room.
  ctx.fillStyle = '#23202a';
  ctx.fillRect(102, 196, 76, 16);
  ctx.fillStyle = lit ? '#ffe9a8' : '#2a2f45';
  ctx.fillRect(116, 158, 48, 38);
  ctx.strokeStyle = '#23202a';
  ctx.lineWidth = 4;
  ctx.strokeRect(116, 158, 48, 38);
  ctx.beginPath();
  ctx.moveTo(110, 158);
  ctx.lineTo(140, 132);
  ctx.lineTo(170, 158);
  ctx.closePath();
  ctx.fillStyle = '#23202a';
  ctx.fill();
  if (lit) {
    // The lamp's glow and the sweeping beam.
    const glow = ctx.createRadialGradient(140, 177, 4, 140, 177, 120);
    glow.addColorStop(0, 'rgba(255, 230, 150, 0.9)');
    glow.addColorStop(1, 'rgba(255, 230, 150, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(140, 177, 120, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  if (lit) drawBeam(ctx, t);
}

function drawBeam(ctx, t) {
  // A warm beam that sweeps the sea, drawn over the sky and water.
  const angle = -0.35 + Math.sin(t * 0.00045) * 0.55;
  ctx.save();
  ctx.translate(140, 177);
  ctx.rotate(angle);
  const g = ctx.createLinearGradient(0, 0, 900, 0);
  g.addColorStop(0, 'rgba(255, 235, 160, 0.55)');
  g.addColorStop(1, 'rgba(255, 235, 160, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(900, -70);
  ctx.lineTo(900, 70);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function cottage(ctx, state) {
  // Wren's cottage, squat and warm, its door the second hotspot.
  const open = state.flags.doorOpen;
  ctx.fillStyle = '#6b4a34';
  ctx.fillRect(880, 430, 220, 96);
  ctx.fillStyle = '#4a2f22';
  ctx.beginPath();
  ctx.moveTo(864, 434);
  ctx.lineTo(990, 372);
  ctx.lineTo(1116, 434);
  ctx.closePath();
  ctx.fill();
  // Warm window, glowing against the dusk.
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(910, 462, 42, 42);
  ctx.strokeStyle = '#4a2f22';
  ctx.lineWidth = 4;
  ctx.strokeRect(910, 462, 42, 42);
  ctx.beginPath();
  ctx.moveTo(931, 462);
  ctx.lineTo(931, 504);
  ctx.moveTo(910, 483);
  ctx.lineTo(952, 483);
  ctx.stroke();
  // The door: shut and locked, or standing open with lamplight inside.
  if (open) {
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(1022, 452, 52, 74);
    ctx.fillStyle = '#3a2418';
    ctx.fillRect(1022, 452, 10, 74);
  } else {
    ctx.fillStyle = '#3a2418';
    ctx.fillRect(1022, 452, 52, 74);
    ctx.strokeStyle = '#241610';
    ctx.lineWidth = 3;
    ctx.strokeRect(1022, 452, 52, 74);
    ctx.fillStyle = '#d8b25a';
    ctx.beginPath();
    ctx.arc(1066, 490, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Chimney with a lazy curl of smoke.
  ctx.fillStyle = '#4a2f22';
  ctx.fillRect(1052, 384, 22, 40);
  ctx.fillStyle = 'rgba(220, 220, 230, 0.35)';
  ctx.beginPath();
  ctx.arc(1066, 366, 8, 0, Math.PI * 2);
  ctx.arc(1076, 348, 11, 0, Math.PI * 2);
  ctx.fill();
  // The oil barrel Pip sits on, and the loose floorboard by the door.
  ctx.fillStyle = '#5a3a26';
  ctx.fillRect(888, 500, 34, 30);
  ctx.strokeStyle = '#3a2418';
  ctx.lineWidth = 2;
  ctx.strokeRect(888, 500, 34, 30);
  if (state.flags.keyFound && !state.flags.keyTaken) {
    ctx.fillStyle = '#e8c25a';
    ctx.beginPath();
    ctx.arc(1000, 528, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(232, 194, 90, 0.4)';
    ctx.beginPath();
    ctx.arc(1000, 528, 12, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawScene(ctx, state, t) {
  const lit = state.flags.lampLit;
  sky(ctx, lit);
  sea(ctx, t, lit);
  cliffs(ctx);
  // Father's rowboat, beached on the grass below the cliff path.
  drawRowboat(ctx, 70, 648);
  lighthouse(ctx, lit, t);
  cottage(ctx, state);
}
