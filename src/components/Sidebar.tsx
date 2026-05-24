"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sword,
  Bot,
  BookOpen,
  Globe,
  Settings,
  Scroll,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Adventure", icon: Sword },
  { href: "/agents", label: "DM Agents", icon: Bot },
  { href: "/lore", label: "Lore", icon: BookOpen },
  { href: "/world", label: "World Map", icon: Globe },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-56 flex flex-col border-r border-[rgba(139,109,60,0.15)] bg-[rgba(10,10,15,0.98)] z-50">
      {/* Logo */}
      <div className="p-5 pb-4 border-b border-[rgba(139,109,60,0.1)]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded bg-gradient-to-br from-[#d4af37] to-[#8b6d3c] flex items-center justify-center text-lg">
            <Scroll size={18} className="text-[#0a0a0f]" />
          </div>
          <div>
            <h1 className="text-sm font-bold font-[family-name:var(--font-display)] tracking-wide text-[#d4af37]">
              MythForge
            </h1>
            <p className="text-[9px] text-[#6b5b4b] tracking-widest uppercase">
              AI Dungeon Master
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-all ${
                  isActive
                    ? "bg-[rgba(212,175,55,0.1)] text-[#d4af37] border border-[rgba(212,175,55,0.2)]"
                    : "text-[#a89878] hover:bg-[rgba(139,109,60,0.08)] hover:text-[#e8dcc8]"
                }`}
              >
                <Icon size={16} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Active Agents */}
      <div className="px-4 py-3 border-t border-[rgba(139,109,60,0.1)]">
        <p className="text-[9px] text-[#6b5b4b] uppercase tracking-wider mb-2">Active DMs</p>
        <div className="flex flex-wrap gap-1.5">
          {["📖", "🎭", "🗺️", "⚔️", "📜", "🧠", "📚", "🎲"].map((icon, i) => (
            <div
              key={i}
              className="w-7 h-7 rounded flex items-center justify-center text-xs bg-[rgba(139,109,60,0.08)] border border-[rgba(139,109,60,0.15)] agent-active"
            >
              {icon}
            </div>
          ))}
        </div>
      </div>

      {/* MiMo Badge */}
      <div className="p-4 border-t border-[rgba(139,109,60,0.1)]">
        <div className="parchment p-3 text-center gold-border">
          <p className="text-[9px] text-[#6b5b4b] uppercase tracking-wider">
            Powered by
          </p>
          <p className="text-xs font-bold text-[#d4af37]">
            Xiaomi MiMo V2.5
          </p>
          <p className="text-[9px] text-[#6b5b4b] mt-0.5">
            19B tokens/day
          </p>
        </div>
      </div>
    </aside>
  );
}
