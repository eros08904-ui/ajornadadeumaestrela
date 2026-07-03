import { useEffect, useRef, useState } from 'react';
import type { InputState } from '../types';

interface MobileControlsProps {
  onInput: (state: Partial<InputState>) => void;
  mode: 'explore' | 'battle';
}

export default function MobileControls({ onInput, mode }: MobileControlsProps) {
  const joystickRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);
  const touchRef = useRef<number | null>(null);
  const centerRef = useRef({ x: 0, y: 0 });
  const [activeButtons, setActiveButtons] = useState<Set<string>>(new Set());

  useEffect(() => {
    const joystick = joystickRef.current;
    if (!joystick) return;

    const getCenter = () => {
      const rect = joystick.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    };

    const handleTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      const touch = e.touches[0];
      touchRef.current = touch.identifier;
      centerRef.current = getCenter();
      updateKnob(touch.clientX, touch.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      for (let i = 0; i < e.touches.length; i++) {
        if (e.touches[i].identifier === touchRef.current) {
          updateKnob(e.touches[i].clientX, e.touches[i].clientY);
          break;
        }
      }
    };

    const handleTouchEnd = () => {
      touchRef.current = null;
      if (knobRef.current) {
        knobRef.current.style.transform = 'translate(0, 0)';
      }
      onInput({ up: false, down: false, left: false, right: false });
    };

    const updateKnob = (clientX: number, clientY: number) => {
      const center = centerRef.current;
      const dx = clientX - center.x;
      const dy = clientY - center.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = 45;
      const clampedDist = Math.min(dist, maxDist);
      const angle = Math.atan2(dy, dx);
      const kx = Math.cos(angle) * clampedDist;
      const ky = Math.sin(angle) * clampedDist;

      if (knobRef.current) {
        knobRef.current.style.transform = `translate(${kx}px, ${ky}px)`;
      }

      const threshold = 12;
      onInput({
        up: ky < -threshold,
        down: ky > threshold,
        left: kx < -threshold,
        right: kx > threshold,
      });
    };

    joystick.addEventListener('touchstart', handleTouchStart, { passive: false });
    joystick.addEventListener('touchmove', handleTouchMove, { passive: false });
    joystick.addEventListener('touchend', handleTouchEnd);
    joystick.addEventListener('touchcancel', handleTouchEnd);

    return () => {
      joystick.removeEventListener('touchstart', handleTouchStart);
      joystick.removeEventListener('touchmove', handleTouchMove);
      joystick.removeEventListener('touchend', handleTouchEnd);
      joystick.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [onInput]);

  const handleButtonPress = (key: keyof InputState, active: boolean) => {
    setActiveButtons(prev => {
      const next = new Set(prev);
      if (active) next.add(key); else next.delete(key);
      return next;
    });
    onInput({ [key]: active });
  };

  const btnStyle = (key: string, color: string): React.CSSProperties => ({
    width: 68,
    height: 68,
    borderRadius: '50%',
    border: `2px solid ${activeButtons.has(key) ? color : color + '66'}`,
    background: activeButtons.has(key) ? `${color}55` : `rgba(5,2,15,0.75)`,
    color: color,
    fontSize: 11,
    fontFamily: 'monospace',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    cursor: 'pointer',
    userSelect: 'none',
    touchAction: 'none',
    flexDirection: 'column',
    lineHeight: '1.2',
    transition: 'background 0.08s, border 0.08s',
    boxShadow: activeButtons.has(key) ? `0 0 16px ${color}88` : `0 0 6px ${color}22`,
  });

  const exploreButtons = mode === 'explore' ? [
    { key: 'interact', label: '💬\nFalar', color: '#88ffcc' },
  ] : [
    { key: 'dodge', label: '⚡\nEsquiva', color: '#ffcc44' },
    { key: 'attack', label: '⚔\nAtaque', color: '#ff6644' },
    { key: 'special', label: '✨\nEspecial', color: '#cc88ff' },
    { key: 'block', label: '🛡\nBloquear', color: '#4488ff' },
  ];

  return (
    <div
      className="absolute inset-0 pointer-events-none z-40"
      style={{ touchAction: 'none' }}
    >
      {/* Background overlay at bottom for readability */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 130,
          background: 'linear-gradient(to top, rgba(3,1,10,0.75), transparent)',
          pointerEvents: 'none',
        }}
      />

      {/* Left joystick */}
      <div
        className="absolute pointer-events-auto"
        style={{ bottom: 20, left: 20 }}
      >
        {/* Label */}
        <div style={{ fontFamily: 'monospace', fontSize: 11, color: '#8866aa', textAlign: 'center', marginBottom: 6 }}>
          mover
        </div>
        <div
          ref={joystickRef}
          style={{
            width: 110,
            height: 110,
            borderRadius: '50%',
            background: 'rgba(5,2,15,0.75)',
            border: '2px solid rgba(180,140,255,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            boxShadow: '0 0 20px rgba(100,50,200,0.3)',
          }}
        >
          {/* Direction indicators */}
          {['↑','↓','←','→'].map((arrow, i) => (
            <div
              key={arrow}
              style={{
                position: 'absolute',
                fontSize: 14,
                color: 'rgba(180,140,255,0.4)',
                top: i === 0 ? 8 : i === 1 ? 'auto' : '50%',
                bottom: i === 1 ? 8 : 'auto',
                left: i === 2 ? 8 : i === 3 ? 'auto' : '50%',
                right: i === 3 ? 8 : 'auto',
                transform: i < 2 ? 'translateX(-50%)' : 'translateY(-50%)',
              }}
            >
              {arrow}
            </div>
          ))}
          <div
            ref={knobRef}
            style={{
              width: 46,
              height: 46,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(200,160,255,0.9), rgba(140,80,220,0.7))',
              border: '2px solid #cc88ff',
              transition: 'transform 0.04s',
              position: 'absolute',
              boxShadow: '0 0 12px #cc88ff88',
            }}
          />
        </div>
      </div>

      {/* Right action buttons */}
      <div
        className="absolute pointer-events-auto"
        style={{
          bottom: 20,
          right: 16,
          display: 'flex',
          gap: mode === 'battle' ? 10 : 0,
          flexWrap: 'wrap',
          maxWidth: mode === 'battle' ? 160 : 80,
          justifyContent: 'flex-end',
          alignItems: 'flex-end',
        }}
      >
        {exploreButtons.map(btn => (
          <div
            key={btn.key}
            style={btnStyle(btn.key, btn.color) as React.CSSProperties}
            onTouchStart={e => { e.preventDefault(); handleButtonPress(btn.key as keyof InputState, true); }}
            onTouchEnd={e => { e.preventDefault(); handleButtonPress(btn.key as keyof InputState, false); }}
            onMouseDown={() => handleButtonPress(btn.key as keyof InputState, true)}
            onMouseUp={() => handleButtonPress(btn.key as keyof InputState, false)}
            onMouseLeave={() => handleButtonPress(btn.key as keyof InputState, false)}
          >
            {btn.label.split('\n').map((l, i) => <span key={i} style={{ fontSize: i === 0 ? 20 : 11 }}>{l}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
}
