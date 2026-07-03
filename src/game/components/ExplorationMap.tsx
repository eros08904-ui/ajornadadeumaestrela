import { useCallback, useEffect, useRef } from 'react';
import type { ChapterData, InputState, NPC } from '../types';
import { drawPlayerSprite, drawNPCSprite } from '../utils/portraits';

const TILE = 48;

interface ExplorationMapProps {
  chapter: ChapterData;
  inputRef: React.RefObject<InputState>;
  metNPCs: string[];
  completedObjectives: string[];
  onInteractNPC: (npc: NPC) => void;
  onReachBossPortal: () => void;
  missionUnlocked: boolean;
}

export default function ExplorationMap({
  chapter,
  inputRef,
  metNPCs,
  completedObjectives,
  onInteractNPC,
  onReachBossPortal,
  missionUnlocked,
}: ExplorationMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const playerRef = useRef({ x: TILE * 2.5, y: TILE * 5, dir: 'down' as string, vx: 0, vy: 0 });
  const interactCoolRef = useRef(0);

  const SPEED = 2.8;

  const getTile = useCallback((col: number, row: number) => {
    const layout = chapter.mapLayout;
    if (row < 0 || row >= layout.length || col < 0 || col >= layout[0].length) return 1;
    return layout[row][col];
  }, [chapter]);

  const isWalkable = useCallback((x: number, y: number) => {
    const col = Math.floor(x / TILE);
    const row = Math.floor(y / TILE);
    const tile = getTile(col, row);
    return tile !== 1;
  }, [getTile]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const p = playerRef.current;
    p.x = TILE * 2.5;
    p.y = TILE * 5;

    const cols = chapter.mapLayout[0].length;
    const rows = chapter.mapLayout.length;
    canvas.width = cols * TILE;
    canvas.height = rows * TILE;

    let frame = 0;
    const lastInteract = { pressed: false };

    const draw = () => {
      frame++;
      const input = inputRef.current!;

      // Movement
      let vx = 0, vy = 0;
      if (input.left) { vx = -SPEED; p.dir = 'left'; }
      if (input.right) { vx = SPEED; p.dir = 'right'; }
      if (input.up) { vy = -SPEED; p.dir = 'up'; }
      if (input.down) { vy = SPEED; p.dir = 'down'; }

      // Normalize diagonal
      if (vx !== 0 && vy !== 0) { vx *= 0.707; vy *= 0.707; }

      // Collision
      const margin = 10;
      const nx = p.x + vx;
      const ny = p.y + vy;
      if (isWalkable(nx, p.y - margin) && isWalkable(nx, p.y + margin)) p.x = nx;
      if (isWalkable(p.x - margin, ny) && isWalkable(p.x + margin, ny)) p.y = ny;

      // Clamp
      p.x = Math.max(TILE * 0.6, Math.min(cols * TILE - TILE * 0.6, p.x));
      p.y = Math.max(TILE * 0.6, Math.min(rows * TILE - TILE * 0.6, p.y));

      // NPC interaction
      if (interactCoolRef.current > 0) interactCoolRef.current--;
      if (input.interact && !lastInteract.pressed && interactCoolRef.current <= 0) {
        for (const npc of chapter.npcs) {
          const nx2 = npc.x * TILE + TILE / 2;
          const ny2 = npc.y * TILE + TILE / 2;
          const dx = p.x - nx2;
          const dy = p.y - ny2;
          if (Math.sqrt(dx * dx + dy * dy) < TILE * 1.2) {
            interactCoolRef.current = 60;
            onInteractNPC(npc);
            break;
          }
        }
        lastInteract.pressed = true;
      } else if (!input.interact) {
        lastInteract.pressed = false;
      }

      // Boss portal check
      const bossPortalCol = Math.floor(chapter.mapLayout[0].length / 2);
      const bossPortalRow = chapter.mapLayout.length - 2;
      const bpx = bossPortalCol * TILE + TILE / 2;
      const bpy = bossPortalRow * TILE + TILE / 2;
      const dBoss = Math.sqrt((p.x - bpx) ** 2 + (p.y - bpy) ** 2);
      if (dBoss < TILE * 0.7 && missionUnlocked) {
        onReachBossPortal();
      }

      // Draw
      const w = canvas.width;
      const h = canvas.height;

      // Background
      ctx.fillStyle = chapter.theme.bg;
      ctx.fillRect(0, 0, w, h);

      // Tiles
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const tile = chapter.mapLayout[row][col];
          const tx = col * TILE;
          const ty = row * TILE;

          if (tile === 0) {
            // Floor
            const floorGrad = ctx.createLinearGradient(tx, ty, tx + TILE, ty + TILE);
            floorGrad.addColorStop(0, chapter.tileColors[0] + 'ee');
            floorGrad.addColorStop(1, chapter.tileColors[0]);
            ctx.fillStyle = floorGrad;
            ctx.fillRect(tx, ty, TILE, TILE);
            // Floor pattern
            ctx.strokeStyle = chapter.tileColors[1] + '22';
            ctx.lineWidth = 1;
            ctx.strokeRect(tx + 2, ty + 2, TILE - 4, TILE - 4);
          } else if (tile === 1) {
            // Wall
            ctx.fillStyle = chapter.tileColors[1] + 'cc';
            ctx.fillRect(tx, ty, TILE, TILE);
            // Wall texture
            ctx.fillStyle = chapter.tileColors[1] + '44';
            ctx.fillRect(tx + 4, ty + 4, TILE - 8, TILE - 8);
          } else if (tile === 2) {
            // NPC tile (floor with marker)
            ctx.fillStyle = chapter.tileColors[0];
            ctx.fillRect(tx, ty, TILE, TILE);
          } else if (tile === 3) {
            // Boss portal tile
            ctx.fillStyle = chapter.tileColors[0];
            ctx.fillRect(tx, ty, TILE, TILE);
          }
        }
      }

      // Boss portal
      const t = Date.now() * 0.002;
      if (missionUnlocked) {
        const pulse = 0.7 + 0.3 * Math.sin(t * 3);
        const portalGrad = ctx.createRadialGradient(bpx, bpy, 0, bpx, bpy, TILE * 0.5);
        portalGrad.addColorStop(0, chapter.tileColors[3] + 'cc');
        portalGrad.addColorStop(1, 'transparent');
        ctx.globalAlpha = pulse;
        ctx.fillStyle = portalGrad;
        ctx.beginPath();
        ctx.arc(bpx, bpy, TILE * 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        // Warning sign
        ctx.fillStyle = chapter.tileColors[3];
        ctx.font = 'bold 15px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('⚔ BATALHA', bpx, bpy - 32);
        ctx.font = '13px monospace';
        ctx.fillStyle = '#ffffffbb';
        ctx.fillText('aproxime-se', bpx, bpy - 15);
        ctx.textAlign = 'start';
      } else {
        // Locked indicator
        ctx.fillStyle = '#7766aa';
        ctx.font = '13px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('[ missões pendentes ]', bpx, bpy - 18);
        ctx.textAlign = 'start';
      }

      // NPCs
      for (const npc of chapter.npcs) {
        const nx2 = npc.x * TILE;
        const ny2 = npc.y * TILE;
        const alreadyMet = metNPCs.includes(npc.id);
        const nearPlayer = Math.sqrt((p.x - (nx2 + TILE/2))**2 + (p.y - (ny2 + TILE/2))**2) < TILE * 1.3;

        // Glow for unmet NPCs
        if (!alreadyMet) {
          ctx.fillStyle = npc.color + '33';
          ctx.beginPath();
          ctx.arc(nx2 + TILE/2, ny2 + TILE/2, TILE * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }

        drawNPCSprite(ctx, nx2 + TILE * 0.1, ny2 + TILE * 0.05, TILE * 0.8, npc.color, npc.name);

        // Name tag
        ctx.fillStyle = alreadyMet ? '#666688' : '#ddbbff';
        ctx.font = 'bold 13px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(npc.name, nx2 + TILE / 2, ny2 + TILE + 6);
        ctx.textAlign = 'start';

        if (alreadyMet) {
          ctx.fillStyle = '#44ff88';
          ctx.font = 'bold 14px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('✓', nx2 + TILE / 2, ny2 - 2);
          ctx.textAlign = 'start';
        } else {
          // Interaction hint when nearby
          const nearDist = Math.sqrt((p.x - (nx2 + TILE/2))**2 + (p.y - (ny2 + TILE/2))**2);
          if (nearDist < TILE * 1.3) {
            ctx.fillStyle = '#ffdd88';
            ctx.font = '12px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('[E] falar', nx2 + TILE / 2, ny2 - 4);
            ctx.textAlign = 'start';
          }
        }
      }

      // Player
      drawPlayerSprite(ctx, p.x - TILE * 0.35, p.y - TILE * 0.4, TILE * 0.7, frame, p.dir);

      // Chapter title overlay
      ctx.fillStyle = chapter.theme.accent + 'ee';
      ctx.font = 'bold 13px monospace';
      ctx.fillText(`Cap.${chapter.id}: ${chapter.subtitle}`, 8, 18);

      // "Palavra convence, exemplo arrasta" fade-in
      if (frame < 200) {
        ctx.globalAlpha = Math.max(0, 1 - frame / 200);
        ctx.fillStyle = chapter.theme.accent;
        ctx.font = '13px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('"Palavra convence, exemplo arrasta."', w / 2, h - 10);
        ctx.textAlign = 'start';
        ctx.globalAlpha = 1;
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [chapter, metNPCs, missionUnlocked]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        display: 'block',
        maxWidth: '100%',
        maxHeight: '100%',
        imageRendering: 'pixelated',
        margin: 'auto',
      }}
    />
  );
}
