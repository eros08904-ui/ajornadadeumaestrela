import { useEffect, useRef, useState } from 'react';
import { hasSave } from '../systems/saveSystem';

interface TitleScreenProps {
  onStart: () => void;
  onContinue: () => void;
  onAlbum: () => void;
  onAchievements: () => void;
  onSettings: () => void;
}

export default function TitleScreen({ onStart, onContinue, onAlbum, onAchievements, onSettings }: TitleScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const starsRef = useRef<Array<{ x: number; y: number; size: number; speed: number; brightness: number; phase: number }>>([]);
  const [menuIndex, setMenuIndex] = useState(0);
  const [showMessage, setShowMessage] = useState(true);
  const [hasSaveData] = useState(hasSave);

  const menuItems = [
    { label: 'Começar Jornada', action: onStart },
    { label: 'Continuar', action: onContinue, disabled: !hasSaveData },
    { label: 'Álbum de Memórias', action: onAlbum },
    { label: 'Conquistas', action: onAchievements },
    { label: 'Configurações', action: onSettings },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Generate stars
    starsRef.current = Array.from({ length: 200 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 2.5 + 0.5,
      speed: Math.random() * 0.0002 + 0.0001,
      brightness: Math.random(),
      phase: Math.random() * Math.PI * 2,
    }));

    let t = 0;
    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      t += 0.016;

      // Background gradient
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#050a18');
      grad.addColorStop(0.5, '#0a0520');
      grad.addColorStop(1, '#050a18');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Stars
      starsRef.current.forEach(star => {
        const brightness = 0.4 + 0.6 * Math.abs(Math.sin(t * star.speed * 1000 + star.phase));
        const alpha = brightness;
        const x = star.x * w;
        const y = star.y * h;
        ctx.beginPath();
        ctx.arc(x, y, star.size * brightness, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 220, ${alpha})`;
        ctx.fill();

        // Glow effect for bigger stars
        if (star.size > 1.5) {
          const glow = ctx.createRadialGradient(x, y, 0, x, y, star.size * 4 * brightness);
          glow.addColorStop(0, `rgba(160, 160, 255, ${alpha * 0.3})`);
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(x, y, star.size * 4 * brightness, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Shooting star
      const st = (t * 0.3) % 10;
      if (st < 1) {
        const sx = w * 0.8 * st;
        const sy = h * 0.1 + h * 0.2 * st;
        ctx.strokeStyle = `rgba(255,255,180,${1 - st})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - 60, sy - 30);
        ctx.stroke();
      }

      animRef.current = requestAnimationFrame(draw);
    };
    draw();

    const timer = setTimeout(() => setShowMessage(false), 5000);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animRef.current);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') setMenuIndex(i => (i - 1 + menuItems.length) % menuItems.length);
      if (e.key === 'ArrowDown') setMenuIndex(i => (i + 1) % menuItems.length);
      if (e.key === 'Enter' || e.key === ' ') {
        const item = menuItems[menuIndex];
        if (!item.disabled) item.action();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuIndex, menuItems]);

  return (
    <div className="relative w-full h-full overflow-hidden" style={{ background: '#050a18' }}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        {showMessage && (
          <div
            className="absolute inset-0 flex items-center justify-center bg-black/85 z-20 animate-fade-in"
            onClick={() => setShowMessage(false)}
          >
            <div className="max-w-lg mx-6 text-center font-mono" style={{ color: '#e8d8ff' }}>
              <p style={{ fontSize: 26, fontWeight: 'bold', marginBottom: 24, color: '#cc88ff', textShadow: '0 0 20px #cc88ff' }}>
                FELIZ ANIVERSÁRIOOOO 🎉
              </p>
              <p style={{ fontSize: 16, lineHeight: 2.1, opacity: 0.92 }}>
                Obrigado pela pessoa que você foi este ano.<br /><br />
                Pelas risadas.<br />
                Pelas amizades.<br />
                Pelas dificuldades que enfrentou.<br />
                Pelos sonhos que construiu.<br /><br />
                Esta não é apenas uma história.<br /><br />
                <em>É uma homenagem à sua jornada.</em><br /><br />
                <strong style={{ color: '#ffffff', fontSize: 17 }}>Bem-vinda à sua própria aventura.</strong>
              </p>
              <button
                onClick={() => setShowMessage(false)}
                style={{
                  marginTop: 32,
                  padding: '10px 24px',
                  fontSize: 14,
                  fontFamily: 'monospace',
                  border: '1px solid #cc88ff',
                  borderRadius: 4,
                  color: '#cc88ff',
                  background: 'transparent',
                  cursor: 'pointer',
                  animation: 'pulse 1.5s ease-in-out infinite',
                }}
              >
                [ toque ou pressione qualquer tecla ]
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-col items-center gap-2 w-full max-w-sm px-4">
          {/* Title */}
          <div className="text-center mb-4">
            <p className="text-xs tracking-widest mb-1" style={{ color: '#8866aa' }}>A JORNADA DE</p>
            <h1 className="text-4xl font-bold font-mono tracking-wider mb-1" style={{
              color: '#ffffff',
              textShadow: '0 0 30px #cc88ff, 0 0 60px #9944cc'
            }}>
              UMA ESTRELA
            </h1>
            <div className="flex items-center justify-center gap-2 mt-2">
              <div style={{ width: 40, height: 1, background: 'linear-gradient(to right, transparent, #cc88ff)' }} />
              <span className="text-xs" style={{ color: '#cc88ff' }}>✦</span>
              <div style={{ width: 40, height: 1, background: 'linear-gradient(to left, transparent, #cc88ff)' }} />
            </div>
          </div>

          {/* Menu */}
          <div className="w-full flex flex-col gap-2 mt-4">
            {menuItems.map((item, i) => (
              <button
                key={item.label}
                onClick={() => !item.disabled && item.action()}
                onMouseEnter={() => setMenuIndex(i)}
                onTouchStart={() => setMenuIndex(i)}
                disabled={item.disabled}
                className="relative w-full font-mono transition-all duration-150"
                style={{
                  padding: '12px 24px',
                  fontSize: 16,
                  color: item.disabled ? '#444466' : i === menuIndex ? '#ffffff' : '#bbaadd',
                  background: i === menuIndex ? 'rgba(100, 50, 150, 0.35)' : 'rgba(5,2,15,0.4)',
                  border: i === menuIndex ? '1px solid #cc88ff66' : '1px solid transparent',
                  textShadow: i === menuIndex ? '0 0 18px #cc88ff' : 'none',
                  cursor: item.disabled ? 'not-allowed' : 'pointer',
                  borderRadius: 4,
                }}
              >
                {i === menuIndex && <span style={{ position: 'absolute', left: 16, color: '#cc88ff', fontSize: 14 }}>★</span>}
                {item.label}
                {item.disabled && <span style={{ marginLeft: 8, fontSize: 12, opacity: 0.5 }}>(sem save)</span>}
              </button>
            ))}
          </div>

          <p style={{ marginTop: 24, fontSize: 13, fontFamily: 'monospace', color: '#553377' }}>
            ↑↓ navegar · ENTER selecionar · ou toque
          </p>
        </div>
      </div>
    </div>
  );
}
