export function drawCharacterPortrait(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  skinColor: string,
  hairColor: string,
  accentColor: string,
  expression?: string
) {
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2;

  // Background glow
  const bg = ctx.createRadialGradient(cx, h / 2, 0, cx, h / 2, w * 0.6);
  bg.addColorStop(0, accentColor + '22');
  bg.addColorStop(1, '#00000000');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Body (torso)
  ctx.fillStyle = '#555577';
  ctx.fillRect(cx - 12, h * 0.55, 24, h * 0.35);

  // Neck
  ctx.fillStyle = skinColor;
  ctx.fillRect(cx - 5, h * 0.5, 10, h * 0.08);

  // Head
  const headY = h * 0.2;
  const headR = h * 0.18;
  ctx.beginPath();
  ctx.ellipse(cx, headY + headR, headR * 0.85, headR, 0, 0, Math.PI * 2);
  ctx.fillStyle = skinColor;
  ctx.fill();

  // Hair - curly style for Alyce, straight for others
  ctx.fillStyle = hairColor;
  if (accentColor === '#cc88ff') {
    // Curly hair
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.arc(cx + i * 7, headY - 4, 9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillRect(cx - 14, headY - 4, 28, headR * 0.6);
    // Side curls
    ctx.beginPath(); ctx.arc(cx - 16, headY + headR * 0.5, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 16, headY + headR * 0.5, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - 22, headY + headR * 0.4, 10, headR * 0.5);
    ctx.fillRect(cx + 12, headY + headR * 0.4, 10, headR * 0.5);
  } else {
    // Straight hair
    ctx.fillRect(cx - 15, headY - 8, 30, headR * 0.7);
    ctx.fillRect(cx - 17, headY, 6, headR * 0.9);
    ctx.fillRect(cx + 11, headY, 6, headR * 0.9);
  }

  // Eyes
  const eyeY = headY + headR * 0.3;
  const eyeW = headR * 0.22;
  const eyeH = headR * 0.18;

  const leftEyeX = cx - headR * 0.38;
  const rightEyeX = cx + headR * 0.38;

  // Eye whites
  ctx.fillStyle = '#ffffee';
  ctx.beginPath(); ctx.ellipse(leftEyeX, eyeY, eyeW, eyeH, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(rightEyeX, eyeY, eyeW, eyeH, 0, 0, Math.PI * 2); ctx.fill();

  // Pupils
  const isHappy = expression === 'happy';
  const isSad = expression === 'sad';
  const isAngry = expression === 'angry';
  const isScared = expression === 'scared';

  ctx.fillStyle = '#1a1a2a';
  if (isHappy) {
    // Closed happy eyes
    ctx.beginPath(); ctx.ellipse(leftEyeX, eyeY + 1, eyeW, eyeH * 0.3, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(rightEyeX, eyeY + 1, eyeW, eyeH * 0.3, 0, Math.PI, Math.PI * 2); ctx.fill();
  } else if (isSad) {
    ctx.beginPath(); ctx.ellipse(leftEyeX, eyeY, eyeW * 0.6, eyeH * 0.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(rightEyeX, eyeY, eyeW * 0.6, eyeH * 0.8, 0, 0, Math.PI * 2); ctx.fill();
    // Tear
    ctx.fillStyle = '#88aaff88';
    ctx.beginPath(); ctx.ellipse(leftEyeX + 2, eyeY + eyeH + 3, 2, 4, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.beginPath(); ctx.ellipse(leftEyeX, eyeY, eyeW * 0.7, eyeH * 0.9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(rightEyeX, eyeY, eyeW * 0.7, eyeH * 0.9, 0, 0, Math.PI * 2); ctx.fill();
  }

  // Eye shine
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(leftEyeX - 1, eyeY - 1, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(rightEyeX - 1, eyeY - 1, 2, 0, Math.PI * 2); ctx.fill();

  // Eyebrows
  ctx.strokeStyle = hairColor;
  ctx.lineWidth = 2;
  if (isAngry) {
    ctx.beginPath(); ctx.moveTo(leftEyeX - eyeW - 1, eyeY - eyeH - 4); ctx.lineTo(leftEyeX + eyeW + 1, eyeY - eyeH - 1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(rightEyeX - eyeW - 1, eyeY - eyeH - 1); ctx.lineTo(rightEyeX + eyeW + 1, eyeY - eyeH - 4); ctx.stroke();
  } else if (isSad) {
    ctx.beginPath(); ctx.moveTo(leftEyeX - eyeW, eyeY - eyeH - 1); ctx.lineTo(leftEyeX + eyeW, eyeY - eyeH - 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(rightEyeX - eyeW, eyeY - eyeH - 4); ctx.lineTo(rightEyeX + eyeW, eyeY - eyeH - 1); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(leftEyeX - eyeW, eyeY - eyeH - 2); ctx.lineTo(leftEyeX + eyeW, eyeY - eyeH - 3); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(rightEyeX - eyeW, eyeY - eyeH - 3); ctx.lineTo(rightEyeX + eyeW, eyeY - eyeH - 2); ctx.stroke();
  }

  // Nose
  ctx.strokeStyle = skinColor === '#f8d8c8' ? '#e0b898' : '#a87848';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 2, eyeY + eyeH + 3);
  ctx.quadraticCurveTo(cx + 4, eyeY + eyeH + 8, cx + 2, eyeY + eyeH + 10);
  ctx.stroke();

  // Mouth
  const mouthY = eyeY + eyeH + 16;
  ctx.strokeStyle = '#cc6644';
  ctx.lineWidth = 2;
  if (isHappy || expression === 'surprised') {
    ctx.beginPath();
    ctx.arc(cx, mouthY - 2, 7, 0.1, Math.PI - 0.1);
    ctx.stroke();
  } else if (isSad) {
    ctx.beginPath();
    ctx.arc(cx, mouthY + 4, 6, Math.PI + 0.2, Math.PI * 2 - 0.2);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(cx - 6, mouthY);
    ctx.lineTo(cx + 6, mouthY);
    ctx.stroke();
  }

  // Earrings for Alyce
  if (accentColor === '#cc88ff') {
    ctx.fillStyle = '#ddaa00';
    ctx.beginPath(); ctx.arc(cx - headR * 0.85 + 2, headY + headR * 0.55, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + headR * 0.85 - 2, headY + headR * 0.55, 3, 0, Math.PI * 2); ctx.fill();
  }

  // Accent border
  ctx.strokeStyle = accentColor + '88';
  ctx.lineWidth = 1;
  ctx.strokeRect(0, 0, w, h);
}

export function drawPlayerSprite(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  frame: number,
  direction: string,
  color: string = '#cc88ff'
) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  const t = Date.now() * 0.005;
  const bobY = Math.sin(t * 4) * 1.5;

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(cx, y + size - 2, size * 0.35, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Body
  ctx.fillStyle = '#556677';
  ctx.fillRect(cx - size * 0.2, cy + bobY - size * 0.05, size * 0.4, size * 0.35);

  // Legs animated
  const legAnim = Math.sin(t * 6) * size * 0.06;
  ctx.fillStyle = '#445566';
  ctx.fillRect(cx - size * 0.18, cy + size * 0.28 + bobY, size * 0.14, size * 0.18 + legAnim);
  ctx.fillRect(cx + size * 0.04, cy + size * 0.28 + bobY, size * 0.14, size * 0.18 - legAnim);

  // Head
  ctx.fillStyle = '#f8d8c8';
  ctx.beginPath();
  ctx.ellipse(cx, cy - size * 0.18 + bobY, size * 0.2, size * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();

  // Curly hair
  ctx.fillStyle = '#3a2010';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.arc(cx + i * size * 0.1, cy - size * 0.35 + bobY, size * 0.12, 0, Math.PI * 2);
    ctx.fill();
  }

  // Eyes (direction-based)
  ctx.fillStyle = '#1a1a2a';
  if (direction !== 'up') {
    ctx.beginPath(); ctx.arc(cx - size * 0.07, cy - size * 0.22 + bobY, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + size * 0.07, cy - size * 0.22 + bobY, 2, 0, Math.PI * 2); ctx.fill();
  }

  // Neon aura if powered
  ctx.strokeStyle = color + '55';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(cx, cy + bobY, size * 0.35, size * 0.42, 0, 0, Math.PI * 2);
  ctx.stroke();
}

export function drawNPCSprite(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  name: string
) {
  const cx = x + size / 2;
  const t = Date.now() * 0.003;
  const bobY = Math.sin(t * 2) * 1.5;

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(cx, y + size - 2, size * 0.3, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Body
  ctx.fillStyle = '#446688';
  ctx.fillRect(cx - size * 0.18, y + size * 0.5 + bobY, size * 0.36, size * 0.32);

  // Head
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(cx, y + size * 0.32 + bobY, size * 0.18, size * 0.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Interaction indicator
  const pulse = 0.7 + 0.3 * Math.sin(t * 4);
  ctx.strokeStyle = `rgba(255, 220, 100, ${pulse})`;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(cx - size * 0.35, y - 14, size * 0.7, 12);
  ctx.fillStyle = `rgba(0, 0, 0, 0.7)`;
  ctx.fillRect(cx - size * 0.35, y - 14, size * 0.7, 12);
  ctx.fillStyle = `rgba(255, 220, 100, ${pulse})`;
  ctx.font = `${Math.max(7, size * 0.22)}px monospace`;
  ctx.textAlign = 'center';
  ctx.fillText('▲ falar', cx, y - 4);
  ctx.textAlign = 'start';
}

export function drawBossSprite(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  color: string,
  name: string,
  hpPercent: number,
  phase: number
) {
  const t = Date.now() * 0.003;
  const pulse = 0.8 + 0.2 * Math.sin(t * 3);
  const shake = phase > 1 ? Math.sin(t * 20) * 3 : 0;

  // Aura
  const aura = ctx.createRadialGradient(cx + shake, cy, 0, cx + shake, cy, size * 0.8);
  aura.addColorStop(0, color + '44');
  aura.addColorStop(1, 'transparent');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.ellipse(cx + shake, cy, size * 0.8, size * 0.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Boss body - humanoid shape
  ctx.fillStyle = color + 'cc';
  ctx.beginPath();
  ctx.ellipse(cx + shake, cy, size * 0.3 * pulse, size * 0.4 * pulse, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(cx + shake, cy - size * 0.35, size * 0.18 * pulse, size * 0.2 * pulse, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(cx - size * 0.07 + shake, cy - size * 0.38, size * 0.05, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + size * 0.07 + shake, cy - size * 0.38, size * 0.05, 0, Math.PI * 2); ctx.fill();

  // Eye glow
  ctx.fillStyle = '#ff0000';
  ctx.beginPath(); ctx.arc(cx - size * 0.07 + shake, cy - size * 0.38, size * 0.03, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + size * 0.07 + shake, cy - size * 0.38, size * 0.03, 0, Math.PI * 2); ctx.fill();

  // Arms reaching out
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  const armAngle = Math.sin(t * 2) * 0.3;
  ctx.beginPath();
  ctx.moveTo(cx - size * 0.3 + shake, cy - size * 0.1);
  ctx.lineTo(cx - size * 0.55 + shake, cy - size * 0.1 + Math.sin(armAngle) * size * 0.2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + size * 0.3 + shake, cy - size * 0.1);
  ctx.lineTo(cx + size * 0.55 + shake, cy - size * 0.1 + Math.sin(-armAngle) * size * 0.2);
  ctx.stroke();

  // HP-based damage visual
  if (hpPercent < 0.5) {
    ctx.strokeStyle = '#ffffff44';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2 + t;
      const r = size * 0.35 * (1 - hpPercent);
      ctx.beginPath();
      ctx.moveTo(cx + shake, cy);
      ctx.lineTo(cx + Math.cos(angle) * r + shake, cy + Math.sin(angle) * r);
      ctx.stroke();
    }
  }

  // Name label
  ctx.fillStyle = color;
  ctx.font = `bold ${Math.max(10, size * 0.14)}px monospace`;
  ctx.textAlign = 'center';
  ctx.fillText(name, cx + shake, cy + size * 0.6);
  ctx.textAlign = 'start';
}
