import type { PlayerStats } from '../types';

interface HUDProps {
  player: PlayerStats;
  chapter: number;
  chapterTitle: string;
  powers: string[];
}

export default function HUD({ player, chapter, chapterTitle, powers }: HUDProps) {
  const hpPct = Math.max(0, player.hp / player.maxHp);
  const epPct = Math.max(0, player.energy / player.maxEnergy);
  const xpPct = player.xp / player.xpToNext;

  const hpColor = hpPct > 0.6 ? '#44ff88' : hpPct > 0.3 ? '#ffcc44' : '#ff4444';

  return (
    <div className="absolute top-0 left-0 right-0 z-30 pointer-events-none">
      <div
        className="flex items-start justify-between px-4 py-3"
        style={{ background: 'linear-gradient(to bottom, rgba(5,2,15,0.9), transparent)' }}
      >
        {/* Left - Player stats */}
        <div className="flex flex-col gap-1.5" style={{ minWidth: 180 }}>
          <div className="flex items-center gap-2">
            <span style={{ fontFamily: 'monospace', fontSize: 14, fontWeight: 'bold', color: '#cc88ff' }}>ALYCE</span>
            <span style={{ fontFamily: 'monospace', fontSize: 13, color: '#8866aa' }}>Lv.{player.level}</span>
          </div>

          {/* HP bar */}
          <div className="flex items-center gap-2">
            <span style={{ fontFamily: 'monospace', fontSize: 13, color: '#ff4488', width: 20 }}>HP</span>
            <div style={{ width: 110, height: 10, background: '#1a0a1a', border: '1px solid #441133', borderRadius: 3 }}>
              <div style={{
                width: `${hpPct * 100}%`,
                height: '100%',
                background: hpColor,
                borderRadius: 3,
                transition: 'width 0.3s, background 0.3s',
                boxShadow: `0 0 5px ${hpColor}88`,
              }} />
            </div>
            <span style={{ fontFamily: 'monospace', fontSize: 13, color: hpColor }}>{player.hp}/{player.maxHp}</span>
          </div>

          {/* Energy bar */}
          <div className="flex items-center gap-2">
            <span style={{ fontFamily: 'monospace', fontSize: 13, color: '#44aaff', width: 20 }}>EN</span>
            <div style={{ width: 110, height: 8, background: '#0a1a2a', border: '1px solid #112244', borderRadius: 3 }}>
              <div style={{
                width: `${epPct * 100}%`,
                height: '100%',
                background: '#44aaff',
                borderRadius: 3,
                transition: 'width 0.3s',
                boxShadow: '0 0 5px #44aaff88',
              }} />
            </div>
            <span style={{ fontFamily: 'monospace', fontSize: 12, color: '#44aaff' }}>{player.energy}/{player.maxEnergy}</span>
          </div>

          {/* XP bar */}
          <div className="flex items-center gap-2">
            <span style={{ fontFamily: 'monospace', fontSize: 13, color: '#ffcc44', width: 20 }}>XP</span>
            <div style={{ width: 110, height: 5, background: '#1a1000', border: '1px solid #443300', borderRadius: 3 }}>
              <div style={{ width: `${xpPct * 100}%`, height: '100%', background: '#ffcc44', borderRadius: 3 }} />
            </div>
          </div>
        </div>

        {/* Right - Chapter info */}
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-1">
            <span style={{ fontFamily: 'monospace', fontSize: 12, color: '#8866aa' }}>Capítulo {chapter}</span>
          </div>
          <div style={{ fontFamily: 'monospace', fontSize: 13, color: '#cc88ff', textAlign: 'right', fontWeight: 'bold' }}>
            {chapterTitle}
          </div>
          {powers.length > 0 && (
            <div className="flex gap-1 flex-wrap justify-end mt-1">
              {powers.map(p => (
                <span
                  key={p}
                  style={{
                    fontFamily: 'monospace',
                    fontSize: 11,
                    background: '#cc88ff22',
                    border: '1px solid #cc88ff55',
                    color: '#cc88ff',
                    padding: '1px 6px',
                    borderRadius: 3,
                  }}
                >
                  {p}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
