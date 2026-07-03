import { useEffect, useState } from 'react';

interface ChapterCompleteProps {
  chapter: number;
  title: string;
  message: string;
  powerUnlocked?: string;
  onContinue: () => void;
}

export default function ChapterComplete({ chapter, title, message, powerUnlocked, onContinue }: ChapterCompleteProps) {
  const [phase, setPhase] = useState<'fade' | 'content' | 'done'>('fade');
  const [stars, _] = useState(() =>
    Array.from({ length: 80 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 2,
    }))
  );

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('content'), 500);
    return () => clearTimeout(t1);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (phase === 'content' && (e.key === 'Enter' || e.key === ' ')) onContinue();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [phase, onContinue]);

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center, #1a0a2e 0%, #050210 70%)',
        opacity: phase === 'fade' ? 0 : 1,
        transition: 'opacity 0.5s',
      }}
    >
      {/* Stars */}
      {stars.map((s, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            borderRadius: '50%',
            background: '#ffffff',
            opacity: 0.6 + Math.random() * 0.4,
            animation: `pulse ${1 + s.delay}s ease-in-out infinite alternate`,
          }}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center gap-6 max-w-md mx-4 text-center">
        {/* Chapter badge */}
        <div
          style={{
            border: '2px solid #cc88ff',
            borderRadius: 4,
            padding: '4px 16px',
            color: '#cc88ff',
            fontFamily: 'monospace',
            fontSize: 11,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            boxShadow: '0 0 20px #cc88ff44',
          }}
        >
          Capítulo {chapter} Concluído
        </div>

        {/* Title */}
        <h2
          style={{
            fontFamily: 'monospace',
            fontSize: 28,
            fontWeight: 'bold',
            color: '#ffffff',
            textShadow: '0 0 40px #cc88ff, 0 0 80px #9944cc',
            lineHeight: 1.2,
          }}
        >
          {title}
        </h2>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%' }}>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, transparent, #cc88ff)' }} />
          <span style={{ color: '#cc88ff', fontSize: 16 }}>✦</span>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(to left, transparent, #cc88ff)' }} />
        </div>

        {/* Power unlocked */}
        {powerUnlocked && (
          <div
            style={{
              background: 'rgba(100, 50, 150, 0.3)',
              border: '1px solid #cc88ff55',
              borderRadius: 4,
              padding: '8px 20px',
              fontFamily: 'monospace',
            }}
          >
            <p style={{ color: '#8866aa', fontSize: 10, marginBottom: 4, letterSpacing: '0.1em' }}>PODER DESBLOQUEADO</p>
            <p style={{ color: '#cc88ff', fontSize: 16, fontWeight: 'bold', textShadow: '0 0 12px #cc88ff' }}>
              ★ {powerUnlocked} ★
            </p>
          </div>
        )}

        {/* Message */}
        <p
          style={{
            fontFamily: 'monospace',
            fontSize: 13,
            color: '#c8b8e8',
            lineHeight: 1.8,
            fontStyle: 'italic',
          }}
        >
          "{message}"
        </p>

        {/* Continue button */}
        <button
          onClick={onContinue}
          style={{
            marginTop: 16,
            padding: '10px 32px',
            fontFamily: 'monospace',
            fontSize: 12,
            color: '#cc88ff',
            background: 'transparent',
            border: '1px solid #cc88ff',
            borderRadius: 2,
            cursor: 'pointer',
            letterSpacing: '0.1em',
            animation: 'pulse 1.5s ease-in-out infinite',
            boxShadow: '0 0 10px #cc88ff44',
          }}
        >
          ▶ CONTINUAR A JORNADA
        </button>

        <p style={{ color: '#443366', fontFamily: 'monospace', fontSize: 10 }}>
          ENTER ou toque para continuar
        </p>
      </div>
    </div>
  );
}
