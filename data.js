/* ═══════════════════════════════════════════
   NEXUS MEMORY — data.js
   All game data: categories, difficulties, rewards
═══════════════════════════════════════════ */

const CATEGORIES = [
  {
    id: 'cosmos', name: 'Cosmos', icon: '🌌',
    cards: [
      { e: '🌟', l: 'Supergiant',    r: 'epic'      },
      { e: '🪐', l: 'Ringed World',  r: 'rare'      },
      { e: '☄️', l: 'Comet',         r: 'common'    },
      { e: '🌕', l: 'Full Moon',     r: 'common'    },
      { e: '🌠', l: 'Shooting Star', r: 'common'    },
      { e: '🔭', l: 'Observatory',   r: 'rare'      },
      { e: '🌀', l: 'Black Hole',    r: 'legendary' },
      { e: '💫', l: 'Nebula',        r: 'rare'      },
      { e: '🌞', l: 'Solar Flare',   r: 'epic'      },
      { e: '🛸', l: 'Unknown Craft', r: 'epic'      },
      { e: '🌍', l: 'Blue Marble',   r: 'common'    },
      { e: '🌙', l: 'Crescent',      r: 'common'    },
      { e: '⭐', l: 'Star',          r: 'common'    },
      { e: '🔥', l: 'Pulsar',        r: 'rare'      },
      { e: '❄️', l: 'Ice Giant',     r: 'rare'      },
    ]
  },
  {
    id: 'creatures', name: 'Mythic Creatures', icon: '🐉',
    cards: [
      { e: '🐉', l: 'Dragon',       r: 'legendary' },
      { e: '🦄', l: 'Unicorn',      r: 'epic'      },
      { e: '🦅', l: 'Griffin',      r: 'epic'      },
      { e: '🐍', l: 'Serpent',      r: 'rare'      },
      { e: '🦁', l: 'Manticore',    r: 'rare'      },
      { e: '🦋', l: 'Phoenix',      r: 'legendary' },
      { e: '🐺', l: 'Werewolf',     r: 'rare'      },
      { e: '🦈', l: 'Leviathan',    r: 'epic'      },
      { e: '🦚', l: 'Basilisk',     r: 'common'    },
      { e: '🦊', l: 'Kitsune',      r: 'rare'      },
      { e: '🐻', l: 'Chimera',      r: 'common'    },
      { e: '🦝', l: 'Tanuki',       r: 'common'    },
      { e: '🦜', l: 'Roc',          r: 'common'    },
      { e: '🐬', l: 'Selkie',       r: 'common'    },
      { e: '🦔', l: 'Hedgehog Imp', r: 'common'    },
    ]
  },
  {
    id: 'alchemy', name: 'Alchemy', icon: '⚗️',
    cards: [
      { e: '⚗️', l: 'Alembic',           r: 'epic'      },
      { e: '💎', l: 'Philosopher Stone',  r: 'legendary' },
      { e: '🔥', l: 'Ignis',             r: 'rare'      },
      { e: '💧', l: 'Aqua Vitae',        r: 'rare'      },
      { e: '🌿', l: 'Herbarium',         r: 'common'    },
      { e: '⚡', l: 'Quintessence',      r: 'epic'      },
      { e: '🌙', l: 'Luna Metal',        r: 'common'    },
      { e: '☀️', l: 'Sol Metal',         r: 'common'    },
      { e: '💀', l: 'Memento Mori',      r: 'rare'      },
      { e: '🧪', l: 'Reagent',           r: 'common'    },
      { e: '🔮', l: 'Scrying Orb',       r: 'epic'      },
      { e: '✨', l: 'Stardust',          r: 'common'    },
      { e: '🌑', l: 'Prima Materia',     r: 'rare'      },
      { e: '🪨', l: 'Philosopher Rock',  r: 'common'    },
      { e: '♾️', l: 'Ouroboros',         r: 'legendary' },
    ]
  },
  {
    id: 'tech', name: 'Tech & Cyber', icon: '💻',
    cards: [
      { e: '💻', l: 'Terminal',    r: 'common'    },
      { e: '🤖', l: 'AI Core',     r: 'legendary' },
      { e: '🔒', l: 'Cipher',      r: 'rare'      },
      { e: '⚡', l: 'Overclock',   r: 'epic'      },
      { e: '📡', l: 'Uplink',      r: 'rare'      },
      { e: '🧬', l: 'Bio-Code',    r: 'legendary' },
      { e: '🔋', l: 'Power Cell',  r: 'common'    },
      { e: '💾', l: 'Memory Chip', r: 'rare'      },
      { e: '🖥️', l: 'Mainframe',   r: 'epic'      },
      { e: '🕹️', l: 'Controller',  r: 'common'    },
      { e: '📱', l: 'Neural Link', r: 'common'    },
      { e: '⌨️', l: 'Input Node',  r: 'common'    },
      { e: '🔌', l: 'Socket',      r: 'common'    },
      { e: '💡', l: 'Prototype',   r: 'rare'      },
      { e: '🎮', l: 'VR System',   r: 'epic'      },
    ]
  },
  {
    id: 'nature', name: 'Elements', icon: '🌊',
    cards: [
      { e: '🌊', l: 'Tidal Wave',   r: 'epic'      },
      { e: '🌋', l: 'Volcano',      r: 'legendary' },
      { e: '🌪️', l: 'Vortex',       r: 'epic'      },
      { e: '⚡', l: 'Lightning',    r: 'rare'      },
      { e: '🌿', l: 'Life Force',   r: 'common'    },
      { e: '❄️', l: 'Permafrost',   r: 'rare'      },
      { e: '🔥', l: 'Wildfire',     r: 'rare'      },
      { e: '🌍', l: 'Earthen Core', r: 'legendary' },
      { e: '🌬️', l: 'Gale Wind',    r: 'common'    },
      { e: '🌈', l: 'Prismatic Ray', r: 'epic'     },
      { e: '🌑', l: 'Eclipse',      r: 'rare'      },
      { e: '☁️', l: 'Storm Front',  r: 'common'    },
      { e: '🌺', l: 'Bloom Cycle',  r: 'common'    },
      { e: '🍂', l: 'Entropy',      r: 'common'    },
      { e: '💎', l: 'Crystal Core', r: 'rare'      },
    ]
  },
  {
    id: 'arcana', name: 'Arcana', icon: '🔮',
    cards: [
      { e: '🔮', l: 'Oracle Sphere', r: 'legendary' },
      { e: '⚔️', l: 'Soul Blade',    r: 'epic'      },
      { e: '🗡️', l: 'Shadow Dagger', r: 'rare'      },
      { e: '🛡️', l: 'Aegis',         r: 'rare'      },
      { e: '📜', l: 'Grimoire',       r: 'epic'      },
      { e: '🪄', l: 'Wand',           r: 'common'    },
      { e: '🎴', l: 'Tarot',          r: 'common'    },
      { e: '🕯️', l: 'Witch Flame',   r: 'common'    },
      { e: '🔑', l: 'Skeleton Key',  r: 'rare'      },
      { e: '🧿', l: 'Evil Eye',       r: 'common'    },
      { e: '💍', l: 'Sigil Ring',     r: 'epic'      },
      { e: '🪬', l: 'Hamsa',          r: 'common'    },
      { e: '🌀', l: 'Vortex Rune',   r: 'rare'      },
      { e: '✨', l: 'Mana Burst',     r: 'common'    },
      { e: '🏺', l: 'Soul Vessel',    r: 'legendary' },
    ]
  },
  {
    id: 'ocean', name: 'Deep Ocean', icon: '🐙',
    cards: [
      { e: '🐙', l: 'Kraken',          r: 'legendary' },
      { e: '🦑', l: 'Abyssal Squid',   r: 'epic'      },
      { e: '🦈', l: 'Great White',     r: 'rare'      },
      { e: '🐠', l: 'Clownfish',       r: 'common'    },
      { e: '🐡', l: 'Pufferfish',      r: 'rare'      },
      { e: '🦭', l: 'Selkie Seal',     r: 'common'    },
      { e: '🐋', l: 'Blue Whale',      r: 'epic'      },
      { e: '🦐', l: 'Bioluminescent', r: 'common'    },
      { e: '🐚', l: 'Conch Shell',     r: 'common'    },
      { e: '🦞', l: 'Abyssal Crab',    r: 'rare'      },
      { e: '🐟', l: 'Deep Fish',       r: 'common'    },
      { e: '🌊', l: 'Tidal Core',      r: 'rare'      },
      { e: '🦀', l: 'Ghost Crab',      r: 'common'    },
      { e: '🐬', l: 'Dolphin Pod',     r: 'common'    },
      { e: '🪸', l: 'Coral Brain',     r: 'epic'      },
    ]
  },
  {
    id: 'ruins', name: 'Lost Civilizations', icon: '🏛️',
    cards: [
      { e: '🏛️', l: 'Temple',        r: 'legendary' },
      { e: '🗿', l: 'Stone Guardian', r: 'epic'      },
      { e: '📿', l: 'Sacred Beads',  r: 'common'    },
      { e: '⚱️', l: 'Artifact Urn',  r: 'rare'      },
      { e: '🗺️', l: 'Ancient Map',   r: 'epic'      },
      { e: '🏺', l: 'Oracle Vessel', r: 'rare'      },
      { e: '⚔️', l: 'Warrior Sword', r: 'rare'      },
      { e: '👁️', l: 'Eye of Ra',     r: 'legendary' },
      { e: '🌀', l: 'Maze Symbol',   r: 'common'    },
      { e: '💀', l: 'Skull Relic',   r: 'common'    },
      { e: '🔱', l: 'Trident',       r: 'rare'      },
      { e: '🌿', l: 'Vine Tablet',   r: 'common'    },
      { e: '🌙', l: 'Moon Dial',     r: 'common'    },
      { e: '⭐', l: 'Star Chart',    r: 'common'    },
      { e: '🔥', l: 'Eternal Flame', r: 'epic'      },
    ]
  },
];

