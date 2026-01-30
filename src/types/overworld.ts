import type { PartyMember } from './index.ts';
import type { SeasonalConfig } from '../engine/seasons.ts';
import type { BadgeId } from '../data/badges.ts';
import type { StoryFlagId } from '../data/story-flags.ts';
export type { StoryFlagId } from '../data/story-flags.ts';

// Diving certification levels (progression system)
export type CertificationLevel =
  | 'wading'      // Start - tide pools, beaches, snorkeling
  | 'openwater'   // SCUBA Open Water - reefs to ~60ft
  | 'advanced'    // Advanced SCUBA - deep reefs, wrecks, night diving
  | 'tech'        // Tech Diving - cave systems, deep wrecks
  | 'openocean'   // Open Ocean Swimming - pelagic encounters
  | 'submarine';  // Submarine - abyssal depths

// Certification hierarchy (each level includes all previous)
export const CERT_HIERARCHY: CertificationLevel[] = [
  'wading',
  'openwater',
  'advanced',
  'tech',
  'openocean',
  'submarine'
];

// Tile types
export type TileType =
  | 'floor' | 'wall' | 'water' | 'kelp' | 'deep' | 'sand' | 'dock' | 'heal'
  | 'shallow' | 'reef' | 'deep_reef' | 'cave' | 'pelagic' | 'abyss';

// Direction for player facing and movement
export type Direction = 'up' | 'down' | 'left' | 'right';

// NPC sprite types for visual variety
export type NPCSpriteType =
  | 'player'     // Default, uses player sprite
  | 'swimmer'    // Wetsuit, snorkel/mask
  | 'scientist'  // Lab coat, glasses
  | 'villain'    // Dark clothes, fin logo
  | 'fisher'     // Hat, casual clothes
  | 'shopkeeper' // Apron
  | 'gymleader'  // Distinctive outfit
  | 'diver'      // SCUBA gear
  | 'kid';       // Small child NPC

// Tile definition
export interface TileDef {
  type: TileType;
  solid: boolean;           // Blocks walking
  swimOnly: boolean;        // Only accessible while swimming
  encounter: boolean;       // Can trigger wild encounters
  encounterRate: number;    // 0-100 chance per step
  heal?: boolean;           // Heals party when stepped on
  requiredCert?: CertificationLevel;  // Certification needed to access this tile
}

// Warp point to another map
export interface Warp {
  x: number;
  y: number;
  targetMap: string;
  targetX: number;
  targetY: number;
  requiredCert?: CertificationLevel;  // Certification needed to use this warp
  requiredBadge?: BadgeId;            // Badge needed to use this warp
  requiredFlag?: StoryFlagId;         // Story flag needed to use this warp
  blockedMessage?: string;            // Message shown if player lacks requirement
}

// Trainer definition for NPC battles
export interface TrainerData {
  name: string;
  team: { speciesId: number; level: number }[];
  defeatedDialogue: string[];
  prizeMoney: number;
}

// NPC wandering configuration
export interface NPCWander {
  radius: number;     // How far from origin NPC can wander (in tiles)
  speed: number;      // Tiles per second (0.5 = slow, 1.0 = normal)
  pauseMin: number;   // Min ms to pause after moving
  pauseMax: number;   // Max ms to pause after moving
}

// NPC runtime state (not stored in map definition)
export interface NPCState {
  originX: number;        // Starting position for wander radius
  originY: number;
  pixelX: number;         // Current pixel position for smooth movement
  pixelY: number;
  isMoving: boolean;
  moveProgress: number;   // 0-1 for animation
  targetX: number;        // Target tile when moving
  targetY: number;
  pauseTimer: number;     // Time remaining in pause state
  walkFrame: number;      // Current walk animation frame
}

