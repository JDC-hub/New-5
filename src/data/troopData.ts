import {
  EnemyArchetype,
  EnemyTier,
  GameState,
  RaidFactionId,
  SkillElement,
  TownThreatState,
  TrainingBatch,
  TroopCounts,
  TroopUnitId,
} from '../types/game';
import { CONTINENTS } from './worldMapData';
import { MAX_HUB_UPGRADE_LEVEL, isHubConquered, isUpgradeableHubTier } from './gameData';

export interface TroopUnitDef {
  id: TroopUnitId;
  name: string;
  shortLabel: string;
  tier: 1;
  role: string;
  power: number;
  goldCost: number;
  woodCost: number;
  stoneCost: number;
  trainSec: number;
  accentHex: string;
  badgeBg: string;
}

export const TROOP_UNIT_IDS: TroopUnitId[] = [
  'swordsman',
  'ranger',
  'mage',
  'cavalry',
  'assassin',
];

export const TROOP_UNITS: Record<TroopUnitId, TroopUnitDef> = {
  swordsman: {
    id: 'swordsman',
    name: 'Swordsman',
    shortLabel: 'SWD',
    tier: 1,
    role: 'Frontline Shield',
    power: 12,
    goldCost: 14,
    woodCost: 1,
    stoneCost: 1,
    trainSec: 2,
    accentHex: '#EF4444',
    badgeBg: '#2B161B',
  },
  ranger: {
    id: 'ranger',
    name: 'Ranger',
    shortLabel: 'RNG',
    tier: 1,
    role: 'Rampart Marksman',
    power: 13,
    goldCost: 16,
    woodCost: 2,
    stoneCost: 0,
    trainSec: 2,
    accentHex: '#22C55E',
    badgeBg: '#11291D',
  },
  mage: {
    id: 'mage',
    name: 'Mage',
    shortLabel: 'MGE',
    tier: 1,
    role: 'Arcane Bastion',
    power: 15,
    goldCost: 20,
    woodCost: 1,
    stoneCost: 2,
    trainSec: 3,
    accentHex: '#38BDF8',
    badgeBg: '#0E2336',
  },
  cavalry: {
    id: 'cavalry',
    name: 'Cavalry',
    shortLabel: 'CAV',
    tier: 1,
    role: 'Gate Lancer',
    power: 18,
    goldCost: 24,
    woodCost: 2,
    stoneCost: 1,
    trainSec: 3,
    accentHex: '#F59E0B',
    badgeBg: '#2C200E',
  },
  assassin: {
    id: 'assassin',
    name: 'Assassin',
    shortLabel: 'ASN',
    tier: 1,
    role: 'Shadow Ambush',
    power: 16,
    goldCost: 22,
    woodCost: 1,
    stoneCost: 1,
    trainSec: 3,
    accentHex: '#A855F7',
    badgeBg: '#221533',
  },
};

export interface RaidFactionDef {
  id: RaidFactionId;
  name: string;
  shortName: string;
  accentHex: string;
  bgClass: string;
  borderClass: string;
  enemyName: string;
  bossName: string;
  archetype: EnemyArchetype;
  element: SkillElement | 'Chaos';
  tier: EnemyTier;
  recaptureHint: string;
}

