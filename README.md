# NEXUS MEMORY — Premium Dark Sci-Fi Memory Game

A production-grade, fully offline memory game with a unique chain combo system, 8 themed categories, card rarities, and reward unlocks.

---

## How to Play

1. **Open `index.html`** in any modern browser — no server or build step needed
2. **Select a category** and difficulty from the start screen
3. **Flip cards** to find matching pairs before time runs out
4. **Build chains** — consecutive matches multiply your score (up to ×5)
5. **Earn rewards** based on your final score

---

## Unique Feature: The Chain System

The glowing orb on the left tracks your consecutive match streak:
- **1 chain** — Cyan glow, ×1 score
- **3 chain** — Gold glow, ×3 score
- **5+ chain** — Purple glow, ×5 score (maximum)

Miss a pair and the chain resets to zero. Animated multiplier bursts appear on screen when you're on a streak.

---

## Categories (8 total)

| Icon | Category              | Theme                    |
|------|-----------------------|--------------------------|
| 🌌   | Cosmos                | Stars, planets, nebulae  |
| 🐉   | Mythic Creatures      | Dragons, phoenixes       |
| ⚗️   | Alchemy               | Philosopher's stone, etc |
| 💻   | Tech & Cyber          | AI, circuits, VR         |
| 🌊   | Elements              | Fire, water, lightning   |
| 🔮   | Arcana                | Magic, grimoires, runes  |
| 🐙   | Deep Ocean            | Kraken, whales, coral    |
| 🏛️   | Lost Civilizations    | Temples, artifacts       |

---

## Difficulty Levels

| Level  | Grid | Time  | Pairs |
|--------|------|-------|-------|
| Easy   | 4×3  | 90s   | 6     |
| Medium | 4×4  | 120s  | 8     |
| Hard   | 5×4  | 150s  | 10    |
| Expert | 6×5  | 180s  | 15    |

---

## Card Rarities & Bonus Points

| Rarity    | Bonus | Visual                         |
|-----------|-------|--------------------------------|
| Common    | +0    | Subtle blue border             |
| Rare      | +5    | Cyan glow border               |
| Epic      | +15   | Purple glow border             |
| Legendary | +30   | Animated gold shimmer          |

---

## Rewards (unlock based on final score)

| Score | Icon | Reward        |
|-------|------|---------------|
| 0+    | 🌑   | Apprentice    |
| 500+  | ⚗️   | Alchemist     |
| 1200+ | 🌟   | Star Reader   |
| 2000+ | ⚔️   | Champion      |
| 3000+ | 🔮   | Oracle        |
| 4500+ | 💎   | Crystal Sage  |
| 6000+ | 🐉   | Dragon Tamer  |
| 9000+ | ⭐   | Star Forger   |

---

## File Structure

```
nexus-memory/
├── index.html   ← Main HTML, all overlays and structure
├── style.css    ← Full dark sci-fi design system
├── data.js      ← All categories, difficulties, rewards
├── audio.js     ← Web Audio API sound effects
├── game.js      ← Complete game logic & state management
└── README.md    ← This file
```

---

## Tech Stack

- Pure HTML5, CSS3, Vanilla JavaScript
- Zero dependencies, zero build tools
- Web Audio API for sound effects
- Google Fonts (Cinzel + Rajdhani) loaded via CDN
- CSS `transform-style: preserve-3d` for card flip animations
- CSS custom properties for theming

---

## Browser Support

Works in all modern browsers: Chrome, Firefox, Safari, Edge.
Fonts require an internet connection (loaded from Google Fonts).
Game logic works fully offline if fonts are cached.

---

*NEXUS MEMORY — Focus Through Pattern*
