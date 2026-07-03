import type { SaveData, PlayerStats } from '../types';

const SAVE_KEY = 'jornada_estrela_save';

export const DEFAULT_PLAYER: PlayerStats = {
  hp: 200,
  maxHp: 200,
  energy: 80,
  maxEnergy: 80,
  level: 1,
  xp: 0,
  xpToNext: 100,
  attack: 20,
  defense: 8,
  speed: 4,
  powers: [],
};

export const DEFAULT_SAVE: SaveData = {
  chapter: 1,
  chapterState: 'intro',
  missionIndex: 0,
  completedMissions: [],
  defeatedBosses: [],
  metNPCs: [],
  collectedItems: [],
  player: { ...DEFAULT_PLAYER },
  memories: [],
  achievements: [],
  playtime: 0,
  lastSaved: 0,
};

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return { ...DEFAULT_SAVE };
    const parsed = JSON.parse(raw) as SaveData;
    return {
      ...DEFAULT_SAVE,
      ...parsed,
      player: { ...DEFAULT_PLAYER, ...parsed.player },
    };
  } catch {
    return { ...DEFAULT_SAVE };
  }
}

export function writeSave(data: SaveData): void {
  try {
    const toSave = { ...data, lastSaved: Date.now() };
    localStorage.setItem(SAVE_KEY, JSON.stringify(toSave));
  } catch {
    // localStorage might be unavailable
  }
}

export function deleteSave(): void {
  localStorage.removeItem(SAVE_KEY);
}

export function hasSave(): boolean {
  return localStorage.getItem(SAVE_KEY) !== null;
}

export function applyLevelUp(player: PlayerStats): PlayerStats {
  return {
    ...player,
    level: player.level + 1,
    maxHp: player.maxHp + 20,
    hp: player.maxHp + 20,
    maxEnergy: player.maxEnergy + 10,
    energy: player.maxEnergy + 10,
    attack: player.attack + 5,
    defense: player.defense + 3,
    xpToNext: Math.floor(player.xpToNext * 1.4),
    xp: 0,
  };
}

export function addXP(player: PlayerStats, amount: number): PlayerStats {
  let p = { ...player, xp: player.xp + amount };
  while (p.xp >= p.xpToNext) {
    p = applyLevelUp(p);
  }
  return p;
}
