import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { GameState, InputState, NPC, PlayerStats, SaveData } from './game/types';
import { CHAPTERS } from './game/data/chapters';
import { BOSSES } from './game/data/bosses';
import { DIALOGUES } from './game/data/dialogues';
import { loadSave, writeSave, deleteSave, addXP, DEFAULT_SAVE } from './game/systems/saveSystem';

import TitleScreen from './game/components/TitleScreen';
import DialogueBox from './game/components/DialogueBox';
import BattleScreen from './game/components/BattleScreen';
import ExplorationMap from './game/components/ExplorationMap';
import HUD from './game/components/HUD';
import MobileControls from './game/components/MobileControls';
import ChapterComplete from './game/components/ChapterComplete';
import MemoryAlbum from './game/components/MemoryAlbum';
import BirthdayClock from './game/components/BirthdayClock';
import CutscenePlayer from './game/components/CutscenePlayer';

const DEFAULT_INPUT: InputState = {
  up: false, down: false, left: false, right: false,
  attack: false, special: false, dodge: false, interact: false, block: false,
};

// Chapter 3 has two bosses (solidão first, then insegurança, then the chapter continues with insegurança as the "main" boss)
const CHAPTER_BOSS_SEQUENCE: Record<number, string[]> = {
  1: ['bully'],
  2: ['pessoas_mas'],
  3: ['solidao', 'inseguranca'],
  4: ['sombras'],
};

