"use client";

import Sidebar from "@/components/Sidebar";
import { agents } from "@/data";
import { Bot, Activity, Cpu } from "lucide-react";

export default function AgentsPage() {
  return (
    <div className="flex min-h-screen">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(155,89,182,0.03)_0%,_transparent_60%)] pointer-events-none z-0" />
      <Sidebar />

      <main className="flex-1 ml-56 p-8 relative z-10">
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <Bot size={16} className="text-[#d4af37]" />
            <span className="text-[10px] text-[#d4af37] font-semibold uppercase tracking-wider">
              Dungeon Master Agents
            </span>
          </div>
          <h1 className="text-2xl font-bold font-[family-name:var(--font-display)] text-[#e8dcc8]">
            The Inner Council
          </h1>
          <p className="text-sm text-[#8b6d3c] mt-1">
            8 specialized AI agents powering your adventure — {agents.reduce((s, a) => s + parseFloat(a.tokens), 0).toFixed(0)}B tokens/day
          </p>
        </header>

        {/* Agent Stats */}
        <div className="parchment gold-border p-4 mb-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Activity size={14} className="text-[#2ecc71]" />
              <span className="text-xs text-[#8b6d3c]">All 8 agents active</span>
            </div>
            <div className="flex items-center gap-2">
              <Cpu size={14} className="text-[#5dade2]" />
              <span className="text-xs text-[#8b6d3c]">4× Pro + 4× Standard</span>
            </div>
          </div>
          <span className="text-xs font-[family-name:var(--font-mono)] text-[#d4af37]">
            19B tokens/day
          </span>
        </div>

        {/* Agent Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {agents.map((agent) => (
            <div key={agent.name} className="parchment gold-border p-5 group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded flex items-center justify-center text-xl agent-active"
                    style={{ background: `${agent.color}15`, border: `1px solid ${agent.color}30` }}
                  >
                    {agent.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm font-[family-name:var(--font-display)] text-[#e8dcc8]">
                      {agent.name}
                    </h3>
                    <p className="text-[10px] text-[#8b6d3c] uppercase tracking-wider">
                      {agent.role}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-[#2ecc71] pulse-live" />
                  <span className="text-[10px] text-[#2ecc71] font-semibold">Active</span>
                </div>
              </div>

              <p className="text-xs text-[#a89878] mb-4 leading-relaxed">{agent.desc}</p>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <p className="text-[9px] text-[#6b5b4b] uppercase mb-0.5">Model</p>
                  <p className="text-[11px] font-[family-name:var(--font-mono)] text-[#8b6d3c]">
                    {agent.model}
                  </p>
                </div>
                <div>
                  <p className="text-[9px] text-[#6b5b4b] uppercase mb-0.5">Tokens</p>
                  <p className="text-[11px] font-[family-name:var(--font-mono)]" style={{ color: agent.color }}>
                    {agent.tokens}
                  </p>
                </div>
                <div>
                  <p className="text-[9px] text-[#6b5b4b] uppercase mb-0.5">Role</p>
                  <p className="text-[11px] text-[#a89878]">{agent.role.split(" ")[0]}</p>
                </div>
              </div>

              {/* Token bar */}
              <div className="mt-4">
                <div className="h-1 rounded-full bg-[rgba(139,109,60,0.1)] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${(parseFloat(agent.tokens) / 3.8) * 100}%`,
                      background: `linear-gradient(90deg, ${agent.color}, ${agent.color}60)`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Architecture */}
        <div className="parchment gold-border p-6 mt-8">
          <h3 className="font-bold text-sm mb-4 font-[family-name:var(--font-display)] text-[#d4af37]">
            Agent Orchestration
          </h3>
          <pre className="font-[family-name:var(--font-mono)] text-[11px] text-[#8b6d3c] leading-relaxed overflow-x-auto whitespace-pre">
{`                          ┌─────────────┐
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
                                └──────────┘      └─────────┘`}
          </pre>
        </div>
      </main>
    </div>
  );
}