export const RAID_FACTIONS: Record<RaidFactionId, RaidFactionDef> = {
  darkness: {
    id: 'darkness',
    name: 'Darkness Raid',
    shortName: 'Darkness',
    accentHex: '#F43F5E',
    bgClass: 'bg-rose-950/90',
    borderClass: 'border-rose-500/80',
    enemyName: 'Abyssal Vanguard',
    bossName: 'Dread Marshal Kael',
    archetype: 'siege',
    element: 'Shadow',
    tier: 'miniboss',
    recaptureHint: 'Win the Recapture Battle or launch a Garrison Assault to break Darkness occupation.',
  },
  bandits: {
    id: 'bandits',
    name: 'Human Bandit Raid',
    shortName: 'Bandits',
    accentHex: '#F97316',
    bgClass: 'bg-orange-950/90',
    borderClass: 'border-orange-500/80',
    enemyName: 'Iron-Cutthroat Raider',
    bossName: 'Warchief Garrick Redhand',
    archetype: 'corsair',
    element: 'Ash',
    tier: 'miniboss',
    recaptureHint: 'Defeat the Bandit Warchief in battle or overwhelm them with Reserve T1 troops.',
  },
  chaos_control: {
    id: 'chaos_control',
    name: 'Chaos Control',
    shortName: 'Chaos',
    accentHex: '#C084FC',
    bgClass: 'bg-purple-950/90',
    borderClass: 'border-fuchsia-500/80',
    enemyName: 'Chaos-Rift Enforcer',
    bossName: 'Inquisitor Malakor',
    archetype: 'general',
    element: 'Chaos',
    tier: 'boss',
    recaptureHint: 'Shatter the Chaos Rift Anchor via Hero Battle or high-power Troop Assault.',
  },
  frostbound: {
    id: 'frostbound',
    name: 'Frostbound Warband',
    shortName: 'Frostbound',
    accentHex: '#38BDF8',
    bgClass: 'bg-sky-950/90',
    borderClass: 'border-sky-400/80',
    enemyName: 'Rime-Cleaver Reaver',
    bossName: 'Jarl Skarn Icevein',
    archetype: 'rime',
    element: 'Void',
    tier: 'miniboss',
    recaptureHint: 'Break the Frostbound shield wall in combat or send a reinforced T1 column.',
  },
  corsairs: {
    id: 'corsairs',
    name: 'Corsair Armada',
    shortName: 'Corsairs',
    accentHex: '#10B981',
    bgClass: 'bg-emerald-950/90',
    borderClass: 'border-emerald-400/80',
    enemyName: 'Black-Sail Marauder',
    bossName: 'Quartermaster Vane',
    archetype: 'corsair',
    element: 'Blight',
    tier: 'miniboss',
    recaptureHint: 'Clear the Corsair landing party in battle or sweep the harbor with Reserve troops.',
  },
};

export const RAID_FACTION_LIST: RaidFactionId[] = [
  'darkness',
  'bandits',
  'chaos_control',
  'frostbound',
  'corsairs',
];

export const RAID_DURATION_MS = 90_000;
export const RAID_ROLL_INTERVAL_MS = 95_000;

export function createEmptyTroops(): TroopCounts {
  return {
    swordsman: 0,
    ranger: 0,
    mage: 0,
    cavalry: 0,
    assassin: 0,
  };
}

export function normalizeTroops(raw?: Partial<TroopCounts> | null): TroopCounts {
  return {
    swordsman: Math.max(0, Math.floor(raw?.swordsman ?? 0)),
    ranger: Math.max(0, Math.floor(raw?.ranger ?? 0)),
    mage: Math.max(0, Math.floor(raw?.mage ?? 0)),
    cavalry: Math.max(0, Math.floor(raw?.cavalry ?? 0)),
    assassin: Math.max(0, Math.floor(raw?.assassin ?? 0)),
  };
}

export function getTotalTroopCount(counts?: Partial<TroopCounts> | null): number {
  if (!counts) return 0;
  return TROOP_UNIT_IDS.reduce((sum, id) => sum + Math.max(0, Math.floor(counts[id] ?? 0)), 0);
}

export function getTroopPower(counts?: Partial<TroopCounts> | null): number {
  if (!counts) return 0;
  return TROOP_UNIT_IDS.reduce(
    (sum, id) => sum + Math.max(0, Math.floor(counts[id] ?? 0)) * TROOP_UNITS[id].power,
    0
  );
}

export function getTownGarrisonCap(
  tier: string,
  level: number
): number {
  const lv = Math.max(1, Math.min(MAX_HUB_UPGRADE_LEVEL, Math.round(level)));
  if (tier === 'capital') return 35 + (lv - 1) * 18;
  if (tier === 'city') return 25 + (lv - 1) * 14;
  return 16 + (lv - 1) * 10;
}

