# MythForge

> **Powered by Xiaomi MiMo V2.5** — AI Dungeon Master for Text-Based RPG

![MythForge Adventure](public/ss-adventure.png)

![MythForge](https://img.shields.io/badge/MythForge-AI%20Dungeon%20Master-d4af37?style=for-the-badge&logo=gamepad)
![MiMo](https://img.shields.io/badge/Powered%20by-Xiaomi%20MiMo%20V2.5-orange?style=for-the-badge)
![Agents](https://img.shields.io/badge/Agents-8%20Active-9b59b6?style=for-the-badge)
![Tokens](https://img.shields.io/badge/Tokens-19B%2FDay-f59e0b?style=for-the-badge)

---

## 🎮 What is MythForge?

MythForge is a text-based RPG where **8 AI agents act as your Dungeon Master**. Every playthrough is unique — the story, NPCs, quests, and world adapt to your choices in real-time.

No two adventures are the same.

## 🏗️ Architecture

```
                          ┌─────────────┐
                          │ Loremaster  │
                          │  (Pro 3.8B) │
                          └──────┬──────┘
                                 │
     ┌──────────┬────────────────┼────────────────┬──────────┐
     │          │                │                │          │
┌────▼────┐ ┌───▼─────┐  ┌──────▼──────┐  ┌─────▼─────┐ ┌──▼──────┐
│  NPC    │ │ World   │  │   Combat    │  │   Quest   │ │ Memory  │
│  forge  │ │ shaper  │  │   Master    │  │  weaver   │ │ keeper  │
│ (Pro)   │ │ (Pro)   │  │  (2.4B)     │  │  (2.1B)   │ │ (1.8B)  │
└─────────┘ └─────────┘  └─────────────┘  └───────────┘ └─────────┘
                                               │
                                     ┌─────────┴─────────┐
                                     │                   │
                                ┌────▼─────┐      ┌──────▼──┐
                                │ Lore     │      │ Dice    │
                                │ keeper   │      │ oracle  │
                                │ (1.5B)   │      │ (1.3B)  │
                                └──────────┘      └─────────┘
```

## 🤖 The 8 DM Agents

| Agent | Model | Role | Tokens/Day |
|-------|-------|------|------------|
| 📖 Loremaster | MiMo-V2.5-Pro | Narrative engine — plot, twists, drama | 3.8B |
| 🎭 NPCforge | MiMo-V2.5-Pro | Character creator — personalities, voices, memories | 3.2B |
| 🗺️ Worldshaper | MiMo-V2.5-Pro | Environment builder — locations, maps, atmosphere | 2.9B |
| ⚔️ CombatMaster | MiMo-V2.5 | Battle system — turns, enemies, loot, balance | 2.4B |
| 📜 Questweaver | MiMo-V2.5 | Quest generator — main, side, branching outcomes | 2.1B |
| 🧠 Memorykeeper | MiMo-V2.5 | State manager — choices, consequences, world state | 1.8B |
| 📚 Lorekeeper | MiMo-V2.5 | Consistency engine — lore, history, canon | 1.5B |
| 🎲 Diceoracle | MiMo-V2.5 | RNG & balance — dice rolls, probability, fairness | 1.3B |

**Total: ~19B tokens/day | ~570B tokens/month**

## 🗡️ Game Features

- **Dynamic Storytelling** — Every choice shapes the narrative
- **Living NPCs** — Characters remember you, react to your actions
- **Branching Quests** — Main quests, side quests, and hidden discoveries
- **Turn-Based Combat** — Strategic battles with loot and XP
- **World Exploration** — Interactive map with discoverable locations
- **Lore Encyclopedia** — Deep world-building maintained by AI
- **Character Progression** — Stats, skills, inventory, gold
- **Typing Animation** — Immersive text reveal effect

## 📄 Pages

| Page | Description |
|------|-------------|
| Adventure | Main game — story, choices, character panel |
| DM Agents | The 8 AI agents and their roles |
| Lore | World encyclopedia — history, factions, races |
| World Map | Interactive map of Aldenmor |

## 🛠️ Tech Stack

- **Frontend:** Next.js 16, React 19, Tailwind CSS 4
- **Typography:** Cinzel Decorative (display) + Crimson Pro (body) + JetBrains Mono
- **Icons:** Lucide React
- **AI:** MiMo V2.5 (8 specialized agents)
- **Design:** Dark fantasy theme with parchment textures, gold accents, ornamental borders

## 🚀 Quick Start

```bash
git clone https://github.com/ferah1223/mythforge.git
cd mythforge
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 📜 License

MIT

---

<div align="center">

**⚡ Powered by Xiaomi MiMo V2.5**

</div>
