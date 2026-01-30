import type { MapData } from '../../types/overworld.ts';
import { TILE } from '../tiles.ts';

// Tile constants
const W = TILE.WALL;
const F = TILE.FLOOR;
const S = TILE.SAND;
const A = TILE.WATER;
const D = TILE.DOCK;
const T = TILE.TIDE_POOL;
const K = TILE.KELP;
const R = TILE.REEF;
const Dp = TILE.DEEP;
const C = TILE.CORAL;
const G = TILE.SEAGRASS;
const H = TILE.HEAL;

// =============================================================================
// Combined 40×54 San Diego Outdoor Map
// =============================================================================
// Layout:
//   Cols 0-19          Cols 20-39
//   ┌─────────────────┬─────────────────┐
//   │ La Jolla Tide   │ La Jolla Shores │ Rows 0-17
//   │ Pools           │                 │
//   ├─────────────────┼─────────────────┤
//   │ Rocky Cliffs    │ Kelp Forest     │ Rows 18-35
//   │ (Wall fill)     │ Route           │
//   ├─────────────────┼─────────────────┤
//   │ Rocky Cliffs    │ San Diego Bay   │ Rows 36-53
//   │ (Wall fill)     │                 │
//   └─────────────────┴─────────────────┘
// =============================================================================

// Left-side wall fill row (cols 0-19, used for rows 18-53)
const WALL_ROW: number[] = [W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W];

// --- La Jolla Tide Pools (cols 0-19, rows 0-17) ---
const tidePools: number[][] = [
  [W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W],  // row 0
  [W,W,W,T,T,T,W,W,T,T,T,W,W,T,T,W,W,W,W,W],  // row 1
  [W,W,T,T,T,T,T,W,T,T,T,T,W,T,T,T,W,W,W,W],  // row 2
  [W,S,T,T,T,T,T,S,T,T,T,T,S,T,T,T,S,W,W,W],  // row 3
  [W,S,S,T,T,T,S,S,S,T,T,S,S,S,T,T,S,S,W,W],  // row 4
  [W,W,S,S,T,S,S,S,S,S,S,S,S,S,S,T,S,S,W,W],  // row 5
  [W,W,W,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S],  // row 6: col 19 changed W→S for connection
  [W,W,W,W,S,S,S,T,T,T,S,S,S,T,T,S,S,S,S,S],  // row 7: col 19 changed W→S for connection
  [W,W,W,W,S,S,T,T,T,T,T,S,T,T,T,T,S,S,S,F],  // row 8: col 19 = F (exit)
  [W,W,W,S,S,S,T,T,T,T,T,S,T,T,T,T,S,S,S,F],  // row 9: col 19 = F (exit)
  [W,W,W,S,S,S,S,T,T,T,S,S,S,T,T,S,S,S,S,W],  // row 10
  [W,W,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,W,W],  // row 11
  [W,S,S,S,T,T,S,S,S,S,S,S,S,S,T,T,S,S,W,W],  // row 12
  [W,S,T,T,T,T,T,S,S,S,S,S,S,T,T,T,T,S,W,W],  // row 13
  [W,W,T,T,T,T,W,S,S,S,S,S,W,T,T,T,W,W,W,W],  // row 14
  [W,W,W,T,T,W,W,W,S,S,S,W,W,W,T,W,W,W,W,W],  // row 15
  [A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A],  // row 16
  [A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A],  // row 17
];