export function getTownWallPower(
  tier: string,
  level: number
): number {
  const lv = Math.max(1, Math.min(MAX_HUB_UPGRADE_LEVEL, Math.round(level)));
  if (tier === 'capital') return 90 + (lv - 1) * 55;
  if (tier === 'city') return 65 + (lv - 1) * 42;
  return 40 + (lv - 1) * 28;
}

export function getTownDefenseTotal(
  tier: string,
  level: number,
  garrison?: Partial<TroopCounts> | null
): number {
  return getTownWallPower(tier, level) + getTroopPower(garrison);
}

export function getTrainBatchCost(unitId: TroopUnitId, count: number): {
  gold: number;
  wood: number;
  stone: number;
  durationMs: number;
} {
  const def = TROOP_UNITS[unitId];
  const qty = Math.max(1, Math.floor(count));
  return {
    gold: def.goldCost * qty,
    wood: def.woodCost * qty,
    stone: def.stoneCost * qty,
    durationMs: def.trainSec * qty * 1000,
  };
}

export function resolveActiveTrainingQueue(
  queue: TrainingBatch[],
  reserve: TroopCounts,
  nowMs = Date.now()
): {
  nextQueue: TrainingBatch[];
  nextReserve: TroopCounts;
  completedCount: number;
} {
  if (!queue || queue.length === 0) {
    return { nextQueue: queue ?? [], nextReserve: reserve, completedCount: 0 };
  }
  const nextQueue: TrainingBatch[] = [];
  const nextReserve = { ...reserve };
  let completedCount = 0;
  for (const batch of queue) {
    if (nowMs >= batch.completesAt) {
      nextReserve[batch.unitId] = (nextReserve[batch.unitId] ?? 0) + batch.count;
      completedCount += batch.count;
    } else {
      nextQueue.push(batch);
    }
  }
  return { nextQueue, nextReserve, completedCount };
}

export function getAllConqueredHubs(
  state: Pick<GameState, 'liberatedNodes' | 'reclaimedContinents'>
) {
  const result: Array<{
    id: string;
    name: string;
    tier: 'capital' | 'city' | 'settlement';
    continentId: string;
    recommendedCp: number;
    bossName?: string;
    position: [number, number];
  }> = [];

  for (const c of CONTINENTS) {
    for (const s of c.settlements ?? []) {
      if (!isUpgradeableHubTier(s.tier)) continue;
      if (!isHubConquered(s.id, s.tier, state)) continue;
      result.push({
        id: s.id,
        name: s.name,
        tier: s.tier,
        continentId: c.id,
        recommendedCp: s.recommendedCp ?? (s.tier === 'capital' ? 580 : s.tier === 'city' ? 1800 : 1000),
        bossName: s.bossName,
        position: s.position,
      });
    }
  }
  return result;
}

export function rollNextTownThreat(
  state: GameState,
  nowMs = Date.now()
): TownThreatState | null {
  const existingThreats = state.townThreats ?? {};
  const activeCount = Object.keys(existingThreats).length;
  // Cap simultaneous raids/captures so mobile & player workload stays fair and crisp
  if (activeCount >= 2) return null;

  const conquered = getAllConqueredHubs(state).filter(
    (h) => h.id !== 'valenport' && !existingThreats[h.id]
  );
  // Only start raiding once at least 1 non-capital town/city has been conquered
  if (conquered.length === 0) return null;

  const target = conquered[Math.floor(Math.random() * conquered.length)];
  const factionId =
    RAID_FACTION_LIST[Math.floor(Math.random() * RAID_FACTION_LIST.length)];
  const hubLv = Math.max(1, Math.min(MAX_HUB_UPGRADE_LEVEL, state.settlementLevels?.[target.id] ?? 1));
  const basePower = target.tier === 'city' ? 140 : 95;
  const power = Math.round(basePower + (hubLv - 1) * 45 + Math.random() * 35);

  return {
    townId: target.id,
    factionId,
    status: 'raid',
    power,
    startedAt: nowMs,
    expiresAt: nowMs + RAID_DURATION_MS,
  };
}
