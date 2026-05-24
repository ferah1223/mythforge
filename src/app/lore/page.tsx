"use client";

import Sidebar from "@/components/Sidebar";
import { quests } from "@/data";
import { BookOpen, Scroll, Map, Star } from "lucide-react";

const loreEntries = [
  {
    title: "The Fall of the Arcane Empire",
    age: "Age of Ruin — 847 years ago",
    type: "History",
    text: "Once the greatest civilization in Aldenmor, the Arcane Empire fell in a single night when the Void Rift opened above the Spire of Eternity. The resulting magical cataclysm shattered the continent into seven regions, each now governed by different factions vying for the remnants of ancient power.",
    icon: "🏛️",
  },
  {
    title: "The Greyhaven Compact",
    age: "Age of Recovery — 120 years ago",
    type: "Politics",
    text: "After decades of war, the five remaining kingdoms signed the Greyhaven Compact, establishing neutral trade zones and banning the use of Void magic. The city of Greyhaven was built atop the sealed Rift as a symbol of peace — and a prison for the darkness below.",
    icon: "📜",
  },
  {
    title: "The Whispering Shadows",
    age: "Present Day",
    type: "Mystery",
    text: "In recent months, citizens report hearing voices from the sealed Rift. Cultists of the Void have been seen gathering in the Shadow Woods. Lord Ashford, keeper of the seal, has gone missing along with his daughter. The Compact is fracturing.",
    icon: "👁️",
  },
  {
    title: "Arcane Knight Order",
    age: "Founded — 200 years ago",
    type: "Faction",
    text: "An elite order of warrior-mages who blend sword and spell. Once the protectors of the Arcane Empire, they now serve as neutral peacekeepers. Their headquarters, the Crystal Bastion, lies in the mountains north of Greyhaven.",
    icon: "⚔️",
  },
  {
    title: "The Races of Aldenmor",
    age: "Ancient Times",
    type: "Lore",
    text: "Aldenmor is home to many races: Humans (adaptable, ambitious), Elves (ancient, magical), Dwarves (resilient, craftsmen), Tieflings (charismatic, mistrusted), and the mysterious Aasimar (divine-touched, rare). Each has its own history and role in the post-Empire world.",
    icon: "🧝",
  },
];

export default function LorePage() {
  return (
    <div className="flex min-h-screen">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(212,175,55,0.03)_0%,_transparent_60%)] pointer-events-none z-0" />
      <Sidebar />

      <main className="flex-1 ml-56 p-8 relative z-10">
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <BookOpen size={16} className="text-[#d4af37]" />
            <span className="text-[10px] text-[#d4af37] font-semibold uppercase tracking-wider">
              World Encyclopedia
            </span>
          </div>
          <h1 className="text-2xl font-bold font-[family-name:var(--font-display)] text-[#e8dcc8]">
            The Lore of Aldenmor
          </h1>
          <p className="text-sm text-[#8b6d3c] mt-1">
            Maintained by the Lorekeeper agent — ensuring world consistency
          </p>
        </header>

        {/* Lore Entries */}
        <div className="space-y-5">
          {loreEntries.map((entry, i) => (
            <div key={i} className="parchment gold-border p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded flex items-center justify-center text-2xl bg-[rgba(139,109,60,0.08)] border border-[rgba(139,109,60,0.15)] shrink-0">
                  {entry.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-[10px] text-[#6b5b4b] uppercase tracking-wider font-semibold">
                      {entry.type}
                    </span>
                    <span className="text-[10px] text-[#4a3b2b]">•</span>
                    <span className="text-[10px] text-[#8b6d3c] italic">{entry.age}</span>
                  </div>
                  <h2 className="font-bold text-lg font-[family-name:var(--font-display)] text-[#e8dcc8] mb-3">
                    {entry.title}
                  </h2>
                  <p className="text-[14px] leading-relaxed text-[#a89878] font-[family-name:var(--font-body)]">
                    {entry.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quests Section */}
        <div className="mt-8">
          <div className="ornament">
            <span className="text-[10px] text-[#6b5b4b] uppercase tracking-wider flex items-center gap-2">
              <Scroll size={12} />
              Quest Log
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {quests.map((quest, i) => (
              <div key={i} className="parchment gold-border p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Star size={12} className={quest.status === "completed" ? "text-[#2ecc71]" : "text-[#d4af37]"} />
                  <span className="text-[10px] text-[#8b6d3c] uppercase tracking-wider">
                    {quest.type}
                  </span>
                  <span
                    className={`ml-auto text-[10px] font-semibold ${
                      quest.status === "completed" ? "text-[#2ecc71]" : "text-[#d4af37]"
                    }`}
                  >
                    {quest.status}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-[#e8dcc8] mb-1">{quest.name}</h3>
                <p className="text-[12px] text-[#8b6d3c] mb-3">{quest.desc}</p>
                <div className="stat-bar">
                  <div
                    className={`stat-bar-fill ${quest.status === "completed" ? "bg-[#2ecc71]" : "bar-xp"}`}
                    style={{ width: `${quest.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
