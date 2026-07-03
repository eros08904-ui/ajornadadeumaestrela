export type GameState =
  | 'TITLE'
  | 'EXPLORING'
  | 'DIALOGUE'
  | 'BATTLE'
  | 'CUTSCENE'
  | 'MEMORY_ALBUM'
  | 'ACHIEVEMENTS'
  | 'SETTINGS'
  | 'GAME_OVER'
  | 'CHAPTER_COMPLETE'
  | 'CREDITS'
  | 'BIRTHDAY_CLOCK';

export type Direction = 'up' | 'down' | 'left' | 'right';

export interface Vector2 {
  x: number;
  y: number;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface CharacterPortrait {
  id: string;
  name: string;
  color: string;
  accentColor: string;
  skinColor: string;
  hairColor: string;
  hairStyle: 'curly' | 'straight' | 'wavy';
}

export interface DialogueLine {
  speaker: string;
  portrait?: string;
  text: string;
  expression?: 'normal' | 'happy' | 'sad' | 'angry' | 'surprised' | 'scared';
}

export interface Dialogue {
  id: string;
  lines: DialogueLine[];
  onComplete?: string;
}

export interface NPC {
  id: string;
  name: string;
  x: number;
  y: number;
  color: string;
  portrait: string;
  dialogueId: string;
  interacted?: boolean;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  objectives: MissionObjective[];
  completed: boolean;
  reward?: string;
}

export interface MissionObjective {
  id: string;
  description: string;
  completed: boolean;
  count?: number;
  required?: number;
}

export interface BossAttack {
  type: 'bullet' | 'wave' | 'beam' | 'spiral' | 'rain';
  pattern: number;
  speed: number;
  damage: number;
}

export interface Boss {
  id: string;
  name: string;
  title: string;
  hp: number;
  maxHp: number;
  color: string;
  attacks: BossAttack[];
  preCutsceneId: string;
  postCutsceneId: string;
  reward: string;
  message: string;
  unlocksPower: string;
}

export interface ChapterData {
  id: number;
  title: string;
  subtitle: string;
  theme: { bg: string; accent: string; text: string };
  introCutsceneId: string;
  npcs: NPC[];
  missions: Mission[];
  bossId: string;
  mapLayout: number[][];
  tileColors: string[];
}

export interface PlayerStats {
  hp: number;
  maxHp: number;
  energy: number;
  maxEnergy: number;
  level: number;
  xp: number;
  xpToNext: number;
  attack: number;
  defense: number;
  speed: number;
  powers: string[];
}

export interface SaveData {
  chapter: number;
  chapterState: 'intro' | 'missions' | 'boss' | 'complete';
  missionIndex: number;
  completedMissions: string[];
  defeatedBosses: string[];
  metNPCs: string[];
  collectedItems: string[];
  player: PlayerStats;
  memories: string[];
  achievements: string[];
  playtime: number;
  lastSaved: number;
}

export interface Bullet {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  damage: number;
  type: BossAttack['type'];
}

export interface DamageNumber {
  id: number;
  x: number;
  y: number;
  value: number;
  color: string;
  life: number;
  critical?: boolean;
  vy: number;
}

export interface CutsceneFrame {
  background: string;
  characters: Array<{
    portrait: string;
    x: 'left' | 'center' | 'right';
    emotion?: string;
  }>;
  dialogue?: DialogueLine;
  duration?: number;
  fade?: boolean;
  caption?: string;
}

export interface Cutscene {
  id: string;
  frames: CutsceneFrame[];
}

export interface Memory {
  id: string;
  title: string;
  description: string;
  chapter: number;
  unlocked: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export type InputState = {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
  attack: boolean;
  special: boolean;
  dodge: boolean;
  interact: boolean;
  block: boolean;
};
