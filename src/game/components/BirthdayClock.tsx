import { useEffect, useState } from 'react';

interface BirthdayClockProps {
  onClose: () => void;
}

const TARGET_DATE = new Date('2028-01-09T00:00:00');

function getTimeLeft() {
  const now = new Date();
  const diff = TARGET_DATE.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds };
}

function pad(n: number) { return String(n).padStart(2, '0'); }

function UnitBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        style={{
          fontFamily: 'monospace',
          fontSize: 36,
          fontWeight: 'bold',
          color: '#ffffff',
          textShadow: '0 0 20px #cc88ff, 0 0 40px #9944cc',
          background: 'rgba(80, 30, 120, 0.3)',
          border: '1px solid #cc88ff44',
          borderRadius: 4,
          padding: '8px 16px',
          minWidth: 70,
          textAlign: 'center',
        }}
      >
        {pad(value)}
      </div>
      <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#8866aa', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        {label}
      </span>
    </div>
  );
}

export default function BirthdayClock({ onClose }: BirthdayClockProps) {
  const [time, setTime] = useState(getTimeLeft);
  const [stars] = useState(() =>
    Array.from({ length: 100 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 0.5,
      opacity: Math.random() * 0.8 + 0.2,
    }))
  );

  useEffect(() => {
    const interval = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col items-center justify-center overflow-auto"
      style={{ background: 'radial-gradient(ellipse at center, #0a0520 0%, #020108 80%)' }}
    >
      {/* Starfield */}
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
            opacity: s.opacity,
            animation: `pulse ${1.5 + Math.random()}s ease-in-out infinite alternate`,
          }}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center gap-8 max-w-md mx-4 text-center px-4">
        {/* Title */}
        <div>
          <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#8866aa', letterSpacing: '0.2em', marginBottom: 8 }}>
            ★ PÓS-CRÉDITOS ★
          </p>
          <h2
            style={{
              fontFamily: 'monospace',
              fontSize: 20,
              fontWeight: 'bold',
              color: '#cc88ff',
              textShadow: '0 0 20px #cc88ff',
              lineHeight: 1.4,
            }}
          >
            Contagem para o Próximo<br />Capítulo da Sua História
          </h2>
        </div>

        {/* Date info */}
        <div style={{ fontFamily: 'monospace', fontSize: 11, color: '#664488', lineHeight: 2 }}>
          <p>09/01/2027 → 09/01/2028</p>
        </div>

        {/* Timer */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <UnitBox value={time.days} label="Dias" />
          <div style={{ display: 'flex', alignItems: 'center', paddingBottom: 20, color: '#cc88ff', fontSize: 28, fontFamily: 'monospace' }}>:</div>
          <UnitBox value={time.hours} label="Horas" />
          <div style={{ display: 'flex', alignItems: 'center', paddingBottom: 20, color: '#cc88ff', fontSize: 28, fontFamily: 'monospace' }}>:</div>
          <UnitBox value={time.minutes} label="Min" />
          <div style={{ display: 'flex', alignItems: 'center', paddingBottom: 20, color: '#cc88ff', fontSize: 28, fontFamily: 'monospace' }}>:</div>
          <UnitBox value={time.seconds} label="Seg" />
        </div>

        {/* Final message */}
        <div style={{ fontFamily: 'monospace', fontSize: 12, color: '#c8b8e8', lineHeight: 2, maxWidth: 320 }}>
          <p>"Obrigado por todas as memórias.</p>
          <p>Obrigado pelas amizades.</p>
          <p>Obrigado por nunca desistir.</p>
          <br />
          <p style={{ color: '#cc88ff', fontWeight: 'bold', textShadow: '0 0 10px #cc88ff', fontSize: 14 }}>
            Feliz aniversário. ✦
          </p>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            fontFamily: 'monospace',
            fontSize: 11,
            color: '#cc88ff',
            background: 'transparent',
            border: '1px solid #cc88ff44',
            borderRadius: 2,
            padding: '8px 24px',
            cursor: 'pointer',
            letterSpacing: '0.1em',
          }}
        >
          ← Voltar ao Início
        </button>
      </div>
    </div>
  );
}