// NPC definition
export interface NPC {
  id: string;
  x: number;
  y: number;
  sprite: number;
  facing: Direction;
  spriteType?: NPCSpriteType;  // Visual appearance type (default: 'player')
  wander?: NPCWander;          // If present, NPC will wander randomly
  state?: NPCState;            // Runtime movement state
  dialogue?: string[];
  trainer?: TrainerData;  // If present, NPC is a trainer
  defeated?: boolean;     // Tracks if trainer has been beaten
  isPcTerminal?: boolean; // If true, interacting opens PC storage
  shopId?: string;        // If present, interacting opens this shop
}

// Encounter table entry
export interface EncounterEntry {
  speciesId: number;
  minLevel: number;
  maxLevel: number;
  weight: number;
  requiredCert?: CertificationLevel;  // Only encounter if player has this cert
  requiredFlag?: StoryFlagId;         // Only catchable if player has this story flag
  method?: 'wading' | 'snorkel' | 'scuba' | 'fishing' | 'night' | 'submarine';  // How this species is encountered
  seasonal?: SeasonalConfig;  // Seasonal/monthly availability restrictions
  minRodPower?: number;  // For fishing: minimum rod power needed (1=old, 2=good, 3=super)
}

// Re-export Season type for convenience
export type { Season, SeasonalConfig } from '../engine/seasons.ts';

// Encounter zone - defines a named zone with its own encounter table
export interface EncounterZone {
  id: number;
  encounterTable: EncounterEntry[];
}

// Map name zone - defines a named area within a larger map
export interface MapNameZone {
  id: number;
  name: string;
}

// Ground egg - collectible egg found in overworld
export interface GroundEgg {
  id: string;            // Unique ID for save/load tracking
  x: number;             // Tile X position
  y: number;             // Tile Y position
  eggId: number;         // References egg data in eggs.ts
  collected: boolean;    // Whether player has already collected this egg
}

// Map palette type (imported from constants)
export type MapPaletteId = 'default' | 'tropical' | 'deep' | 'night' | 'coral' | 'arctic';

// Map data structure
export interface MapData {
  id: string;
  name: string;
  width: number;
  height: number;
  tiles: number[][];           // 2D array of tile indices
  warps: Warp[];
  npcs: NPC[];
  encounterTable: EncounterEntry[];
  groundEggs?: GroundEgg[];    // Optional collectible eggs on the ground
  isOutdoor: boolean;          // Affects rendering style
  palette?: MapPaletteId;      // Color palette for this map (default: 'default')
  // Zone system for large scrollable maps
  encounterZones?: EncounterZone[];   // Zone definitions with encounter tables
  encounterZoneMap?: number[][];      // Parallel to tiles[][], zone ID per tile (0 = no encounters)
  nameZones?: MapNameZone[];          // Named area definitions
  nameZoneMap?: number[][];           // Parallel to tiles[][], name zone ID per tile (0 = use map.name)
}

// Player state
export interface PlayerState {
  x: number;                   // Tile X position
  y: number;                   // Tile Y position
  pixelX: number;              // Pixel X for smooth movement
  pixelY: number;              // Pixel Y for smooth movement
  facing: Direction;
  isMoving: boolean;
  isSwimming: boolean;
  moveProgress: number;        // 0-1 for animation
  party: PartyMember[];        // Can contain creatures or eggs
  stepCount: number;           // Total steps walked (for egg hatching)
  certifications: CertificationLevel[];  // Diving certifications earned
  badges: BadgeId[];           // Gym badges earned
}

// Overworld state
export interface OverworldState {
  player: PlayerState;
  currentMap: MapData;
  maps: Map<string, MapData>;
}

// Game mode
export type GameMode = 'title' | 'settings' | 'debug' | 'overworld' | 'battle' | 'menu' | 'dialogue' | 'party-menu' | 'battle-party' | 'battle-bag' | 'starter-select' | 'pc' | 'shop' | 'tm' | 'sharkedex' | 'badges' | 'start-menu' | 'item-use-party' | 'item-message' | 'fishing';

// Global game state
export interface GameState {
  mode: GameMode;
  overworld: OverworldState;
  // Battle state is managed separately in battle.ts
}