// --- La Jolla Shores (cols 20-39, rows 0-17) ---
const shores: number[][] = [
  [W,W,W,W,W,W,W,W,W,F,F,W,W,W,W,W,W,W,W,W],  // row 0: cols 29,30 = F (Scripps Lab entrance)
  [W,F,F,F,W,W,F,F,F,F,F,F,F,F,W,W,F,F,F,W],  // row 1
  [W,F,F,F,W,W,F,F,F,F,F,F,F,F,W,W,F,F,F,W],  // row 2
  [W,W,W,W,W,W,F,F,F,F,F,F,F,F,W,W,W,W,W,W],  // row 3
  [S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,D,D,D],  // row 4
  [S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,D,D,D],  // row 5
  [S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,D,D,D],  // row 6: col 20 changed F→S for connection
  [S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,D,D,D],  // row 7: col 20 changed F→S for connection
  [S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,D,D,D],  // row 8: col 20 changed W→S for connection
  [S,S,S,S,T,T,S,S,S,S,S,S,S,T,T,S,S,D,D,D],  // row 9: col 20 changed W→S for connection
  [W,S,S,S,T,T,S,S,S,S,S,S,S,T,T,S,S,D,D,D],  // row 10
  [W,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,S,D,D,D],  // row 11
  [W,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,D,D,D],  // row 12
  [W,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,D,D,D],  // row 13
  [W,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,D,D,D],  // row 14
  [W,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,W],  // row 15
  [W,W,W,W,W,W,W,W,A,A,A,A,W,W,W,W,W,W,W,W],  // row 16: cols 8-11 already A
  [W,W,W,W,W,W,W,W,A,A,A,A,W,W,W,W,W,W,W,W],  // row 17: cols 8-11 already A
];

// --- Kelp Forest Route (cols 20-39, rows 18-35) ---
const kelpForest: number[][] = [
  [W,W,W,W,W,W,W,W,A,A,A,A,W,W,W,W,W,W,W,W],  // row 18: cols 8-11 already A
  [W,A,A,G,K,K,A,A,A,A,A,A,A,A,K,K,G,A,A,W],  // row 19
  [W,A,A,K,K,K,K,A,A,G,G,A,A,K,K,K,A,A,A,W],  // row 20
  [W,A,A,K,K,K,K,A,A,A,A,A,A,K,K,K,K,A,A,W],  // row 21
  [W,A,G,A,K,K,A,A,A,A,A,A,A,A,K,K,A,G,A,W],  // row 22
  [W,A,A,A,A,A,A,A,Dp,Dp,Dp,Dp,A,A,A,A,A,A,A,W],  // row 23
  [W,K,K,A,A,A,A,Dp,Dp,C,C,Dp,Dp,A,A,A,A,K,K,W],  // row 24
  [W,K,K,K,A,A,A,Dp,C,R,R,C,Dp,A,A,A,K,K,K,W],  // row 25
  [W,K,K,A,A,A,A,Dp,C,R,R,C,Dp,A,A,A,A,K,K,W],  // row 26
  [W,A,A,A,A,A,A,Dp,Dp,C,C,Dp,Dp,A,A,A,A,A,A,W],  // row 27
  [W,A,A,A,A,G,A,A,Dp,Dp,Dp,Dp,A,A,G,A,A,A,A,W],  // row 28
  [W,A,A,K,K,K,A,A,A,A,A,A,A,A,K,K,K,A,A,W],  // row 29
  [W,A,K,K,K,K,K,A,A,G,G,A,A,K,K,K,K,K,A,W],  // row 30
  [W,A,A,K,K,K,A,A,A,A,A,A,A,A,K,K,K,A,A,W],  // row 31
  [W,A,A,A,K,A,A,A,A,A,A,A,A,A,A,K,A,A,A,W],  // row 32
  [W,A,A,A,A,A,G,A,A,A,A,A,A,G,A,A,A,A,A,W],  // row 33
  [W,W,W,W,W,W,W,W,A,A,A,A,W,W,W,W,W,W,W,W],  // row 34: cols 8-11 already A
  [W,W,W,W,W,W,W,W,A,A,A,A,W,W,W,W,W,W,W,W],  // row 35: cols 8-11 already A
];

