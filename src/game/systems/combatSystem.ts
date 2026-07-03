import type { Bullet, DamageNumber, PlayerStats, Boss } from '../types';

let bulletIdCounter = 0;
let damageIdCounter = 0;

export function generateBulletId(): number {
  return ++bulletIdCounter;
}

export function generateDamageId(): number {
  return ++damageIdCounter;
}

export interface BattleBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function spawnBullets(
  boss: Boss,
  attackPhase: number,
  box: BattleBox,
  time: number
): Bullet[] {
  const bullets: Bullet[] = [];
  const cx = box.x + box.w / 2;
  const cy = box.y + box.h / 2;
  const attack = boss.attacks[attackPhase % boss.attacks.length];
  const { speed, damage, type } = attack;

  switch (type) {
    case 'bullet': {
      // Fewer bullets, capped at 4 max regardless of phase
      const count = Math.min(2 + Math.floor(attackPhase / 3), 4);
      for (let i = 0; i < count; i++) {
        const edge = Math.floor(Math.random() * 4);
        let bx: number, by: number, vx: number, vy: number;
        if (edge === 0)      { bx = box.x + Math.random() * box.w; by = box.y;           vx = (Math.random() - 0.5) * speed; vy = speed; }
        else if (edge === 1) { bx = box.x + box.w;                  by = box.y + Math.random() * box.h; vx = -speed; vy = (Math.random() - 0.5) * speed; }
        else if (edge === 2) { bx = box.x + Math.random() * box.w; by = box.y + box.h;   vx = (Math.random() - 0.5) * speed; vy = -speed; }
        else                 { bx = box.x;                           by = box.y + Math.random() * box.h; vx = speed;  vy = (Math.random() - 0.5) * speed; }
        const norm = Math.sqrt(vx * vx + vy * vy) || 1;
        bullets.push({ id: generateBulletId(), x: bx, y: by, vx: (vx / norm) * speed, vy: (vy / norm) * speed, radius: 7, color: boss.color, damage, type });
      }
      break;
    }
    case 'wave': {
      // Fewer rows, max 4
      const side = Math.floor(time / 2000) % 2 === 0 ? 'left' : 'right';
      const rows = Math.min(3 + attackPhase, 4);
      for (let i = 0; i < rows; i++) {
        const by = box.y + ((i + 0.5) / rows) * box.h;
        const bx = side === 'left' ? box.x : box.x + box.w;
        const vx = side === 'left' ? speed : -speed;
        // Give gaps between rows so player can dodge more easily
        if (i % 2 === 0) continue;
        bullets.push({ id: generateBulletId(), x: bx, y: by, vx, vy: Math.sin(time * 0.001 + i) * speed * 0.3, radius: 7, color: boss.color, damage, type });
      }
      break;
    }
    case 'beam': {
      // Fewer beams, always leaves a safe gap
      const horizontal = Math.floor(time / 3000) % 2 === 0;
      const count2 = 4;
      for (let i = 0; i < count2; i++) {
        if (horizontal) {
          // Leave top 30% clear so player can move there
          const by2 = box.y + box.h * 0.35 + Math.random() * box.h * 0.6;
          bullets.push({ id: generateBulletId(), x: box.x, y: by2, vx: speed * 1.2, vy: 0, radius: 6, color: boss.color, damage, type });
        } else {
          // Leave left 30% clear
          const bx2 = box.x + box.w * 0.35 + Math.random() * box.w * 0.6;
          bullets.push({ id: generateBulletId(), x: bx2, y: box.y, vx: 0, vy: speed * 1.2, radius: 6, color: boss.color, damage, type });
        }
      }
      break;
    }
    case 'spiral': {
      // Slower, fewer arms
      const count3 = 4;
      for (let i = 0; i < count3; i++) {
        const angle = (i / count3) * Math.PI * 2 + time * 0.0015;
        bullets.push({
          id: generateBulletId(),
          x: cx,
          y: box.y + 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 7,
          color: boss.color,
          damage,
          type,
        });
      }
      break;
    }
    case 'rain': {
      // Fewer drops, capped at 4, with predictable gaps
      const count4 = Math.min(3 + attackPhase, 4);
      for (let i = 0; i < count4; i++) {
        // Spread evenly with one gap always in the center-left
        const section = box.w / (count4 + 1);
        const bx4 = box.x + section * (i + 1) + (Math.random() - 0.5) * section * 0.5;
        bullets.push({ id: generateBulletId(), x: bx4, y: box.y, vx: 0, vy: speed * 1.0, radius: 7, color: boss.color, damage, type });
      }
      break;
    }
  }
  return bullets;
}

export function updateBullets(bullets: Bullet[], box: BattleBox): Bullet[] {
  return bullets
    .map(b => ({ ...b, x: b.x + b.vx, y: b.y + b.vy }))
    .filter(b => b.x > box.x - 20 && b.x < box.x + box.w + 20 && b.y > box.y - 20 && b.y < box.y + box.h + 20);
}

export function checkPlayerHit(
  px: number,
  py: number,
  bullets: Bullet[],
  playerRadius: number = 5   // Smaller hitbox — easier to dodge
): { hit: boolean; damage: number; hitBulletId?: number } {
  for (const b of bullets) {
    const dx = px - b.x;
    const dy = py - b.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < playerRadius + b.radius) {
      return { hit: true, damage: b.damage, hitBulletId: b.id };
    }
  }
  return { hit: false, damage: 0 };
}

export function calcPlayerAttack(player: PlayerStats, isSpecial: boolean): { damage: number; critical: boolean } {
  const base = isSpecial ? player.attack * 3 : player.attack;
  const critical = Math.random() < 0.2;  // Higher crit chance
  const damage = Math.floor(base * (critical ? 2.5 : 1) * (0.9 + Math.random() * 0.2));
  return { damage, critical };
}

export function createDamageNumber(x: number, y: number, value: number, critical: boolean, color?: string): DamageNumber {
  return {
    id: generateDamageId(),
    x: x + (Math.random() - 0.5) * 30,
    y,
    value,
    color: color || (critical ? '#ffdd00' : '#ffffff'),
    life: 1,
    critical,
    vy: -2,
  };
}

export function updateDamageNumbers(numbers: DamageNumber[]): DamageNumber[] {
  return numbers
    .map(d => ({ ...d, y: d.y + d.vy, life: d.life - 0.025 }))
    .filter(d => d.life > 0);
}
