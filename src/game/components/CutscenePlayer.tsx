import { useEffect, useState } from 'react';
import type { DialogueLine } from '../types';
import DialogueBox from './DialogueBox';

interface CutscenePlayerProps {
  dialogueId: string;
  lines: DialogueLine[];
  backgroundGradient?: string;
  onComplete: () => void;
}

export default function CutscenePlayer({ dialogueId, lines, backgroundGradient, onComplete }: CutscenePlayerProps) {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setFadeIn(true), 50);
    return () => clearTimeout(t);
  }, []);

  const bg = backgroundGradient || 'linear-gradient(135deg, #050210 0%, #0a0520 50%, #050210 100%)';

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col"
      style={{
        background: bg,
        opacity: fadeIn ? 1 : 0,
        transition: 'opacity 0.6s',
      }}
    >
      {/* Cinematic bars */}
      <div style={{ height: 40, background: '#000000cc', flexShrink: 0 }} />

      {/* Content area */}
      <div className="flex-1 relative flex items-center justify-center">
        {/* Abstract scene background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: bg,
            opacity: 0.8,
          }}
        />

        {/* Cutscene ID label */}
        <div
          style={{
            position: 'absolute',
            top: 8,
            left: 16,
            fontFamily: 'monospace',
            fontSize: 9,
            color: '#cc88ff44',
            letterSpacing: '0.1em',
          }}
        >
          {dialogueId}
        </div>

        {/* Particle overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at 50% 30%, rgba(100,50,200,0.15) 0%, transparent 70%)',
          }}
        />

        {/* Skip button */}
        <button
          onClick={onComplete}
          style={{
            position: 'absolute',
            top: 8,
            right: 16,
            fontFamily: 'monospace',
            fontSize: 9,
            color: '#444466',
            background: 'transparent',
            border: '1px solid #33224466',
            borderRadius: 2,
            padding: '3px 10px',
            cursor: 'pointer',
            letterSpacing: '0.1em',
          }}
        >
          PULAR [ESC]
        </button>
      </div>

      {/* Bottom bar */}
      <div style={{ height: 40, background: '#000000cc', flexShrink: 0 }} />

      {/* Dialogue Box */}
      <DialogueBox
        lines={lines}
        onComplete={onComplete}
        onSkip={onComplete}
      />
    </div>
  );
}
