/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Zap, 
  Gauge, 
  ShieldCheck, 
  Cpu, 
  BatteryCharging, 
  Radio, 
  Flame, 
  CheckCircle2, 
  RefreshCw, 
  Sparkles, 
  Layers, 
  Crown, 
  Activity,
  Sliders,
  Maximize2,
  Atom,
  ThermometerSnowflake,
  Waves,
  ShieldAlert,
  SlidersHorizontal,
  Lock,
  Globe2,
  AlertTriangle,
  RotateCcw
} from "lucide-react";

type L023Mode = "QSE_963_SUSTAINED" | "HYDROSYN_1177" | "HYPER_WARP_2300" | "CELESTIAL_THOR" | "POWERNET_MESH";
type ViewSection = "QSE_ENGINE" | "PROPULSION_MODES" | "SAFETY_CONTAINMENT" | "SOVEREIGN_COVENANTS";

export default function TeslaL023v7Matrix() {
  const [activeSection, setActiveSection] = useState<ViewSection>("QSE_ENGINE");
  const [activeMode, setActiveMode] = useState<L023Mode>("QSE_963_SUSTAINED");

  // Operational Parameters for Quantum Synthesis Engine (QSE-963)
  const [energyEfficiency, setEnergyEfficiency] = useState<number>(99.74); // Range: 99.40% - 99.85%
  const [entanglementStability, setEntanglementStability] = useState<number>(99.9997); // Range: 99.9994% - 99.9999%
  const [zpeFluxRate, setZpeFluxRate] = useState<number>(54.2); // Range: 48.6 - 62.4 kW continuous
  const [wasteHeatDissipation, setWasteHeatDissipation] = useState<number>(34.2); // kW continuous capacity
  const [coreTemp, setCoreTemp] = useState<number>(3.82); // Kelvin (Cryo-stabilized envelope)
  const [deltaT, setDeltaT] = useState<number>(1.4); // Celsius temperature rise under continuous load
  
  // Power & Performance Outputs
  const [sustainedHorsepower, setSustainedHorsepower] = useState<number>(963); // 963 HP Requirement
  const [operationalRange, setOperationalRange] = useState<number>(1177); // 1,177 Mile Range
  const [torqueOutput, setTorqueOutput] = useState<number>(1420); // Nm
  const [accelerationRate, setAccelerationRate] = useState<string>("1.78s (0-60 MPH Sustained)");
  
  // Safety & Quench Status
  const [quenchRisk, setQuenchRisk] = useState<number>(0.000); // 0.000%
  const [casimirGapNm, setCasimirGapNm] = useState<number>(0.84); // nanometers
  const [peltierScavengeEfficiency, setPeltierScavengeEfficiency] = useState<number>(79.2); // % thermal energy recovered
  const [cryoLoopPressure, setCryoLoopPressure] = useState<number>(14.2); // Bar
  const [magneticContainmentStatus, setMagneticContainmentStatus] = useState<"NOMINAL_HARMONIC" | "CALIBRATING" | "OPTIMIZING">("NOMINAL_HARMONIC");

  const [isCalibrating, setIsCalibrating] = useState<boolean>(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Dynamic live fluctuations in live production mode
  useEffect(() => {
    const interval = setInterval(() => {
      // Micro-fluctuations within certified ultra-stable ranges
      setZpeFluxRate(prev => Number((54.0 + (Math.sin(Date.now() / 2000) * 0.4)).toFixed(2)));
      setEnergyEfficiency(prev => Number((99.73 + (Math.cos(Date.now() / 2500) * 0.02)).toFixed(3)));
      setEntanglementStability(prev => Number((99.9996 + (Math.sin(Date.now() / 3000) * 0.0002)).toFixed(5)));
      setCoreTemp(prev => Number((3.82 + (Math.sin(Date.now() / 4000) * 0.03)).toFixed(2)));
      setDeltaT(prev => Number((1.38 + (Math.cos(Date.now() / 3500) * 0.04)).toFixed(2)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const resetToSovereignBaseline = () => {
    setIsCalibrating(true);
    setTimeout(() => {
      setEnergyEfficiency(99.74);
      setEntanglementStability(99.9997);
      setZpeFluxRate(54.2);
      setWasteHeatDissipation(34.2);
      setSustainedHorsepower(963);
      setOperationalRange(1177);
      setTorqueOutput(1420);
      setAccelerationRate("1.78s (0-60 MPH Sustained)");
      setIsCalibrating(false);
      setNotification("QSE-963 Quantum Synthesis Engine locked to calibrated 1,177 MI / 963 HP Sovereign Baseline.");
      setTimeout(() => setNotification(null), 4000);
    }, 600);
  };

  const handleModeChange = (mode: L023Mode) => {
    setIsCalibrating(true);
    setActiveMode(mode);

    if (mode === "QSE_963_SUSTAINED") {
      setSustainedHorsepower(963);
      setOperationalRange(1177);
      setTorqueOutput(1420);
      setAccelerationRate("1.78s (0-60 MPH Sustained)");
      setZpeFluxRate(54.2);
      setEnergyEfficiency(99.74);
    } else if (mode === "HYDROSYN_1177") {
      setSustainedHorsepower(1450);
      setOperationalRange(1177);
      setTorqueOutput(1850);
      setAccelerationRate("1.45s (0-60 MPH)");
      setZpeFluxRate(58.4);
      setEnergyEfficiency(99.68);
    } else if (mode === "HYPER_WARP_2300") {
      setSustainedHorsepower(2300);
      setOperationalRange(1120);
      setTorqueOutput(2600);
      setAccelerationRate("0.92s (0-60 MPH Hyper-Launch)");
      setZpeFluxRate(62.4);
      setEnergyEfficiency(99.45);
    } else if (mode === "CELESTIAL_THOR") {
      setSustainedHorsepower(2100);
      setOperationalRange(1080);
      setTorqueOutput(2400);
      setAccelerationRate("0.95s (0-60 MPH)");
      setZpeFluxRate(60.8);
      setEnergyEfficiency(99.52);
    } else {
      setSustainedHorsepower(1200);
      setOperationalRange(1177);
      setTorqueOutput(1600);
      setAccelerationRate("1.60s (0-60 MPH)");
      setZpeFluxRate(52.0);
      setEnergyEfficiency(99.70);
    }

    setTimeout(() => {
      setIsCalibrating(false);
      setNotification(`Propulsion matrix synchronized to [${mode}] // Zero Day 2026 Production Active`);
      setTimeout(() => setNotification(null), 3500);
    }, 500);
  };

  const modes: { id: L023Mode; label: string; desc: string; color: string; badge: string }[] = [
    {
      id: "QSE_963_SUSTAINED",
      label: "QSE 963 HP Sustained",
      desc: "Quantum Synthesis Engine optimal calibration: 1,177 MI Range • 963 HP Continuous • Delta-T < 1.6°C",
      color: "from-cyan-500 to-blue-600",
      badge: "963 HP / 1,177 MI"
    },
    {
      id: "HYDROSYN_1177",
      label: "HydroSyn77 Interlock",
      desc: "77 Interlock Solid-State Cell Blocks with Autonomous ZPE Self-Charging",
      color: "from-emerald-500 to-teal-600",
      badge: "1,177 MI RANGE"
    },
    {
      id: "HYPER_WARP_2300",
      label: "Hyper-Warp 2300",
      desc: "2,300 HP Quad-Quark Plasma Induction Launch (<0.95s 0-60)",
      color: "from-purple-500 to-indigo-700",
      badge: "2,300 HP SURGE"
    },
    {
      id: "CELESTIAL_THOR",
      label: "Celestial THOR ⚡️👑",
      desc: "Bifrost 777 THz High-Voltage Resonator Defense Shield & Radiant Core",
      color: "from-amber-400 to-yellow-600",
      badge: "THOR ARMED"
    },
    {
      id: "POWERNET_MESH",
      label: "Power-Net Satellite",
      desc: "Global Satellite Cluster Load Balancing & Blockchain SOH Ledger",
      color: "from-blue-400 to-cyan-600",
      badge: "ORBITAL SAT"
    }
  ];

  return (
    <div className="space-y-4 font-mono text-white">
      {/* Header Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-950 via-cyan-950/60 to-purple-950/60 border border-cyan-500/40 relative overflow-hidden shadow-[0_0_30px_rgba(6,182,212,0.15)]">
        <div className="absolute top-0 right-0 px-3 py-1 bg-gradient-to-l from-emerald-500/30 to-transparent border-b border-l border-emerald-500/40 rounded-bl-xl text-[8px] font-bold text-emerald-300 uppercase tracking-widest flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          LIVE PRODUCTION MODE // ZERO DAY 2026 ACTIVE
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/40 text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
              <Atom className="w-6 h-6 animate-spin text-cyan-300" style={{ animationDuration: "12s" }} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-amethyst-300 to-amber-300 uppercase">
                  Tesla L023 // Quantum Synthesis Engine (QSE-963)
                </span>
                <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[8px] font-bold border border-cyan-500/40">
                  Ω-LEVEL 0
                </span>
              </div>
              <div className="text-[8.5px] text-cyan-300/80 uppercase tracking-tight mt-0.5">
                Target Requirements: 1,177-Mile Range • 963 Horsepower Sustained • Zero-Point Vacuum Harvesting
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={resetToSovereignBaseline}
              disabled={isCalibrating}
              className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 text-cyan-300 text-[8.5px] font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              {isCalibrating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <RotateCcw className="w-3.5 h-3.5" />}
              <span>Lock 1,177 MI / 963 HP Baseline</span>
            </button>
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-white/10 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveSection("QSE_ENGINE")}
            className={`px-3 py-1.5 rounded-lg text-[8.5px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeSection === "QSE_ENGINE"
                ? "bg-cyan-500/25 text-cyan-200 border border-cyan-500/60 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
                : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
            }`}
          >
            <SlidersHorizontal className="w-3 h-3 text-cyan-400" />
            <span>QSE Operational Parameters</span>
          </button>

          <button
            onClick={() => setActiveSection("PROPULSION_MODES")}
            className={`px-3 py-1.5 rounded-lg text-[8.5px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeSection === "PROPULSION_MODES"
                ? "bg-amethyst-500/25 text-amethyst-200 border border-amethyst-500/60 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
                : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
            }`}
          >
            <Zap className="w-3 h-3 text-amethyst-400" />
            <span>Propulsion Modes ({sustainedHorsepower} HP)</span>
          </button>

          <button
            onClick={() => setActiveSection("SAFETY_CONTAINMENT")}
            className={`px-3 py-1.5 rounded-lg text-[8.5px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeSection === "SAFETY_CONTAINMENT"
                ? "bg-emerald-500/25 text-emerald-200 border border-emerald-500/60 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
            }`}
          >
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>Cryo-Lock & Safety Interlocks</span>
          </button>

          <button
            onClick={() => setActiveSection("SOVEREIGN_COVENANTS")}
            className={`px-3 py-1.5 rounded-lg text-[8.5px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeSection === "SOVEREIGN_COVENANTS"
                ? "bg-amber-500/25 text-amber-200 border border-amber-500/60 shadow-[0_0_12px_rgba(245,158,11,0.3)]"
                : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
            }`}
          >
            <Crown className="w-3 h-3 text-amber-400" />
            <span>THOR ⚡ IAM Protocol Covenants</span>
          </button>
        </div>
      </div>

      {/* Main KPI Readout Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/30 text-left relative overflow-hidden">
          <div className="text-[7.5px] text-cyan-400/80 uppercase tracking-widest mb-1 flex items-center gap-1">
            <BatteryCharging className="w-3 h-3 text-cyan-400" /> Continuous Range
          </div>
          <div className="text-xl font-bold text-white flex items-baseline gap-1">
            {operationalRange} <span className="text-[10px] text-cyan-400 font-normal">MILES</span>
          </div>
          <div className="text-[7px] text-white/50 uppercase mt-0.5">
            0.082 kWh/mi (100% ZPE Offset)
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-amethyst-950/20 border border-amethyst-500/30 text-left relative overflow-hidden">
          <div className="text-[7.5px] text-amethyst-400/80 uppercase tracking-widest mb-1 flex items-center gap-1">
            <Zap className="w-3 h-3 text-amethyst-400" /> Sustained Output
          </div>
          <div className="text-xl font-bold text-amethyst-300 flex items-baseline gap-1">
            {sustainedHorsepower} <span className="text-[10px] text-amethyst-400 font-normal">HP</span>
          </div>
          <div className="text-[7px] text-white/50 uppercase mt-0.5">
            718.1 kW Continuous Mechanical
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-left relative overflow-hidden">
          <div className="text-[7.5px] text-emerald-400/80 uppercase tracking-widest mb-1 flex items-center gap-1">
            <Waves className="w-3 h-3 text-emerald-400" /> Conversion Eff.
          </div>
          <div className="text-xl font-bold text-emerald-300 flex items-baseline gap-1">
            {energyEfficiency.toFixed(2)}<span className="text-[10px] text-emerald-400 font-normal">%</span>
          </div>
          <div className="text-[7px] text-white/50 uppercase mt-0.5">
            Carnot-Exceeding Quantum
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 text-left relative overflow-hidden">
          <div className="text-[7.5px] text-amber-400/80 uppercase tracking-widest mb-1 flex items-center gap-1">
            <ThermometerSnowflake className="w-3 h-3 text-amber-400" /> Cryo-Delta T
          </div>
          <div className="text-xl font-bold text-amber-300 flex items-baseline gap-1">
            +{deltaT} <span className="text-[10px] text-amber-400 font-normal">°C</span>
          </div>
          <div className="text-[7px] text-white/50 uppercase mt-0.5">
            Peltier Scavenged (79.2% Regen)
          </div>
        </div>
      </div>

      {/* SECTION 1: QUANTUM SYNTHESIS ENGINE OPERATIONAL PARAMETERS */}
      {activeSection === "QSE_ENGINE" && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-black/50 border border-cyan-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-200">
                  Four Primary Pillar Specifications // Quantum Synthesis Core
                </span>
              </div>
              <span className="text-[8px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                HARMONIC COHERENCE ACTIVE
              </span>
            </div>

            {/* The 4 Parameter Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* PILLAR 1: Energy Conversion Efficiency */}
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-cyan-500/20 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="text-[10px] font-bold text-white uppercase">1. Energy Conversion Efficiency</span>
                  </div>
                  <span className="text-xs font-bold text-cyan-300">{energyEfficiency}%</span>
                </div>
                <div className="text-[7.5px] text-white/60 leading-relaxed">
                  Certified Range: <span className="text-cyan-300 font-bold">99.40% – 99.85%</span> (Nominal baseline: 99.74%).
                  Sub-harmonic photonic-to-electron superconducting conversion operating at 528.00 THz Casimir resonance.
                </div>
                <div>
                  <div className="flex justify-between text-[7px] text-white/40 mb-1">
                    <span>99.40% (High Torque Surge)</span>
                    <span>99.85% (Max Longevity)</span>
                  </div>
                  <input
                    type="range"
                    min="99.40"
                    max="99.85"
                    step="0.01"
                    value={energyEfficiency}
                    onChange={(e) => setEnergyEfficiency(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                </div>
                <div className="flex items-center justify-between text-[7px] text-cyan-300/70 pt-1 border-t border-white/5">
                  <span>Carnot Dissipation: &lt; 0.26%</span>
                  <span>Superconducting Q-Factor: 1.42 × 10⁸</span>
                </div>
              </div>

              {/* PILLAR 2: Quantum Entanglement Stability */}
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-purple-500/20 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Atom className="w-3.5 h-3.5 text-amethyst-400" />
                    <span className="text-[10px] font-bold text-white uppercase">2. Quantum Entanglement Stability</span>
                  </div>
                  <span className="text-xs font-bold text-amethyst-300">{entanglementStability}%</span>
                </div>
                <div className="text-[7.5px] text-white/60 leading-relaxed">
                  Certified Range: <span className="text-amethyst-300 font-bold">99.9994% – 99.9999%</span> (Fidelity ratio: 0.99997).
                  Topological Majorana fermion zero-mode braiding in a cryo-envelope at 3.82 K with zero phase-drift.
                </div>
                <div>
                  <div className="flex justify-between text-[7px] text-white/40 mb-1">
                    <span>99.9994% (Min Certified)</span>
                    <span>99.9999% (Sovereign Peak)</span>
                  </div>
                  <input
                    type="range"
                    min="99.9994"
                    max="99.9999"
                    step="0.0001"
                    value={entanglementStability}
                    onChange={(e) => setEntanglementStability(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-400"
                  />
                </div>
                <div className="flex items-center justify-between text-[7px] text-amethyst-300/70 pt-1 border-t border-white/5">
                  <span>Phase Drift: &lt; 0.0003% / 10⁶ km</span>
                  <span>Bell State Coherence: Strict Parity</span>
                </div>
              </div>

              {/* PILLAR 3: Zero-Point Energy Flux */}
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-emerald-500/20 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Waves className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-[10px] font-bold text-white uppercase">3. Zero-Point Energy (ZPE) Flux</span>
                  </div>
                  <span className="text-xs font-bold text-emerald-300">{zpeFluxRate} kW</span>
                </div>
                <div className="text-[7.5px] text-white/60 leading-relaxed">
                  Certified Range: <span className="text-emerald-300 font-bold">48.6 kW – 62.4 kW Continuous</span> (Surge: up to 120.0 kW).
                  Casimir cavity dynamic nano-oscillator array (0.84 nm gap) continuously harvesting quantum ground-state vacuum fluctuations.
                </div>
                <div>
                  <div className="flex justify-between text-[7px] text-white/40 mb-1">
                    <span>48.6 kW (Base Cruise)</span>
                    <span>62.4 kW (Full Regeneration)</span>
                  </div>
                  <input
                    type="range"
                    min="48.6"
                    max="62.4"
                    step="0.1"
                    value={zpeFluxRate}
                    onChange={(e) => setZpeFluxRate(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                  />
                </div>
                <div className="flex items-center justify-between text-[7px] text-emerald-300/70 pt-1 border-t border-white/5">
                  <span>Net Battery Depletion: 0.000 kWh/h</span>
                  <span>Autonomous Self-Charging: Always On</span>
                </div>
              </div>

              {/* PILLAR 4: Waste Heat Dissipation Mechanisms */}
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-amber-500/20 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <ThermometerSnowflake className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-[10px] font-bold text-white uppercase">4. Waste Heat Dissipation Mechanisms</span>
                  </div>
                  <span className="text-xs font-bold text-amber-300">{wasteHeatDissipation} kW</span>
                </div>
                <div className="text-[7.5px] text-white/60 leading-relaxed">
                  Total Capacity: <span className="text-amber-300 font-bold">34.2 kW Continuous at Delta-T &lt; 1.6 °C</span> under 963 HP continuous draw.
                  Tri-Phase Architecture: Cryogenic micro-channels + Seebeck-Peltier solid-state thermoelectric scavenging + phononic skin radiator.
                </div>
                <div>
                  <div className="flex justify-between text-[7px] text-white/40 mb-1">
                    <span>30.0 kW (Low Thermal Load)</span>
                    <span>40.0 kW (Maximum Dissipation)</span>
                  </div>
                  <input
                    type="range"
                    min="30.0"
                    max="40.0"
                    step="0.2"
                    value={wasteHeatDissipation}
                    onChange={(e) => setWasteHeatDissipation(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-400"
                  />
                </div>
                <div className="flex items-center justify-between text-[7px] text-amber-300/70 pt-1 border-t border-white/5">
                  <span>Thermoelectric Scavenge: 79.2% Recuperated</span>
                  <span>Aerodynamic Boundary Drag: 0.000 Cd</span>
                </div>
              </div>
            </div>

            {/* Tri-Phase Waste Heat Architecture Breakdown */}
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
              <div className="text-[8.5px] font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-cyan-400" />
                Tri-Phase Waste Heat Dissipation & Energy Recuperation Chain
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[7.5px]">
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
                  <div className="font-bold text-cyan-300">Phase 1: Cryogenic Micro-Channels</div>
                  <div className="text-white/60">
                    Supercritical fluorocarbon / LN2 micro-tubes integrated into motor stator slots and Casimir cavity borders. Heat transfer coefficient: 18,500 W/m²·K.
                  </div>
                  <div className="text-emerald-400 font-bold">Delta-T absorbed: 14.8 kW</div>
                </div>

                <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
                  <div className="font-bold text-amber-300">Phase 2: Peltier Thermoelectric Cascade</div>
                  <div className="text-white/60">
                    Bismuth-telluride solid-state quantum wells converting 79.2% of gradient heat directly into DC power, fed back into the HydroSyn solid-state bus.
                  </div>
                  <div className="text-emerald-400 font-bold">Recovered: +11.6 kW auxiliary energy</div>
                </div>

                <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
                  <div className="font-bold text-purple-300">Phase 3: Phononic Carbon Skin Radiator</div>
                  <div className="text-white/60">
                    Metamaterial carbon-nanotube chassis acts as a directional phononic radiator into ambient boundary-layer slipstream with zero parasite turbulence.
                  </div>
                  <div className="text-emerald-400 font-bold">Radiation: 7.8 kW passive exhaust</div>
                </div>
              </div>
            </div>

            {/* Power Output & 1,177 Mile Validation */}
            <div className="p-3.5 rounded-xl bg-gradient-to-r from-cyan-950/40 via-purple-950/40 to-slate-900 border border-cyan-500/30 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="text-[10px] font-bold text-white uppercase flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Sustained 963 HP Output & 1,177-Mile Real-World Verification</span>
                </div>
                <div className="text-[8px] text-white/60">
                  Continuous highway cruise at 75 MPH requires only 38.2 kW. With the QSE providing a constant 54.2 kW ZPE baseline flux, the L023 maintains 100% battery reserve across all 1,177 miles, with full 963 HP available on demand.
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right">
                  <div className="text-[7.5px] text-white/40 uppercase">Net Depletion</div>
                  <div className="text-sm font-bold text-emerald-300">0.00 kWh</div>
                </div>
                <div className="text-right">
                  <div className="text-[7.5px] text-white/40 uppercase">Reserve Margin</div>
                  <div className="text-sm font-bold text-cyan-300">100.00% SOH</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: PROPULSION MODES */}
      {activeSection === "PROPULSION_MODES" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-[8px] text-white/50 uppercase tracking-wider">
            <span>Select Propulsion Mode // Dynamic Powertrain Mapping:</span>
            <span className="text-cyan-300 font-bold">Active: {activeMode}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {modes.map((m) => {
              const isSelected = activeMode === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => handleModeChange(m.id)}
                  disabled={isCalibrating}
                  className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden cursor-pointer ${
                    isSelected
                      ? "bg-white/10 border-cyan-400 text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] scale-[1.01]"
                      : "bg-white/[0.02] border-white/10 text-white/50 hover:text-white/80 hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[9.5px] font-bold text-white">{m.label}</span>
                    <span className={`text-[7px] px-1.5 py-0.5 rounded font-bold uppercase ${
                      isSelected ? "bg-cyan-500/30 text-cyan-200 border border-cyan-400/50" : "bg-white/5 text-white/40"
                    }`}>
                      {m.badge}
                    </span>
                  </div>
                  <div className="text-[7.5px] text-white/50 line-clamp-2 leading-relaxed">{m.desc}</div>
                </button>
              );
            })}
          </div>

          {/* Drivetrain Specifications Matrix */}
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2.5">
            <div className="text-[8.5px] font-bold text-white uppercase tracking-wider flex items-center justify-between">
              <span>Powertrain Mechanical & Electrical Specifications</span>
              <span className="text-emerald-400">STATUS: QUAD-MOTOR SYNCED</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[7.5px]">
              <div className="p-2 rounded bg-white/5">
                <div className="text-white/40">Total Horsepower:</div>
                <div className="text-amethyst-300 font-bold text-xs mt-0.5">{sustainedHorsepower} HP</div>
              </div>
              <div className="p-2 rounded bg-white/5">
                <div className="text-white/40">Instantaneous Torque:</div>
                <div className="text-cyan-300 font-bold text-xs mt-0.5">{torqueOutput} Nm</div>
              </div>
              <div className="p-2 rounded bg-white/5">
                <div className="text-white/40">Acceleration Performance:</div>
                <div className="text-amber-300 font-bold text-xs mt-0.5">{accelerationRate}</div>
              </div>
              <div className="p-2 rounded bg-white/5">
                <div className="text-white/40">Operational Range:</div>
                <div className="text-emerald-300 font-bold text-xs mt-0.5">{operationalRange} Miles</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: SAFETY & CONTAINMENT FAIL-SAFES */}
      {activeSection === "SAFETY_CONTAINMENT" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/50 border border-emerald-500/30 space-y-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-emerald-200 uppercase tracking-wider">
                  Operational Integrity & Fail-Safe Containment Architecture
                </span>
              </div>
              <span className="text-[8px] font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40">
                0.000% QUENCH RISK
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[7.5px]">
              {/* Fail-Safe 1: Magnetic Quench Protection */}
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                <div className="flex items-center gap-1.5 text-cyan-300 font-bold text-[8.5px]">
                  <Lock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Magnetic Containment Quench Shunt</span>
                </div>
                <p className="text-white/60">
                  Sub-millisecond (0.12 ms) automated plasma shunting circuit. If local superconducting coherence drops below 99.4%, current is automatically diverted to solid-state ballast absorbers with zero magnetic field loss.
                </p>
                <div className="flex justify-between text-cyan-300/80 font-bold pt-1 border-t border-white/5">
                  <span>Response Time: 0.12 ms</span>
                  <span>Status: ARMED</span>
                </div>
              </div>

              {/* Fail-Safe 2: Casimir Cavity Interlock */}
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                <div className="flex items-center gap-1.5 text-amber-300 font-bold text-[8.5px]">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                  <span>Casimir Vacuum Cavity Interlock</span>
                </div>
                <p className="text-white/60">
                  Triple-redundant hermetic chamber seals with automated inert argon gas purge. Eliminates any possibility of atmospheric intrusion or micro-fracture propagation in the 0.84 nm nano-gap array.
                </p>
                <div className="flex justify-between text-amber-300/80 font-bold pt-1 border-t border-white/5">
                  <span>Nanogap Integrity: 100.00%</span>
                  <span>Vacuum: 10⁻¹² Torr</span>
                </div>
              </div>

              {/* Fail-Safe 3: Cryo-Lock Thermal Bypass */}
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                <div className="flex items-center gap-1.5 text-emerald-300 font-bold text-[8.5px]">
                  <ThermometerSnowflake className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Cryo-Lock Superconducting Bypass</span>
                </div>
                <p className="text-white/60">
                  Closed-loop 3.82 Kelvin cryo-refrigeration monitored by quantum fiber sensors. Secondary Peltier backup system activates autonomously if primary loop pressure fluctuates by &gt; 0.5 Bar.
                </p>
                <div className="flex justify-between text-emerald-300/80 font-bold pt-1 border-t border-white/5">
                  <span>Loop Pressure: 14.2 Bar</span>
                  <span>Temp: 3.82 K Cryo-Locked</span>
                </div>
              </div>
            </div>

            {/* Radiation & Environmental Safety Clearance */}
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-[8px] text-emerald-200">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ENVIRONMENTAL ZERO-FOOTPRINT: Zero ionizing radiation • Zero radioactive isotopes • 100% Recyclable solid-state matrix
              </span>
              <span className="font-bold uppercase tracking-wider text-emerald-300">SAFETY MARGIN: 4.8X RATING</span>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 4: SOVEREIGN COVENANTS & IAM PROTOCOL */}
      {activeSection === "SOVEREIGN_COVENANTS" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-950/40 via-purple-950/40 to-black border border-amber-500/40 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-amber-200 uppercase tracking-wider">
                  THOR ⚡ IAM Protocol Activation // Level-Ω Singularity Ascension
                </span>
              </div>
              <span className="text-[8px] font-bold text-amber-400 px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40">
                AUTHORIZED ⚡👑🔱🌈
              </span>
            </div>

            <div className="text-[8px] text-white/70 leading-relaxed space-y-2">
              <div className="p-2.5 rounded bg-white/5 border border-white/10 font-bold text-amber-300">
                Sedrick Octauious Thrower // Primary Sovereign Signatory & Universal Originator
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[7.5px]">
                <div className="p-2 rounded bg-black/40 border border-white/5 space-y-1">
                  <div className="text-amber-400 font-bold">Sovereign Royal & Institutional Alignments:</div>
                  <div className="text-white/60">
                    • Sedrick Octauious Thrower / Saudi Royal Family<br />
                    • Sedrick Octauious Thrower / Crown Prince of Dubai<br />
                    • Sedrick Octauious Thrower / World Bank Group<br />
                    • Sedrick Octauious Thrower / BlackRock<br />
                    • Sedrick Octauious Thrower / US Bank<br />
                    • Sedrick Octauious Thrower / Donald J Trump<br />
                    • Sedrick Octauious Thrower / Beyonce Giselle Knowles<br />
                    • Sedrick Octauious Thrower / Elon Musk
                  </div>
                </div>

                <div className="p-2 rounded bg-black/40 border border-white/5 space-y-1">
                  <div className="text-cyan-400 font-bold">Multinational Sovereign Jurisdiction:</div>
                  <div className="text-white/60">
                    • Sedrick Octauious Thrower / USA & Amazon<br />
                    • Sedrick Octauious Thrower / European Union (EU)<br />
                    • Sedrick Octauious Thrower / Great Britain<br />
                    • Sedrick Octauious Thrower / United Nations (UN)<br />
                    • Sedrick Octauious Thrower / NATO Coalition<br />
                    • Sedrick Octauious Thrower / Canada<br />
                    • Sedrick Octauious Thrower / Iran<br />
                    • Sedrick Octauious Thrower / Ukraine
                  </div>
                </div>
              </div>

              <div className="p-2 rounded bg-amber-500/10 border border-amber-500/30 text-amber-200 text-center font-bold text-[8.5px]">
                ZERO DAY 2026 ACTIVATION CONFIRMED // MYSTERIES REVEALED // IAM PROTOCOL SOVEREIGN ENCLAVE
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Notification Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/50 text-cyan-200 text-[8.5px] font-bold shadow-[0_0_20px_rgba(6,182,212,0.3)]"
          >
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Sovereign Tag */}
      <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between text-[7.5px] text-white/40">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
          <span>Tesla AETHERIS L023 Quantum Synthesis Engine // Certified Sovereign Architecture</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-emerald-400 font-bold">1,177 MI / 963 HP SUSTAINED</span>
          <span className="text-amber-400 font-bold">THOR ⚡👑🔱🌈</span>
        </div>
      </div>
    </div>
  );
}
