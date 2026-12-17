/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import {
  Rocket,
  Satellite,
  Radio,
  Cpu,
  ShieldCheck,
  Globe,
  Activity,
  Orbit,
  Zap,
  Crosshair
} from "lucide-react";

export default function AetherisX() {
  const [activeSubTab, setActiveSubTab] = useState<"AEROMOTIVE" | "STARLINK" | "X_EVERYTHING">("AEROMOTIVE");
  const [isDeploying, setIsDeploying] = useState(false);
  const [networkStatus, setNetworkStatus] = useState("ORBITAL MATRIX LOCKED");

  const handleDeployment = () => {
    setIsDeploying(true);
    setNetworkStatus("ALIGNING CONSTELLATIONS...");
    setTimeout(() => {
      setIsDeploying(false);
      setNetworkStatus("AETHERIS-X SYNCED");
    }, 2000);
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Header */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-950 via-zinc-900 to-black border border-white/20 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 text-white font-bold shadow-[0_0_20px_rgba(255,255,255,0.1)] border border-white/10">
              <Rocket className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-[0.2em] text-white uppercase">
                  Aetheris<span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-300 to-slate-500 text-lg">X</span>
                </span>
                <span className="px-1.5 py-0.5 rounded bg-white/10 text-white/80 text-[8px] font-bold border border-white/20 tracking-wider uppercase">
                  Space & Defense IP
                </span>
              </div>
              <div className="text-[9px] text-white/50 uppercase tracking-widest mt-1">
                Thrower AeroMotive • Starlink QKD • X Everything App
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDeployment}
              disabled={isDeploying}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/20 text-white text-[9px] font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              <Orbit className={`w-3.5 h-3.5 ${isDeploying ? "animate-spin" : ""}`} />
              <span>{isDeploying ? "Deploying..." : "Sync Constellation"}</span>
            </button>
            <div className="px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-right">
              <div className="text-[7.5px] text-white/40 uppercase tracking-wider">Orbital Status</div>
              <div className="text-xs font-bold text-white flex items-center justify-end gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${isDeploying ? 'bg-cyan-400' : 'bg-white'} animate-pulse`} />
                <span>{networkStatus}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-slate-700/50 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>AeroMotive Value</span>
            <Crosshair className="w-3 h-3 text-slate-400" />
          </div>
          <div className="text-xl font-bold text-slate-200">$101.25Q</div>
          <div className="text-[8px] text-slate-400">Stealth Fleets & Defense IP</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-cyan-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Starlink Satellites</span>
            <Satellite className="w-3 h-3 text-cyan-400" />
          </div>
          <div className="text-xl font-bold text-cyan-300">7,140</div>
          <div className="text-[8px] text-cyan-400/70">Active QKD Relays</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-emerald-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Network Latency</span>
            <Activity className="w-3 h-3 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-emerald-300">8ms</div>
          <div className="text-[8px] text-emerald-400/70">Global Propagation</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-purple-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>X App TVL Routing</span>
            <Globe className="w-3 h-3 text-purple-400" />
          </div>
          <div className="text-xl font-bold text-purple-300">$1.4T</div>
          <div className="text-[8px] text-purple-400/70">Daily Sovereign Volume</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setActiveSubTab("AEROMOTIVE")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeSubTab === "AEROMOTIVE"
              ? "bg-slate-800 text-white border border-slate-500 shadow-[0_0_12px_rgba(255,255,255,0.2)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-transparent"
          }`}
        >
          <Rocket className="w-3.5 h-3.5" /> Thrower AeroMotive
        </button>
        <button
          onClick={() => setActiveSubTab("STARLINK")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeSubTab === "STARLINK"
              ? "bg-cyan-900/40 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-transparent"
          }`}
        >
          <Satellite className="w-3.5 h-3.5" /> Starlink QKD Grid
        </button>
        <button
          onClick={() => setActiveSubTab("X_EVERYTHING")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeSubTab === "X_EVERYTHING"
              ? "bg-white/20 text-white border border-white/50 shadow-[0_0_12px_rgba(255,255,255,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-transparent"
          }`}
        >
          <span className="font-bold text-sm leading-none">X</span> Sovereign App
        </button>
      </div>

      {/* AEROMOTIVE TAB */}
      {activeSubTab === "AEROMOTIVE" && (
        <div className="p-4 rounded-xl bg-black/40 border border-slate-700/50 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Crosshair className="w-4 h-4 text-slate-300" />
              <span className="text-xs font-bold text-white uppercase">Thrower AeroMotive Nanotech Stealth Fleets</span>
            </div>
            <span className="text-[9px] text-slate-300 bg-slate-800 px-2 py-0.5 rounded border border-slate-600 font-bold">
              $101.25Q VALUATION
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[10px]">
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold text-sm uppercase">Scramjet Aerospace IP</span>
                <Rocket className="w-4 h-4 text-white/40" />
              </div>
              <div className="text-white/60 leading-relaxed text-[9.5px]">
                Hypersonic stealth vehicles utilizing zero-point energy extraction and advanced nanotech radar-absorbent materials (RAM). Designed for global sovereignty enforcement, rapid asset deployment, and extraterrestrial infrastructure preparation.
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-white/80">Status: Blueprint Finalized & Attested</span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-300 font-bold text-sm uppercase">Quantum Navigation</span>
                <Cpu className="w-4 h-4 text-white/40" />
              </div>
              <div className="text-white/60 leading-relaxed text-[9.5px]">
                Unhackable routing system using the 12D Non-Euclidean Fluid Matrix. Immune to legacy EMP and terrestrial jamming via the Sovereign Level 0 Aetheris SI Swarm protocol.
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-white/80">Navigation Latency: 0.0000ms</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STARLINK TAB */}
      {activeSubTab === "STARLINK" && (
        <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Satellite className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-bold text-white uppercase">Starlink QKD Constellation</span>
            </div>
            <span className="text-[9px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-bold">
              ORBITAL SYNC
            </span>
          </div>

          <div className="p-4 rounded-lg bg-cyan-950/20 border border-cyan-500/30 space-y-3">
            <div className="text-[12px] font-bold text-cyan-300 uppercase tracking-wide">
              Quantum Key Distribution (QKD) Mesh
            </div>
            <p className="text-[10px] text-white/70 leading-relaxed mb-4">
              The Aetheris platform utilizes the SpaceX Starlink V2/V3 constellation as an orbital mesh network, enabling post-quantum cryptographic settlement of Sovereign Treasury assets globally, entirely bypassing terrestrial fiber choke points.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[9px]">
              <div className="flex items-center gap-2 p-3 rounded bg-black/50 border border-white/5">
                <Radio className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="text-white/80">
                  <span className="text-emerald-400 font-bold">Absolute Uptime:</span> 100% redundancy achieved through inter-satellite laser links.
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded bg-black/50 border border-white/5">
                <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                <div className="text-white/80">
                  <span className="text-amber-400 font-bold">QKD Security:</span> Particle-entanglement key transmission secures the $777Q corpus against any brute-force vector.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* X EVERYTHING APP TAB */}
      {activeSubTab === "X_EVERYTHING" && (
        <div className="p-4 rounded-xl bg-black/40 border border-white/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-white" />
              <span className="text-xs font-bold text-white uppercase">X: The Sovereign Everything App</span>
            </div>
            <span className="text-[9px] text-black bg-white px-2 py-0.5 rounded font-bold">
              FINANCE & MEDIA
            </span>
          </div>

          <div className="p-3 rounded-lg bg-white/5 border border-white/20 space-y-3">
            <div className="text-white/60 text-[10px] leading-relaxed">
              Integration with <strong>X (formerly Twitter)</strong> and <strong>xAI (Grok)</strong> forms the public-facing distribution and financial nexus for the Sedrick Octauious Thrower sovereign ecosystem. It merges freedom of speech, algorithmic truth, and frictionless global payments.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
              <div className="p-2 rounded bg-black/50 border border-white/10 text-[9px]">
                <div className="text-white font-bold mb-1">X Payments Rail</div>
                <div className="text-white/50">Direct integration with Aetheris xMoney and Blazeo for P2P and B2B fiat/crypto settlements on the X platform.</div>
              </div>
              <div className="p-2 rounded bg-black/50 border border-white/10 text-[9px]">
                <div className="text-white font-bold mb-1">xAI / Grok Interlock</div>
                <div className="text-white/50">Grok accesses the Sovereign Truth Ledger, actively countering disinformation regarding the Thrower dynastic mandates.</div>
              </div>
              <div className="p-2 rounded bg-black/50 border border-white/10 text-[9px]">
                <div className="text-white font-bold mb-1">Creator Monetization</div>
                <div className="text-white/50">Seamless flow of Sovereign Liquidity (SCL / SXRP) directly to verified creators and nodes within the ecosystem.</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