// --- San Diego Bay (cols 20-39, rows 36-53) ---
const bay: number[][] = [
  [W,W,W,W,W,W,W,W,A,A,A,A,W,W,W,W,W,W,W,W],  // row 36: cols 8-11 already A
  [W,D,D,D,D,D,A,A,A,A,A,A,A,A,D,D,D,D,D,W],  // row 37
  [W,D,D,D,D,D,A,A,A,A,A,A,A,A,D,D,D,D,D,W],  // row 38
  [W,D,D,D,D,D,S,S,S,S,S,S,S,S,D,D,D,D,D,W],  // row 39
  [W,W,W,D,W,W,S,S,S,S,S,S,S,S,W,W,D,W,W,W],  // row 40
  [W,F,F,D,F,W,S,S,S,S,S,S,S,S,W,F,D,F,F,W],  // row 41
  [W,F,F,D,F,W,S,S,S,S,S,S,S,S,W,F,D,F,F,W],  // row 42
  [W,F,H,D,F,W,S,S,S,S,S,S,S,S,W,F,D,F,F,W],  // row 43
  [W,F,F,D,F,W,S,S,S,S,S,S,S,S,W,F,D,F,F,W],  // row 44
  [W,W,W,D,W,W,S,S,S,S,S,S,S,S,W,W,F,W,W,W],  // row 45
  [W,D,D,D,D,D,S,S,S,S,S,S,S,S,S,S,F,F,F,F],  // row 46: East exit to Ray's Gym
  [W,D,D,D,D,D,S,S,S,S,S,S,S,S,S,S,F,F,F,F],  // row 47: East exit to Ray's Gym
  [W,D,D,D,D,D,S,S,S,S,S,S,S,S,D,D,D,D,D,W],  // row 48
  [W,D,D,D,D,D,S,S,S,S,S,S,S,S,D,D,D,D,D,W],  // row 49
  [W,A,A,A,A,A,S,S,S,S,S,S,S,S,A,A,A,A,A,W],  // row 50
  [W,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,A,W],  // row 51
  [W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W],  // row 52
  [W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W,W],  // row 53
];

// =============================================================================
// Assemble the 40×54 combined tile map
// =============================================================================
const tiles: number[][] = [];

// Rows 0-17: Tide Pools (left) + Shores (right)
for (let row = 0; row < 18; row++) {
  tiles.push([...tidePools[row], ...shores[row]]);
}

// Rows 18-35: Wall fill (left) + Kelp Forest (right)
for (let row = 0; row < 18; row++) {
  tiles.push([...WALL_ROW, ...kelpForest[row]]);
}

// Rows 36-53: Wall fill (left) + Bay (right)
for (let row = 0; row < 18; row++) {
  tiles.push([...WALL_ROW, ...bay[row]]);
}

// =============================================================================
// Connection fixups
// =============================================================================

// Connection 1: Tide Pools east ↔ Shores west (rows 6-9, cols 19-20)
// tidePools rows 6-7 col 19 → S (already done above in tile arrays)
// shores rows 8-9 col 0 (combined col 20) → S (already done above in tile arrays)

// Connection 2: Shores south ↔ Kelp Forest north (rows 16-18, cols 28-31)
// Ensure cols 28-31 at rows 16, 17, 18 are all A (water)
// In combined coords: cols 28-31 = shores/kelp cols 8-11
// Shores rows 16-17 cols 8-11 are already A in the source data.
// Kelp row 0 (combined row 18) cols 8-11 are already A in the source data.
// No fixup needed — the border rows already have A at those positions.

// Connection 3: Kelp Forest south ↔ Bay north (rows 34-36, cols 28-31)
// Kelp rows 16-17 (combined rows 34-35) cols 8-11 are already A.
// Bay row 0 (combined row 36) cols 8-11 are already A.
// No fixup needed — the border rows already have A at those positions.

// =============================================================================
// Encounter Zone Map (54 rows × 40 cols)
// =============================================================================
// Zone 0 = no encounters (left wall fill area)
// Zone 1 = La Jolla Shores (cols 20-39, rows 0-17)
// Zone 2 = La Jolla Tide Pools (cols 0-19, rows 0-17)
// Zone 3 = Kelp Forest (cols 20-39, rows 18-35)
// Zone 4 = San Diego Bay (cols 20-39, rows 36-53)

const encounterZoneMap: number[][] = [];
const nameZoneMap: number[][] = [];

// Rows 0-17: Tide Pools (left, zone 2) + Shores (right, zone 1)
for (let row = 0; row < 18; row++) {
  const ezRow: number[] = [];
  const nzRow: number[] = [];
  for (let col = 0; col < 40; col++) {
    if (col < 20) {
      ezRow.push(2);
      nzRow.push(2);
    } else {
      ezRow.push(1);
      nzRow.push(1);
    }
  }
  encounterZoneMap.push(ezRow);
  nameZoneMap.push(nzRow);
}

