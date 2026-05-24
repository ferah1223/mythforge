export const agents = [
  {
    name: "Loremaster",
    role: "Narrative Engine",
    desc: "Crafts the main story, plot twists, and dramatic moments",
    model: "MiMo-V2.5-Pro",
    tokens: "3.8B/day",
    status: "active" as const,
    icon: "📖",
    color: "#d4af37",
  },
  {
    name: "NPCforge",
    role: "Character Creator",
    desc: "Generates NPCs with unique personalities, voices, and memories",
    model: "MiMo-V2.5-Pro",
    tokens: "3.2B/day",
    status: "active" as const,
    icon: "🎭",
    color: "#9b59b6",
  },
  {
    name: "Worldshaper",
    role: "Environment Builder",
    desc: "Creates locations, maps, weather, and atmospheric details",
    model: "MiMo-V2.5-Pro",
    tokens: "2.9B/day",
    status: "active" as const,
    icon: "🗺️",
    color: "#2ecc71",
  },
  {
    name: "CombatMaster",
    role: "Battle System",
    desc: "Manages turn-based combat, enemy AI, loot drops, and balance",
    model: "MiMo-V2.5",
    tokens: "2.4B/day",
    status: "active" as const,
    icon: "⚔️",
    color: "#dc143c",
  },
  {
    name: "Questweaver",
    role: "Quest Generator",
    desc: "Creates side quests, main quests, and branching outcomes",
    model: "MiMo-V2.5",
    tokens: "2.1B/day",
    status: "active" as const,
    icon: "📜",
    color: "#e67e22",
  },
  {
    name: "Memorykeeper",
    role: "State Manager",
    desc: "Tracks player choices, consequences, and world state changes",
    model: "MiMo-V2.5",
    tokens: "1.8B/day",
    status: "active" as const,
    icon: "🧠",
    color: "#5dade2",
  },
  {
    name: "Lorekeeper",
    role: "Consistency Engine",
    desc: "Maintains world lore, history, and internal consistency",
    model: "MiMo-V2.5",
    tokens: "1.5B/day",
    status: "active" as const,
    icon: "📚",
    color: "#f39c12",
  },
  {
    name: "Diceoracle",
    role: "RNG & Balance",
    desc: "Manages dice rolls, probability, difficulty scaling, and fairness",
    model: "MiMo-V2.5",
    tokens: "1.3B/day",
    status: "active" as const,
    icon: "🎲",
    color: "#1abc9c",
  },
];

export const player = {
  name: "Aldric Stormweaver",
  class: "Arcane Knight",
  level: 7,
  hp: { current: 142, max: 180 },
  mp: { current: 65, max: 90 },
  xp: { current: 4200, max: 6500 },
  ep: { current: 15, max: 50 },
  stats: {
    STR: 14,
    DEX: 11,
    CON: 16,
    INT: 18,
    WIS: 13,
    CHA: 10,
  },
  gold: 1247,
  inventory: [
    { name: "Enchanted Longsword", type: "weapon", rarity: "rare" },
    { name: "Shadow Cloak", type: "armor", rarity: "uncommon" },
    { name: "Health Potion ×3", type: "consumable", rarity: "common" },
    { name: "Arcane Scroll", type: "scroll", rarity: "rare" },
    { name: "Ancient Map Fragment", type: "quest", rarity: "epic" },
    { name: "Ring of Whispers", type: "accessory", rarity: "legendary" },
  ],
  skills: [
    { name: "Arcane Slash", level: 3, type: "combat" },
    { name: "Mana Shield", level: 2, type: "defense" },
    { name: "Frost Nova", level: 1, type: "magic" },
    { name: "Persuasion", level: 2, type: "social" },
  ],
};

export const storyLog = [
  {
    type: "narrative" as const,
    text: "The rain hammers against the cobblestones of Greyhaven as you push open the heavy oak door of the Wounded Raven tavern. The warmth of the hearth greets you, along with the smell of roasted meat and spilled ale.",
  },
  {
    type: "narrative" as const,
    text: "A hush falls over the room. The patrons — weathered merchants, off-duty guards, and the occasional cloaked figure — glance your way before returning to their drinks. You sense something amiss.",
  },
  {
    type: "npc" as const,
    speaker: "Barkeep Morwen",
    text: "\"You've got the look of someone seeking trouble... or it's seeking you. Either way, there's a hot meal and cold truth waiting. What'll it be?\"",
  },
  {
    type: "system" as const,
    text: "You notice a hooded figure in the corner, nervously clutching a leather satchel. A crumpled notice on the bounty board reads: MISSING — Lord Ashford's Daughter. 500 Gold Reward.",
  },
  {
    type: "choice" as const,
    choices: [
      "Approach the hooded figure and ask about the satchel",
      "Order a drink and ask Morwen about the missing girl",
      "Examine the bounty board more closely",
      "Head upstairs to rest for the night",
    ],
  },
];

export const worldMap = [
  ["🌲", "🌲", "⛰️", "⛰️", "🌲", "🌲", "🏔️", "🌲"],
  ["🌲", "🏘️", "🌲", "🌲", "🌲", "🏚️", "🌲", "🌲"],
  ["🌲", "🌲", "🌲", "🏰", "🌲", "🌲", "🌲", "🌲"],
  ["🌲", "🌲", "🌲", "🌲", "🌲", "🌲", "🌊", "🌊"],
  ["🌊", "🌲", "🌲", "🌲", "🌲", "🌲", "🌊", "⚓"],
  ["🌊", "🌊", "🌲", "🌲", "🏛️", "🌲", "🌲", "🌲"],
  ["🌲", "🌲", "🌲", "🌲", "🌲", "🌲", "🌲", "🌲"],
  ["🌲", "🌲", "🏚️", "🌲", "🌲", "🌲", "🌲", "🌲"],
];

export const quests = [
  {
    name: "The Vanishing of Lady Elara",
    type: "Main Quest",
    status: "active",
    progress: 40,
    desc: "Investigate Lady Elara's disappearance. Last seen near the Old Mill.",
  },
  {
    name: "Rats in the Cellar",
    type: "Side Quest",
    status: "active",
    progress: 75,
    desc: "Clear the giant rats from Morwen's cellar. She'll pay 20 gold.",
  },
  {
    name: "The Ancient Map",
    type: "Discovery",
    status: "active",
    progress: 20,
    desc: "Decipher the map fragment found in the Shadow Woods.",
  },
  {
    name: "A Debt Unpaid",
    type: "Side Quest",
    status: "completed",
    progress: 100,
    desc: "Collected 50 gold from Jorin the blacksmith for Morwen.",
  },
];

export const recentEvents = [
  { time: "2m ago", text: "You received a mysterious whisper: 'The clock tower. Midnight.'", type: "mystery" },
  { time: "8m ago", text: "Gained 150 XP for completing 'Rats in the Cellar'", type: "xp" },
  { time: "12m ago", text: "Found: Ring of Whispers (Legendary)", type: "loot" },
  { time: "15m ago", text: "Persuasion check: Success (DC 14, rolled 17)", type: "roll" },
  { time: "22m ago", text: "Combat: Defeated 3 Giant Rats (35 XP each)", type: "combat" },
];
