/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Car,
  Wallet,
  MapPin,
  Globe,
  Smartphone,
  Activity,
  ShieldCheck,
  Zap,
  TrendingUp,
  CheckCircle2,
  Package,
  Layers
} from "lucide-react";

export default function GrabHoldingsIntegration() {
  const [activeTab, setActiveTab] = useState<"SUPER_APP" | "FLEET" | "GRAB_PAY">("SUPER_APP");
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncTime, setSyncTime] = useState("REAL-TIME");

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setSyncTime(new Date().toLocaleTimeString('en-US', { hour12: false }) + " UTC");
    }, 800);
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Header */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/50 via-green-950/30 to-black border border-emerald-500/40 relative overflow-hidden">
        <div className="absolute -left-10 -top-10 w-40 h-40 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 text-white font-bold shadow-[0_0_20px_rgba(34,197,94,0.4)]">
              <Smartphone className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-[0.2em] text-green-400 uppercase">
                  Grab Holdings Super-App Integration
                </span>
                <span className="px-1.5 py-0.5 rounded bg-green-500/20 text-green-300 text-[8px] font-bold border border-green-500/40">
                  SOUTH-EAST ASIA HUB
                </span>
              </div>
              <div className="text-[9px] text-white/60 uppercase tracking-widest mt-1">
                Autonomous L023 Robotaxi Fleet • GrabFinancial X-Money Routing • Sovereign Logistics
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSync}
              disabled={isSyncing}
              className="px-3 py-1.5 rounded-xl bg-green-500/20 hover:bg-green-500/30 border border-green-500/50 text-green-300 text-[9px] font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              <Activity className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin" : ""}`} />
              <span>{isSyncing ? "Syncing Grab API..." : "Sync Grab Network"}</span>
            </button>
            <div className="px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-right">
              <div className="text-[7.5px] text-white/40 uppercase tracking-wider">Network Status</div>
              <div className="text-xs font-bold text-green-400 flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span>{syncTime}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-green-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Active L023 Fleet</span>
            <Car className="w-3 h-3 text-green-400" />
          </div>
          <div className="text-xl font-bold text-white">12,450</div>
          <div className="text-[8px] text-green-400">Autonomous Robotaxis Deployed</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-emerald-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>GrabPay Routing</span>
            <Wallet className="w-3 h-3 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-emerald-300">$84.2B</div>
          <div className="text-[8px] text-emerald-400/70">Daily Sovereign Liquidity Flow</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-cyan-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>GrabMart / Logistics</span>
            <Package className="w-3 h-3 text-cyan-400" />
          </div>
          <div className="text-xl font-bold text-cyan-300">1.2M</div>
          <div className="text-[8px] text-cyan-400/70">Daily Quantum Deliveries</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-purple-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Super-App Nodes</span>
            <Globe className="w-3 h-3 text-purple-400" />
          </div>
          <div className="text-xl font-bold text-purple-300">8 Regions</div>
          <div className="text-[8px] text-purple-400/70">ASEAN Market Dominance</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setActiveTab("SUPER_APP")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "SUPER_APP"
              ? "bg-green-500/30 text-green-200 border border-green-500/50 shadow-[0_0_12px_rgba(34,197,94,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Smartphone className="w-3.5 h-3.5" /> Grab Super-App Core
        </button>
        <button
          onClick={() => setActiveTab("FLEET")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "FLEET"
              ? "bg-cyan-500/30 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Car className="w-3.5 h-3.5" /> GrabRide L023 Fleet
        </button>
        <button
          onClick={() => setActiveTab("GRAB_PAY")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "GRAB_PAY"
              ? "bg-emerald-500/30 text-emerald-200 border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Wallet className="w-3.5 h-3.5" /> GrabFinancial / GrabPay
        </button>
      </div>

      {/* SUPER_APP TAB */}
      {activeTab === "SUPER_APP" && (
        <div className="p-4 rounded-xl bg-black/40 border border-green-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-green-400" />
              <span className="text-xs font-bold text-white uppercase">Aetheris x Grab Ecosystem Sync</span>
            </div>
            <span className="text-[9px] text-green-400 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20 font-bold">
              API BRIDGE ACTIVE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px]">
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1.5">
              <div className="text-white/40 uppercase text-[8px]">Consumer Penetration (ASEAN)</div>
              <div className="text-white font-bold text-sm">34.8M Daily Active Users</div>
              <div className="text-green-300">Seamlessly routed through Aetheris Swarm AI</div>
            </div>
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1.5">
              <div className="text-white/40 uppercase text-[8px]">GrabMart Sovereign Logistics</div>
              <div className="text-white font-bold text-sm">0.0ms Dispatch Latency</div>
              <div className="text-cyan-300">Predictive staging using Quantum Engine teleportation routes</div>
            </div>
          </div>
          
          <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/30 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
            <div className="text-[9px] text-green-300/80 leading-relaxed">
              <strong className="text-green-300">Integration Protocol:</strong> Grab's entire regional architecture has been seamlessly integrated into the Aetheris Sovereign Ultra Planetary OS v4. All consumer transactions, rides, and deliveries are now backed by the $777 Quintillion treasury and executed via Level 5+ autonomous logic.
            </div>
          </div>
        </div>
      )}

      {/* FLEET TAB */}
      {activeTab === "FLEET" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Car className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white uppercase">GrabRide: Autonomous L023 Deployment</span>
              </div>
            </div>

            <div className="space-y-2 text-[9px]">
              <div className="flex items-center justify-between p-2 rounded bg-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-white font-bold">Singapore Central District</span>
                </div>
                <div className="text-right">
                  <span className="text-cyan-300 font-bold">4,120 Active L023s</span>
                  <div className="text-white/40 text-[7px]">Wait Time: 0.8s</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-white font-bold">Jakarta Metropolitan Hub</span>
                </div>
                <div className="text-right">
                  <span className="text-cyan-300 font-bold">5,800 Active L023s</span>
                  <div className="text-white/40 text-[7px]">Wait Time: 1.1s</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-white font-bold">Manila Sovereign Corridor</span>
                </div>
                <div className="text-right">
                  <span className="text-cyan-300 font-bold">2,530 Active L023s</span>
                  <div className="text-white/40 text-[7px]">Wait Time: 1.4s</div>
                </div>
              </div>
            </div>
            
            <div className="text-[8px] text-cyan-400/60 uppercase text-center mt-2">
              All vehicles operating at 2,300 HP / 1,177 MI Range via HydroSyn77 Batteries.
            </div>
          </div>
        </div>
      )}

      {/* GRAB PAY TAB */}
      {activeTab === "GRAB_PAY" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-emerald-500/20 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Wallet className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-white uppercase">GrabFinancial / GrabPay Treasury</span>
              </div>
              <span className="text-[8px] text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded bg-emerald-500/10 font-bold">
                ISO 20022 COMPLIANT
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px]">
              <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20 space-y-1">
                <div className="text-emerald-400/60 uppercase text-[8px]">Sovereign Liquidity Injection</div>
                <div className="text-emerald-300 font-bold text-sm">$84,200,000,000.00 / 24h</div>
                <div className="text-white/50 text-[8px]">Routing through Column N.A. & XRPL Bridge</div>
              </div>
              
              <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20 space-y-1">
                <div className="text-emerald-400/60 uppercase text-[8px]">Transaction Micro-Fees</div>
                <div className="text-emerald-300 font-bold text-sm">$0.00 (Subsidized)</div>
                <div className="text-white/50 text-[8px]">100% absorbed by Aetheris X-Money Treasury</div>
              </div>
            </div>

            <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/10">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="text-[8.5px] text-white/70">
                GrabPay consumer wallets are now fully interoperable with Sovereign Matrix 16-Asset accounts. Instant clearing and settlement globally.
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