// Rows 18-35: Wall fill (left, zone 0) + Kelp Forest (right, zone 3)
for (let row = 0; row < 18; row++) {
  const ezRow: number[] = [];
  const nzRow: number[] = [];
  for (let col = 0; col < 40; col++) {
    if (col < 20) {
      ezRow.push(0);
      nzRow.push(0);
    } else {
      ezRow.push(3);
      nzRow.push(3);
    }
  }
  encounterZoneMap.push(ezRow);
  nameZoneMap.push(nzRow);
}

// Rows 36-53: Wall fill (left, zone 0) + Bay (right, zone 4)
for (let row = 0; row < 18; row++) {
  const ezRow: number[] = [];
  const nzRow: number[] = [];
  for (let col = 0; col < 40; col++) {
    if (col < 20) {
      ezRow.push(0);
      nzRow.push(0);
    } else {
      ezRow.push(4);
      nzRow.push(4);
    }
  }
  encounterZoneMap.push(ezRow);
  nameZoneMap.push(nzRow);
}

// =============================================================================
// Export the combined map
// =============================================================================
export const SAN_DIEGO_OUTDOOR: MapData = {
  id: 'san-diego-outdoor',
  name: 'San Diego',
  width: 40,
  height: 54,
  tiles,
  isOutdoor: true,
  palette: 'default',

  // =========================================================================
  // Warps (door/exit warps only — no inter-area warps needed within this map)
  // =========================================================================
  warps: [
    // Scripps Lab entrance (from Shores row 0, cols 9-10 → combined cols 29-30, row 0)
    {
      x: 29,
      y: 0,
      targetMap: 'scripps-lab',
      targetX: 9,
      targetY: 16
    },
    {
      x: 30,
      y: 0,
      targetMap: 'scripps-lab',
      targetX: 10,
      targetY: 16
    },
    // Ray's Gym entrance (from Bay cols 19, rows 10-11 → combined col 39, rows 46-47)
    {
      x: 39,
      y: 46,
      targetMap: 'rays-gym',
      targetX: 1,
      targetY: 9
    },
    {
      x: 39,
      y: 47,
      targetMap: 'rays-gym',
      targetX: 1,
      targetY: 10
    },
    // Hawaii boat (from Bay cols 1-2, row 2 → combined cols 21-22, row 38)
    {
      x: 21,
      y: 38,
      targetMap: 'hawaii-airport',
      targetX: 10,
      targetY: 14,
      requiredBadge: 'ray',
      blockedMessage: 'The boat to Hawaii requires the Ray Badge.'
    },
    {
      x: 22,
      y: 38,
      targetMap: 'hawaii-airport',
      targetX: 10,
      targetY: 14,
      requiredBadge: 'ray',
      blockedMessage: 'The boat to Hawaii requires the Ray Badge.'
    }
  ],

  // =========================================================================
  // NPCs (coordinates offset to combined map positions)
  // =========================================================================
  npcs: [
    // --- From La Jolla Tide Pools (offset: x+0, y+0) ---

    // Marine biologist studying tide pools
    {
      id: 'tide-pool-researcher',
      x: 5,
      y: 4,
      sprite: 0,
      facing: 'down',
      dialogue: [
        'The tide pools here are a marine sanctuary.',
        'You can find Round Stingrays, Horn Shark eggs...',
        'Even baby Leopard Sharks sometimes!',
        'Be careful where you step!'
      ]
    },
    // Kid looking at tide pools
    {
      id: 'tide-pool-kid',
      x: 14,
      y: 8,
      sprite: 0,
      facing: 'left',
      dialogue: [
        'I found a shark egg!',
        'Mom says it\'s called a mermaid\'s purse.',
        'If I leave it here, a baby shark will hatch!'
      ]
    },
    // Trainer battle - Tide Pool Enthusiast
    {
      id: 'trainer-tide-pool',
      x: 9,
      y: 5,
      sprite: 0,
      facing: 'down',
      dialogue: [
        'I\'ve been studying tide pool creatures!',
        'Let me show you what I\'ve caught!'
      ],
      trainer: {
        name: 'Tide Pool Emma',
        team: [
          { speciesId: 44, level: 4 },
          { speciesId: 47, level: 5 }
        ],
        defeatedDialogue: [
          'Wow, your shark is strong!',
          'I need to train more in these pools.'
        ],
        prizeMoney: 80
      }
    },
    // Warning sign NPC (static sign)
    {
      id: 'warning-sign',
      x: 9,
      y: 15,
      sprite: 1,
      facing: 'down',
      dialogue: [
        'MARINE PROTECTED AREA',
        'Do not disturb wildlife.',
        'No collecting shells or animals.',
        '- City of San Diego'
      ]
    },

    // --- From La Jolla Shores (offset: x+20, y+0) ---

    // Shop keeper
    {
      id: 'la-jolla-shop',
      x: 22,
      y: 2,
      sprite: 0,
      facing: 'down',
      spriteType: 'shopkeeper',
      shopId: 'la-jolla-shop',
      dialogue: [
        'Welcome to La Jolla Surf Shop!',
        'We\'ve got everything you need for shark catching.'
      ]
    },
    // Beach NPC - hints about tide pools
    {
      id: 'beachgoer-1',
      x: 28,
      y: 5,
      sprite: 0,
      facing: 'down',
      spriteType: 'swimmer',
      dialogue: [
        'The tide pools to the west are great for finding baby sharks!',
        'Horn shark eggs wash up there sometimes.'
      ]
    },
    // Pier fisherman - hints about fishing
    {
      id: 'pier-fisherman',
      x: 38,
      y: 7,
      sprite: 0,
      facing: 'left',
      spriteType: 'fisher',
      dialogue: [
        'I\'ve been fishing off this pier for 30 years.',
        'Sometimes you can hook a Blue Shark or Mako!',
        'But you\'d need a fishing rod for that...'
      ]
    },
    // Beach NPC - mentions shark disappearances (Team Finn foreshadowing)
    {
      id: 'worried-local',
      x: 32,
      y: 8,
      sprite: 0,
      facing: 'left',
      spriteType: 'swimmer',
      dialogue: [
        'Have you noticed fewer sharks lately?',
        'The Leopard Sharks used to be everywhere...',
        'I heard some company is doing research nearby.'
      ]
    },
    // Surfer NPC
    {
      id: 'surfer',
      x: 25,
      y: 11,
      sprite: 0,
      facing: 'down',
      spriteType: 'swimmer',
      dialogue: [
        'Dude, the kelp forest south of here is gnarly!',
        'Tons of sharks hang out in the kelp beds.',
        'Just watch out for the deep water - you\'ll need SCUBA for that.'
      ]
    },
    // Wandering kid on beach
    {
      id: 'beach-kid',
      x: 30,
      y: 6,
      sprite: 0,
      facing: 'down',
      spriteType: 'kid',
      wander: {
        radius: 3,
        speed: 1.0,
        pauseMin: 800,
        pauseMax: 2000
      },
      dialogue: [
        'I found a cool shell over there!',
        'Have you seen any baby sharks in the tide pools?'
      ]
    },

    // --- From Kelp Forest Route (offset: x+20, y+18) ---

    // Swimmer trainer near entrance
    {
      id: 'trainer-swimmer-1',
      x: 25,
      y: 21,
      sprite: 0,
      facing: 'right',
      spriteType: 'swimmer',
      dialogue: [
        'The kelp forest is amazing!',
        'Let\'s battle among the kelp!'
      ],
      trainer: {
        name: 'Swimmer Jake',
        team: [
          { speciesId: 45, level: 6 },
          { speciesId: 52, level: 6 }
        ],
        defeatedDialogue: [
          'Nice swimming!',
          'The kelp beds hide so many sharks.'
        ],
        prizeMoney: 120
      }
    },
    // Snorkeler trainer in middle area
    {
      id: 'trainer-snorkeler',
      x: 34,
      y: 26,
      sprite: 0,
      facing: 'left',
      spriteType: 'swimmer',
      dialogue: [
        'I\'ve been snorkeling here all day!',
        'My sharks are ready for battle!'
      ],
      trainer: {
        name: 'Snorkeler Mia',
        team: [
          { speciesId: 47, level: 7 },
          { speciesId: 48, level: 7 },
          { speciesId: 46, level: 8 }
        ],
        defeatedDialogue: [
          'You\'re a strong trainer!',
          'I bet you\'ll do great at the gym.'
        ],
        prizeMoney: 160
      }
    },
    // NPC near deep water - hints about certification
    {
      id: 'diver-blocked',
      x: 25,
      y: 24,
      sprite: 0,
      facing: 'right',
      spriteType: 'diver',
      dialogue: [
        'That deep water area has an amazing reef!',
        'But you need Open Water SCUBA certification to dive there.',
        'I heard you can get certified in Hawaii...'
      ]
    },
    // Swimmer near south exit
    {
      id: 'trainer-swimmer-2',
      x: 23,
      y: 31,
      sprite: 0,
      facing: 'right',
      spriteType: 'swimmer',
      dialogue: [
        'San Diego Bay is just south of here.',
        'That\'s where Ray\'s Gym is!',
        'But first, let\'s see how strong you are!'
      ],
      trainer: {
        name: 'Swimmer Carlos',
        team: [
          { speciesId: 55, level: 8 },
          { speciesId: 49, level: 8 },
          { speciesId: 46, level: 9 }
        ],
        defeatedDialogue: [
          'You\'ll definitely beat Ray!',
          'Just watch out for his rays - they\'re tricky.'
        ],
        prizeMoney: 180
      }
    },
    // Item finder NPC
    {
      id: 'kelp-diver',
      x: 36,
      y: 30,
      sprite: 0,
      facing: 'down',
      spriteType: 'diver',
      dialogue: [
        'I found this in the kelp. You can have it!',
        'Received a Potion!'
      ]
    },

    // --- From San Diego Bay (offset: x+20, y+36) ---

    // Healing Center Nurse
    {
      id: 'nurse-bay',
      x: 22,
      y: 42,
      sprite: 0,
      facing: 'down',
      dialogue: [
        'Welcome to San Diego Bay Pokemon Center!',
        'Let me heal your sharks.',
        'Step on the healing pool to restore your team!'
      ]
    },
    // Shop NPC
    {
      id: 'shop-bay',
      x: 36,
      y: 42,
      sprite: 0,
      facing: 'down',
      shopId: 'san-diego-shop',
      dialogue: [
        'Welcome to the Bay Mart!',
        'Stock up before challenging the gym!'
      ]
    },
    // Gym guide NPC
    {
      id: 'gym-guide',
      x: 34,
      y: 46,
      sprite: 0,
      facing: 'left',
      dialogue: [
        'Ray\'s Gym is just to the east!',
        'He specializes in Ray-type sharks.',
        'Stingrays, Butterfly Rays, Guitarfish...',
        'Watch out for their defensive abilities!'
      ]
    },
    // Fisherman on dock
    {
      id: 'dock-fisherman',
      x: 24,
      y: 38,
      sprite: 0,
      facing: 'down',
      dialogue: [
        'The waters here are getting strange.',
        'Fewer sharks than before...',
        'I heard there\'s a big company called Finnova doing something offshore.'
      ]
    },
    // Harbor master
    {
      id: 'harbor-master',
      x: 30,
      y: 41,
      sprite: 0,
      facing: 'down',
      dialogue: [
        'Welcome to San Diego Bay Harbor!',
        'After you beat Ray, you can take a boat to Hawaii.',
        'That\'s where you can get your SCUBA certification!'
      ]
    },
    // Kid near gym
    {
      id: 'gym-fan',
      x: 37,
      y: 44,
      sprite: 0,
      facing: 'down',
      dialogue: [
        'Ray is so cool!',
        'His Bat Ray is super strong!',
        'I want to be a ray trainer too someday!'
      ]
    },
    // Story NPC - mentions Hawaii trip
    {
      id: 'traveler',
      x: 27,
      y: 48,
      sprite: 0,
      facing: 'right',
      dialogue: [
        'I just got back from Hawaii!',
        'The diving there is incredible.',
        'You should get your Open Water cert there.',
        'It unlocks so many new dive sites!'
      ]
    }
  ],

  // =========================================================================
  // Ground Eggs (coordinates offset to combined map positions)
  // =========================================================================
  groundEggs: [
    // From Tide Pools (offset: x+0, y+0)
    { id: 'tide-pool-horn-egg-1', x: 4, y: 3, eggId: 1, collected: false },
    { id: 'tide-pool-swell-egg-1', x: 14, y: 8, eggId: 2, collected: false },
    // From Shores (offset: x+20, y+0)
    { id: 'shores-horn-egg-1', x: 28, y: 12, eggId: 1, collected: false }
  ],

  // =========================================================================
  // Encounter system: zone-based (no global encounter table)
  // =========================================================================
  encounterTable: [],

  // =========================================================================
  // Encounter Zones
  // =========================================================================
  encounterZones: [
    // Zone 1: La Jolla Shores
    {
      id: 1,
      encounterTable: [
        { speciesId: 44, minLevel: 2, maxLevel: 4, weight: 45 },
        { speciesId: 52, minLevel: 2, maxLevel: 4, weight: 30 },
        { speciesId: 45, minLevel: 3, maxLevel: 5, weight: 25 },
        { speciesId: 45, minLevel: 4, maxLevel: 7, weight: 50, method: 'fishing', minRodPower: 1 },
        { speciesId: 64, minLevel: 5, maxLevel: 8, weight: 30, method: 'fishing', minRodPower: 1 },
        { speciesId: 38, minLevel: 8, maxLevel: 12, weight: 15, method: 'fishing', minRodPower: 2 },
        { speciesId: 35, minLevel: 10, maxLevel: 14, weight: 5, method: 'fishing', minRodPower: 3 }
      ]
    },
    // Zone 2: La Jolla Tide Pools
    {
      id: 2,
      encounterTable: [
        { speciesId: 44, minLevel: 2, maxLevel: 5, weight: 40 },
        { speciesId: 45, minLevel: 3, maxLevel: 6, weight: 25 },
        { speciesId: 49, minLevel: 4, maxLevel: 6, weight: 20 },
        { speciesId: 47, minLevel: 4, maxLevel: 6, weight: 10 },
        { speciesId: 63, minLevel: 5, maxLevel: 7, weight: 5 }
      ]
    },
    // Zone 3: Kelp Forest
    {
      id: 3,
      encounterTable: [
        { speciesId: 46, minLevel: 5, maxLevel: 8, weight: 30 },
        { speciesId: 48, minLevel: 5, maxLevel: 8, weight: 20 },
        { speciesId: 47, minLevel: 6, maxLevel: 8, weight: 15 },
        { speciesId: 55, minLevel: 5, maxLevel: 7, weight: 15 },
        { speciesId: 49, minLevel: 6, maxLevel: 8, weight: 10 },
        { speciesId: 62, minLevel: 8, maxLevel: 10, weight: 5, seasonal: { seasons: ['spring'] } },
        { speciesId: 10, minLevel: 7, maxLevel: 9, weight: 5 },
        { speciesId: 56, minLevel: 10, maxLevel: 13, weight: 0, requiredCert: 'openwater' },
        { speciesId: 57, minLevel: 10, maxLevel: 13, weight: 0, requiredCert: 'openwater' }
      ]
    },
    // Zone 4: San Diego Bay
    {
      id: 4,
      encounterTable: [
        { speciesId: 45, minLevel: 5, maxLevel: 8, weight: 40, method: 'fishing', minRodPower: 1 },
        { speciesId: 64, minLevel: 6, maxLevel: 9, weight: 35, method: 'fishing', minRodPower: 1 },
        { speciesId: 46, minLevel: 7, maxLevel: 10, weight: 20, method: 'fishing', minRodPower: 2 },
        { speciesId: 38, minLevel: 10, maxLevel: 15, weight: 15, method: 'fishing', minRodPower: 2 },
        { speciesId: 35, minLevel: 12, maxLevel: 16, weight: 8, method: 'fishing', minRodPower: 3 },
        { speciesId: 68, minLevel: 14, maxLevel: 18, weight: 5, method: 'fishing', minRodPower: 3 }
      ]
    }
  ],

  encounterZoneMap,

  // =========================================================================
  // Name Zones
  // =========================================================================
  nameZones: [
    { id: 1, name: 'La Jolla Shores' },
    { id: 2, name: 'La Jolla Tide Pools' },
    { id: 3, name: 'Kelp Forest' },
    { id: 4, name: 'San Diego Bay' }
  ],

  nameZoneMap
};
