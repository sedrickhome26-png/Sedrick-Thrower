/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Car,
  BatteryCharging,
  Cpu,
  Map,
  Zap,
  Activity,
  CheckCircle2,
  ShieldCheck,
  RefreshCw,
  GaugeCircle,
  Mountain,
  Compass
} from "lucide-react";

export default function CdjrTeslaMatrix() {
  const [activeTab, setActiveTab] = useState<"CDJR_INTEGRATION" | "AETHERIS_TESLA" | "RZR_XP" | "ST_MICRO">("CDJR_INTEGRATION");
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState("FLEET ALIGNED");
  const [rzrMode, setRzrMode] = useState<"ROCK_CRAWL" | "DESERT_WARP" | "ARCTIC_DEEP_FREEZE" | "TACTICAL_STEALTH">("DESERT_WARP");

  const handleSync = () => {
    setIsSyncing(true);
    setSyncStatus("UPDATING TELEMETRY...");
    setTimeout(() => {
      setIsSyncing(false);
      setSyncStatus("FIRMWARE & TELEMETRY SYNCED");
    }, 1500);
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Header */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-red-950/60 via-slate-900/60 to-black border border-red-500/40 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 text-white font-bold shadow-[0_0_20px_rgba(239,68,68,0.4)]">
              <Car className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-[0.2em] text-red-400 uppercase">
                  Aetheris/Tesla & CDJR Matrix
                </span>
                <span className="px-1.5 py-0.5 rounded bg-red-500/20 text-red-300 text-[8px] font-bold border border-red-500/40">
                  AUTOMOTIVE CORE
                </span>
              </div>
              <div className="text-[9px] text-white/60 uppercase tracking-widest mt-1">
                CDJR (Chrysler Dodge Jeep Ram) • Aetheris/Tesla L023 • STMicroelectronics
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSync}
              disabled={isSyncing}
              className="px-3 py-1.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-300 text-[9px] font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 shadow-[0_0_12px_rgba(239,68,68,0.2)]"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin" : ""}`} />
              <span>{isSyncing ? "Syncing..." : "Sync Fleet Telemetry"}</span>
            </button>
            <div className="px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-right">
              <div className="text-[7.5px] text-white/40 uppercase tracking-wider">Network Status</div>
              <div className="text-xs font-bold text-red-400 flex items-center justify-end gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${isSyncing ? 'bg-amber-400' : 'bg-red-400'} animate-pulse`} />
                <span>{syncStatus}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-red-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>CDJR Fleet Integration</span>
            <Car className="w-3 h-3 text-red-400" />
          </div>
          <div className="text-xl font-bold text-white">18,540</div>
          <div className="text-[8px] text-red-400">Active Field Units</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-blue-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>ST Micro Controllers</span>
            <Cpu className="w-3 h-3 text-blue-400" />
          </div>
          <div className="text-xl font-bold text-blue-300">100%</div>
          <div className="text-[8px] text-blue-400/70">Silicon Deployment</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-cyan-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Aetheris/Tesla L023</span>
            <Zap className="w-3 h-3 text-cyan-400" />
          </div>
          <div className="text-xl font-bold text-cyan-300">1,177 MI</div>
          <div className="text-[8px] text-cyan-400/70">HydroSyn77 Range Config</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-emerald-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Core Telemetry Latency</span>
            <Activity className="w-3 h-3 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-emerald-300">0.08ms</div>
          <div className="text-[8px] text-emerald-400/70">Quantum Relay Speed</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setActiveTab("CDJR_INTEGRATION")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "CDJR_INTEGRATION"
              ? "bg-red-500/30 text-red-200 border border-red-500/50 shadow-[0_0_12px_rgba(239,68,68,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Car className="w-3.5 h-3.5" /> CDJR Autonomous Matrix
        </button>
        <button
          onClick={() => setActiveTab("AETHERIS_TESLA")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "AETHERIS_TESLA"
              ? "bg-cyan-500/30 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Zap className="w-3.5 h-3.5" /> Aetheris/Tesla Platform
        </button>
        <button
          onClick={() => setActiveTab("RZR_XP")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "RZR_XP"
              ? "bg-amber-500/30 text-amber-200 border border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Mountain className="w-3.5 h-3.5" /> Polaris RZR XP Tactical
        </button>
        <button
          onClick={() => setActiveTab("ST_MICRO")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "ST_MICRO"
              ? "bg-blue-500/30 text-blue-200 border border-blue-500/50 shadow-[0_0_12px_rgba(59,130,246,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Cpu className="w-3.5 h-3.5" /> STMicroelectronics Core
        </button>
      </div>

      {/* CDJR TAB */}
      {activeTab === "CDJR_INTEGRATION" && (
        <div className="p-4 rounded-xl bg-black/40 border border-red-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Car className="w-4 h-4 text-red-400" />
              <span className="text-xs font-bold text-white uppercase">Chrysler Dodge Jeep Ram (CDJR)</span>
            </div>
            <span className="text-[9px] text-red-400 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20 font-bold">
              SWARM CONNECTED
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[10px]">
            {/* Dodge / Ram Performance Fleet */}
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-red-400 font-bold text-sm uppercase">Dodge / Ram Fleet</span>
                <GaugeCircle className="w-4 h-4 text-white/40" />
              </div>
              <div className="text-white/60 leading-relaxed text-[9.5px]">
                Integration of Dodge performance logistics and Ram commercial hauling into the Aetheris Swarm. Vehicles are retrofitted with ST Micro controllers allowing autonomous drafting, payload optimization, and zero-latency routing across the Grab enterprise framework.
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-white/80">Active Nodes: 12,400</span>
              </div>
            </div>

            {/* Jeep / Chrysler Utility Fleet */}
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-orange-400 font-bold text-sm uppercase">Jeep / Chrysler Utility</span>
                <Map className="w-4 h-4 text-white/40" />
              </div>
              <div className="text-white/60 leading-relaxed text-[9.5px]">
                Jeep off-road and Chrysler urban utility chassis integrated for EO 14153 Alaska Timberland monitoring. Specialized HydroSyn77 ruggedized battery packs permit sustained operation in -40°C deep-freeze conditions without range decay.
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-white/80">Active Nodes: 6,140</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AETHERIS / TESLA TAB */}
      {activeTab === "AETHERIS_TESLA" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white uppercase">Aetheris / Tesla L023 Super-Platform</span>
              </div>
              <span className="text-[9px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-bold">
                PROPRIETARY IP
              </span>
            </div>

            <div className="p-4 rounded-lg bg-cyan-950/20 border border-cyan-500/30 space-y-3">
              <div className="text-[12px] font-bold text-cyan-300 uppercase tracking-wide">
                HydroSyn77 Interlock Cell Block Battery Matrix
              </div>
              <p className="text-[10px] text-white/70 leading-relaxed mb-4">
                The pinnacle of the Aetheris-Tesla joint technological initiative. Replaces legacy lithium architectures with the proprietary HydroSyn77 Matrix, merging Tesla's structural pack engineering with Aetheris zero-point energy (ZPE) harvesting capabilities.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[9px]">
                <div className="flex items-center gap-2 p-3 rounded bg-black/50 border border-white/5">
                  <BatteryCharging className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div className="text-white/80">
                    <span className="text-emerald-400 font-bold">1,177 Mile Range:</span> True kinetic and ambient charging eliminates range anxiety across commercial corridors.
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 rounded bg-black/50 border border-white/5">
                  <Activity className="w-5 h-5 text-amber-400 shrink-0" />
                  <div className="text-white/80">
                    <span className="text-amber-400 font-bold">2,300 HP Induction:</span> Quad-Quark Plasma Induction Motors delivering extreme payload and velocity scaling.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RZR XP TAB */}
      {activeTab === "RZR_XP" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-gradient-to-br from-amber-950/40 via-black to-slate-900/60 border border-amber-500/30 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Mountain className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-white uppercase">Polaris RZR XP Extreme Performance Platform</span>
              </div>
              <span className="text-[9px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30 font-bold uppercase">
                TACTICAL MULTI-TERRAIN UTV
              </span>
            </div>

            <div className="p-3.5 rounded-lg bg-black/60 border border-amber-500/20 space-y-3">
              <div className="text-white/80 text-[10px] leading-relaxed">
                Retrofitted with the proprietary <strong>Aetheris HydroSyn77 ruggedized cryo-pack</strong> and dual-motor electric drivetrain, the <strong>Polaris RZR XP</strong> delivers 620 Nm of instantaneous electric torque and up to <strong>1,177 miles of extreme terrain range</strong> without fossil fuel dependency. Integrated into the sovereign defense fleet for EO 14153 Alaska Timberland exploration, Rubicon wilderness, and Middle East desert patrol.
              </div>

              {/* Interactive Drive Mode Switcher */}
              <div className="space-y-1.5 pt-1">
                <div className="text-[8px] uppercase tracking-wider text-white/40 flex justify-between">
                  <span>Tactical Drive Profile</span>
                  <span className="text-amber-400 font-bold">{rzrMode}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {(["ROCK_CRAWL", "DESERT_WARP", "ARCTIC_DEEP_FREEZE", "TACTICAL_STEALTH"] as const).map(mode => (
                    <button
                      key={mode}
                      onClick={() => setRzrMode(mode)}
                      className={`p-1.5 rounded text-[8px] font-bold uppercase transition-all cursor-pointer ${
                        rzrMode === mode
                          ? "bg-amber-500 text-black font-extrabold shadow-[0_0_10px_rgba(245,158,11,0.4)]"
                          : "bg-white/5 text-white/60 hover:text-white"
                      }`}
                    >
                      {mode.replace(/_/g, " ")}
                    </button>
                  ))}
                </div>
              </div>

              {/* Spec Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-[8px]">
                <div className="p-2 rounded bg-white/5 border border-white/5 space-y-0.5">
                  <div className="text-white/40 uppercase">Powertrain</div>
                  <div className="text-amber-300 font-bold">Dual-Quark EV (620 Nm)</div>
                </div>
                <div className="p-2 rounded bg-white/5 border border-white/5 space-y-0.5">
                  <div className="text-white/40 uppercase">Usable Travel</div>
                  <div className="text-emerald-400 font-bold">20.5" Live Valve FOX</div>
                </div>
                <div className="p-2 rounded bg-white/5 border border-white/5 space-y-0.5">
                  <div className="text-white/40 uppercase">Ground Clearance</div>
                  <div className="text-cyan-300 font-bold">14.5 Inches</div>
                </div>
                <div className="p-2 rounded bg-white/5 border border-white/5 space-y-0.5">
                  <div className="text-white/40 uppercase">Pack Endurance</div>
                  <div className="text-white font-bold">1,177 Miles / HydroSyn77</div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[7.5px] pt-1 text-white/50 border-t border-white/5">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  Military-Grade Chromoly Roll-Cage & Solid-State Cryo-Shielding
                </span>
                <span className="text-amber-400 font-bold">THOR ⚡ ALL-TERRAIN ALLODIAL NODE</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ST MICRO TAB */}
      {activeTab === "ST_MICRO" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-blue-500/20 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-bold text-white uppercase">STMicroelectronics (ST) Integration</span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-blue-950/20 border border-blue-500/20 space-y-3">
              <div className="text-white/60 text-[10px] leading-relaxed">
                The entire Aetheris / CDJR / Tesla L023 vehicular matrix is powered by custom silicon fabricated by <strong>STMicroelectronics (ST)</strong>. ST supplies the master micro-controllers (MCUs), silicon carbide (SiC) power modules for the HydroSyn77 drivetrain, and the cryptographic secure elements bounding the vehicles to the Aetheris AI Swarm.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                <div className="p-2 rounded bg-black/50 border border-white/5 text-[9px]">
                  <div className="text-blue-400 font-bold mb-1">Stellar / SPC5 MCUs</div>
                  <div className="text-white/50">Handling real-time autonomous processing and sensor fusion across 48 local nodes per vehicle.</div>
                </div>
                <div className="p-2 rounded bg-black/50 border border-white/5 text-[9px]">
                  <div className="text-blue-400 font-bold mb-1">SiC Power Inverters</div>
                  <div className="text-white/50">99.8% thermal efficiency transferring 2,300 HP from the HydroSyn77 matrix to the axles.</div>
                </div>
                <div className="p-2 rounded bg-black/50 border border-white/5 text-[9px]">
                  <div className="text-blue-400 font-bold mb-1">STSAFE-V Security</div>
                  <div className="text-white/50">Absolute Level 0 cryptographic hardware root of trust connecting the fleet to the Sovereign Treasury.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
