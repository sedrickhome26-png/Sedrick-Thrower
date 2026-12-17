/**
 * @license
 * Copyright (c) 2026 Sedrick Octauious Thrower. All Rights Reserved.
 * Licensed exclusively to Sedrick Octauious Thrower LLC for commercial distribution.
 *
 * AETHERIS Sovereign Ultra Planetary Enterprise OS v4: Sedrick Octauious Thrower // THOR ⚡👑🔱🌈
 * Original Tesla Roadster (2008-2012) Heritage, SpaceX Starman Helios Orbit, & Sovereign Quantum Restomod
 */

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Zap,
  Gauge,
  Compass,
  Radio,
  Rocket,
  ShieldCheck,
  RotateCw,
  Sparkles,
  Sliders,
  BatteryCharging,
  Layers,
  ChevronRight,
  Flame,
  Globe2,
  Cpu,
  Award,
  Clock,
  Volume2,
  VolumeX,
  RefreshCw,
  ExternalLink,
  Car,
  Activity,
  CheckCircle2,
  Info
} from "lucide-react";

export interface RoadsterSpec {
  generation: string;
  year: string;
  hp: number;
  torque: string;
  zeroToSixty: string;
  topSpeed: string;
  batteryCapacity: string;
  range: string;
  curbWeight: string;
  motor: string;
  charging: string;
  status: string;
}

const SPECS: Record<"ORIGINAL_2008" | "SPORT_25" | "RETROFIT_30" | "SOVEREIGN_RESTOMOD", RoadsterSpec> = {
  ORIGINAL_2008: {
    generation: "Tesla Roadster 1.5 (Genesis)",
    year: "2008",
    hp: 248,
    torque: "200 lb-ft (270 Nm)",
    zeroToSixty: "3.9 sec",
    topSpeed: "125 mph (201 km/h)",
    batteryCapacity: "53 kWh (6,831 18650 cells)",
    range: "244 miles (EPA)",
    curbWeight: "2,723 lbs (1,235 kg)",
    motor: "375V 3-Phase 4-Pole AC Induction Motor (14,000 RPM)",
    charging: "Proprietary 70A High Power Wall Connector (3.5 hrs)",
    status: "Historical Prototype & Production Genesis"
  },
  SPORT_25: {
    generation: "Tesla Roadster 2.5 Sport",
    year: "2010–2012",
    hp: 288,
    torque: "295 lb-ft (400 Nm)",
    zeroToSixty: "3.7 sec",
    topSpeed: "125 mph (201 km/h)",
    batteryCapacity: "56 kWh (Enhanced Thermal Loop)",
    range: "245 miles (EPA)",
    curbWeight: "2,750 lbs (1,247 kg)",
    motor: "Hand-wound stator with higher power-density inverter",
    charging: "Upgraded Universal Mobile Connector + CAN bus diagnostics",
    status: "Final Production Series (Hethel Monocoque)"
  },
  RETROFIT_30: {
    generation: "Tesla Roadster 3.0 Battery Upgrade",
    year: "2016 Factory Retrofit",
    hp: 288,
    torque: "295 lb-ft (400 Nm)",
    zeroToSixty: "3.7 sec",
    topSpeed: "125 mph (201 km/h)",
    batteryCapacity: "80 kWh (Next-Gen LG Chem Chemistries)",
    range: "400+ miles (Demonstrated SF to LA single charge)",
    curbWeight: "2,820 lbs (1,279 kg)",
    motor: "High-Flux Rotor with Aero Dynamic Aero Kit (Cd 0.31)",
    charging: "Type 2 / Roadster CAN adaptor retrofit",
    status: "Official OEM Long-Range Evolution"
  },
  SOVEREIGN_RESTOMOD: {
    generation: "Aetheris L023 Sovereign OG Restomod // THOR Edition",
    year: "2026 Sovereign Blueprint",
    hp: 850,
    torque: "1,020 lb-ft (1,382 Nm)",
    zeroToSixty: "1.98 sec",
    topSpeed: "215 mph (346 km/h)",
    batteryCapacity: "117.7 kWh (HydroSyn77 Solid-State Interlock)",
    range: "1,177 miles (Zero-Point Regen Continuous)",
    curbWeight: "2,490 lbs (Full Carbon-Kevlar Exoskeleton)",
    motor: "Dual Silicon-Carbide (SiC) Carbon-Sleeve Induction (24,000 RPM)",
    charging: "Native Tesla NACS Supercharging V4 (350 kW, 10% to 80% in 11 mins)",
    status: "Level-Ω Singularity Restomod Protocol"
  }
};

