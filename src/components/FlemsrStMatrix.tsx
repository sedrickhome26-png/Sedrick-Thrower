/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import {
  ShieldAlert,
  CreditCard,
  Shirt,
  CarFront,
  Landmark,
  Terminal,
  Wallet,
  Building,
  Zap,
  Globe,
  Crown
} from "lucide-react";

export default function FlemsrStMatrix() {
  const [activeTab, setActiveTab] = useState<"FLEMSR" | "ST_SOLUTIONS" | "ROYAL" | "TESLA">("FLEMSR");
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState("NETWORK ALIGNED");

  const handleSync = () => {
    setIsSyncing(true);
    setSyncStatus("VERIFYING XMONEY LIQUIDITY...");
    setTimeout(() => {
      setSyncStatus("SYNCING FLEMSR FINTECH...");
      setTimeout(() => {
        setIsSyncing(false);
        setSyncStatus("FLEMSR / ST MATRIX SYNCED");
      }, 1200);
    }, 1000);
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Header */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-fuchsia-950/40 to-slate-950 border border-fuchsia-500/30 relative overflow-hidden">
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-fuchsia-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-fuchsia-600 to-purple-800 text-white font-bold shadow-[0_0_20px_rgba(217,70,239,0.3)] border border-fuchsia-400/50">
              <Landmark className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-[0.2em] text-fuchsia-400 uppercase">
                  FLEMSR & ST Ecosystem Matrix
                </span>
                <span className="px-1.5 py-0.5 rounded bg-fuchsia-500/20 text-fuchsia-300 text-[8px] font-bold border border-fuchsia-500/40">
                  FINTECH & SUBSIDIARIES
                </span>
              </div>
              <div className="text-[9px] text-white/60 uppercase tracking-widest mt-1">
                FLEMSR CU • ST Solutions • Royal Priesthood • Tesla Roadster • XMoney
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSync}
              disabled={isSyncing}
              className="px-3 py-1.5 rounded-xl bg-fuchsia-500/20 hover:bg-fuchsia-500/30 border border-fuchsia-500/50 text-fuchsia-300 text-[9px] font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 shadow-[0_0_12px_rgba(217,70,239,0.2)]"
            >
              <Zap className={`w-3.5 h-3.5 ${isSyncing ? "animate-pulse" : ""}`} />
              <span>{isSyncing ? "Syncing Network..." : "Initialize Matrix"}</span>
            </button>
            <div className="px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-right">
              <div className="text-[7.5px] text-white/40 uppercase tracking-wider">Sub-Network Status</div>
              <div className="text-xs font-bold text-fuchsia-400 flex items-center justify-end gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${isSyncing ? 'bg-cyan-400' : 'bg-fuchsia-400'} animate-pulse`} />
                <span>{syncStatus}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-emerald-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>XMoney Liquidity</span>
            <Wallet className="w-3 h-3 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-emerald-300">ACTIVE</div>
          <div className="text-[8px] text-emerald-400/70">FLEMSR FinTech Integration</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-cyan-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>ST Credit/Recovery</span>
            <ShieldAlert className="w-3 h-3 text-cyan-400" />
          </div>
          <div className="text-xl font-bold text-cyan-300">850+</div>
          <div className="text-[8px] text-cyan-400/70">Sovereign FICO Targets</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-amber-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Royal Priesthood</span>
            <Crown className="w-3 h-3 text-amber-400" />
          </div>
          <div className="text-xl font-bold text-amber-300">ESSENTIALS</div>
          <div className="text-[8px] text-amber-400/70">Celestial Apparel Line</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-red-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Tesla Roadster</span>
            <CarFront className="w-3 h-3 text-red-400" />
          </div>
          <div className="text-xl font-bold text-red-300">HYPER-L0</div>
          <div className="text-[8px] text-red-400/70">AeroMotive Integration</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setActiveTab("FLEMSR")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "FLEMSR"
              ? "bg-fuchsia-900/40 text-fuchsia-200 border border-fuchsia-500/50 shadow-[0_0_12px_rgba(217,70,239,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-transparent"
          }`}
        >
          <Building className="w-3.5 h-3.5" /> FLEMSR FinTech & Dev
        </button>
        <button
          onClick={() => setActiveTab("ST_SOLUTIONS")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "ST_SOLUTIONS"
              ? "bg-cyan-900/40 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-transparent"
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" /> ST Solutions
        </button>
        <button
          onClick={() => setActiveTab("ROYAL")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "ROYAL"
              ? "bg-amber-900/40 text-amber-200 border border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-transparent"
          }`}
        >
          <Shirt className="w-3.5 h-3.5" /> Royal Priesthood
        </button>
        <button
          onClick={() => setActiveTab("TESLA")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "TESLA"
              ? "bg-red-900/40 text-red-200 border border-red-500/50 shadow-[0_0_12px_rgba(239,68,68,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-transparent"
          }`}
        >
          <CarFront className="w-3.5 h-3.5" /> Tesla Roadster
        </button>
      </div>

      {/* FLEMSR TAB */}
      {activeTab === "FLEMSR" && (
        <div className="p-4 rounded-xl bg-black/40 border border-fuchsia-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Landmark className="w-4 h-4 text-fuchsia-400" />
              <span className="text-xs font-bold text-white uppercase">FLEMSR Financial & Dev Network</span>
            </div>
            <span className="text-[9px] text-fuchsia-400 bg-fuchsia-500/10 px-2 py-0.5 rounded border border-fuchsia-500/20 font-bold">
              CORE BANKING & CODE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[10px]">
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <Building className="w-4 h-4 text-fuchsia-400" />
                <span className="text-white font-bold uppercase">FLEMSR Credit Union</span>
              </div>
              <div className="text-white/60 leading-relaxed text-[9px]">
                The proprietary sovereign banking arm providing decentralized lending, structured asset collateralization, and global liquidity access for Sovereign individuals and corporate nodes.
              </div>
            </div>

            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <Wallet className="w-4 h-4 text-emerald-400" />
                <span className="text-white font-bold uppercase">Sovereign FinTech & XMoney</span>
              </div>
              <div className="text-white/60 leading-relaxed text-[9px]">
                FLEMSR Sovereign Financial Solutions FinTech integrates directly with XMoney rails, establishing a zero-fee, instantaneous cross-border settlement layer bypassing traditional SWIFT chokepoints.
              </div>
            </div>

            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span className="text-white font-bold uppercase">FLEMSR Dev X Studio</span>
              </div>
              <div className="text-white/60 leading-relaxed text-[9px]">
                The central Web3 and AI development hub architecting the smart contracts, AI agents, and secure Enclave environments powering the Aetheris OS and fleet integrations.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ST SOLUTIONS TAB */}
      {activeTab === "ST_SOLUTIONS" && (
        <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-bold text-white uppercase">ST Credit & Recovery Solutions LLC</span>
            </div>
            <span className="text-[9px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-bold">
              ASSET RECLAMATION
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[10px]">
            <div className="p-3 rounded-lg bg-cyan-950/20 border border-cyan-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold text-sm uppercase">ST Credit Solutions LLC</span>
                <CreditCard className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-white/60 leading-relaxed text-[9.5px]">
                Advanced consumer and corporate credit optimization algorithms. ST Credit Solutions guarantees the restoration and amplification of financial profiles to secure Tier-1 prime sovereign liquidity and lending access.
              </div>
            </div>

            <div className="p-3 rounded-lg bg-cyan-950/20 border border-cyan-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-300 font-bold text-sm uppercase">ST Recovery Solutions LLC</span>
                <ShieldAlert className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-white/60 leading-relaxed text-[9.5px]">
                Specialized asset reclamation firm. Dedicated to recovering blocked, seized, or misappropriated funds, executing aggressive debt collection, and enforcing sovereign liens under EO #14153 frameworks.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ROYAL PRIESTHOOD TAB */}
      {activeTab === "ROYAL" && (
        <div className="p-4 rounded-xl bg-black/40 border border-amber-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-white uppercase">Royal Priesthood Clothing Essentials LLC</span>
            </div>
            <span className="text-[9px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-bold">
              APPAREL & LIFESTYLE
            </span>
          </div>

          <div className="p-4 rounded-lg bg-amber-950/20 border border-amber-500/30 space-y-3">
            <div className="text-[12px] font-bold text-amber-300 uppercase tracking-wide">
              Celestial-Grade Sovereign Apparel
            </div>
            <p className="text-[10px] text-white/70 leading-relaxed mb-4">
              Royal Priesthood Clothing Essentials produces premium, identity-affirming apparel for the sovereign citizen. Blending luxury materials with celestial symbolism, the brand physically manifests the mandate of the Tabernacle of Deliverance and the Thrower dynastic heritage into everyday wear.
            </p>
            
            <div className="flex items-center gap-3">
              <div className="px-3 py-1.5 rounded bg-black/50 border border-white/10 text-[9px] text-white flex items-center gap-2">
                <Shirt className="w-3.5 h-3.5 text-amber-400" /> Manufacturing Active
              </div>
              <div className="px-3 py-1.5 rounded bg-black/50 border border-white/10 text-[9px] text-white flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-blue-400" /> Global E-Commerce Sync
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TESLA ROADSTER TAB */}
      {activeTab === "TESLA" && (
        <div className="p-4 rounded-xl bg-black/40 border border-red-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <CarFront className="w-4 h-4 text-red-500" />
              <span className="text-xs font-bold text-white uppercase">Tesla Motors / Roadster</span>
            </div>
            <span className="text-[9px] text-red-400 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20 font-bold">
              HYPER-PERFORMANCE FLEET
            </span>
          </div>

          <div className="p-4 rounded-lg bg-red-950/20 border border-red-500/30 space-y-3">
            <div className="text-[12px] font-bold text-red-300 uppercase tracking-wide">
              SpaceX Package & AeroMotive Integration
            </div>
            <p className="text-[10px] text-white/70 leading-relaxed mb-4">
              The Tesla Roadster acts as the pinnacle terrestrial hyper-performance vehicle within the Aetheris ecosystem. Integrated with SpaceX cold-gas thrusters and Thrower AeroMotive Nanotech, it serves as the rapid response flagship for Sovereign executives, featuring autonomous Level 5 capabilities and direct Starlink QKD uplinks.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[9px]">
              <div className="flex items-center gap-2 p-3 rounded bg-black/50 border border-white/5">
                <Zap className="w-5 h-5 text-amber-400 shrink-0" />
                <div className="text-white/80">
                  <span className="text-amber-400 font-bold">HydroSyn77 Matrix:</span> Battery architecture optimized for 1.1s 0-60mph acceleration and zero-point energy continuous regeneration.
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded bg-black/50 border border-white/5">
                <Terminal className="w-5 h-5 text-cyan-400 shrink-0" />
                <div className="text-white/80">
                  <span className="text-cyan-400 font-bold">FLEMSR Dev OS:</span> Custom firmware overriding legacy speed limiters, granting full Level 0 autonomy routing.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
