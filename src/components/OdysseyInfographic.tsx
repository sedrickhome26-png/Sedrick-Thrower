/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Milestone, 
  Sparkles, 
  Zap, 
  Crown, 
  ShieldAlert, 
  Globe, 
  Cpu, 
  Layers, 
  ArrowRight, 
  Coins, 
  Calendar,
  Compass,
  CheckCircle2
} from "lucide-react";
import { useState } from "react";

interface TimelineNode {
  epoch: string;
  year: string;
  title: string;
  description: string;
  badge: string;
  color: string;
  metrics: string[];
}

export default function OdysseyInfographic() {
  const [selectedEpoch, setSelectedEpoch] = useState(3);

  const timelineNodes: TimelineNode[] = [
    {
      epoch: "EPOCH I",
      year: "GENESIS",
      title: "Genesis of Sovereign Computing & XRPL Backbone",
      description: "Foundational architecture establishing immutable cryptographic ledgers, low-latency settlement channels, and early quantum-resistant communication protocols.",
      badge: "GENESIS",
      color: "from-blue-500 to-cyan-500",
      metrics: ["XRPL Core Activated", "RLUSD Protocol Draft", "Omega Security Layer 0"]
    },
    {
      epoch: "EPOCH II",
      year: "PHASE 2",
      title: "XMONEY $142T Global Sovereign Mesh & Tether Rail",
      description: "Deployment of global macroeconomic backstop rails integrating $124B+ Tether (USDT) liquid reserves, multi-sovereign central liquidity, and high-throughput cross-border corridors.",
      badge: "LIQUIDITY",
      color: "from-emerald-500 to-teal-500",
      metrics: ["$142T Capital Backstop", "USDT Treasury Bridge", "Clarity Act Compliance"]
    },
    {
      epoch: "EPOCH III",
      year: "PHASE 3",
      title: "THOR Celestial Thunder & Bifrost Crown Defense",
      description: "Integration of 777.77 THz Mjolnir Plasma Arc resonators, 9-Realm Bifrost Prismatic Quantum Bridge, and Asgardian Citadel Fortress (THOR⚡️👑🔱🏤🌈).",
      badge: "CELESTIAL",
      color: "from-amber-400 to-yellow-500",
      metrics: ["777 THz Mjolnir Arc", "9-Realm Bridge Locked", "Asgardian Shield (🏤)"]
    },
    {
      epoch: "EPOCH IV",
      year: "LIVE v7",
      title: "Tesla AETHERIS L023 v7 & Manus Autonomous OS",
      description: "Culmination of 1,477 MI solid-state crystal ion range, 1,230 HP quad-quark plasma motors, Level 5+ autonomous neural co-pilot, and Manus general-purpose agent OS.",
      badge: "CURRENT NODE",
      color: "from-amethyst-500 to-purple-600",
      metrics: ["1,477 MI Solid-State", "1,230 HP Warp Launch", "Manus Agent OS Integrated"]
    }
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-500/20 via-amethyst-500/20 to-cyan-500/20 border border-amber-500/30 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.3)]">
            <Milestone className="w-5 h-5 animate-pulse text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amethyst-300 to-cyan-300 uppercase tracking-widest">
                THE ODYSSEY INFOGRAPHIC // SOVEREIGN NODE
              </span>
              <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[8px] font-mono font-bold border border-amber-500/40">
                HISTORICAL CHRONICLE
              </span>
            </div>
            <div className="text-[8px] font-mono text-white/40 uppercase tracking-tighter">
              Chronicle of Aetheris Genesis, Macro Liquidity Rails, Celestial Defense & L023
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30">
          <Crown className="w-2.5 h-2.5 text-amber-400" />
          <span className="text-[8px] font-mono text-amber-300 font-bold uppercase tracking-wider">
            IMMUTABLE NODE
          </span>
        </div>
      </div>

      {/* Epoch Stepper Bar */}
      <div className="grid grid-cols-4 gap-2">
        {timelineNodes.map((node, idx) => {
          const isSelected = selectedEpoch === idx;
          return (
            <button
              key={node.epoch}
              onClick={() => setSelectedEpoch(idx)}
              className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden cursor-pointer ${
                isSelected
                  ? "bg-white/10 border-amber-400/80 text-white shadow-[0_0_15px_rgba(245,158,11,0.25)] scale-[1.02]"
                  : "bg-white/[0.02] border-white/5 text-white/40 hover:text-white/80 hover:bg-white/5"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[8.5px] font-mono font-bold text-amber-300">{node.epoch}</span>
                <span className={`text-[6.5px] font-mono px-1 py-0.2 rounded font-bold uppercase ${
                  isSelected ? "bg-amber-400/20 text-amber-200 border border-amber-400/40" : "bg-white/5 text-white/30"
                }`}>
                  {node.badge}
                </span>
              </div>
              <div className="text-[9px] font-mono font-semibold text-white/90 truncate">{node.title}</div>
            </button>
          );
        })}
      </div>

      {/* Detail View of Selected Epoch */}
      <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-gradient-to-r from-amber-500/20 to-amethyst-500/20 text-amber-300 text-[9px] font-mono font-bold border border-amber-500/30">
              {timelineNodes[selectedEpoch].epoch}
            </span>
            <span className="text-sm font-bold text-white font-mono">
              {timelineNodes[selectedEpoch].title}
            </span>
          </div>
          <span className="text-[8px] font-mono text-emerald-400 font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> VERIFIED ON-CHAIN
          </span>
        </div>

        <p className="text-[10px] font-mono text-white/60 leading-relaxed">
          {timelineNodes[selectedEpoch].description}
        </p>

        <div className="grid grid-cols-3 gap-2 pt-1">
          {timelineNodes[selectedEpoch].metrics.map((metric, i) => (
            <div key={i} className="p-2 rounded-xl bg-white/[0.03] border border-white/5 text-left">
              <div className="text-[7.5px] font-mono text-amber-400/80 uppercase">Milestone Pillar 0{i + 1}</div>
              <div className="text-[9px] font-mono font-bold text-white mt-0.5">{metric}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Sovereign Anchor Footer */}
      <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-[7px] font-mono uppercase text-white/40">
        <div className="flex items-center gap-2">
          <Compass className="w-3 h-3 text-amber-400" />
          <span>Odyssey Historical Node Hash: 0x777...AETH-L023-THOR</span>
        </div>
        <span className="text-amber-300 font-bold">SOVEREIGN CHRONICLE ACTIVE</span>
      </div>
    </div>
  );
}