export default function App() {
  const [save, setSave] = useState<SaveData>(() => loadSave());
  const [gameState, setGameState] = useState<GameState>('TITLE');
  const [activeDialogueId, setActiveDialogueId] = useState<string | null>(null);
  const [activeCutsceneId, setActiveCutsceneId] = useState<string | null>(null);
  const [activeBossId, setActiveBossId] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);
  const [chapterCompleteMeta, setChapterCompleteMeta] = useState<{ chapter: number; power: string; message: string } | null>(null);
  const [bossSequenceIndex, setBossSequenceIndex] = useState(0);
  const [showMobileControls, setShowMobileControls] = useState(() =>
    'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 900
  );

  const inputRef = useRef<InputState>({ ...DEFAULT_INPUT });
  const keysHeld = useRef<Set<string>>(new Set());

  const currentChapter = useMemo(() => CHAPTERS.find(c => c.id === save.chapter) || CHAPTERS[0], [save.chapter]);
  const currentBossId = CHAPTER_BOSS_SEQUENCE[save.chapter]?.[bossSequenceIndex] ?? currentChapter.bossId;
  const currentBoss = BOSSES[currentBossId] || BOSSES[currentChapter.bossId];

  // Keyboard input
  useEffect(() => {
    const keyMap: Record<string, keyof InputState> = {
      ArrowUp: 'up', KeyW: 'up', w: 'up',
      ArrowDown: 'down', KeyS: 'down', s: 'down',
      ArrowLeft: 'left', KeyA: 'left', a: 'left',
      ArrowRight: 'right', KeyD: 'right', d: 'right',
      KeyZ: 'attack', z: 'attack',
      KeyX: 'special', x: 'special',
      KeyC: 'dodge', c: 'dodge',
      KeyV: 'block', v: 'block',
      Space: 'interact', KeyE: 'interact', e: 'interact',
    };

    const onDown = (e: KeyboardEvent) => {
      const key = keyMap[e.code] || keyMap[e.key];
      if (key) { (inputRef.current as Record<string, boolean>)[key] = true; keysHeld.current.add(e.code); }
      // Escape from cutscene
      if (e.key === 'Escape' && activeCutsceneId) {
        setActiveCutsceneId(null);
        setGameState('EXPLORING');
      }
    };
    const onUp = (e: KeyboardEvent) => {
      const key = keyMap[e.code] || keyMap[e.key];
      if (key) { (inputRef.current as Record<string, boolean>)[key] = false; keysHeld.current.delete(e.code); }
    };

    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, [activeCutsceneId]);

  // Autosave every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (gameState === 'EXPLORING') writeSave(save);
    }, 30000);
    return () => clearInterval(interval);
  }, [save, gameState]);

  const showNotification = useCallback((msg: string, duration = 3000) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), duration);
  }, []);

  const updateSave = useCallback((updates: Partial<SaveData>) => {
    setSave(prev => {
      const next = { ...prev, ...updates };
      writeSave(next);
      return next;
    });
  }, []);

  // --- Navigation ---

  const startNewGame = useCallback(() => {
    const fresh = { ...DEFAULT_SAVE };
    writeSave(fresh);
    setSave(fresh);
    setBossSequenceIndex(0);
    setActiveCutsceneId(currentChapter.introCutsceneId);
    setGameState('CUTSCENE');
  }, [currentChapter]);

  const continueGame = useCallback(() => {
    const loaded = loadSave();
    setSave(loaded);
    setBossSequenceIndex(0);
    setGameState('EXPLORING');
  }, []);

  // --- NPC Interaction ---

  const handleInteractNPC = useCallback((npc: NPC) => {
    if (!DIALOGUES[npc.dialogueId]) return;
    setActiveDialogueId(npc.dialogueId);
    setGameState('DIALOGUE');

    // Mark NPC as met
    if (!save.metNPCs.includes(npc.id)) {
      const newMet = [...save.metNPCs, npc.id];
      // Check if this completes a mission objective
      const newCompleted = [...save.completedMissions];

      // Map NPC IDs to objectives
      const npcObjectiveMap: Record<string, string> = {
        professor: 'ch1_talk_professor',
        colega_ch1: 'ch1_talk_colega',
        mural: 'ch1_read_mural',
        bibliotecaria: 'ch2_talk_biblio',
        amiga_ch2: 'ch2_talk_sofia',
        eros: 'ch3_meet_eros_obj',
        miguel: 'ch3_meet_miguel_obj',
        noel: 'ch3_meet_noel_obj',
        aysha: 'ch3_meet_aysha_obj',
        rillary: 'ch3_meet_rillary_obj',
        sensei: 'ch4_judo_obj',
        mestre: 'ch4_capoeira_obj',
        eros_ch4: 'ch4_miguel_party',
      };

      const objective = npcObjectiveMap[npc.id];
      if (objective && !newCompleted.includes(objective)) {
        newCompleted.push(objective);
        showNotification(`✓ Objetivo concluído: ${npc.name}`);
      }

      updateSave({ metNPCs: newMet, completedMissions: newCompleted });
    }
  }, [save, updateSave, showNotification]);

  // --- Mission Unlock Check ---
  const allMissionsComplete = useMemo(() => {
    if (!currentChapter) return false;
    const requiredObjectives: string[] = [];
    currentChapter.missions.forEach(m => {
      m.objectives.forEach(o => {
        // Skip boss objectives - those complete after defeating the boss
        if (!o.id.includes('boss') && !o.id.includes('face') && !o.id.includes('boss1') && !o.id.includes('boss2')) {
          requiredObjectives.push(o.id);
        }
      });
    });
    // For boss-gate: need to have met key NPCs first
    const keyNPCsForChapter: Record<number, number> = { 1: 2, 2: 1, 3: 4, 4: 2 };
    const npcMet = save.metNPCs.filter(id => {
      const npc = currentChapter.npcs.find(n => n.id === id);
      return !!npc;
    });
    return npcMet.length >= (keyNPCsForChapter[save.chapter] || 1);
  }, [save.completedMissions, save.metNPCs, currentChapter, save.chapter]);

  // --- Boss Portal ---
  const handleBossPortal = useCallback(() => {
    if (!allMissionsComplete) return;
    const bossId = CHAPTER_BOSS_SEQUENCE[save.chapter]?.[bossSequenceIndex] ?? currentChapter.bossId;
    const boss = BOSSES[bossId];
    if (!boss) return;

    // Show pre-battle cutscene
    setActiveCutsceneId(boss.preCutsceneId);
    setActiveBossId(bossId);
    setGameState('CUTSCENE');
  }, [allMissionsComplete, save.chapter, bossSequenceIndex, currentChapter]);

  // --- Dialogue Complete ---
  const handleDialogueComplete = useCallback(() => {
    setActiveDialogueId(null);
    setGameState('EXPLORING');
  }, []);

  // --- Cutscene Complete ---
  const handleCutsceneComplete = useCallback(() => {
    const cutsceneId = activeCutsceneId;
    setActiveCutsceneId(null);

    // If this was a pre-boss cutscene, start the battle
    const bossId = activeBossId || currentBossId;
    const boss = BOSSES[bossId];
    if (boss && cutsceneId === boss.preCutsceneId) {
      setGameState('BATTLE');
      return;
    }

    // If this was a post-boss cutscene, handle chapter progression
    if (boss && cutsceneId === boss.postCutsceneId) {
      const sequence = CHAPTER_BOSS_SEQUENCE[save.chapter] || [currentChapter.bossId];
      const nextBossIdx = bossSequenceIndex + 1;

      if (nextBossIdx < sequence.length) {
        // More bosses in this chapter
        setBossSequenceIndex(nextBossIdx);
        const nextBossId = sequence[nextBossIdx];
        const nextBoss = BOSSES[nextBossId];
        if (nextBoss) {
          setTimeout(() => {
            setActiveCutsceneId(nextBoss.preCutsceneId);
            setActiveBossId(nextBossId);
            setGameState('CUTSCENE');
          }, 1000);
        }
      } else {
        // All bosses defeated — chapter complete!
        const lastBossId = sequence[sequence.length - 1];
        const lastBoss = BOSSES[lastBossId];
        setBossSequenceIndex(0);
        setChapterCompleteMeta({
          chapter: save.chapter,
          power: lastBoss?.unlocksPower || '',
          message: lastBoss?.message || '',
        });
        setGameState('CHAPTER_COMPLETE');
      }
      return;
    }

    // Otherwise just return to exploring
    setGameState('EXPLORING');
  }, [activeCutsceneId, activeBossId, bossSequenceIndex, save.chapter, currentBossId, currentChapter]);

  // --- Battle Victory ---
  const handleVictory = useCallback((xpGained: number) => {
    const updatedPlayer = addXP(save.player, xpGained);
    const bossId = activeBossId || currentBossId;
    const boss = BOSSES[bossId];

    // Add power
    const newPowers = boss && !updatedPlayer.powers.includes(boss.unlocksPower)
      ? [...updatedPlayer.powers, boss.unlocksPower]
      : updatedPlayer.powers;

    const newDefeated = boss && !save.defeatedBosses.includes(bossId)
      ? [...save.defeatedBosses, bossId]
      : save.defeatedBosses;

    // Add memory
    const memoryMap: Record<string, string> = {
      bully: 'ch1_bully',
      pessoas_mas: 'ch2_courage',
      solidao: 'ch3_friends',
      inseguranca: 'ch3_praia',
      sombras: 'ch4_tenente',
    };
    const newMemories = [...save.memories];
    const memKey = memoryMap[bossId];
    if (memKey && !newMemories.includes(memKey)) newMemories.push(memKey);

    updateSave({
      player: { ...updatedPlayer, powers: newPowers },
      defeatedBosses: newDefeated,
      memories: newMemories,
    });

    showNotification(`+${xpGained} XP! ${boss?.unlocksPower ? `Poder desbloqueado: ${boss.unlocksPower}!` : ''}`);

    // Show post-battle cutscene
    if (boss) {
      setActiveCutsceneId(boss.postCutsceneId);
      setGameState('CUTSCENE');
    }
  }, [activeBossId, currentBossId, save, updateSave, showNotification]);

  // --- Battle Defeat ---
  const handleDefeat = useCallback(() => {
    // Restore some HP and retry
    updateSave({ player: { ...save.player, hp: Math.floor(save.player.maxHp * 0.5) } });
    showNotification('Você foi derrotado... tente novamente.');
    setActiveBossId(null);
    setGameState('EXPLORING');
  }, [save, updateSave, showNotification]);

  // --- Chapter Complete → Next Chapter ---
  const handleChapterContinue = useCallback(() => {
    const nextChapterId = save.chapter + 1;

    if (nextChapterId > CHAPTERS.length) {
      // Game complete! Show birthday clock
      setChapterCompleteMeta(null);
      setGameState('BIRTHDAY_CLOCK');
      return;
    }

    const nextChapter = CHAPTERS.find(c => c.id === nextChapterId);
    if (!nextChapter) return;

    updateSave({
      chapter: nextChapterId,
      chapterState: 'intro',
      missionIndex: 0,
    });

    setChapterCompleteMeta(null);
    setBossSequenceIndex(0);

    // Show intro cutscene for next chapter
    setActiveCutsceneId(nextChapter.introCutsceneId);
    setGameState('CUTSCENE');
  }, [save.chapter, updateSave]);

  // --- Mobile input handler ---
  const handleMobileInput = useCallback((partial: Partial<InputState>) => {
    Object.assign(inputRef.current, partial);
  }, []);

  // Get chapter background gradient for cutscenes
  const getCutsceneBg = (chapterId: number) => {
    const themes: Record<number, string> = {
      1: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      2: 'linear-gradient(135deg, #0a1628 0%, #1a3a5c 50%, #0a2040 100%)',
      3: 'linear-gradient(135deg, #0d1a0d 0%, #1a3a1a 50%, #0d2a0d 100%)',
      4: 'linear-gradient(135deg, #1a1a0d 0%, #3a3a0d 50%, #1a2a0d 100%)',
    };
    return themes[chapterId] || 'linear-gradient(135deg, #050210 0%, #0a0520 100%)';
  };

  // ===== RENDER =====
  return (
    <div className="relative w-full h-full overflow-hidden" style={{ background: '#050210' }}>

      {/* TITLE SCREEN */}
      {gameState === 'TITLE' && (
        <TitleScreen
          onStart={startNewGame}
          onContinue={continueGame}
          onAlbum={() => setGameState('MEMORY_ALBUM')}
          onAchievements={() => setGameState('ACHIEVEMENTS')}
          onSettings={() => {}}
        />
      )}

      {/* EXPLORING */}
      {gameState === 'EXPLORING' && (
        <>
          <HUD
            player={save.player}
            chapter={save.chapter}
            chapterTitle={currentChapter.subtitle}
            powers={save.player.powers}
          />
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ paddingTop: 60, paddingBottom: showMobileControls ? 140 : 0 }}
          >
            <ExplorationMap
              chapter={currentChapter}
              inputRef={inputRef as React.RefObject<InputState>}
              metNPCs={save.metNPCs}
              completedObjectives={save.completedMissions}
              onInteractNPC={handleInteractNPC}
              onReachBossPortal={handleBossPortal}
              missionUnlocked={allMissionsComplete}
            />
          </div>
          {showMobileControls && (
            <MobileControls onInput={handleMobileInput} mode="explore" />
          )}

          {/* Mission panel */}
          <div
            className="absolute left-2 top-16 z-20"
            style={{ maxWidth: 200, pointerEvents: 'none' }}
          >
            {currentChapter.missions.map(m => {
              const allObj = m.objectives.every(o =>
                save.completedMissions.includes(o.id) || o.id.includes('face') || o.id.includes('boss')
              );
              return (
                <div
                  key={m.id}
                  style={{
                    background: 'rgba(5, 2, 15, 0.88)',
                    border: `1px solid ${allObj ? '#44ff8855' : '#cc88ff33'}`,
                    borderRadius: 4,
                    padding: '6px 10px',
                    marginBottom: 5,
                  }}
                >
                  <p style={{ fontFamily: 'monospace', fontSize: 12, color: allObj ? '#44ff88' : '#cc88ff', fontWeight: 'bold' }}>
                    {allObj ? '✓' : '○'} {m.title}
                  </p>
                  {!allObj && m.objectives.map(o => {
                    if (o.id.includes('face') || o.id.includes('boss')) return null;
                    const done = save.completedMissions.includes(o.id);
                    return (
                      <p key={o.id} style={{ fontFamily: 'monospace', fontSize: 11, color: done ? '#44ff8888' : '#9977cc', paddingLeft: 8 }}>
                        {done ? '✓' : '·'} {o.description}
                      </p>
                    );
                  })}
                </div>
              );
            })}
            {allMissionsComplete && (
              <div style={{
                fontFamily: 'monospace',
                fontSize: 12,
                color: currentChapter.theme.accent,
                background: 'rgba(5,2,15,0.9)',
                border: `1px solid ${currentChapter.theme.accent}44`,
                borderRadius: 4,
                padding: '6px 10px',
                animation: 'pulse 1s ease-in-out infinite',
              }}>
                ⚔ Vá ao portal de batalha!
              </div>
            )}
          </div>

          {/* Controls toggle + hint */}
          <div
            className="absolute bottom-2 right-2 flex flex-col items-end gap-1"
            style={{ zIndex: 50 }}
          >
            <button
              onClick={() => setShowMobileControls(v => !v)}
              style={{
                fontFamily: 'monospace',
                fontSize: 12,
                color: showMobileControls ? '#cc88ff' : '#554477',
                background: 'rgba(5,2,15,0.8)',
                border: `1px solid ${showMobileControls ? '#cc88ff55' : '#33224455'}`,
                borderRadius: 4,
                padding: '4px 10px',
                cursor: 'pointer',
              }}
            >
              🎮 {showMobileControls ? 'Ocultar controles' : 'Mostrar controles'}
            </button>
            {!showMobileControls && (
              <div style={{ fontFamily: 'monospace', fontSize: 11, color: '#443366', textAlign: 'right' }}>
                <p>WASD/Setas: Mover</p>
                <p>E/Espaço: Falar com NPCs</p>
              </div>
            )}
          </div>
        </>
      )}

      {/* DIALOGUE */}
      {gameState === 'DIALOGUE' && activeDialogueId && (
        <div className="absolute inset-0 z-30" style={{ background: 'rgba(5,2,15,0.6)' }}>
          <DialogueBox
            lines={DIALOGUES[activeDialogueId]?.lines || []}
            onComplete={handleDialogueComplete}
          />
        </div>
      )}

      {/* CUTSCENE */}
      {gameState === 'CUTSCENE' && activeCutsceneId && (
        <CutscenePlayer
          dialogueId={activeCutsceneId}
          lines={DIALOGUES[activeCutsceneId]?.lines || [{ speaker: 'Narrador', text: '...' }]}
          backgroundGradient={getCutsceneBg(save.chapter)}
          onComplete={handleCutsceneComplete}
        />
      )}

      {/* BATTLE */}
      {gameState === 'BATTLE' && currentBoss && (
        <>
          <BattleScreen
            boss={currentBoss}
            player={save.player}
            inputRef={inputRef as React.RefObject<InputState>}
            onVictory={handleVictory}
            onDefeat={handleDefeat}
            onUpdatePlayer={(p: PlayerStats) => updateSave({ player: p })}
          />
          {showMobileControls && (
            <MobileControls onInput={handleMobileInput} mode="battle" />
          )}
        </>
      )}

      {/* CHAPTER COMPLETE */}
      {gameState === 'CHAPTER_COMPLETE' && chapterCompleteMeta && (
        <ChapterComplete
          chapter={chapterCompleteMeta.chapter}
          title={currentChapter.subtitle}
          message={chapterCompleteMeta.message}
          powerUnlocked={chapterCompleteMeta.power}
          onContinue={handleChapterContinue}
        />
      )}

      {/* MEMORY ALBUM */}
      {gameState === 'MEMORY_ALBUM' && (
        <MemoryAlbum
          memories={save.memories}
          onClose={() => setGameState(save.chapter > 0 ? 'EXPLORING' : 'TITLE')}
        />
      )}

      {/* ACHIEVEMENTS */}
      {gameState === 'ACHIEVEMENTS' && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center" style={{ background: 'rgba(5,2,15,0.97)' }}>
          <h2 style={{ fontFamily: 'monospace', fontSize: 20, color: '#cc88ff', marginBottom: 16 }}>Conquistas</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 340, width: '100%', padding: '0 16px' }}>
            {[
              { id: 'ch1_done', label: 'Sobrevivente Fênix', desc: 'Concluiu o Capítulo 1', unlocked: save.defeatedBosses.includes('bully') },
              { id: 'ch2_done', label: 'Corajosa', desc: 'Concluiu o Capítulo 2', unlocked: save.defeatedBosses.includes('pessoas_mas') },
              { id: 'ch3_done', label: 'Soldada do CPM', desc: 'Concluiu o Capítulo 3', unlocked: save.defeatedBosses.includes('inseguranca') },
              { id: 'ch4_done', label: 'Lenda do CPM', desc: 'Concluiu o Capítulo 4', unlocked: save.defeatedBosses.includes('sombras') },
              { id: 'friends', label: 'Amizades Eternas', desc: 'Conheceu todos os amigos', unlocked: save.metNPCs.length >= 8 },
            ].map(a => (
              <div
                key={a.id}
                style={{
                  background: a.unlocked ? 'rgba(100,50,150,0.2)' : 'rgba(20,10,30,0.6)',
                  border: `1px solid ${a.unlocked ? '#cc88ff44' : '#221133'}`,
                  borderRadius: 4,
                  padding: '8px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <span style={{ fontSize: 20 }}>{a.unlocked ? '⭐' : '🔒'}</span>
                <div>
                  <p style={{ fontFamily: 'monospace', fontSize: 12, color: a.unlocked ? '#e8d8ff' : '#443366', fontWeight: 'bold' }}>{a.label}</p>
                  <p style={{ fontFamily: 'monospace', fontSize: 9, color: a.unlocked ? '#9988aa' : '#332244' }}>{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => setGameState('TITLE')}
            style={{ marginTop: 24, fontFamily: 'monospace', fontSize: 11, color: '#cc88ff', background: 'transparent', border: '1px solid #cc88ff44', borderRadius: 2, padding: '8px 24px', cursor: 'pointer' }}
          >
            ← Voltar
          </button>
        </div>
      )}

      {/* BIRTHDAY CLOCK (credits) */}
      {gameState === 'BIRTHDAY_CLOCK' && (
        <BirthdayClock onClose={() => setGameState('TITLE')} />
      )}

      {/* GAME OVER */}
      {gameState === 'GAME_OVER' && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center" style={{ background: 'rgba(0,0,0,0.95)' }}>
          <h2 style={{ fontFamily: 'monospace', fontSize: 24, color: '#ff4444', textShadow: '0 0 20px #ff4444', marginBottom: 16 }}>
            FIM DE JOGO
          </h2>
          <button
            onClick={() => { setGameState('EXPLORING'); updateSave({ player: { ...save.player, hp: save.player.maxHp } }); }}
            style={{ fontFamily: 'monospace', fontSize: 12, color: '#cc88ff', background: 'transparent', border: '1px solid #cc88ff', borderRadius: 2, padding: '8px 24px', cursor: 'pointer' }}
          >
            Tentar Novamente
          </button>
        </div>
      )}

      {/* Notification toast */}
      {notification && (
        <div
          className="absolute top-20 left-1/2 z-50 px-4 py-2 rounded"
          style={{
            transform: 'translateX(-50%)',
            background: 'rgba(80, 30, 120, 0.9)',
            border: '1px solid #cc88ff55',
            fontFamily: 'monospace',
            fontSize: 11,
            color: '#cc88ff',
            pointerEvents: 'none',
            boxShadow: '0 0 20px #cc88ff33',
            animation: 'fade-in 0.3s ease-in-out',
            textAlign: 'center',
            maxWidth: '80vw',
          }}
        >
          {notification}
        </div>
      )}

      {/* Chapter 3 special: unlock the solidão battle before insegurança */}
      {/* handled via the boss sequence array */}
    </div>
  );
}
