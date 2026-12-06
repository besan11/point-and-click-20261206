// Draws the two characters who read by silhouette: Wren, the keeper's
// apprentice in her red scarf, and Pip, the lantern cat, grey with a white
// chest. Wren walks with a bob and a swinging scarf; Pip sits, tail curling.

export function drawWren(ctx, wren, t) {
  const x = wren.x;
  const y = wren.y;
  const bob = wren.walking ? Math.abs(Math.sin(t * 0.012)) * 4 : Math.sin(t * 0.002) * 1.5;
  const f = wren.facing;
  ctx.save();
  ctx.translate(x, y - bob);
  // Soft shadow on the ground.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath();
  ctx.ellipse(0, bob, 22, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs: two dark strides when walking, together at rest.
  const stride = wren.walking ? Math.sin(t * 0.012) * 7 : 0;
  ctx.strokeStyle = '#2c2620';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-3, -26);
  ctx.lineTo(-3 + stride * f, 0);
  ctx.moveTo(3, -26);
  ctx.lineTo(3 - stride * f, 0);
  ctx.stroke();
  // Coat: deep teal, flaring at the hem.
  ctx.fillStyle = '#2a6a6a';
  ctx.beginPath();
  ctx.moveTo(-10, -58);
  ctx.lineTo(10, -58);
  ctx.lineTo(14, -24);
  ctx.lineTo(-14, -24);
  ctx.closePath();
  ctx.fill();
  // Arms.
  ctx.strokeStyle = '#2a6a6a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-8, -52);
  ctx.lineTo(-13, -34 + (wren.walking ? Math.sin(t * 0.012) * 4 : 0));
  ctx.moveTo(8, -52);
  ctx.lineTo(13, -34 - (wren.walking ? Math.sin(t * 0.012) * 4 : 0));
  ctx.stroke();
  // Head, hair, and the red scarf that marks her from a mile off.
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(0, -68, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a2f1e';
  ctx.beginPath();
  ctx.arc(0, -71, 10, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c23a2e';
  ctx.fillRect(-11, -60, 22, 6);
  const flutter = wren.walking ? Math.sin(t * 0.02) * 4 : Math.sin(t * 0.003) * 2;
  ctx.beginPath();
  ctx.moveTo(-8, -56);
  ctx.lineTo(-20 - f * 2, -50 + flutter);
  ctx.lineTo(-8, -50);
  ctx.closePath();
  ctx.fill();
  // A small lantern she carries, glowing faintly.
  ctx.fillStyle = '#d8b25a';
  ctx.fillRect(14, -40, 7, 10);
  ctx.fillStyle = 'rgba(255, 220, 130, 0.9)';
  ctx.fillRect(15, -38, 5, 6);
  ctx.restore();
}

export function drawPip(ctx, pip, t) {
  const x = pip.x;
  const y = pip.y;
  const purring = pip.mood === 'fed';
  const asleep = pip.mood === 'asleep';
  const breathe = asleep ? 0 : Math.sin(t * 0.003) * 1.5;
  ctx.save();
  ctx.translate(x, y);
  // Tail: curled when fed, twitching when hungry, still when asleep.
  ctx.strokeStyle = '#5a5a66';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  const wag = pip.mood === 'hungry' ? Math.sin(t * 0.01) * 6 : Math.sin(t * 0.002) * 2;
  ctx.moveTo(-16, -4);
  ctx.quadraticCurveTo(-30, -14 + wag, -24, -26 + wag);
  ctx.stroke();
  // Body: a grey loaf with a white chest.
  ctx.fillStyle = '#6a6a78';
  ctx.beginPath();
  ctx.ellipse(0, -12 + breathe, 20, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.ellipse(6, -10 + breathe, 9, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head with ears.
  ctx.fillStyle = '#6a6a78';
  ctx.beginPath();
  ctx.arc(16, -28 + breathe, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(8, -36 + breathe);
  ctx.lineTo(10, -46 + breathe);
  ctx.lineTo(16, -38 + breathe);
  ctx.closePath();
  ctx.moveTo(18, -38 + breathe);
  ctx.lineTo(24, -46 + breathe);
  ctx.lineTo(26, -36 + breathe);
  ctx.closePath();
  ctx.fill();
  // Eyes: green slits, closed in a happy curve when fed or asleep.
  if (purring || asleep) {
    ctx.strokeStyle = '#1c1c22';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(13, -29 + breathe, 3, Math.PI, 0);
    ctx.arc(21, -29 + breathe, 3, Math.PI, 0);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#9ad86a';
    ctx.beginPath();
    ctx.arc(13, -29 + breathe, 2.5, 0, Math.PI * 2);
    ctx.arc(21, -29 + breathe, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Whiskers.
  ctx.strokeStyle = 'rgba(240, 240, 240, 0.7)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(22, -26 + breathe);
  ctx.lineTo(32, -28 + breathe);
  ctx.moveTo(22, -24 + breathe);
  ctx.lineTo(32, -22 + breathe);
  ctx.stroke();
  // A "mrrp" puff when fed.
  if (purring) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('♪', 26, -44 + Math.sin(t * 0.004) * 3);
  }
  ctx.restore();
}
