import { useEffect, useState } from 'react';
import type { DialogueLine } from '../types';
import { drawCharacterPortrait } from '../utils/portraits';
import { useRef } from 'react';

interface DialogueBoxProps {
  lines: DialogueLine[];
  onComplete: () => void;
  onSkip?: () => void;
}

const PORTRAITS: Record<string, { color: string; hair: string; skin: string }> = {
  alyce: { color: '#cc88ff', hair: '#3a2010', skin: '#f8d8c8' },
  eros: { color: '#44aaff', hair: '#1a0800', skin: '#c8a870' },
  miguel: { color: '#44ff88', hair: '#1a1000', skin: '#f0d8c0' },
  noel: { color: '#ffaa44', hair: '#1a0800', skin: '#c8a870' },
  aysha: { color: '#ff88cc', hair: '#2a1000', skin: '#f0d8c0' },
  rillary: { color: '#88ffcc', hair: '#2a1000', skin: '#c8a870' },
};

function PortraitCanvas({ portraitId, expression }: { portraitId: string; expression?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const p = PORTRAITS[portraitId] || PORTRAITS.alyce;
    drawCharacterPortrait(ctx, 80, 80, p.skin, p.hair, p.color, expression);
  }, [portraitId, expression]);
  return <canvas ref={canvasRef} width={80} height={80} className="rounded" style={{ imageRendering: 'pixelated' }} />;
}

export default function DialogueBox({ lines, onComplete, onSkip }: DialogueBoxProps) {
  const [lineIdx, setLineIdx] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [typingDone, setTypingDone] = useState(false);
  const [visible, setVisible] = useState(false);
  const typingRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const charRef = useRef(0);

  const currentLine = lines[lineIdx];

  useEffect(() => {
    setVisible(true);
  }, []);

  useEffect(() => {
    charRef.current = 0;
    setDisplayText('');
    setTypingDone(false);
    const fullText = currentLine?.text || '';

    const type = () => {
      if (charRef.current < fullText.length) {
        charRef.current++;
        setDisplayText(fullText.slice(0, charRef.current));
        typingRef.current = setTimeout(type, 28);
      } else {
        setTypingDone(true);
      }
    };
    typingRef.current = setTimeout(type, 30);
    return () => { if (typingRef.current) clearTimeout(typingRef.current); };
  }, [lineIdx]);

  const advance = () => {
    if (!typingDone) {
      if (typingRef.current) clearTimeout(typingRef.current);
      setDisplayText(currentLine?.text || '');
      setTypingDone(true);
      return;
    }
    if (lineIdx < lines.length - 1) {
      setLineIdx(i => i + 1);
    } else {
      setVisible(false);
      setTimeout(onComplete, 200);
    }
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'z' || e.key === 'Z') {
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [typingDone, lineIdx]);

  if (!currentLine) return null;

  const hasPortrait = currentLine.portrait && PORTRAITS[currentLine.portrait];
  const speakerColor = hasPortrait ? (PORTRAITS[currentLine.portrait!]?.color || '#cc88ff') : '#ccaaee';

  return (
    <div
      className="absolute bottom-0 left-0 right-0 z-30 p-3 transition-all duration-300"
      style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}
      onClick={advance}
    >
      <div
        className="relative max-w-2xl mx-auto rounded"
        style={{
          background: 'rgba(5, 2, 15, 0.94)',
          border: '2px solid #7755bb',
          boxShadow: '0 0 30px rgba(100, 50, 200, 0.4), inset 0 0 20px rgba(80, 30, 150, 0.1)',
        }}
      >
        {/* Corner decorations */}
        <div style={{ position: 'absolute', top: 4, left: 4, width: 8, height: 8, borderTop: '2px solid #cc88ff', borderLeft: '2px solid #cc88ff' }} />
        <div style={{ position: 'absolute', top: 4, right: 4, width: 8, height: 8, borderTop: '2px solid #cc88ff', borderRight: '2px solid #cc88ff' }} />
        <div style={{ position: 'absolute', bottom: 4, left: 4, width: 8, height: 8, borderBottom: '2px solid #cc88ff', borderLeft: '2px solid #cc88ff' }} />
        <div style={{ position: 'absolute', bottom: 4, right: 4, width: 8, height: 8, borderBottom: '2px solid #cc88ff', borderRight: '2px solid #cc88ff' }} />

        <div className="flex gap-3 p-4 items-start">
          {hasPortrait && (
            <div className="flex-shrink-0">
              <div style={{ border: `2px solid ${speakerColor}44`, borderRadius: 4, padding: 2 }}>
                <PortraitCanvas portraitId={currentLine.portrait!} expression={currentLine.expression} />
              </div>
            </div>
          )}
          <div className="flex-1 min-w-0">
            {currentLine.speaker && (
              <p className="font-bold mb-2 font-mono tracking-wider" style={{ fontSize: 15, color: speakerColor, textShadow: `0 0 8px ${speakerColor}` }}>
                {currentLine.speaker}
              </p>
            )}
            <p className="leading-relaxed font-mono" style={{ fontSize: 15, color: '#e8d8ff', lineHeight: 1.7 }}>
              {displayText}
              {!typingDone && <span className="animate-pulse">▌</span>}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center px-4 pb-3">
          <span className="font-mono" style={{ fontSize: 13, color: '#554477' }}>
            {lineIdx + 1}/{lines.length}
          </span>
          <div className="flex gap-3 items-center">
            {onSkip && (
              <button onClick={e => { e.stopPropagation(); onSkip(); }} className="font-mono" style={{ fontSize: 13, color: '#554477' }}>
                [pular]
              </button>
            )}
            {typingDone && (
              <span className="font-mono animate-bounce" style={{ fontSize: 14, color: '#cc88ff' }}>
                {lineIdx < lines.length - 1 ? '▶ continuar' : '▶ fechar'}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
