/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Layers,
  ShieldCheck,
  Zap,
  Globe2,
  Cpu,
  Coins,
  Plane,
  Euro,
  Landmark,
  BatteryCharging,
  Activity,
  Sliders,
  CheckCircle2,
  Sparkles,
  Maximize2,
  Minimize2,
  LayoutGrid,
  ChevronRight,
  Eye,
  RefreshCw,
  Clock
} from "lucide-react";
import EuFsfStabilizationFacility from "./EuFsfStabilizationFacility";
import SkydAerialDefenseGrid from "./SkydAerialDefenseGrid";
import UsdfConsortiumRail from "./UsdfConsortiumRail";
import AetherisHydroSynBatterySystem from "./AetherisHydroSynBatterySystem";

export default function OneUiCommandDeck() {
  const [activeDeckTab, setActiveDeckTab] = useState<"EXECUTIVE_BENTO" | "EU_FSF" | "SKYD" | "USDF" | "BATTERY">("EXECUTIVE_BENTO");
  const [focusMode, setFocusMode] = useState<boolean>(false);
  const [quickToggles, setQuickToggles] = useState({
    euFsf: true,
    skydDrone: true,
    usdfRtgs: true,
    zpeRegen: true,
    allodialShield: true,
    thermalHeatmap: true
  });

  const toggleSwitch = (key: keyof typeof quickToggles) => {
    setQuickToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-4 font-mono select-none" id="one-ui-command-deck">
      {/* ONE UI Viewing Area Header (Generous Spacing & High-Contrast Visual Balance) */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-b from-white/[0.08] via-black/80 to-black/90 border border-white/15 backdrop-blur-xl relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-cyan-500/10 via-purple-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[8px] font-bold border border-cyan-500/40 tracking-widest uppercase flex items-center gap-1.5">
                <Sparkles className="w-2.5 h-2.5 text-cyan-300" />
                <span>AETHERIS ONE UI // EXECUTIVE ARCHITECTURE</span>
              </span>
              <span className="text-[8px] text-white/40 tracking-wider">v4.0 CONVERGENCE</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Sovereign Command Center
            </h1>
            <p className="text-[10px] text-white/60 tracking-wide max-w-xl">
              One UI Ergonomic Interface: Real-time unified management across EU FSF (€780B), SKYD Autonomous Drones (4,208 Units), USDF Consortium ($18.6B), and HydroSyn77 (1,177 MI).
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3.5 py-2 rounded-2xl bg-white/[0.05] border border-white/10 text-right">
              <div className="text-[7.5px] text-white/40 uppercase tracking-widest flex items-center justify-end gap-1">
                <Clock className="w-2.5 h-2.5 text-cyan-400" />
                <span>Universal RTGS Time</span>
              </div>
              <div className="text-xs font-bold text-cyan-300">
                {new Date().toISOString().substring(11, 19)} UTC
              </div>
            </div>

            <button
              onClick={() => setFocusMode(!focusMode)}
              className={`p-2.5 rounded-2xl border transition-all cursor-pointer ${
                focusMode
                  ? "bg-purple-500/20 border-purple-400 text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                  : "bg-white/5 border-white/10 text-white/60 hover:text-white"
              }`}
              title="Toggle One UI Focus Mode"
            >
              {focusMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* ONE UI Quick Settings Squircle Tiles Bar */}
        <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-[8.5px]">
          {/* Tile 1: EU FSF */}
          <button
            onClick={() => toggleSwitch("euFsf")}
            className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between h-20 ${
              quickToggles.euFsf
                ? "bg-blue-500/20 border-blue-400/60 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                : "bg-white/[0.03] border-white/5 text-white/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <Euro className="w-4 h-4 text-blue-400" />
              <span className={`w-2 h-2 rounded-full ${quickToggles.euFsf ? "bg-blue-400 animate-pulse" : "bg-white/20"}`} />
            </div>
            <div>
              <div className="font-bold uppercase tracking-wider text-[9px]">EU FSF Facility</div>
              <div className="text-[7.5px] text-blue-300/80">€780B Backstop Active</div>
            </div>
          </button>

          {/* Tile 2: SKYD Drone Grid */}
          <button
            onClick={() => toggleSwitch("skydDrone")}
            className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between h-20 ${
              quickToggles.skydDrone
                ? "bg-cyan-500/20 border-cyan-400/60 text-white shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                : "bg-white/[0.03] border-white/5 text-white/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <Plane className="w-4 h-4 text-cyan-400 rotate-45" />
              <span className={`w-2 h-2 rounded-full ${quickToggles.skydDrone ? "bg-cyan-400 animate-pulse" : "bg-white/20"}`} />
            </div>
            <div>
              <div className="font-bold uppercase tracking-wider text-[9px]">SKYD Air Mesh</div>
              <div className="text-[7.5px] text-cyan-300/80">4,208 Drones Patrol</div>
            </div>
          </button>

          {/* Tile 3: USDF Consortium */}
          <button
            onClick={() => toggleSwitch("usdfRtgs")}
            className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between h-20 ${
              quickToggles.usdfRtgs
                ? "bg-emerald-500/20 border-emerald-400/60 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                : "bg-white/[0.03] border-white/5 text-white/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <Landmark className="w-4 h-4 text-emerald-400" />
              <span className={`w-2 h-2 rounded-full ${quickToggles.usdfRtgs ? "bg-emerald-400 animate-pulse" : "bg-white/20"}`} />
            </div>
            <div>
              <div className="font-bold uppercase tracking-wider text-[9px]">USDF Consortium</div>
              <div className="text-[7.5px] text-emerald-300/80">100% FDIC Demand</div>
            </div>
          </button>

          {/* Tile 4: ZPE Regen */}
          <button
            onClick={() => toggleSwitch("zpeRegen")}
            className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between h-20 ${
              quickToggles.zpeRegen
                ? "bg-purple-500/20 border-purple-400/60 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                : "bg-white/[0.03] border-white/5 text-white/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <Zap className="w-4 h-4 text-purple-400" />
              <span className={`w-2 h-2 rounded-full ${quickToggles.zpeRegen ? "bg-purple-400 animate-pulse" : "bg-white/20"}`} />
            </div>
            <div>
              <div className="font-bold uppercase tracking-wider text-[9px]">ZPE Self-Regen</div>
              <div className="text-[7.5px] text-purple-300/80">+48.6 kW Vacuum Flow</div>
            </div>
          </button>

          {/* Tile 5: Allodial Shield */}
          <button
            onClick={() => toggleSwitch("allodialShield")}
            className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between h-20 ${
              quickToggles.allodialShield
                ? "bg-amber-500/20 border-amber-400/60 text-white shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                : "bg-white/[0.03] border-white/5 text-white/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span className={`w-2 h-2 rounded-full ${quickToggles.allodialShield ? "bg-amber-400 animate-pulse" : "bg-white/20"}`} />
            </div>
            <div>
              <div className="font-bold uppercase tracking-wider text-[9px]">Allodial Shield</div>
              <div className="text-[7.5px] text-amber-300/80">Level-0 Authority 0x0</div>
            </div>
          </button>

          {/* Tile 6: Thermal Heatmap */}
          <button
            onClick={() => toggleSwitch("thermalHeatmap")}
            className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between h-20 ${
              quickToggles.thermalHeatmap
                ? "bg-rose-500/20 border-rose-400/60 text-white shadow-[0_0_15px_rgba(244,63,94,0.3)]"
                : "bg-white/[0.03] border-white/5 text-white/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <Eye className="w-4 h-4 text-rose-400" />
              <span className={`w-2 h-2 rounded-full ${quickToggles.thermalHeatmap ? "bg-rose-400 animate-pulse" : "bg-white/20"}`} />
            </div>
            <div>
              <div className="font-bold uppercase tracking-wider text-[9px]">Thermal Heatmap</div>
              <div className="text-[7.5px] text-rose-300/80">Radial CSS Gradient</div>
            </div>
          </button>
        </div>
      </div>

      {/* ONE UI Sub-Navigation Dock */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setActiveDeckTab("EXECUTIVE_BENTO")}
          className={`px-4 py-2 rounded-2xl text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
            activeDeckTab === "EXECUTIVE_BENTO"
              ? "bg-white/20 text-white border border-white/40 shadow-[0_0_15px_rgba(255,255,255,0.2)]"
              : "bg-white/[0.03] text-white/50 hover:text-white border border-white/5"
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span>Executive Bento Deck</span>
        </button>

        <button
          onClick={() => setActiveDeckTab("EU_FSF")}
          className={`px-4 py-2 rounded-2xl text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
            activeDeckTab === "EU_FSF"
              ? "bg-blue-500/25 text-blue-200 border border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
              : "bg-white/[0.03] text-white/50 hover:text-white border border-white/5"
          }`}
        >
          <Euro className="w-3.5 h-3.5 text-blue-400" />
          <span>EU FSF Facility (€780B)</span>
        </button>

        <button
          onClick={() => setActiveDeckTab("SKYD")}
          className={`px-4 py-2 rounded-2xl text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
            activeDeckTab === "SKYD"
              ? "bg-cyan-500/25 text-cyan-200 border border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
              : "bg-white/[0.03] text-white/50 hover:text-white border border-white/5"
          }`}
        >
          <Plane className="w-3.5 h-3.5 text-cyan-400 rotate-45" />
          <span>SKYD Aerial Drone Grid (4,208)</span>
        </button>

        <button
          onClick={() => setActiveDeckTab("USDF")}
          className={`px-4 py-2 rounded-2xl text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
            activeDeckTab === "USDF"
              ? "bg-emerald-500/25 text-emerald-200 border border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
              : "bg-white/[0.03] text-white/50 hover:text-white border border-white/5"
          }`}
        >
          <Landmark className="w-3.5 h-3.5 text-emerald-400" />
          <span>USDF Consortium ($18.6B)</span>
        </button>

        <button
          onClick={() => setActiveDeckTab("BATTERY")}
          className={`px-4 py-2 rounded-2xl text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
            activeDeckTab === "BATTERY"
              ? "bg-purple-500/25 text-purple-200 border border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
              : "bg-white/[0.03] text-white/50 hover:text-white border border-white/5"
          }`}
        >
          <BatteryCharging className="w-3.5 h-3.5 text-purple-400" />
          <span>HydroSyn77 Battery (1,177 MI)</span>
        </button>
      </div>

      {/* Main Content Area based on Tab */}
      {activeDeckTab === "EXECUTIVE_BENTO" && (
        <div className="space-y-4">
          {/* Bento Quad Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Bento Card 1: EU FSF */}
            <div className="p-4 rounded-3xl bg-gradient-to-br from-blue-950/30 to-black/80 border border-blue-500/20 space-y-3 relative overflow-hidden group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-blue-500/20 text-blue-300">
                    <Euro className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-white uppercase">EU FSF Sovereign Backstop</div>
                    <div className="text-[7.5px] text-white/40">Trans-European Macroeconomic Facility</div>
                  </div>
                </div>
                <button
                  onClick={() => setActiveDeckTab("EU_FSF")}
                  className="px-2.5 py-1 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-200 text-[8px] font-bold border border-blue-500/40 cursor-pointer flex items-center gap-1"
                >
                  <span>Open Deck</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 text-[8px]">
                <div className="p-2 rounded-xl bg-white/5">
                  <div className="text-white/40 uppercase">Capacity</div>
                  <div className="text-base font-bold text-blue-300 font-mono">€780.0 B</div>
                </div>
                <div className="p-2 rounded-xl bg-white/5">
                  <div className="text-white/40 uppercase">Undisbursed</div>
                  <div className="text-base font-bold text-emerald-300 font-mono">€585.5 B</div>
                </div>
                <div className="p-2 rounded-xl bg-white/5">
                  <div className="text-white/40 uppercase">TARGET2 RTGS</div>
                  <div className="text-base font-bold text-cyan-300 font-mono">&lt; 0.00ms</div>
                </div>
              </div>

              <div className="text-[7.5px] text-white/50 flex items-center justify-between">
                <span>Accord: Sedrick Octauious Thrower // European Union</span>
                <span className="text-blue-300 font-bold">27 Member States Verified</span>
              </div>
            </div>

            {/* Bento Card 2: SKYD Drone Defense */}
            <div className="p-4 rounded-3xl bg-gradient-to-br from-cyan-950/30 to-black/80 border border-cyan-500/20 space-y-3 relative overflow-hidden group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-300">
                    <Plane className="w-5 h-5 rotate-45" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-white uppercase">SKYD Autonomous Air Defense</div>
                    <div className="text-[7.5px] text-white/40">360° AI Obstacle Avoidance &amp; ZPE Induction</div>
                  </div>
                </div>
                <button
                  onClick={() => setActiveDeckTab("SKYD")}
                  className="px-2.5 py-1 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 text-[8px] font-bold border border-cyan-500/40 cursor-pointer flex items-center gap-1"
                >
                  <span>Open Deck</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 text-[8px]">
                <div className="p-2 rounded-xl bg-white/5">
                  <div className="text-white/40 uppercase">Active Units</div>
                  <div className="text-base font-bold text-cyan-300 font-mono">4,208</div>
                </div>
                <div className="p-2 rounded-xl bg-white/5">
                  <div className="text-white/40 uppercase">Speed Limit</div>
                  <div className="text-base font-bold text-white font-mono">140 MPH</div>
                </div>
                <div className="p-2 rounded-xl bg-white/5">
                  <div className="text-white/40 uppercase">Patrol Flight</div>
                  <div className="text-base font-bold text-emerald-300 font-mono">100% ZPE</div>
                </div>
              </div>

              <div className="text-[7.5px] text-white/50 flex items-center justify-between">
                <span>Theaters: Alaska EO #14153, EU L023 Highways, Middle East</span>
                <span className="text-emerald-400 font-bold">100% Perimeter Secure</span>
              </div>
            </div>

            {/* Bento Card 3: USDF Consortium */}
            <div className="p-4 rounded-3xl bg-gradient-to-br from-emerald-950/30 to-black/80 border border-emerald-500/20 space-y-3 relative overflow-hidden group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-white uppercase">USDF Consortium Deposit Rail</div>
                    <div className="text-[7.5px] text-white/40">1:1 FDIC-Insured Bank Demand Tokenization</div>
                  </div>
                </div>
                <button
                  onClick={() => setActiveDeckTab("USDF")}
                  className="px-2.5 py-1 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 text-[8px] font-bold border border-emerald-500/40 cursor-pointer flex items-center gap-1"
                >
                  <span>Open Deck</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 text-[8px]">
                <div className="p-2 rounded-xl bg-white/5">
                  <div className="text-white/40 uppercase">USDF Minted</div>
                  <div className="text-base font-bold text-emerald-300 font-mono">$18.6 B</div>
                </div>
                <div className="p-2 rounded-xl bg-white/5">
                  <div className="text-white/40 uppercase">24h Interbank</div>
                  <div className="text-base font-bold text-white font-mono">$4.85 B</div>
                </div>
                <div className="p-2 rounded-xl bg-white/5">
                  <div className="text-white/40 uppercase">Finality</div>
                  <div className="text-base font-bold text-cyan-300 font-mono">&lt; 0.02 ms</div>
                </div>
              </div>

              <div className="text-[7.5px] text-white/50 flex items-center justify-between">
                <span>Member Banks: NYCB, FirstBank, Synovus, Webster, NBI</span>
                <span className="text-emerald-400 font-bold">FedNow / RTP Cleared</span>
              </div>
            </div>

            {/* Bento Card 4: HydroSyn77 Battery */}
            <div className="p-4 rounded-3xl bg-gradient-to-br from-purple-950/30 to-black/80 border border-purple-500/20 space-y-3 relative overflow-hidden group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-purple-500/20 text-purple-300">
                    <BatteryCharging className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-white uppercase">Aetheris HydroSyn77 Core</div>
                    <div className="text-[7.5px] text-white/40">77 Interlock Cryo-Cells &amp; Vacuum ZPE</div>
                  </div>
                </div>
                <button
                  onClick={() => setActiveDeckTab("BATTERY")}
                  className="px-2.5 py-1 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 text-[8px] font-bold border border-purple-500/40 cursor-pointer flex items-center gap-1"
                >
                  <span>Open Deck</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 text-[8px]">
                <div className="p-2 rounded-xl bg-white/5">
                  <div className="text-white/40 uppercase">Active Range</div>
                  <div className="text-base font-bold text-purple-300 font-mono">1,177 MI</div>
                </div>
                <div className="p-2 rounded-xl bg-white/5">
                  <div className="text-white/40 uppercase">Quark Drive</div>
                  <div className="text-base font-bold text-white font-mono">2,300 HP</div>
                </div>
                <div className="p-2 rounded-xl bg-white/5">
                  <div className="text-white/40 uppercase">ZPE Rate</div>
                  <div className="text-base font-bold text-emerald-300 font-mono">+48.6 kW</div>
                </div>
              </div>

              <div className="text-[7.5px] text-white/50 flex items-center justify-between">
                <span>Blockchain Verified: 100% SOH Pristine</span>
                <span className="text-purple-300 font-bold">Dynamic Radial Heatmap ON</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Embedded View: EU FSF */}
      {activeDeckTab === "EU_FSF" && (
        <div className="rounded-3xl overflow-hidden border border-blue-500/30 p-1 bg-black/40">
          <EuFsfStabilizationFacility />
        </div>
      )}

      {/* Embedded View: SKYD */}
      {activeDeckTab === "SKYD" && (
        <div className="rounded-3xl overflow-hidden border border-cyan-500/30 p-1 bg-black/40">
          <SkydAerialDefenseGrid />
        </div>
      )}

      {/* Embedded View: USDF */}
      {activeDeckTab === "USDF" && (
        <div className="rounded-3xl overflow-hidden border border-emerald-500/30 p-1 bg-black/40">
          <UsdfConsortiumRail />
        </div>
      )}

      {/* Embedded View: BATTERY */}
      {activeDeckTab === "BATTERY" && (
        <div className="rounded-3xl overflow-hidden border border-purple-500/30 p-1 bg-black/40">
          <AetherisHydroSynBatterySystem />
        </div>
      )}
    </div>
  );
}
