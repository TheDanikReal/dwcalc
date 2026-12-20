import { Characters, type CharacterValue } from "./GameData";

export type Rarity = 'Common' | 'Uncommon' | 'Rare' | 'Main' | 'Lethal';
export type AttentionSpan = number | 'Static' | 'Always' | 'Infinite';
export type TwistedId = CharacterValue | 'dessa' | 'dioda';

export interface TwistedStats {
  walkSpeed: number;
  runSpeed: number;
  panicSpeed?: number; // если не указано — runSpeed * 1.2
  attentionSpan: AttentionSpan;
  label?: string;
}

export interface TwistedDefinition extends TwistedStats {
  rarity: Rarity;
  isStatic?: boolean;
  isDemon?: boolean;
  variants?: TwistedStats[];
}

export const rarityRank: Record<Rarity, number> = {
  Common: 0,
  Uncommon: 1,
  Rare: 2,
  Main: 3,
  Lethal: 4,
};

export const getPanicSpeed = (t: TwistedStats): number =>
  t.panicSpeed ?? Number((t.runSpeed * 1.2).toFixed(1));

export const twisteds: Partial<Record<TwistedId, TwistedDefinition>> = {
  // common
  [Characters.Boxten]: { rarity: 'Common', walkSpeed: 10, runSpeed: 18, attentionSpan: 1.5 },
  [Characters.Brusha]: { rarity: 'Common', walkSpeed: 10, runSpeed: 18, attentionSpan: 1.5, isDemon: true },
  [Characters.Cosmo]: { rarity: 'Common', walkSpeed: 10, runSpeed: 18, attentionSpan: 1.5 },
  [Characters.Eggson]: { rarity: 'Common', walkSpeed: 10, runSpeed: 18, attentionSpan: 1.5 },
  [Characters.Looey]: { rarity: 'Common', walkSpeed: 10, runSpeed: 18, attentionSpan: 1.5 },
  [Characters.Poppy]: { rarity: 'Common', walkSpeed: 10, runSpeed: 18, attentionSpan: 1.5 },
  [Characters.Ribecca]: { rarity: 'Common', walkSpeed: 10, runSpeed: 18, attentionSpan: 1.5 },
  [Characters.Rudie]: { rarity: 'Common', walkSpeed: 10, runSpeed: 18, attentionSpan: 1.5 },
  [Characters.Shrimpo]: { rarity: 'Common', walkSpeed: 9.5, runSpeed: 16.5, attentionSpan: 2 },
  [Characters.Tisha]: { rarity: 'Common', walkSpeed: 10, runSpeed: 18, attentionSpan: 1.5 },
  [Characters.Yatta]: { rarity: 'Common', walkSpeed: 7, runSpeed: 19, attentionSpan: 1.5 },

  // uncommon
  [Characters.Brightney]: { rarity: 'Uncommon', walkSpeed: 12, runSpeed: 18, attentionSpan: 2 },
  [Characters.Connie]: { rarity: 'Uncommon', walkSpeed: 8, runSpeed: 8, attentionSpan: 'Always' },
  [Characters.Finn]: { rarity: 'Uncommon', walkSpeed: 8.5, runSpeed: 16, attentionSpan: 1.5 },
  [Characters.Flyte]: { rarity: 'Uncommon', walkSpeed: 17, runSpeed: 17.5, attentionSpan: 2, isDemon: true },
  [Characters.Ginger]: { rarity: 'Uncommon', walkSpeed: 6, runSpeed: 14, panicSpeed: 17.5, attentionSpan: 10, isDemon: true },
  [Characters["Razzle & Dazzle"]]: { rarity: 'Uncommon', walkSpeed: 0, runSpeed: 0, attentionSpan: 'Static', isStatic: true },
  [Characters.Rodger]: { rarity: 'Uncommon', walkSpeed: 0, runSpeed: 0, attentionSpan: 'Static', isStatic: true },
  [Characters.Soulvester]: { rarity: 'Uncommon', walkSpeed: 8, runSpeed: 16, attentionSpan: 3.5 },
  [Characters.Teagan]: { rarity: 'Uncommon', walkSpeed: 10, runSpeed: 18.5, attentionSpan: 1.75 },
  [Characters.Toodles]: { rarity: 'Uncommon', walkSpeed: 12, runSpeed: 20, attentionSpan: 1 },

  // rare
  [Characters.Blot]: { rarity: 'Rare', walkSpeed: 0, runSpeed: 0, attentionSpan: 'Static', isStatic: true },
  [Characters.Coal]: {
    rarity: 'Rare',
    walkSpeed: 8,
    runSpeed: 16,
    attentionSpan: 5,
    variants: [
      { label: 'Blackout', walkSpeed: 10, runSpeed: 25, attentionSpan: 3 },
    ],
  },
  [Characters.Cocoa]: { rarity: 'Rare', walkSpeed: 8, runSpeed: 21, attentionSpan: 0.8 },
  [Characters.Eclipse]: { rarity: 'Rare', walkSpeed: 10, runSpeed: 19, attentionSpan: 2 },
  [Characters.Flutter]: { rarity: 'Rare', walkSpeed: 18, runSpeed: 18.5, attentionSpan: 2, isDemon: true },
  [Characters.Gigi]: { rarity: 'Rare', walkSpeed: 10, runSpeed: 19, attentionSpan: 2.25 },
  [Characters.Glisten]: { rarity: 'Rare', walkSpeed: 15, runSpeed: 24, attentionSpan: 3, label: 'CRASHOUT', isDemon: true },
  [Characters.Goob]: { rarity: 'Rare', walkSpeed: 8, runSpeed: 16, attentionSpan: 3 },
  [Characters.Scraps]: { rarity: 'Rare', walkSpeed: 8, runSpeed: 16, attentionSpan: 2 },
  [Characters.Squirm]: { rarity: 'Rare', walkSpeed: 0, runSpeed: 0, attentionSpan: 'Static', isStatic: true },
  [Characters.Waxwell]: { rarity: 'Rare', walkSpeed: 8, runSpeed: 20, attentionSpan: 3, label: 'Extinguishing' },

  // main
  [Characters.Astro]: { rarity: 'Main', walkSpeed: 10, runSpeed: 19, attentionSpan: 3 },
  [Characters.Bassie]: { rarity: 'Main', walkSpeed: 10, runSpeed: 19, attentionSpan: 3, isDemon: true },
  [Characters.Bobette]: { rarity: 'Main', walkSpeed: 8, runSpeed: 25, attentionSpan: 2.5 },
  [Characters.Gourdy]: { rarity: 'Main', walkSpeed: 18, runSpeed: 26, attentionSpan: 3, label: 'Enraged', isDemon: true },
  [Characters.Pebble]: { rarity: 'Main', walkSpeed: 10, runSpeed: 24, attentionSpan: 3, isDemon: true },
  [Characters.Shelly]: { rarity: 'Main', walkSpeed: 10, runSpeed: 20, attentionSpan: 2, isDemon: true },
  [Characters.Sprout]: { rarity: 'Main', walkSpeed: 8.5, runSpeed: 17, attentionSpan: 3 },
  [Characters.Vee]: { rarity: 'Main', walkSpeed: 10, runSpeed: 18, attentionSpan: 3 },

  // lethal
  [Characters.Dandy]: { rarity: 'Lethal', walkSpeed: 9, runSpeed: 16, attentionSpan: 5 },
  dessa: { rarity: 'Lethal', walkSpeed: 16, runSpeed: 24, attentionSpan: 10 },
  dioda: { rarity: 'Lethal', walkSpeed: 12, runSpeed: 22, attentionSpan: 'Infinite' },
};