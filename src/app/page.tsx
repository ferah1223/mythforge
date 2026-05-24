"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import { player, storyLog, quests, recentEvents } from "@/data";
import {
  Sword,
  Shield,
  Heart,
  Droplets,
  Star,
  Sparkles,
  Scroll,
  MapPin,
  Clock,
  Send,
  Gem,
} from "lucide-react";

function StatBar({ label, current, max, type }: { label: string; current: number; max: number; type: string }) {
  const pct = (current / max) * 100;
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-[10px] text-[#6b5b4b] uppercase tracking-wider">{label}</span>
        <span className="text-[10px] font-[family-name:var(--font-mono)] text-[#a89878]">
          {current}/{max}
        </span>
      </div>
      <div className="stat-bar">
        <div className={`stat-bar-fill bar-${type}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function GamePage() {
  const [typedText, setTypedText] = useState("");
  const lastNarrative = storyLog.filter((s) => s.type === "narrative").pop();
  const fullText = lastNarrative?.text || "";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [fullText]);

  const rarityColor = (r: string) => {
    switch (r) {
      case "legendary": return "text-[#f4d03f]";
      case "epic": return "text-[#9b59b6]";
      case "rare": return "text-[#5dade2]";
      case "uncommon": return "text-[#2ecc71]";
      default: return "text-[#a89878]";
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Background texture */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.03)_0%,_transparent_60%)] pointer-events-none z-0" />

      <Sidebar />

      <main className="flex-1 ml-56 flex relative z-10">
        {/* Left: Story Panel */}
        <div className="flex-1 flex flex-col border-r border-[rgba(139,109,60,0.1)]">
          {/* Header */}
          <div className="px-6 py-4 border-b border-[rgba(139,109,60,0.1)] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MapPin size={14} className="text-[#d4af37]" />
              <span className="text-sm text-[#a89878]">Greyhaven — The Wounded Raven Tavern</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-[10px] text-[#6b5b4b]">
                <Clock size={12} />
                <span>Night — Hour of the Wolf</span>
              </div>
              <div className="w-2 h-2 rounded-full bg-[#d4af37] pulse-live" />
            </div>
          </div>

          {/* Story Content */}
          <div className="flex-1 overflow-y-auto story-scroll p-6">
            <div className="max-w-2xl mx-auto space-y-4">
              {storyLog.map((entry, i) => {
                if (entry.type === "narrative") {
                  const isLast = i === storyLog.length - 1;
                  return (
                    <p key={i} className="text-[15px] leading-relaxed text-[#e8dcc8] font-[family-name:var(--font-body)]">
                      {isLast ? typedText : entry.text}
                      {isLast && typedText.length < fullText.length && (
                        <span className="typing-cursor" />
                      )}
                    </p>
                  );
                }
                if (entry.type === "npc") {
                  return (
                    <div key={i} className="parchment p-4 gold-border">
                      <p className="text-[11px] text-[#d4af37] font-semibold uppercase tracking-wider mb-1">
                        {(entry as { speaker: string }).speaker}
                      </p>
                      <p className="text-[14px] leading-relaxed text-[#e8dcc8] italic font-[family-name:var(--font-body)]">
                        &ldquo;{entry.text.replace(/"/g, "")}&rdquo;
                      </p>
                    </div>
                  );
                }
                if (entry.type === "system") {
                  return (
                    <div key={i} className="flex items-start gap-2 text-[13px] text-[#8b6d3c] py-1">
                      <Sparkles size={14} className="shrink-0 mt-0.5 text-[#d4af37]" />
                      <span className="italic">{entry.text}</span>
                    </div>
                  );
                }
                if (entry.type === "choice") {
                  return (
                    <div key={i} className="space-y-2 pt-2">
                      <div className="ornament">
                        <span className="text-[10px] text-[#6b5b4b] uppercase tracking-wider">
                          What do you do?
                        </span>
                      </div>
                      {(entry as { choices: string[] }).choices.map((choice, j) => (
                        <button key={j} className="choice-btn w-full">
                          {choice}
                        </button>
                      ))}
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </div>

          {/* Input */}
          <div className="px-6 py-4 border-t border-[rgba(139,109,60,0.1)]">
            <div className="max-w-2xl mx-auto flex gap-3">
              <input
                type="text"
                placeholder="Describe your action..."
                className="flex-1 bg-[rgba(139,109,60,0.05)] border border-[rgba(139,109,60,0.15)] rounded px-4 py-2.5 text-sm text-[#e8dcc8] placeholder:text-[#4a3b2b] outline-none focus:border-[rgba(212,175,55,0.3)] transition-colors font-[family-name:var(--font-body)]"
              />
              <button className="px-5 py-2.5 rounded bg-gradient-to-r from-[#d4af37] to-[#8b6d3c] text-[#0a0a0f] text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-all cursor-pointer">
                <Send size={14} />
                Act
              </button>
            </div>
          </div>
        </div>

        {/* Right: Character Panel */}
        <div className="w-80 flex flex-col bg-[rgba(10,10,15,0.6)]">
          {/* Character Header */}
          <div className="p-5 border-b border-[rgba(139,109,60,0.1)]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded bg-gradient-to-br from-[#d4af37] to-[#8b6d3c] flex items-center justify-center text-2xl">
                ⚔️
              </div>
              <div>
                <h2 className="font-bold text-sm font-[family-name:var(--font-display)] text-[#e8dcc8]">
                  {player.name}
                </h2>
                <p className="text-[11px] text-[#8b6d3c]">
                  Level {player.level} {player.class}
                </p>
              </div>
            </div>

            {/* Bars */}
            <div className="space-y-2.5">
              <StatBar label="Health" current={player.hp.current} max={player.hp.max} type="hp" />
              <StatBar label="Mana" current={player.mp.current} max={player.mp.max} type="mp" />
              <StatBar label="Experience" current={player.xp.current} max={player.xp.max} type="xp" />
              <StatBar label="Essence" current={player.ep.current} max={player.ep.max} type="ep" />
            </div>
          </div>

          {/* Stats */}
          <div className="p-5 border-b border-[rgba(139,109,60,0.1)]">
            <p className="text-[10px] text-[#6b5b4b] uppercase tracking-wider mb-3">Attributes</p>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(player.stats).map(([stat, val]) => (
                <div key={stat} className="text-center parchment p-2 gold-border">
                  <p className="text-[9px] text-[#6b5b4b] uppercase">{stat}</p>
                  <p className="text-lg font-bold font-[family-name:var(--font-mono)] text-[#d4af37]">
                    {val}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Inventory */}
          <div className="p-5 border-b border-[rgba(139,109,60,0.1)]">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] text-[#6b5b4b] uppercase tracking-wider">Inventory</p>
              <span className="flex items-center gap-1 text-[11px] text-[#d4af37]">
                <Gem size={12} />
                {player.gold}g
              </span>
            </div>
            <div className="space-y-1.5">
              {player.inventory.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-3 py-2 rounded bg-[rgba(139,109,60,0.04)] border border-[rgba(139,109,60,0.08)] text-[12px]"
                >
                  <span className={rarityColor(item.rarity)}>●</span>
                  <span className="text-[#e8dcc8]">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Active Quests */}
          <div className="p-5 border-b border-[rgba(139,109,60,0.1)] flex-1 overflow-y-auto">
            <p className="text-[10px] text-[#6b5b4b] uppercase tracking-wider mb-3">Active Quests</p>
            <div className="space-y-3">
              {quests.filter((q) => q.status === "active").map((quest, i) => (
                <div key={i} className="parchment p-3 gold-border">
                  <div className="flex items-center gap-2 mb-1">
                    <Scroll size={12} className="text-[#d4af37]" />
                    <span className="text-[10px] text-[#8b6d3c] uppercase tracking-wider">
                      {quest.type}
                    </span>
                  </div>
                  <p className="text-[12px] font-semibold text-[#e8dcc8] mb-1">{quest.name}</p>
                  <p className="text-[11px] text-[#6b5b4b] mb-2">{quest.desc}</p>
                  <div className="stat-bar">
                    <div
                      className="stat-bar-fill bar-xp"
                      style={{ width: `${quest.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Events */}
          <div className="p-5">
            <p className="text-[10px] text-[#6b5b4b] uppercase tracking-wider mb-3">Recent Events</p>
            <div className="space-y-2">
              {recentEvents.slice(0, 4).map((evt, i) => (
                <div key={i} className="flex items-start gap-2 text-[11px]">
                  <span className="text-[#4a3b2b] shrink-0 w-10">{evt.time}</span>
                  <span className="text-[#a89878]">{evt.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