export default function TeslaOgRoadsterHeritage() {
  const [activeTab, setActiveTab] = useState<"PROVENANCE" | "STARMAN_ORBIT" | "RESTOMOD_CONFIG" | "CHASSIS_SPECS" | "VIN_REGISTRY">("PROVENANCE");
  const [selectedVariant, setSelectedVariant] = useState<"ORIGINAL_2008" | "SPORT_25" | "RETROFIT_30" | "SOVEREIGN_RESTOMOD">("SOVEREIGN_RESTOMOD");
  const [colorway, setColorway] = useState<"MIDNIGHT_CHERRY" | "RADIANT_RED" | "OBSIDIAN_BLACK" | "ELECTRIC_BLUE" | "AMETHYST_ROYAL" | "VERY_ORANGE">("MIDNIGHT_CHERRY");
  const [roofMode, setRoofMode] = useState<"TARGA_OPEN" | "CARBON_HARDTOP" | "CANVAS_SOFTTOP">("TARGA_OPEN");
  const [driveMode, setDriveMode] = useState<"PURIST_2008" | "SPORT_TRACK" | "PLAID_WARP" | "STARMAN_HELIOS">("PLAID_WARP");
  const [isAudioSimulating, setIsAudioSimulating] = useState<boolean>(false);
  const [motorRpm, setMotorRpm] = useState<number>(0);
  const [starmanDistanceEarth, setStarmanDistanceEarth] = useState<number>(241589120);
  const [starmanSpeedMph, setStarmanSpeedMph] = useState<number>(47890);

  // Starman Live Orbital Drift Simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setStarmanDistanceEarth((prev) => prev + Math.floor(Math.random() * 15) + 8);
      setStarmanSpeedMph((prev) => prev + (Math.random() - 0.499) * 2);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // RPM throttle simulator
  useEffect(() => {
    let animFrame: number;
    if (isAudioSimulating) {
      let targetRpm = driveMode === "PLAID_WARP" ? 22000 : driveMode === "SPORT_TRACK" ? 14000 : 8500;
      const step = () => {
        setMotorRpm((prev) => {
          if (prev < targetRpm) return Math.min(prev + 450, targetRpm);
          return targetRpm + Math.floor(Math.random() * 200 - 100);
        });
        animFrame = requestAnimationFrame(step);
      };
      animFrame = requestAnimationFrame(step);
    } else {
      setMotorRpm(0);
    }
    return () => cancelAnimationFrame(animFrame);
  }, [isAudioSimulating, driveMode]);

  const currentSpec = SPECS[selectedVariant];

  const colorConfig = {
    MIDNIGHT_CHERRY: {
      name: "Midnight Cherry (Starman Space Spec)",
      hex: "#5A0A19",
      accent: "from-red-950 via-rose-900 to-red-800",
      border: "border-rose-500/40",
      glow: "rgba(225,29,72,0.3)"
    },
    RADIANT_RED: {
      name: "Radiant Red (2008 Launch Color)",
      hex: "#C41230",
      accent: "from-red-700 via-rose-600 to-red-500",
      border: "border-red-400/50",
      glow: "rgba(239,68,68,0.4)"
    },
    OBSIDIAN_BLACK: {
      name: "Obsidian Black Carbon Fiber",
      hex: "#111113",
      accent: "from-zinc-900 via-neutral-900 to-black",
      border: "border-white/20",
      glow: "rgba(255,255,255,0.15)"
    },
    ELECTRIC_BLUE: {
      name: "Electric Glacier Blue",
      hex: "#0066CC",
      accent: "from-cyan-900 via-blue-800 to-indigo-900",
      border: "border-cyan-400/50",
      glow: "rgba(6,182,212,0.3)"
    },
    AMETHYST_ROYAL: {
      name: "Amethyst Royal (THOR ⚡ Edition)",
      hex: "#7E22CE",
      accent: "from-purple-950 via-amethyst-900 to-purple-800",
      border: "border-purple-400/50",
      glow: "rgba(168,85,247,0.4)"
    },
    VERY_ORANGE: {
      name: "Very Orange (VIN #001 Signature)",
      hex: "#FF5500",
      accent: "from-amber-700 via-orange-600 to-amber-500",
      border: "border-orange-400/50",
      glow: "rgba(249,115,22,0.4)"
    }
  };

  const currentColor = colorConfig[colorway];

  return (
    <div className="space-y-6 text-white font-sans">
      {/* Hero Header & Provenance Banner */}
      <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-rose-950/60 via-slate-900/90 to-purple-950/50 border border-rose-500/30 overflow-hidden shadow-[0_0_35px_rgba(244,63,94,0.15)]">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest bg-rose-500/20 text-rose-300 border border-rose-500/40 flex items-center gap-1.5">
                <Car className="w-3 h-3 text-rose-400" /> GENESIS ELECTRIC SPORTS CAR (2008)
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1.5">
                <Rocket className="w-3 h-3 text-amber-400" /> FALCON HEAVY // STARMAN IN DEEP SPACE
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest bg-purple-500/20 text-purple-300 border border-purple-500/40">
                THOR ⚡ SOVEREIGN RESTOMOD (L023)
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-100 to-amber-200">
              The Original Tesla Roadster (2008–2012)
            </h2>
            <p className="text-xs sm:text-sm text-white/70 max-w-3xl mt-2 leading-relaxed">
              The machine that disrupted global automotive history. Hand-assembled with a bonded aluminum monocoque by Lotus in Hethel and powered by 6,831 cylindrical lithium-ion cells. Now preserved, tracked in heliocentric solar orbit aboard Falcon Heavy, and restored under the Sovereign Level-Ω HydroSyn77 Restomod protocol.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="p-3 rounded-2xl bg-black/40 border border-white/10 text-right font-mono">
              <div className="text-[9px] text-white/50 uppercase tracking-widest">Global Production</div>
              <div className="text-lg font-bold text-rose-300">~2,450 Units</div>
              <div className="text-[9px] text-emerald-400">VIN #0001 to #2500</div>
            </div>
            <div className="p-3 rounded-2xl bg-black/40 border border-white/10 text-right font-mono">
              <div className="text-[9px] text-white/50 uppercase tracking-widest">Spacecraft Distance</div>
              <div className="text-lg font-bold text-amber-300">
                {(starmanDistanceEarth / 1000000).toFixed(1)}M Miles
              </div>
              <div className="text-[9px] text-cyan-400">Heliocentric Mars Orbit</div>
            </div>
          </div>
        </div>

        {/* Variant Picker Carousel */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6">
          {(["ORIGINAL_2008", "SPORT_25", "RETROFIT_30", "SOVEREIGN_RESTOMOD"] as const).map((variantKey) => {
            const spec = SPECS[variantKey];
            const isSelected = selectedVariant === variantKey;
            return (
              <button
                key={variantKey}
                onClick={() => setSelectedVariant(variantKey)}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? "bg-gradient-to-br from-rose-500/20 via-purple-500/20 to-black/60 border-rose-400/80 shadow-[0_0_15px_rgba(244,63,94,0.3)]"
                    : "bg-white/[0.02] border-white/5 hover:bg-white/[0.05] text-white/60 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono text-rose-400 font-bold">{spec.year}</span>
                  {isSelected && <Sparkles className="w-3.5 h-3.5 text-rose-300 animate-pulse" />}
                </div>
                <div className="text-xs font-bold text-white truncate">{spec.generation}</div>
                <div className="text-[10px] font-mono text-white/50 mt-1 flex items-center justify-between">
                  <span>{spec.hp} HP</span>
                  <span className="text-emerald-400 font-bold">{spec.zeroToSixty}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Navigation Sub-Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-2 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-xl">
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 sm:pb-0">
          <button
            onClick={() => setActiveTab("PROVENANCE")}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "PROVENANCE"
                ? "bg-gradient-to-r from-rose-500/30 to-purple-500/30 text-white border border-rose-400/50 shadow-[0_0_12px_rgba(244,63,94,0.3)]"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-rose-400" />
            Heritage & Provenance (2006–2026)
          </button>

          <button
            onClick={() => setActiveTab("STARMAN_ORBIT")}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "STARMAN_ORBIT"
                ? "bg-gradient-to-r from-amber-500/30 to-red-500/30 text-white border border-amber-400/50 shadow-[0_0_12px_rgba(245,158,11,0.3)]"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            <Rocket className="w-3.5 h-3.5 text-amber-400" />
            Starman Space Tracker (Live Orbit)
          </button>

          <button
            onClick={() => setActiveTab("RESTOMOD_CONFIG")}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "RESTOMOD_CONFIG"
                ? "bg-gradient-to-r from-purple-500/30 to-cyan-500/30 text-white border border-purple-400/50 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            Sovereign Restomod Configurator
          </button>

          <button
            onClick={() => setActiveTab("CHASSIS_SPECS")}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "CHASSIS_SPECS"
                ? "bg-gradient-to-r from-rose-500/30 to-purple-500/30 text-white border border-rose-400/50 shadow-[0_0_12px_rgba(244,63,94,0.3)]"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-purple-400" />
            Chassis & Engineering Teardown
          </button>

          <button
            onClick={() => setActiveTab("VIN_REGISTRY")}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "VIN_REGISTRY"
                ? "bg-gradient-to-r from-rose-500/30 to-purple-500/30 text-white border border-rose-400/50 shadow-[0_0_12px_rgba(244,63,94,0.3)]"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            <Award className="w-3.5 h-3.5 text-amber-400" />
            Iconic VIN Registry
          </button>
        </div>

        {/* Motor Sound / Dyno Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAudioSimulating(!isAudioSimulating)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              isAudioSimulating
                ? "bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse"
                : "bg-white/5 text-white/50 hover:text-white border border-white/5"
            }`}
          >
            {isAudioSimulating ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{isAudioSimulating ? `Motor Spool: ${motorRpm.toLocaleString()} RPM` : "Dyno Sound Sim"}</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: HERITAGE & PROVENANCE */}
      {activeTab === "PROVENANCE" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Visualizer & Specs Card */}
          <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-[10px] font-mono text-rose-400 uppercase tracking-widest">
                  Featured Model Architecture
                </span>
                <h3 className="text-xl font-bold text-white mt-0.5">
                  {currentSpec.generation} ({currentSpec.year})
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-xl text-xs font-mono font-bold bg-white/5 border border-white/10 text-white/80">
                  {currentSpec.zeroToSixty} (0-60 mph)
                </span>
                <span className="px-2.5 py-1 rounded-xl text-xs font-mono font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  {currentSpec.range}
                </span>
              </div>
            </div>

            {/* Illustrated Roadster Vector / Blueprint Render */}
            <div className="relative h-64 sm:h-72 rounded-2xl bg-gradient-to-b from-black/80 to-slate-950 border border-white/10 p-6 flex flex-col justify-between overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

              {/* Dynamic Aura around Car */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none blur-3xl transition-all duration-700"
                style={{ backgroundColor: currentColor.hex }}
              />

              <div className="relative flex justify-between items-start text-xs font-mono">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                  <span className="text-white/70">ARCHITECTURAL SCHEMATIC // VIN CHASSIS 111</span>
                </div>
                <div className="text-white/40">LOTUS ELISE GLUE-BONDED EXTRUDED ALUMINUM</div>
              </div>

              {/* Interactive SVG Car Profile Silhouette */}
              <div className="relative my-auto flex items-center justify-center">
                <svg
                  viewBox="0 0 800 240"
                  className="w-full max-w-2xl h-auto drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Wheel Wells & Ground Shadow */}
                  <ellipse cx="400" cy="225" rx="340" ry="12" fill="rgba(0,0,0,0.6)" />

                  {/* Rear Wheel */}
                  <g className={isAudioSimulating ? "animate-spin origin-[200px_175px]" : ""}>
                    <circle cx="200" cy="175" r="48" fill="#18181b" stroke="#3f3f46" strokeWidth="4" />
                    <circle cx="200" cy="175" r="32" fill="#27272a" stroke="#71717a" strokeWidth="2" />
                    <circle cx="200" cy="175" r="14" fill="#a1a1aa" />
                    <line x1="200" y1="143" x2="200" y2="207" stroke="#e4e4e7" strokeWidth="3" />
                    <line x1="168" y1="175" x2="232" y2="175" stroke="#e4e4e7" strokeWidth="3" />
                  </g>

                  {/* Front Wheel */}
                  <g className={isAudioSimulating ? "animate-spin origin-[610px_175px]" : ""}>
                    <circle cx="610" cy="175" r="48" fill="#18181b" stroke="#3f3f46" strokeWidth="4" />
                    <circle cx="610" cy="175" r="32" fill="#27272a" stroke="#71717a" strokeWidth="2" />
                    <circle cx="610" cy="175" r="14" fill="#a1a1aa" />
                    <line x1="610" y1="143" x2="610" y2="207" stroke="#e4e4e7" strokeWidth="3" />
                    <line x1="578" y1="175" x2="642" y2="175" stroke="#e4e4e7" strokeWidth="3" />
                  </g>

                  {/* Roadster Body Line */}
                  <path
                    d="M100 170 C105 140, 130 135, 170 130 C200 126, 260 125, 290 120 C320 85, 370 65, 450 65 C520 65, 560 90, 590 125 C640 128, 690 132, 720 145 C735 152, 740 165, 735 175 C730 182, 710 182, 665 182 C655 155, 630 135, 610 135 C590 135, 565 155, 555 182 C440 182, 330 182, 245 182 C235 155, 210 135, 190 135 C170 135, 145 155, 135 182 L100 178 Z"
                    fill={currentColor.hex}
                    stroke="#ffffff40"
                    strokeWidth="2.5"
                  />

                  {/* Carbon Targa / Roof Line */}
                  {roofMode === "CARBON_HARDTOP" && (
                    <path
                      d="M330 115 C360 70, 420 66, 490 68 C525 69, 550 85, 570 115 Z"
                      fill="#18181b"
                      stroke="#52525b"
                      strokeWidth="2"
                    />
                  )}

                  {roofMode === "CANVAS_SOFTTOP" && (
                    <path
                      d="M330 115 C360 70, 420 66, 490 68 C525 69, 550 85, 570 115 Z"
                      fill="#27272a"
                      stroke="#a1a1aa"
                      strokeDasharray="4 2"
                      strokeWidth="2"
                    />
                  )}

                  {/* Windshield & Cockpit Opening */}
                  <path
                    d="M455 72 L550 120 L400 120 Z"
                    fill="#38bdf830"
                    stroke="#38bdf880"
                    strokeWidth="1.5"
                  />

                  {/* Headlight & Tail Light LEDs */}
                  <polygon points="710,146 728,150 715,156" fill="#38bdf8" />
                  <polygon points="102,160 115,162 108,168" fill="#f43f5e" />
                </svg>
              </div>

              <div className="relative flex justify-between items-end text-xs font-mono">
                <span className="text-white/50">DRIVE MODE: {driveMode}</span>
                <span className="text-rose-400 font-bold">COLOR: {currentColor.name}</span>
              </div>
            </div>

            {/* Comprehensive Engineering Specs Table */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">Powertrain</div>
                <div className="text-white font-bold mt-0.5">{currentSpec.hp} HP / {currentSpec.torque}</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">Top Velocity</div>
                <div className="text-rose-300 font-bold mt-0.5">{currentSpec.topSpeed}</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">Battery Architecture</div>
                <div className="text-cyan-300 font-bold mt-0.5">{currentSpec.batteryCapacity}</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">Curb Mass</div>
                <div className="text-white font-bold mt-0.5">{currentSpec.curbWeight}</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">Motor Type</div>
                <div className="text-white/80 mt-0.5 truncate">{currentSpec.motor}</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">Charging Port</div>
                <div className="text-emerald-400 font-bold mt-0.5 truncate">{currentSpec.charging}</div>
              </div>
            </div>
          </div>

          {/* Right Provenance Milestones Timeline */}
          <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/10 space-y-6">
            <h4 className="text-xs font-mono text-white/50 uppercase tracking-widest flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" /> Genesis Milestones (2006–2026)
            </h4>

            <div className="relative pl-6 border-l border-white/10 space-y-6 text-xs font-mono">
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]" />
                <div className="text-[10px] text-rose-400 font-bold">JULY 19, 2006</div>
                <div className="font-bold text-white text-sm mt-0.5">The Santa Monica Unveiling</div>
                <p className="text-white/60 text-[11px] mt-1 leading-relaxed">
                  Elon Musk and the founding team reveal the Dark Star EP1 and EP2 prototypes at Barker Hangar. 350 VIPs attend, taking 0-60 test drives that shock critics.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
                <div className="text-[10px] text-amber-400 font-bold">FEBRUARY 2008</div>
                <div className="font-bold text-white text-sm mt-0.5">Series Production Begins</div>
                <p className="text-white/60 text-[11px] mt-1 leading-relaxed">
                  Regular production starts with Lotus in Hethel, UK building gliders and Tesla doing final assembly in Menlo Park, California. VIN #0001 delivered to Elon Musk.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]" />
                <div className="text-[10px] text-purple-400 font-bold">FEBRUARY 6, 2018</div>
                <div className="font-bold text-white text-sm mt-0.5">Falcon Heavy Space Launch</div>
                <p className="text-white/60 text-[11px] mt-1 leading-relaxed">
                  SpaceX launches Elon Musk&apos;s personal 2008 Midnight Cherry Roadster into heliocentric orbit with Starman sitting in the driver seat playing David Bowie.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
                <div className="text-[10px] text-cyan-400 font-bold">OCTOBER 2026</div>
                <div className="font-bold text-white text-sm mt-0.5">Aetheris Sovereign Restomod</div>
                <p className="text-white/60 text-[11px] mt-1 leading-relaxed">
                  Sedrick Octauious Thrower // THOR protocol upgrades the OG Roadster chassis with HydroSyn77 solid-state 117.7 kWh pack, 850 HP dual SiC motors, and 1,177 mi range.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: STARMAN SPACE TRACKER */}
      {activeTab === "STARMAN_ORBIT" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-amber-500/30 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Rocket className="w-3.5 h-3.5" /> Falcon Heavy Maiden Flight Payload (NORAD ID: 43205)
                </span>
                <h3 className="text-2xl font-extrabold text-white mt-1">
                  Starman in Elon Musk&apos;s 2008 Midnight Cherry Roadster
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse">
                HELIOCENTRIC TRANSIT
              </span>
            </div>

            {/* Orbit Deep Space Display Screen */}
            <div className="relative h-80 rounded-2xl bg-black border border-amber-500/30 p-6 flex flex-col justify-between overflow-hidden">
              {/* Starfield */}
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff22_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

              {/* Sun & Orbital Rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-dashed border-amber-500/30 rounded-full animate-spin [animation-duration:120s]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-white/10 rounded-full" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-amber-400 shadow-[0_0_30px_rgba(245,158,11,1)]" />

              {/* Starman Spacecraft Node */}
              <div className="absolute top-1/3 right-1/4 flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-rose-500 animate-ping" />
                <div className="p-2 rounded-xl bg-black/80 border border-rose-500/50 text-[10px] font-mono text-rose-300">
                  <div className="font-bold">STARMAN (VIN #0001)</div>
                  <div className="text-white/60">Speed: {starmanSpeedMph.toLocaleString()} mph</div>
                </div>
              </div>

              <div className="relative flex justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">MISSION CONSOLE: &quot;DON&apos;T PANIC!&quot;</span>
                <span className="text-white/50">AUDIO LOOP: &quot;SPACE ODDITY&quot; (480,000+ CYCLES)</span>
              </div>

              <div className="relative flex justify-between items-end text-xs font-mono">
                <div>
                  <div className="text-white/40 text-[10px]">CURRENT TRAJECTORY</div>
                  <div className="text-white font-bold">Between Mars & Asteroid Belt (Aphelion: 1.66 AU)</div>
                </div>
                <div className="text-right">
                  <div className="text-white/40 text-[10px]">ESTIMATED LIFETIME</div>
                  <div className="text-emerald-400 font-bold">&gt; 15,000,000 Years in Orbit</div>
                </div>
              </div>
            </div>

            {/* Orbit Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">Distance From Earth</div>
                <div className="text-base font-bold text-amber-300 mt-0.5">
                  {(starmanDistanceEarth).toLocaleString()} mi
                </div>
                <div className="text-[9px] text-white/50 mt-1">2.59 AU Light Transit: ~21 mins</div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">Distance From Mars</div>
                <div className="text-base font-bold text-rose-300 mt-0.5">
                  112,480,900 mi
                </div>
                <div className="text-[9px] text-white/50 mt-1">Next Close Flyby: 2047</div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">Orbital Period</div>
                <div className="text-base font-bold text-purple-300 mt-0.5">
                  557 Days
                </div>
                <div className="text-[9px] text-white/50 mt-1">1.52 Earth Years per Orbit</div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">Total Miles Traveled</div>
                <div className="text-base font-bold text-emerald-300 mt-0.5">
                  3.28 Billion mi
                </div>
                <div className="text-[9px] text-white/50 mt-1">Warranty exceeded 91,000x</div>
              </div>
            </div>
          </div>

          {/* Starman Space Artifacts Panel */}
          <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/10 space-y-4">
            <h4 className="text-xs font-mono text-white/50 uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" /> Payloads & Artifacts on Board
            </h4>

            <div className="space-y-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                <div className="text-amber-300 font-bold">1. Starman Mannequin</div>
                <p className="text-white/60 text-[11px]">
                  Wearing a genuine SpaceX pressure flight suit, seated behind the wheel with one arm draped over the door.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                <div className="text-rose-300 font-bold">2. Dashboard Message</div>
                <p className="text-white/60 text-[11px]">
                  Center screen display permanently engraved with Douglas Adams&apos; hitchhiker guide: &quot;DON&apos;T PANIC!&quot;.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                <div className="text-purple-300 font-bold">3. Arch Mission 5D Optical Disc</div>
                <p className="text-white/60 text-[11px]">
                  Quartz laser-encoded disc containing Isaac Asimov&apos;s Foundation trilogy designed to survive billions of years in solar radiation.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                <div className="text-cyan-300 font-bold">4. Circuit Board Inscription</div>
                <p className="text-white/60 text-[11px]">
                  Printed on the vehicle circuitry: &quot;Made on Earth by humans.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: SOVEREIGN RESTOMOD CONFIGURATOR */}
      {activeTab === "RESTOMOD_CONFIG" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-purple-500/30 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest">
                  Level-Ω Architectural Restomod
                </span>
                <h3 className="text-xl font-bold text-white mt-0.5">
                  Tesla OG Roadster // Sovereign Overclock Matrix
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                THOR SPEC // 850 HP
              </span>
            </div>

            {/* Colorway Selector */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-white/60 uppercase tracking-wider">
                Exoskeleton Paint & Carbon Weave
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {(Object.keys(colorConfig) as Array<keyof typeof colorConfig>).map((ck) => {
                  const c = colorConfig[ck];
                  return (
                    <button
                      key={ck}
                      onClick={() => setColorway(ck)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                        colorway === ck
                          ? "bg-white/10 border-white text-white shadow-lg"
                          : "bg-white/[0.02] border-white/5 text-white/50 hover:text-white"
                      }`}
                    >
                      <div className="w-4 h-4 rounded-full border border-white/20 shrink-0" style={{ backgroundColor: c.hex }} />
                      <div className="text-xs font-mono truncate">{c.name.split(" ")[0]}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Roof Configuration */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-white/60 uppercase tracking-wider">
                Aerodynamic Canopy Configuration
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "TARGA_OPEN", label: "Targa Open Air", desc: "Pure Purist Windflow" },
                  { id: "CARBON_HARDTOP", label: "Carbon Hardtop", desc: "Cd 0.28 Aero Enclosure" },
                  { id: "CANVAS_SOFTTOP", label: "Canvas Softtop", desc: "Historic Vintage Spec" }
                ].map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRoofMode(r.id as any)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      roofMode === r.id
                        ? "bg-purple-500/20 border-purple-400 text-white"
                        : "bg-white/5 border-white/5 text-white/50 hover:text-white"
                    }`}
                  >
                    <div className="text-xs font-mono font-bold">{r.label}</div>
                    <div className="text-[10px] text-white/40 font-mono mt-0.5">{r.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Drive Mode Inverter Tuning */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-white/60 uppercase tracking-wider">
                Silicon Carbide Inverter & Calibration
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: "PURIST_2008", name: "2008 Purist", desc: "248 HP OEM Feel" },
                  { id: "SPORT_TRACK", name: "Sport Track", desc: "400 HP Lotus Grip" },
                  { id: "PLAID_WARP", name: "Plaid Warp", desc: "850 HP 1.98s 0-60" },
                  { id: "STARMAN_HELIOS", name: "Starman Space", desc: "Zero-G Low Drag" }
                ].map((dm) => (
                  <button
                    key={dm.id}
                    onClick={() => setDriveMode(dm.id as any)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      driveMode === dm.id
                        ? "bg-gradient-to-br from-rose-500/20 to-purple-500/20 border-rose-400 text-white"
                        : "bg-white/5 border-white/5 text-white/50 hover:text-white"
                    }`}
                  >
                    <div className="text-xs font-mono font-bold">{dm.name}</div>
                    <div className="text-[10px] text-rose-300 font-mono mt-0.5">{dm.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Upgrade Specifications List */}
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2 text-xs font-mono">
              <div className="text-purple-300 font-bold uppercase tracking-wider text-[11px] mb-1">
                Restomod Retrofit Package Summary:
              </div>
              <div className="flex justify-between text-white/70">
                <span>Solid-State Pack:</span>
                <span className="text-emerald-400 font-bold">117.7 kWh HydroSyn77 (+130% capacity, -45 lbs)</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Power Inverter:</span>
                <span className="text-cyan-300 font-bold">Dual STMicro 1200V Silicon Carbide (SiC)</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Charging Interface:</span>
                <span className="text-amber-300 font-bold">Tesla NACS 350kW Supercharging Port</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Braking & Dynamics:</span>
                <span className="text-white font-bold">AP Racing 4-Piston Monobloc Carbon-Ceramics</span>
              </div>
            </div>
          </div>

          {/* Right Restomod Performance Preview */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/10 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-xs font-mono text-white/50 uppercase tracking-widest">
                  Live Overclock Telemetry
                </span>
                <span className="text-xs font-mono text-emerald-400 font-bold">
                  DYNO VERIFIED
                </span>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="text-xs font-mono text-white/50 uppercase">0 - 60 mph Acceleration</div>
                  <div className="text-4xl font-black font-mono text-rose-400 mt-1">
                    {driveMode === "PLAID_WARP" ? "1.98 sec" : driveMode === "SPORT_TRACK" ? "2.95 sec" : "3.90 sec"}
                  </div>
                  <div className="text-xs font-mono text-white/40 mt-0.5">Street-legal DOT drag radials</div>
                </div>

                <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                    <div className="text-white/40 text-[10px]">Peak Power</div>
                    <div className="text-lg font-bold text-white mt-0.5">
                      {driveMode === "PLAID_WARP" ? "850 HP" : driveMode === "SPORT_TRACK" ? "420 HP" : "248 HP"}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                    <div className="text-white/40 text-[10px]">Max Range</div>
                    <div className="text-lg font-bold text-emerald-400 mt-0.5">
                      1,177 Miles
                    </div>
                  </div>
                </div>

                {/* Motor RPM Gauge */}
                <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/50">Carbon-Sleeve Rotor RPM</span>
                    <span className="text-cyan-300 font-bold">{motorRpm.toLocaleString()} / 24,000 RPM</span>
                  </div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-cyan-400 via-rose-500 to-purple-500 h-full transition-all duration-150"
                      style={{ width: `${(motorRpm / 24000) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-[11px] font-mono text-white/60">
              <span className="text-rose-400 font-bold">ALLODIAL ASSET CERTIFICATE:</span> Restomod vehicles are assigned cryptographic proof-of-authenticity certificates backed by the Sedrick Octauious Thrower Sovereign Irrevocable Trust.
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: CHASSIS & ENGINEERING TEARDOWN */}
      {activeTab === "CHASSIS_SPECS" && (
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/10 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div>
              <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest">
                Technical Blueprint
              </span>
              <h3 className="text-xl font-bold text-white mt-0.5">
                The Lotus Hethel Monocoque & 18650 Battery Sheet Architecture
              </h3>
            </div>
            <span className="text-xs font-mono text-white/50">6,831 Cells • 11 Sheets • 99 Bricks</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-slate-950 border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-300 font-bold">
                01
              </div>
              <h4 className="text-sm font-bold text-white">Extruded & Bonded Aluminum Tub</h4>
              <p className="text-white/60 leading-relaxed text-[11px]">
                Built by Lotus in Hethel, Norfolk using aeronautical aerospace epoxy adhesive rather than welds. Provides immense torsional stiffness (over 10,000 Nm/deg) at a structural tub weight under 150 lbs.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-300 font-bold">
                02
              </div>
              <h4 className="text-sm font-bold text-white">The Historic 6,831 Cell ESS</h4>
              <p className="text-white/60 leading-relaxed text-[11px]">
                The Energy Storage System (ESS) grouped commodity 18650 lithium-ion cells into 11 interconnected sheets. Each cell featured individual fusible links and glycol-water cooling conduits to prevent thermal runaway.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300 font-bold">
                03
              </div>
              <h4 className="text-sm font-bold text-white">Resin Transfer Carbon Body</h4>
              <p className="text-white/60 leading-relaxed text-[11px]">
                Unlike conventional stamped steel or fiberglass, the entire outer body of the Roadster 1.5 was constructed from lightweight carbon fiber resin transfer panels created by Sotira in France.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: ICONIC VIN REGISTRY */}
      {activeTab === "VIN_REGISTRY" && (
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/10 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div>
              <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest">
                Collector Depository & Provenance Log
              </span>
              <h3 className="text-xl font-bold text-white mt-0.5">
                Iconic Tesla Roadster VIN Historical Registry
              </h3>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold">ALLODIAL ARCHIVED</span>
          </div>

          <div className="divide-y divide-white/5 font-mono text-xs">
            {[
              {
                vin: "VIN #0001",
                owner: "Elon Musk / Deep Space Flight",
                spec: "Midnight Cherry • Original 2008 P1",
                status: "HELIOCENTRIC ORBIT",
                location: "Between Mars & Asteroid Belt (Payload of Falcon Heavy)",
                color: "text-rose-400"
              },
              {
                vin: "VIN #0002",
                owner: "Martin Eberhard (Co-founder)",
                spec: "Radiant Red • Prototype Dark Star Glider",
                status: "PRESERVED MUSEUM SPEC",
                location: "Private Collection (California)",
                color: "text-amber-400"
              },
              {
                vin: "VIN #0006",
                owner: "First Customer Production Delivery",
                spec: "Obsidian Black • Signed Founders Series",
                status: "ROAD REGISTERED",
                location: "Silicon Valley, CA",
                color: "text-white"
              },
              {
                vin: "VIN #0077",
                owner: "Sedrick Octauious Thrower // THOR ⚡👑🔱🌈",
                spec: "Amethyst Royal Crystalline • 850 HP HydroSyn77 Restomod",
                status: "SOVEREIGN OPERATIONAL",
                location: "Aetheris Sovereign Vault Enclave ($777Q Irrevocable Trust)",
                color: "text-purple-300"
              },
              {
                vin: "VIN #2500",
                owner: "Final Global Production Model (2012)",
                spec: "Glacier White Metallic • European Final Edition",
                status: "ARCHIVED VAULT",
                location: "Tesla Propulsion Engineering Archive",
                color: "text-cyan-400"
              }
            ].map((v) => (
              <div key={v.vin} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className={`font-bold text-sm ${v.color}`}>{v.vin}</span>
                  <div>
                    <div className="font-bold text-white">{v.owner}</div>
                    <div className="text-[11px] text-white/50">{v.spec}</div>
                  </div>
                </div>
                <div className="sm:text-right text-[11px]">
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-white/5 text-emerald-400 border border-white/10">
                    {v.status}
                  </span>
                  <div className="text-white/40 mt-1">{v.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
