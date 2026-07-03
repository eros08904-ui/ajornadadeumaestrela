interface MemoryAlbumProps {
  memories: string[];
  onClose: () => void;
}

const ALL_MEMORIES = [
  { id: 'ch1_bully', chapter: 1, title: 'Superando o Bully', description: 'O dia em que Alyce decidiu não deixar mais ninguém diminuí-la.' },
  { id: 'ch2_courage', chapter: 2, title: 'A Coragem de Defender', description: 'Alyce tomou partido por colegas injustiçados na Escola Cidade.' },
  { id: 'ch3_friends', chapter: 3, title: 'Os Amigos do CPM', description: 'Eros, Miguel, Noel, Aysha e Rillary — amizades para a vida.' },
  { id: 'ch3_festa_aysha', chapter: 3, title: 'Festa Surpresa de Aysha', description: 'Um momento de alegria e carinho entre os amigos.' },
  { id: 'ch3_7setembro', chapter: 3, title: '7 de Setembro', description: 'Um dia difícil, mas cheio de aprendizados sobre resiliência.' },
  { id: 'ch3_praia', chapter: 3, title: 'Praia de Madre de Deus', description: 'O pôr do sol com os amigos. Um final de capítulo inesquecível.' },
  { id: 'ch3_cadoche', chapter: 3, title: 'CADOCHE', description: '"Quem ensina também aprende." Alyce descobriu seu dom de ensinar.' },
  { id: 'ch4_judo', chapter: 4, title: 'Judô', description: 'Força, equilíbrio e respeito. O Judô moldou a Alyce.' },
  { id: 'ch4_capoeira', chapter: 4, title: 'Capoeira', description: 'Ginga, malícia e arte. A alma brasileira de Alyce.' },
  { id: 'ch4_festa_miguel', chapter: 4, title: 'Festa de Miguel', description: 'Tema Brasil. Uma celebração de amizade e alegria.' },
  { id: 'ch4_alamar', chapter: 4, title: 'Cerimônia do Alamar', description: 'Reconhecimento pela dedicação e excelência no CPM.' },
  { id: 'ch4_tenente', chapter: 4, title: '1º Tenente', description: 'Exemplo da Companhia. O título mais honroso da jornada.' },
];

const CHAPTER_COLORS: Record<number, string> = {
  1: '#e8c45a',
  2: '#4488dd',
  3: '#88cc44',
  4: '#ddcc44',
};

export default function MemoryAlbum({ memories, onClose }: MemoryAlbumProps) {
  const unlockedCount = memories.length;
  const totalCount = ALL_MEMORIES.length;

  return (
    <div
      className="absolute inset-0 z-50 overflow-auto"
      style={{ background: 'rgba(5, 2, 15, 0.97)' }}
    >
      {/* Header */}
      <div
        className="sticky top-0 flex items-center justify-between px-4 py-3"
        style={{ background: 'rgba(5, 2, 15, 0.95)', borderBottom: '1px solid #cc88ff33', zIndex: 10 }}
      >
        <div>
          <h2 style={{ fontFamily: 'monospace', fontSize: 18, color: '#cc88ff', fontWeight: 'bold' }}>
            Álbum de Memórias
          </h2>
          <p style={{ fontFamily: 'monospace', fontSize: 10, color: '#8866aa' }}>
            {unlockedCount}/{totalCount} memórias desbloqueadas
          </p>
        </div>
        <button
          onClick={onClose}
          style={{
            fontFamily: 'monospace',
            fontSize: 11,
            color: '#cc88ff',
            background: 'transparent',
            border: '1px solid #cc88ff44',
            borderRadius: 2,
            padding: '4px 12px',
            cursor: 'pointer',
          }}
        >
          ← Fechar
        </button>
      </div>

      {/* Progress bar */}
      <div style={{ padding: '8px 16px', borderBottom: '1px solid #221133' }}>
        <div style={{ height: 4, background: '#1a0a2e', borderRadius: 2 }}>
          <div
            style={{
              height: '100%',
              width: `${(unlockedCount / totalCount) * 100}%`,
              background: 'linear-gradient(to right, #cc88ff, #9944cc)',
              borderRadius: 2,
              transition: 'width 0.5s',
            }}
          />
        </div>
      </div>

      {/* Memories grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: 12,
          padding: 16,
        }}
      >
        {ALL_MEMORIES.map(mem => {
          const isUnlocked = memories.includes(mem.id);
          const accentColor = CHAPTER_COLORS[mem.chapter] || '#cc88ff';

          return (
            <div
              key={mem.id}
              style={{
                background: isUnlocked ? `rgba(100, 50, 150, 0.15)` : 'rgba(20, 10, 30, 0.6)',
                border: `1px solid ${isUnlocked ? accentColor + '44' : '#221133'}`,
                borderRadius: 4,
                padding: 12,
                opacity: isUnlocked ? 1 : 0.5,
                transition: 'all 0.3s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <span
                  style={{
                    fontFamily: 'monospace',
                    fontSize: 9,
                    color: accentColor,
                    border: `1px solid ${accentColor}55`,
                    padding: '1px 6px',
                    borderRadius: 2,
                  }}
                >
                  Cap. {mem.chapter}
                </span>
                {isUnlocked && <span style={{ color: '#44ff88', fontSize: 12 }}>✓</span>}
                {!isUnlocked && <span style={{ color: '#444466', fontSize: 10 }}>🔒</span>}
              </div>

              <h3
                style={{
                  fontFamily: 'monospace',
                  fontSize: 12,
                  fontWeight: 'bold',
                  color: isUnlocked ? '#e8d8ff' : '#443366',
                  marginBottom: 4,
                }}
              >
                {isUnlocked ? mem.title : '???'}
              </h3>

              <p
                style={{
                  fontFamily: 'monospace',
                  fontSize: 9,
                  color: isUnlocked ? '#9988aa' : '#332244',
                  lineHeight: 1.5,
                }}
              >
                {isUnlocked ? mem.description : 'Complete o capítulo para desbloquear.'}
              </p>
            </div>
          );
        })}
      </div>

      {unlockedCount === 0 && (
        <div className="text-center py-8">
          <p style={{ fontFamily: 'monospace', color: '#443366', fontSize: 12 }}>
            Comece a jornada para desbloquear memórias.
          </p>
        </div>
      )}
    </div>
  );
}
