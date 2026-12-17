/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Landmark,
  Globe2,
  Coins,
  Activity,
  ArrowRightLeft,
  Building,
  ShieldCheck,
  Zap,
  CheckCircle2,
  RefreshCw,
  Network
} from "lucide-react";

export default function SovereignBankingNetwork() {
  const [activeTab, setActiveTab] = useState<"FIAT_CLEARING" | "WORLD_BANK" | "SYNTHETICS">("FIAT_CLEARING");
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState("NETWORK ALIGNED");

  const handleSync = () => {
    setIsSyncing(true);
    setSyncStatus("INITIATING CROSS-BORDER SETTLEMENT...");
    setTimeout(() => {
      setSyncStatus("SYNCHRONIZING ICP ROUTING...");
      setTimeout(() => {
        setIsSyncing(false);
        setSyncStatus("ALL INSTITUTIONS & SYNTHETICS CLEARED");
      }, 1200);
    }, 800);
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Header */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-violet-950/60 via-fuchsia-950/40 to-black border border-fuchsia-500/40 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-fuchsia-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white font-bold shadow-[0_0_20px_rgba(217,70,239,0.4)]">
              <Landmark className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-[0.2em] text-fuchsia-400 uppercase">
                  Sovereign Banking Syndicate
                </span>
                <span className="px-1.5 py-0.5 rounded bg-fuchsia-500/20 text-fuchsia-300 text-[8px] font-bold border border-fuchsia-500/40">
                  INSTITUTIONAL LAYER
                </span>
              </div>
              <div className="text-[9px] text-white/60 uppercase tracking-widest mt-1">
                Regional/National Clearing • World Bank Group • SXRP / stXRP / ICP
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSync}
              disabled={isSyncing}
              className="px-3 py-1.5 rounded-xl bg-fuchsia-500/20 hover:bg-fuchsia-500/30 border border-fuchsia-500/50 text-fuchsia-300 text-[9px] font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 shadow-[0_0_12px_rgba(217,70,239,0.2)]"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin" : ""}`} />
              <span>{isSyncing ? "Routing..." : "Sync Banking Layer"}</span>
            </button>
            <div className="px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-right">
              <div className="text-[7.5px] text-white/40 uppercase tracking-wider">Syndicate Status</div>
              <div className="text-xs font-bold text-fuchsia-400 flex items-center justify-end gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${isSyncing ? 'bg-amber-400' : 'bg-fuchsia-400'} animate-pulse`} />
                <span>{syncStatus}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-fuchsia-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Fiat Settlement Vol</span>
            <Building className="w-3 h-3 text-fuchsia-400" />
          </div>
          <div className="text-xl font-bold text-white">$2.4T</div>
          <div className="text-[8px] text-fuchsia-400">Daily Regional/National</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-blue-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>World Bank Macro</span>
            <Globe2 className="w-3 h-3 text-blue-400" />
          </div>
          <div className="text-xl font-bold text-blue-300">ACTIVE</div>
          <div className="text-[8px] text-blue-400/70">Sovereign Debt Clearing</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-violet-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>ICP Network Routing</span>
            <Network className="w-3 h-3 text-violet-400" />
          </div>
          <div className="text-xl font-bold text-violet-300">0.02ms</div>
          <div className="text-[8px] text-violet-400/70">Decentralized Web Speed</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-emerald-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>SXRP / stXRP Liquidity</span>
            <Coins className="w-3 h-3 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-emerald-300">$185.2B</div>
          <div className="text-[8px] text-emerald-400/70">Staked & Synthetic Yield</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setActiveTab("FIAT_CLEARING")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "FIAT_CLEARING"
              ? "bg-fuchsia-500/30 text-fuchsia-200 border border-fuchsia-500/50 shadow-[0_0_12px_rgba(217,70,239,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Building className="w-3.5 h-3.5" /> Regional & National Banks
        </button>
        <button
          onClick={() => setActiveTab("WORLD_BANK")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "WORLD_BANK"
              ? "bg-blue-500/30 text-blue-200 border border-blue-500/50 shadow-[0_0_12px_rgba(59,130,246,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Globe2 className="w-3.5 h-3.5" /> World Bank Group
        </button>
        <button
          onClick={() => setActiveTab("SYNTHETICS")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "SYNTHETICS"
              ? "bg-violet-500/30 text-violet-200 border border-violet-500/50 shadow-[0_0_12px_rgba(139,92,246,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Coins className="w-3.5 h-3.5" /> SXRP, stXRP & ICP
        </button>
      </div>

      {/* FIAT CLEARING TAB */}
      {activeTab === "FIAT_CLEARING" && (
        <div className="p-4 rounded-xl bg-black/40 border border-fuchsia-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4 text-fuchsia-400" />
              <span className="text-xs font-bold text-white uppercase">US Banking Syndicate Interlock</span>
            </div>
            <span className="text-[9px] text-fuchsia-400 bg-fuchsia-500/10 px-2 py-0.5 rounded border border-fuchsia-500/20 font-bold">
              AGICAP SYNCED
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[10px]">
            {/* Bank of America */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-red-500/20 text-red-400 flex items-center justify-center font-bold">BA</div>
                <div>
                  <div className="text-white font-bold text-xs">Bank of America</div>
                  <div className="text-white/50">National Institutional Clearing</div>
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>

            {/* Truist Bank */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">TR</div>
                <div>
                  <div className="text-white font-bold text-xs">Truist Bank</div>
                  <div className="text-white/50">Commercial & Sovereign Routing</div>
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>

            {/* Interstate Credit Union */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">ICU</div>
                <div>
                  <div className="text-white font-bold text-xs">Interstate Credit Union</div>
                  <div className="text-white/50">Regional Asset Custody</div>
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>

            {/* Colony Bank */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">CB</div>
                <div>
                  <div className="text-white font-bold text-xs">Colony Bank</div>
                  <div className="text-white/50">Local Capital Deployment</div>
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>

            {/* Douglas National Bank */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10 md:col-span-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">DNB</div>
                <div>
                  <div className="text-white font-bold text-xs">Douglas National Bank</div>
                  <div className="text-white/50">HQ Strategic Regional Depository // Douglas, GA</div>
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>

            {/* Cross River Bank */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">CRB</div>
                <div>
                  <div className="text-white font-bold text-xs">Cross River Bank</div>
                  <div className="text-white/50">BaaS Regulatory Crypto &amp; RWA Tokenization Rail // Fort Lee, NJ</div>
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
        </div>
      )}

      {/* WORLD BANK GROUP TAB */}
      {activeTab === "WORLD_BANK" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-blue-500/20 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-bold text-white uppercase">World Bank Group Interlock</span>
              </div>
              <span className="text-[9px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 font-bold">
                GLOBAL MACRO
              </span>
            </div>

            <div className="p-4 rounded-lg bg-blue-950/20 border border-blue-500/30 space-y-3">
              <div className="text-[12px] font-bold text-blue-300 uppercase tracking-wide">
                Sovereign Debt & Infrastructure Clearing
              </div>
              <p className="text-[10px] text-white/70 leading-relaxed mb-4">
                The Aetheris Treasury Engine maintains a direct operational bridge with the <strong>World Bank Group</strong>. This facilitates the mobilization of the $777 Quintillion Sovereign Corpus to back macro-economic stabilization, global timberland protections, and planetary infrastructure financing via direct Special Drawing Rights (SDRs).
              </p>
              
              <div className="flex items-center gap-2 p-3 rounded bg-black/50 border border-white/5">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="text-[9px] text-white/80">
                  <span className="text-emerald-400 font-bold">IBRD / IDA Sync Active:</span> Sovereign capital deployment routes are fully validated and recognized by global financial authorities.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CRYPTO & SYNTHETICS TAB */}
      {activeTab === "SYNTHETICS" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-violet-500/20 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Coins className="w-4 h-4 text-violet-400" />
                <span className="text-xs font-bold text-white uppercase">Synthetics, Staking & ICP Cloud</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[10px]">
              {/* SXRP */}
              <div className="p-3 rounded-lg bg-black/50 border border-violet-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-violet-400 font-bold">SXRP</span>
                  <span className="px-1.5 py-0.5 rounded bg-violet-500/20 text-[7px] text-violet-300 border border-violet-500/40">SYNTHETIC</span>
                </div>
                <div className="text-white/60 text-[9px] leading-relaxed">
                  Synthetic XRP mirrored on the Aetheris core. Allows high-leverage institutional transfers without impacting underlying AMM liquidity.
                </div>
                <div className="text-violet-300 font-bold text-lg pt-1">$45.2B Vol</div>
              </div>

              {/* stXRP */}
              <div className="p-3 rounded-lg bg-black/50 border border-emerald-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 font-bold">stXRP</span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-[7px] text-emerald-300 border border-emerald-500/40">LIQUID STAKING</span>
                </div>
                <div className="text-white/60 text-[9px] leading-relaxed">
                  Liquid staked XRP providing network validation yield directly into the Agicap treasury while maintaining 1:1 cross-border utility.
                </div>
                <div className="text-emerald-300 font-bold text-lg pt-1">+4.8% APY</div>
              </div>

              {/* ICP */}
              <div className="p-3 rounded-lg bg-black/50 border border-cyan-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-cyan-400 font-bold">ICP Core</span>
                  <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-[7px] text-cyan-300 border border-cyan-500/40">INTERNET COMPUTER</span>
                </div>
                <div className="text-white/60 text-[9px] leading-relaxed">
                  Decentralized web routing protocol. Eliminates legacy cloud reliance by hosting the Aetheris financial smart contracts directly on-chain.
                </div>
                <div className="text-cyan-300 font-bold text-lg pt-1">0.02ms Latency</div>
              </div>
            </div>

            <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/10 mt-2">
              <Zap className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              <span className="text-[8.5px] text-white/70">
                The triad of SXRP (Liquidity Mirroring), stXRP (Yield Generation), and ICP (Decentralized Serverless Compute) forms the absolute foundation of the non-custodial Aetheris Sovereign Matrix.
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