const DIFF = {
  easy:   { cols: 4, rows: 3, time: 90,  label: '4×3' },
  medium: { cols: 4, rows: 4, time: 120, label: '4×4' },
  hard:   { cols: 5, rows: 4, time: 150, label: '5×4' },
  expert: { cols: 6, rows: 5, time: 180, label: '6×5' },
};

const REWARDS = [
  { min: 0,    icon: '🌑', name: 'Apprentice',   desc: 'The journey begins',          rarity: 'common'    },
  { min: 500,  icon: '⚗️', name: 'Alchemist',     desc: 'Base metals transmuted',      rarity: 'common'    },
  { min: 1200, icon: '🌟', name: 'Star Reader',   desc: 'Celestial patterns revealed', rarity: 'rare'      },
  { min: 2000, icon: '⚔️', name: 'Champion',      desc: 'Legendary focus achieved',    rarity: 'rare'      },
  { min: 3000, icon: '🔮', name: 'Oracle',        desc: 'The future is clear',         rarity: 'epic'      },
  { min: 4500, icon: '💎', name: 'Crystal Sage',  desc: 'Perfect clarity of mind',     rarity: 'epic'      },
  { min: 6000, icon: '🐉', name: 'Dragon Tamer',  desc: 'Chaos bent to your will',     rarity: 'legendary' },
  { min: 9000, icon: '⭐', name: 'Star Forger',   desc: 'You bend reality itself',     rarity: 'legendary' },
];
