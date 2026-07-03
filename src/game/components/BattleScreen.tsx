import { useCallback, useEffect, useRef, useState } from 'react';
import type { Boss, Bullet, DamageNumber, InputState, PlayerStats } from '../types';
import {
  spawnBullets,
  updateBullets,
  checkPlayerHit,
  calcPlayerAttack,
  createDamageNumber,
  updateDamageNumbers,
  type BattleBox,
} from '../systems/combatSystem';
import { drawBossSprite } from '../utils/portraits';

interface BattleScreenProps {
  boss: Boss;
  player: PlayerStats;
  inputRef: React.RefObject<InputState>;
  onVictory: (xpGained: number) => void;
  onDefeat: () => void;
  onUpdatePlayer: (p: PlayerStats) => void;
}

const BOX: BattleBox = { x: 80, y: 220, w: 240, h: 160 };
const PLAYER_SPEED = 3.5;

export default function BattleScreen({ boss, player, inputRef, onVictory, onDefeat, onUpdatePlayer }: BattleScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const stateRef = useRef({
    bossHp: boss.maxHp,
    playerHp: player.maxHp,
    playerEnergy: player.maxEnergy,
    px: BOX.x + BOX.w / 2,
    py: BOX.y + BOX.h / 2,
    bullets: [] as Bullet[],
    damageNums: [] as DamageNumber[],
    attackCooldown: 0,
    specialCooldown: 0,
    spawnCooldown: 60,
    attackPhase: 0,
    phaseTimer: 0,
    invincible: 0,
    isDodging: false,
    dodgeDir: { x: 0, y: 0 },
    dodgeCooldown: 0,
    shakeX: 0,
    shakeY: 0,
    shakeDuration: 0,
    lastTime: 0,
    won: false,
    lost: false,
    cameraShake: 0,
  });

  const [bossHpDisplay, setBossHpDisplay] = useState(boss.maxHp);
  const [playerHpDisplay, setPlayerHpDisplay] = useState(player.maxHp);
  const [message, setMessage] = useState('');
  const [phaseIndex, setPhaseIndex] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const s = stateRef.current;
    s.bossHp = boss.maxHp;
    s.playerHp = player.maxHp;
    s.playerEnergy = player.maxEnergy;

    let frame = 0;
    let lastSpawnTime = 0;

    const loop = (time: number) => {
      frame++;
      const dt = Math.min(time - (s.lastTime || time), 50);
      s.lastTime = time;

      if (s.won || s.lost) {
        animRef.current = requestAnimationFrame(loop);
        return;
      }

      const w = canvas.width;
      const h = canvas.height;

      // Input
      const input = inputRef.current!;
      let vx = 0, vy = 0;

      if (s.isDodging) {
        vx = s.dodgeDir.x * PLAYER_SPEED * 2.5;
        vy = s.dodgeDir.y * PLAYER_SPEED * 2.5;
        s.dodgeCooldown--;
        if (s.dodgeCooldown <= 0) {
          s.isDodging = false;
          s.invincible = Math.max(s.invincible, 15);
        }
      } else {
        if (input.left) vx -= PLAYER_SPEED;
        if (input.right) vx += PLAYER_SPEED;
        if (input.up) vy -= PLAYER_SPEED;
        if (input.down) vy += PLAYER_SPEED;

        // Dodge
        if (input.dodge && s.dodgeCooldown <= 0 && (vx !== 0 || vy !== 0)) {
          s.isDodging = true;
          const len = Math.sqrt(vx * vx + vy * vy);
          s.dodgeDir = { x: vx / len, y: vy / len };
          s.dodgeCooldown = 12;
          s.invincible = 20;
        }
      }

      // Move player
      s.px = Math.max(BOX.x + 8, Math.min(BOX.x + BOX.w - 8, s.px + vx));
      s.py = Math.max(BOX.y + 8, Math.min(BOX.y + BOX.h - 8, s.py + vy));

      // Attack
      if (s.attackCooldown > 0) s.attackCooldown--;
      if (s.specialCooldown > 0) s.specialCooldown--;

      if (input.attack && s.attackCooldown <= 0 && s.playerEnergy > 5) {
        const { damage, critical } = calcPlayerAttack(player, false);
        s.bossHp -= damage;
        s.playerEnergy -= 5;
        s.attackCooldown = 25;
        s.cameraShake = 5;
        s.damageNums = [...s.damageNums, createDamageNumber(w / 2, 120, damage, critical, boss.color)];
        setBossHpDisplay(Math.max(0, s.bossHp));
      }

      if (input.special && s.specialCooldown <= 0 && s.playerEnergy >= 20) {
        const { damage, critical } = calcPlayerAttack(player, true);
        s.bossHp -= damage;
        s.playerEnergy -= 20;
        s.specialCooldown = 80;
        s.cameraShake = 12;
        s.damageNums = [...s.damageNums, createDamageNumber(w / 2, 100, damage, true, '#ffdd00')];
        setBossHpDisplay(Math.max(0, s.bossHp));
      }

      // Energy regen
      if (frame % 2 === 0 && s.playerEnergy < player.maxEnergy) {
        s.playerEnergy = Math.min(player.maxEnergy, s.playerEnergy + 1.0);
      }

      // Spawn bullets — slower rate for easier gameplay
      if (time - lastSpawnTime > 2000) {
        const newBullets = spawnBullets(boss, s.attackPhase, BOX, time);
        s.bullets = [...s.bullets, ...newBullets];
        lastSpawnTime = time;
        s.phaseTimer++;
        if (s.phaseTimer >= 5) {
          s.attackPhase = (s.attackPhase + 1) % boss.attacks.length;
          s.phaseTimer = 0;
        }
      }

      // Update bullets
      s.bullets = updateBullets(s.bullets, BOX);

      // Check hits
      if (s.invincible <= 0) {
        const block = input.block;
        const { hit, damage, hitBulletId } = checkPlayerHit(s.px, s.py, s.bullets);
        if (hit && hitBulletId !== undefined) {
          const dmg = block ? Math.floor(damage * 0.2) : damage;
          s.playerHp -= dmg;
          s.invincible = 80;
          s.cameraShake = 8;
          s.bullets = s.bullets.filter(b => b.id !== hitBulletId);
          s.damageNums = [...s.damageNums, createDamageNumber(s.px, s.py - 20, dmg, false, '#ff4444')];
          setPlayerHpDisplay(Math.max(0, s.playerHp));
        }
      } else {
        s.invincible--;
      }

      // Damage numbers
      s.damageNums = updateDamageNumbers(s.damageNums);

      // Camera shake decay
      if (s.cameraShake > 0) {
        s.shakeX = (Math.random() - 0.5) * s.cameraShake * 2;
        s.shakeY = (Math.random() - 0.5) * s.cameraShake * 2;
        s.cameraShake = Math.max(0, s.cameraShake - 1);
      } else {
        s.shakeX = 0; s.shakeY = 0;
      }

      // Check win/loss
      if (s.bossHp <= 0 && !s.won) {
        s.won = true;
        const xpGained = Math.floor(boss.maxHp * 0.4);
        setTimeout(() => onVictory(xpGained), 1500);
      }
      if (s.playerHp <= 0 && !s.lost) {
        s.lost = true;
        setTimeout(onDefeat, 1500);
      }

      // ===== RENDER =====
      ctx.save();
      ctx.translate(s.shakeX, s.shakeY);

      // Background
      const phPct = s.bossHp / boss.maxHp;
      const bgColor = phPct > 0.5 ? '#050210' : '#150005';
      ctx.fillStyle = bgColor;
      ctx.fillRect(-10, -10, w + 20, h + 20);

      // Background grid
      ctx.strokeStyle = boss.color + '18';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 30) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 30) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      }

      // Boss HP bar
      const bossHpPct = Math.max(0, s.bossHp / boss.maxHp);
      ctx.fillStyle = '#1a0010';
      ctx.fillRect(16, 18, w - 32, 20);
      const bossHpColor = bossHpPct > 0.5 ? boss.color : '#ff2222';
      ctx.fillStyle = bossHpColor;
      ctx.fillRect(16, 18, (w - 32) * bossHpPct, 20);
      ctx.strokeStyle = '#cc0044';
      ctx.lineWidth = 1;
      ctx.strokeRect(16, 18, w - 32, 20);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${boss.name} — ${Math.max(0, s.bossHp)}/${boss.maxHp}`, w / 2, 33);

      // Boss title
      ctx.fillStyle = boss.color;
      ctx.font = '11px monospace';
      ctx.fillText(boss.title, w / 2, 54);

      // Boss sprite
      drawBossSprite(ctx, w / 2, 140, 90, boss.color, boss.name, bossHpPct, s.attackPhase);

      // Battle box
      ctx.strokeStyle = '#ffffff44';
      ctx.lineWidth = 2;
      ctx.strokeRect(BOX.x, BOX.y, BOX.w, BOX.h);

      // Inner box glow
      const boxGlow = ctx.createLinearGradient(BOX.x, BOX.y, BOX.x + BOX.w, BOX.y + BOX.h);
      boxGlow.addColorStop(0, '#ffffff08');
      boxGlow.addColorStop(1, '#ffffff04');
      ctx.fillStyle = boxGlow;
      ctx.fillRect(BOX.x, BOX.y, BOX.w, BOX.h);

      // Bullets
      s.bullets.forEach(b => {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius * 2);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.4, boss.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fill();
      });

      // Player
      const inv = s.invincible;
      const isDodging = s.isDodging;
      if (inv === 0 || frame % 4 < 2) {
        const playerColor = isDodging ? '#ffdd00' : '#cc88ff';
        // Player glow
        const pGlow = ctx.createRadialGradient(s.px, s.py, 0, s.px, s.py, 16);
        pGlow.addColorStop(0, playerColor + '88');
        pGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = pGlow;
        ctx.beginPath();
        ctx.arc(s.px, s.py, 16, 0, Math.PI * 2);
        ctx.fill();

        // Heart shape (Undertale-style)
        ctx.fillStyle = playerColor;
        ctx.beginPath();
        ctx.moveTo(s.px, s.py + 8);
        ctx.bezierCurveTo(s.px - 8, s.py, s.px - 8, s.py - 8, s.px, s.py - 4);
        ctx.bezierCurveTo(s.px + 8, s.py - 8, s.px + 8, s.py, s.px, s.py + 8);
        ctx.fill();
      }

      // Damage numbers
      s.damageNums.forEach(d => {
        ctx.globalAlpha = d.life;
        ctx.fillStyle = d.color;
        ctx.font = `bold ${d.critical ? 18 : 14}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(d.critical ? `CRÍTICO! ${d.value}` : `${d.value}`, d.x, d.y);
        ctx.globalAlpha = 1;
      });
      ctx.textAlign = 'start';

      // Player HP/Energy bars
      const pHpPct = Math.max(0, s.playerHp / player.maxHp);
      const pEpPct = Math.max(0, s.playerEnergy / player.maxEnergy);
      const barY = BOX.y + BOX.h + 12;

      ctx.fillStyle = '#0a0010';
      ctx.fillRect(BOX.x, barY, BOX.w, 10);
      ctx.fillStyle = pHpPct > 0.5 ? '#44ff88' : pHpPct > 0.25 ? '#ffcc44' : '#ff4444';
      ctx.fillRect(BOX.x, barY, BOX.w * pHpPct, 10);
      ctx.strokeStyle = '#441133';
      ctx.lineWidth = 1;
      ctx.strokeRect(BOX.x, barY, BOX.w, 10);

      ctx.fillStyle = '#00080f';
      ctx.fillRect(BOX.x, barY + 13, BOX.w, 7);
      ctx.fillStyle = '#44aaff';
      ctx.fillRect(BOX.x, barY + 13, BOX.w * pEpPct, 7);
      ctx.strokeStyle = '#112244';
      ctx.strokeRect(BOX.x, barY + 13, BOX.w, 7);

      ctx.fillStyle = '#ccaaee';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`HP: ${Math.max(0, s.playerHp)}/${player.maxHp}   EN: ${Math.floor(s.playerEnergy)}/${player.maxEnergy}`, w / 2, barY + 36);

      // Controls hint
      ctx.fillStyle = '#554477';
      ctx.font = '11px monospace';
      ctx.fillText('WASD/Setas: Mover  Z: Atacar  X: Especial  C: Esquiva', w / 2, h - 8);
      ctx.textAlign = 'start';

      // Win/Lose overlay
      if (s.won || s.lost) {
        ctx.fillStyle = s.won ? 'rgba(0,100,0,0.7)' : 'rgba(100,0,0,0.7)';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(s.won ? 'VITÓRIA!' : 'DERROTA...', w / 2, h / 2);
        ctx.textAlign = 'start';
      }

      ctx.restore();
      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);

    // Key mappings for battle
    const handleKey = (e: KeyboardEvent) => {
      const inp = inputRef.current!;
      const map: Record<string, keyof InputState> = {
        'z': 'attack', 'Z': 'attack',
        'x': 'special', 'X': 'special',
        'c': 'dodge', 'C': 'dodge',
        'v': 'block', 'V': 'block',
      };
      if (map[e.key]) {
        (inp as Record<string, boolean>)[map[e.key]] = e.type === 'keydown';
      }
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('keyup', handleKey);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('keyup', handleKey);
    };
  }, [boss, player]);

  return (
    <div className="w-full h-full flex items-center justify-center" style={{ background: '#050210' }}>
      <canvas
        ref={canvasRef}
        width={400}
        height={520}
        style={{
          maxWidth: '100%',
          maxHeight: '100%',
          imageRendering: 'pixelated',
          aspectRatio: '400/520',
        }}
      />
    </div>
  );
}
