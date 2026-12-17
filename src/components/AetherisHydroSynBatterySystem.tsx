/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BatteryCharging,
  Zap,
  ShieldCheck,
  Cpu,
  Satellite,
  Radio,
  Share2,
  RefreshCw,
  Activity,
  Sliders,
  CheckCircle2,
  Lock,
  Layers,
  Sparkles,
  ArrowUpRight,
  ArrowDownLeft,
  Gauge,
  Flame,
  Globe,
  Database,
  ExternalLink,
  ChevronRight,
  Fingerprint,
  TrendingUp,
  AlertTriangle,
  Atom,
  Terminal,
  Thermometer,
  Eye,
  EyeOff,
  X
} from "lucide-react";
import { EnergyFlowGraph } from "./EnergyFlowGraph";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";

interface BatteryCellBlock {
  id: number;
  voltage: number; // in Volts, e.g. 4.18V
  temp: number; // in Celsius
  impedance: number; // in milli-ohms
  loadPct: number;
  status: "OPTIMAL" | "BALANCING" | "ZPE_PULSE" | "HIGH_DRAW";
}

interface BlockchainBlock {
  blockNumber: number;
  timestamp: string;
  hash: string;
  prevHash: string;
  txType: "SOH_ATTESTATION" | "ZPE_INJECTION" | "POWERNET_SAT_EXCHANGE" | "DYNAMIC_LOAD_BALANCING";
  healthScore: string;
  energyFlow: string;
  satelliteRelay: string;
  validator: string;
}

export default function AetherisHydroSynBatterySystem() {
  // Navigation sub-tabs
  const [activeSubTab, setActiveSubTab] = useState<"MATRIX" | "ZPE" | "POWERNET" | "LEDGER" | "DIAGNOSTICS">("MATRIX");
  
  // Battery Core States
  const [batteryMode, setBatteryMode] = useState<"SI_AUTONOMOUS" | "MAX_POWER_2300HP" | "MAX_LONGEVITY_1177MI" | "GRID_SATELLITE_BALANCE">("SI_AUTONOMOUS");
  const [soc, setSoc] = useState<number>(98.4); // State of Charge %
  const [soh, setSoh] = useState<number>(100.0); // State of Health %
  const [rangeMiles, setRangeMiles] = useState<number>(1177); // 1177 mile range
  const [horsePower, setHorsePower] = useState<number>(2300); // 2300 HP
  const [zpeInjectionRate, setZpeInjectionRate] = useState<number>(48.6); // kW continuous self-charging
  const [packTemp, setPackTemp] = useState<number>(29.8); // Celsius
  const [powerDistribution, setPowerDistribution] = useState<{
    propulsion: number;
    zpeRecirculation: number;
    satelliteUplink: number;
    cryoThermal: number;
  }>({
    propulsion: 65,
    zpeRecirculation: 20,
    satelliteUplink: 10,
    cryoThermal: 5
  });

  // Blockchain Ledger State
  const [ledgerBlocks, setLedgerBlocks] = useState<BlockchainBlock[]>([
    {
      blockNumber: 477218,
      timestamp: "12:14:02.042 UTC",
      hash: "0x777a...9b42e8c1",
      prevHash: "0x31a4...ef8120b4",
      txType: "ZPE_INJECTION",
      healthScore: "100.000% SOH",
      energyFlow: "+48.6 kW Vacuum Flux",
      satelliteRelay: "THOR Bifrost S-01 (LEO)",
      validator: "Omega Level 0 Node // Sedrick O. Thrower"
    },
    {
      blockNumber: 477217,
      timestamp: "12:13:58.119 UTC",
      hash: "0x31a4...ef8120b4",
      prevHash: "0x98d2...a410cd02",
      txType: "POWERNET_SAT_EXCHANGE",
      healthScore: "99.999% Harmonic",
      energyFlow: "-12.4 kW Sat Mesh Inflow",
      satelliteRelay: "Colossus Starlink-44 (MEO)",
      validator: "Aetheris Autonomous SI Swarm"
    },
    {
      blockNumber: 477216,
      timestamp: "12:13:52.880 UTC",
      hash: "0x98d2...a410cd02",
      prevHash: "0x54e7...bb22019a",
      txType: "SOH_ATTESTATION",
      healthScore: "100.000% Pristine",
      energyFlow: "0.012 mΩ Impedance",
      satelliteRelay: "Global L023 Fleet Mesh",
      validator: "Tesla Colossus Cryptographic Engine"
    }
  ]);

  const [isMining, setIsMining] = useState<boolean>(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  // Simulated System Load & Dynamic Thermal Heatmap State
  const [systemLoad, setSystemLoad] = useState<number>(76); // Simulated system load percentage (0 - 100%)
  const [autoLoadFlux, setAutoLoadFlux] = useState<boolean>(true); // Autonomous telemetry micro-fluctuations
  const [showThermalOverlay, setShowThermalOverlay] = useState<boolean>(true); // Visual heatmap overlay toggle

  // Deep Diagnostics State
  const [isDiagnosticsOpen, setIsDiagnosticsOpen] = useState<boolean>(false);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<number>(0);
  const [diagnosticLogs, setDiagnosticLogs] = useState<string[]>([]);

  // Generate 77 Interlock Cell Blocks
  const [cells, setCells] = useState<BatteryCellBlock[]>(() => {
    return Array.from({ length: 77 }, (_, i) => ({
      id: i + 1,
      voltage: 4.16 + (Math.sin(i) * 0.03),
      temp: 28.5 + (Math.cos(i) * 2.2),
      impedance: 0.011 + (i % 5) * 0.001,
      loadPct: 78 + (i % 18),
      status: i % 11 === 0 ? "ZPE_PULSE" : i % 7 === 0 ? "BALANCING" : "OPTIMAL"
    }));
  });

  // Dynamic Subtle CSS Radial Gradient Generator based on simulated system load percentage
  const getThermalRadialGradient = (load: number, opacityMultiplier = 1) => {
    const clamped = Math.min(Math.max(load, 0), 100);
    const ratio = clamped / 100; // 0 to 1

    // Thermal color spectrum:
    // Low load (0 - 40%): cool cyan/teal core -> emerald
    // Mid load (41% - 75%): warm golden amber -> vivid orange
    // High load (76% - 100%): intense crimson/ruby red -> plasma purple
    let r: number, g: number, b: number;
    let rEdge: number, gEdge: number, bEdge: number;

    if (ratio < 0.40) {
      const f = ratio / 0.40;
      r = Math.round(6 + (20 - 6) * f);
      g = Math.round(182 + (210 - 182) * f);
      b = Math.round(212 - (212 - 140) * f);
      rEdge = 16;
      gEdge = 185;
      bEdge = 129;
    } else if (ratio < 0.75) {
      const f = (ratio - 0.40) / 0.35;
      r = Math.round(20 + (245 - 20) * f);
      g = Math.round(210 - (210 - 140) * f);
      b = Math.round(140 - (140 - 20) * f);
      rEdge = 249;
      gEdge = 115;
      bEdge = 22;
    } else {
      const f = (ratio - 0.75) / 0.25;
      r = Math.round(245 + (255 - 245) * f);
      g = Math.round(140 - (140 - 45) * f);
      b = Math.round(20 + (60 - 20) * f);
      rEdge = 225;
      gEdge = 29;
      bEdge = 72;
    }

    // Subtle opacity: 0.08 at low load up to ~0.38 at peak load
    const coreAlpha = (Math.max(0.06, (0.08 + ratio * 0.30) * opacityMultiplier)).toFixed(3);
    const midAlpha = (Math.max(0.03, (0.04 + ratio * 0.18) * opacityMultiplier)).toFixed(3);
    const edgeAlpha = (Math.max(0.01, (0.01 + ratio * 0.08) * opacityMultiplier)).toFixed(3);

    const innerRadius = Math.round(20 + ratio * 20);
    const midRadius = Math.round(48 + ratio * 22);
    const outerRadius = Math.round(75 + ratio * 20);

    return {
      background: `radial-gradient(ellipse ${outerRadius}% ${midRadius}% at 50% 45%, rgba(${r}, ${g}, ${b}, ${coreAlpha}) 0%, rgba(${r}, ${Math.max(0, g - 25)}, ${b}, ${midAlpha}) ${innerRadius}%, rgba(${rEdge}, ${gEdge}, ${bEdge}, ${edgeAlpha}) ${midRadius}%, transparent ${outerRadius}%)`,
      transition: "background 0.7s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.7s ease"
    };
  };

  // Live dynamic self-charging production telemetry interval
  useEffect(() => {
    const timer = setInterval(() => {
      setSoc((prev) => {
        if (prev >= 99.9) return 98.2;
        return Number((prev + 0.02).toFixed(2));
      });
      // micro-fluctuate ZPE rate
      setZpeInjectionRate((prev) => Number((48 + Math.random() * 4).toFixed(1)));

      // micro-fluctuate system load if autonomous flux is enabled
      if (autoLoadFlux) {
        setSystemLoad((prev) => {
          let baseTarget = 68;
          if (batteryMode === "MAX_POWER_2300HP") baseTarget = 93;
          else if (batteryMode === "MAX_LONGEVITY_1177MI") baseTarget = 38;
          else if (batteryMode === "GRID_SATELLITE_BALANCE") baseTarget = 72;
          const jitter = (Math.random() - 0.5) * 2.5;
          const next = Number(Math.min(99, Math.max(15, prev + (baseTarget - prev) * 0.15 + jitter)).toFixed(1));
          setPackTemp(Number((24.0 + next * 0.11).toFixed(1)));
          return next;
        });
      }
    }, 2500);

    return () => clearInterval(timer);
  }, [autoLoadFlux, batteryMode]);

  // Handle Mode Selection
  const handleModeChange = (mode: typeof batteryMode) => {
    setBatteryMode(mode);
    if (mode === "MAX_POWER_2300HP") {
      setHorsePower(2300);
      setRangeMiles(1120);
      setPowerDistribution({ propulsion: 80, zpeRecirculation: 12, satelliteUplink: 5, cryoThermal: 3 });
      setSystemLoad(94);
      setPackTemp(34.2);
      triggerNotification("Engaged 2,300 HP Maximum Quad-Quark Plasma Induction Discharge // System Load 94%");
    } else if (mode === "MAX_LONGEVITY_1177MI") {
      setHorsePower(1450);
      setRangeMiles(1245);
      setPowerDistribution({ propulsion: 50, zpeRecirculation: 35, satelliteUplink: 10, cryoThermal: 5 });
      setSystemLoad(38);
      setPackTemp(27.8);
      triggerNotification("HydroSyn77 Longevity Lock Active: Range Extended to 1,245+ Miles // Cryo Load 38%");
    } else if (mode === "GRID_SATELLITE_BALANCE") {
      setHorsePower(1800);
      setRangeMiles(1177);
      setPowerDistribution({ propulsion: 55, zpeRecirculation: 15, satelliteUplink: 25, cryoThermal: 5 });
      setSystemLoad(72);
      setPackTemp(31.5);
      triggerNotification("Power-Net Global Satellite Load Balancing Matrix Synchronized // Grid Load 72%");
    } else {
      setHorsePower(2300);
      setRangeMiles(1177);
      setPowerDistribution({ propulsion: 65, zpeRecirculation: 20, satelliteUplink: 10, cryoThermal: 5 });
      setSystemLoad(68);
      setPackTemp(29.8);
      triggerNotification("Aetheris SI Autonomous Core: Self-Balancing Active // System Load 68%");
    }
  };

  // Initiate Deep Hardware Diagnostics scan and terminal logs
  const initiateDeepDiagnostics = () => {
    setIsDiagnosticsOpen(true);
    setIsScanning(true);
    setScanProgress(0);
    setDiagnosticLogs([
      `[00:00.01] >> INITIALIZING AETHERIS HYDROSYN77 HARDWARE DIAGNOSTICS BUS...`,
      `[00:00.12] >> AUTHENTICATED: Allodial Root Authority // Sedrick Octauious Thrower`,
      `[00:00.25] >> WISPRFLOW SENSOR BUS ONLINE @ 777 THz • System Load: ${systemLoad}% • Pack Temp: ${packTemp}°C`,
      `[00:00.40] >> RUNNING CELL INTERLOCK INTEGRITY & VACUUM FLUX SPECTROMETRY...`
    ]);

    const stages = [
      {
        pct: 22,
        delay: 500,
        log: `[00:00.75] [STAGE 1/5] Cryo-Sub-Module Architecture: 77/77 Graphene Modules Active • Impedance: 0.0114 mΩ (PRISTINE)`
      },
      {
        pct: 48,
        delay: 1050,
        log: `[00:01.25] [STAGE 2/5] Casimir Zero-Point Cavity: Resonating @ 528.000 Hz Harmonic Lock • Injection Rate: +${zpeInjectionRate} kW`
      },
      {
        pct: 72,
        delay: 1650,
        log: `[00:01.80] [STAGE 3/5] Thermal Heatmap Gradient: Radial Dispersion Nominal • Load ${systemLoad}% Intensity Validated • Delta +${(systemLoad * 0.14).toFixed(1)}°C`
      },
      {
        pct: 90,
        delay: 2200,
        log: `[00:02.35] [STAGE 4/5] Orbital Satellite Power-Net Mesh: THOR Bifrost & Colossus Sat Relays Sync: 0.02ms Latency (UNANIMOUS)`
      },
      {
        pct: 100,
        delay: 2750,
        log: `[00:02.85] [STAGE 5/5] Cryptographic Attestation: SHA-256 Block #${ledgerBlocks[0].blockNumber} Verified • 100.000% SOH Pristine`
      }
    ];

    stages.forEach(({ pct, delay, log }) => {
      setTimeout(() => {
        setScanProgress(pct);
        setDiagnosticLogs((prev) => [...prev, log]);
        if (pct === 100) {
          setIsScanning(false);
          triggerNotification(`Deep Diagnostics Scan Complete: 77 Interlock Cells 100% SOH • Thermal Heatmap Nominal`);
        }
      }, delay);
    });
  };

  const triggerNotification = (msg: string) => {
    setActionMessage(msg);
    setTimeout(() => setActionMessage(null), 3800);
  };

  // Mine a verifiable battery block on-chain
  const mineBatteryBlock = () => {
    setIsMining(true);
    setTimeout(() => {
      const newBlockNumber = ledgerBlocks[0].blockNumber + 1;
      const hexRandom = Math.random().toString(16).substring(2, 10);
      const newBlock: BlockchainBlock = {
        blockNumber: newBlockNumber,
        timestamp: new Date().toISOString().substring(11, 23) + " UTC",
        hash: `0x777${hexRandom}c0re`,
        prevHash: ledgerBlocks[0].hash,
        txType: "SOH_ATTESTATION",
        healthScore: "100.000% SOH Pristine",
        energyFlow: `+${zpeInjectionRate} kW ZPE Injection`,
        satelliteRelay: "THOR Bifrost Constellation (777 THz)",
        validator: "Sedrick Octauious Thrower // Allodial Key 0x0"
      };

      setLedgerBlocks((prev) => [newBlock, ...prev.slice(0, 7)]);
      setIsMining(false);
      triggerNotification(`New Block #${newBlockNumber} committed to Sovereign Ledger (SHA-256 Verified)`);
    }, 650);
  };

  const chartData = cells.slice(0, 25).map((cell) => ({
    name: `M-${cell.id}`,
    health: Number(((cell.voltage / 4.19) * 100).toFixed(1)),
    temp: Number(cell.temp.toFixed(1)),
    cycles: 1420 + (cell.id * 3) + (cell.id % 2 === 0 ? 12 : -5)
  }));

  return (
    <div className="space-y-4 relative" id="aetheris-hydrosyn77-system">
      {/* Ambient Visual Thermal Heatmap Overlay based on simulated System Load */}
      {showThermalOverlay && (
        <div
          className="absolute inset-0 pointer-events-none rounded-2xl z-0 transition-all duration-700"
          style={getThermalRadialGradient(systemLoad, 0.45)}
        />
      )}

      {/* Header Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-cyan-950/30 to-purple-950/40 border border-emerald-500/30 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-44 h-44 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 text-black font-bold shadow-[0_0_20px_rgba(16,185,129,0.5)] relative overflow-hidden">
              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                  filter: [
                    "drop-shadow(0 0 2px rgba(16,185,129,0.5))",
                    "drop-shadow(0 0 8px rgba(6,182,212,0.9))",
                    "drop-shadow(0 0 2px rgba(16,185,129,0.5))"
                  ]
                }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <BatteryCharging className="w-6 h-6 animate-[pulse_2s_ease-in-out_infinite]" />
              </motion.div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold tracking-[0.25em] text-emerald-300 uppercase">
                  AETHERIS HYDROSYN77 INTERLOCK CELL BLOCK BATTERY
                </span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[8px] font-mono font-bold border border-emerald-500/40 flex items-center gap-1">
                  <motion.span
                    animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    className="inline-flex"
                  >
                    <Zap className="w-2.5 h-2.5 text-emerald-400" />
                  </motion.span>
                  <span>SI AUTONOMOUS</span>
                </span>
              </div>
              <div className="text-[9px] font-mono text-white/70 uppercase tracking-widest mt-0.5">
                1,177 MILE RANGE • 2,300 HP QUAD-QUARK MOTORS • ZERO-POINT CONTINUOUS REGEN • BLOCKCHAIN SECURED
              </div>
              <div className="text-[7.5px] font-mono text-emerald-400/80 uppercase tracking-widest mt-1 flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1"><ShieldCheck className="w-2.5 h-2.5" /> THROWER AEROMOTIVE PBC</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Cpu className="w-2.5 h-2.5" /> WISPRFLOW TELEMETRY</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Database className="w-2.5 h-2.5" /> GITLAB & GITHUB SYNCED</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Deep Diagnostics Button */}
            <button
              onClick={initiateDeepDiagnostics}
              disabled={isScanning}
              className="px-3 py-1.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/50 text-blue-200 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 shadow-[0_0_12px_rgba(59,130,246,0.3)]"
              title="Run full hardware scan across 77 interlock cells and ZPE induction cavity"
            >
              <Terminal className={`w-3.5 h-3.5 ${isScanning ? "animate-spin text-cyan-300" : "text-blue-400"}`} />
              <span>{isScanning ? "Scanning Hardware..." : "Initiate Deep Diagnostics"}</span>
            </button>

            {/* Thermal Heatmap Quick Toggle Button */}
            <button
              onClick={() => setShowThermalOverlay((prev) => !prev)}
              className={`px-2.5 py-1.5 rounded-xl border text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                showThermalOverlay
                  ? "bg-amber-500/20 border-amber-500/50 text-amber-200 shadow-[0_0_10px_rgba(245,158,11,0.25)]"
                  : "bg-white/5 border-white/10 text-white/50 hover:text-white"
              }`}
              title="Toggle Dynamic Thermal Heatmap Overlay"
            >
              {showThermalOverlay ? <Eye className="w-3.5 h-3.5 text-amber-400" /> : <EyeOff className="w-3.5 h-3.5 text-white/40" />}
              <span className="hidden sm:inline">Thermal Heatmap: {showThermalOverlay ? "ON" : "OFF"}</span>
            </button>

            <button
              onClick={mineBatteryBlock}
              disabled={isMining}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-200 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
            >
              <ShieldCheck className={`w-3.5 h-3.5 ${isMining ? "animate-spin text-cyan-300" : "text-emerald-400"}`} />
              <span>{isMining ? "Minting Proof..." : "Commit On-Chain SOH"}</span>
            </button>
            <div className="px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-right">
              <div className="text-[7.5px] font-mono text-white/40 uppercase tracking-wider flex items-center justify-end gap-1">
                <motion.span
                  animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-flex"
                >
                  <Zap className="w-2.5 h-2.5 text-emerald-400" />
                </motion.span>
                <span>Zero-Point Flow</span>
              </div>
              <motion.div 
                key={zpeInjectionRate}
                animate={{ scale: [1, 1.05, 1], textShadow: ["0 0 0px transparent", "0 0 10px rgba(16,185,129,0.8)", "0 0 0px transparent"] }}
                transition={{ duration: 0.5 }}
                className="text-xs font-mono font-bold text-emerald-300 flex items-center justify-end gap-1.5"
              >
                <motion.span
                  animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.9)]"
                />
                <span>+{zpeInjectionRate} kW</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Main KPI Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/50 border border-emerald-500/30 space-y-1 relative overflow-hidden">
          <div className="flex items-center justify-between text-[8px] font-mono text-white/40 uppercase relative z-10">
            <span className="flex items-center gap-1.5">
              <motion.span
                animate={{ scale: [1, 1.18, 1], opacity: [0.75, 1, 0.75] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex"
              >
                <Zap className="w-3 h-3 text-emerald-400 drop-shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
              </motion.span>
              <span>HydroSyn77 Range</span>
            </span>
            <span className="text-emerald-400 font-bold">100% SOH</span>
          </div>
          <motion.div 
            key={rangeMiles}
            animate={{ scale: [1, 1.05, 1], textShadow: ["0 0 0px transparent", "0 0 10px rgba(16,185,129,0.8)", "0 0 0px transparent"] }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-mono font-bold text-white flex items-baseline gap-1 relative z-10"
          >
            {rangeMiles} <span className="text-xs text-emerald-400 font-normal">MI</span>
          </motion.div>
          <div className="text-[8px] font-mono text-emerald-300/80 relative z-10">Continuous Self-Charging Active</div>
          <motion.div key={`bg-range-${rangeMiles}`} animate={{ opacity: [0, 0.15, 0] }} transition={{ duration: 0.8 }} className="absolute inset-0 bg-emerald-500/20 pointer-events-none" />
        </div>

        <div className="p-3 rounded-xl bg-black/50 border border-purple-500/30 space-y-1 relative overflow-hidden">
          <div className="flex items-center justify-between text-[8px] font-mono text-white/40 uppercase relative z-10">
            <span className="flex items-center gap-1.5">
              <motion.span
                animate={{ scale: [1, 1.18, 1], opacity: [0.75, 1, 0.75] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                className="inline-flex"
              >
                <Flame className="w-3 h-3 text-purple-400 drop-shadow-[0_0_6px_rgba(168,85,247,0.8)]" />
              </motion.span>
              <span>Quark Drive Output</span>
            </span>
            <span className="text-purple-400 font-bold">QUAD-PLASMA</span>
          </div>
          <motion.div 
            key={horsePower}
            animate={{ scale: [1, 1.05, 1], textShadow: ["0 0 0px transparent", "0 0 10px rgba(168,85,247,0.8)", "0 0 0px transparent"] }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-mono font-bold text-purple-300 flex items-baseline gap-1 relative z-10"
          >
            {horsePower} <span className="text-xs text-purple-400 font-normal">HP</span>
          </motion.div>
          <div className="text-[8px] font-mono text-white/60 relative z-10">Plasma Induction Peak Torque</div>
          <motion.div key={`bg-hp-${horsePower}`} animate={{ opacity: [0, 0.15, 0] }} transition={{ duration: 0.8 }} className="absolute inset-0 bg-purple-500/20 pointer-events-none" />
        </div>

        <div className="p-3 rounded-xl bg-black/50 border border-cyan-500/30 space-y-1 relative overflow-hidden">
          <div className="flex items-center justify-between text-[8px] font-mono text-white/40 uppercase relative z-10">
            <span className="flex items-center gap-1.5">
              <motion.span
                animate={{ scale: [1, 1.18, 1], opacity: [0.75, 1, 0.75] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="inline-flex"
              >
                <BatteryCharging className="w-3 h-3 text-cyan-400 drop-shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
              </motion.span>
              <span>State of Charge (SOC)</span>
            </span>
            <span className="text-cyan-400 font-bold">ZERO DECAY</span>
          </div>
          <motion.div 
            key={soc}
            animate={{ scale: [1, 1.05, 1], textShadow: ["0 0 0px transparent", "0 0 10px rgba(6,182,212,0.8)", "0 0 0px transparent"] }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-mono font-bold text-cyan-300 flex items-baseline gap-1 relative z-10"
          >
            {soc}% <span className="text-xs text-white/40 font-normal">Auto-Refill</span>
          </motion.div>
          <div className="text-[8px] font-mono text-cyan-200/60 relative z-10">ZPE Vacuum Flux Coupled</div>
          <motion.div key={`bg-soc-${soc}`} animate={{ opacity: [0, 0.2, 0] }} transition={{ duration: 1 }} className="absolute inset-0 bg-cyan-500/20 pointer-events-none" />
        </div>

        <div className="p-3 rounded-xl bg-black/50 border border-amber-500/30 space-y-1 relative overflow-hidden">
          <div className="flex items-center justify-between text-[8px] font-mono text-white/40 uppercase relative z-10">
            <span className="flex items-center gap-1.5">
              <motion.span
                animate={{ scale: [1, 1.18, 1], opacity: [0.75, 1, 0.75] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                className="inline-flex"
              >
                <Activity className="w-3 h-3 text-amber-400 drop-shadow-[0_0_6px_rgba(245,158,11,0.8)]" />
              </motion.span>
              <span>Power-Net Grid Balance</span>
            </span>
            <span className="text-amber-400 font-bold">ORBITAL MESH</span>
          </div>
          <div className="text-2xl font-mono font-bold text-amber-300 flex items-baseline gap-1 relative z-10">
            60.000 <span className="text-xs text-amber-400 font-normal">Hz</span>
          </div>
          <div className="text-[8px] font-mono text-amber-200/70 relative z-10">Global Satellite Micro-Grid</div>
        </div>
      </div>

      {/* Energy Flow Visualization */}
      <EnergyFlowGraph soc={soc} zpeRate={zpeInjectionRate} mode={batteryMode} />

      {/* Mode Selectors */}
      <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-2">
        <div className="flex items-center justify-between text-[8.5px] font-mono text-white/50 uppercase">
          <span>Aetheris HydroSyn77 Operating Profile</span>
          <span className="text-emerald-400 font-bold">Mode: {batteryMode}</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <button
            onClick={() => handleModeChange("SI_AUTONOMOUS")}
            className={`p-2 rounded-lg text-left font-mono border transition-all cursor-pointer ${
              batteryMode === "SI_AUTONOMOUS"
                ? "bg-emerald-500/20 border-emerald-400 text-white shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                : "bg-white/5 border-white/5 text-white/60 hover:text-white"
            }`}
          >
            <div className="text-[9px] font-bold uppercase flex items-center justify-between">
              <span>SI Autonomous</span>
              <span className="text-[7px] text-emerald-400 font-bold">AUTO</span>
            </div>
            <div className="text-[7.5px] text-white/40 mt-0.5">Self-healing & continuous balance</div>
          </button>

          <button
            onClick={() => handleModeChange("MAX_POWER_2300HP")}
            className={`p-2 rounded-lg text-left font-mono border transition-all cursor-pointer ${
              batteryMode === "MAX_POWER_2300HP"
                ? "bg-purple-500/20 border-purple-400 text-white shadow-[0_0_12px_rgba(168,85,247,0.3)]"
                : "bg-white/5 border-white/5 text-white/60 hover:text-white"
            }`}
          >
            <div className="text-[9px] font-bold uppercase flex items-center justify-between">
              <span>Max Power 2,300 HP</span>
              <span className="text-[7px] text-purple-400 font-bold">WARP</span>
            </div>
            <div className="text-[7.5px] text-white/40 mt-0.5">Maximum power flow discharge</div>
          </button>

          <button
            onClick={() => handleModeChange("MAX_LONGEVITY_1177MI")}
            className={`p-2 rounded-lg text-left font-mono border transition-all cursor-pointer ${
              batteryMode === "MAX_LONGEVITY_1177MI"
                ? "bg-cyan-500/20 border-cyan-400 text-white shadow-[0_0_12px_rgba(6,182,212,0.3)]"
                : "bg-white/5 border-white/5 text-white/60 hover:text-white"
            }`}
          >
            <div className="text-[9px] font-bold uppercase flex items-center justify-between">
              <span>Max Longevity</span>
              <span className="text-[7px] text-cyan-400 font-bold">1,177+ MI</span>
            </div>
            <div className="text-[7.5px] text-white/40 mt-0.5">Zero cell wear & high impedance lock</div>
          </button>

          <button
            onClick={() => handleModeChange("GRID_SATELLITE_BALANCE")}
            className={`p-2 rounded-lg text-left font-mono border transition-all cursor-pointer ${
              batteryMode === "GRID_SATELLITE_BALANCE"
                ? "bg-amber-500/20 border-amber-400 text-white shadow-[0_0_12px_rgba(245,158,11,0.3)]"
                : "bg-white/5 border-white/5 text-white/60 hover:text-white"
            }`}
          >
            <div className="text-[9px] font-bold uppercase flex items-center justify-between">
              <span>Power-Net Grid</span>
              <span className="text-[7px] text-amber-400 font-bold">V2G SAT</span>
            </div>
            <div className="text-[7.5px] text-white/40 mt-0.5">Orbital satellite constellation load</div>
          </button>
        </div>
      </div>

      {/* Sub-tabs Navigation */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        <button
          onClick={() => setActiveSubTab("MATRIX")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === "MATRIX"
              ? "bg-emerald-500/25 text-emerald-200 border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>77 Interlock Cell Matrix</span>
        </button>

        <button
          onClick={() => setActiveSubTab("ZPE")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === "ZPE"
              ? "bg-purple-500/25 text-purple-200 border border-purple-500/50 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Cpu className="w-3.5 h-3.5" />
          <span>Zero-Point Energy Module (ZPE)</span>
        </button>

        <button
          onClick={() => setActiveSubTab("POWERNET")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === "POWERNET"
              ? "bg-amber-500/25 text-amber-200 border border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Satellite className="w-3.5 h-3.5" />
          <span>Power-Net Satellite Constellation</span>
        </button>

        <button
          onClick={() => setActiveSubTab("LEDGER")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === "LEDGER"
              ? "bg-cyan-500/25 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Blockchain SOH & Energy Ledger</span>
        </button>

        <button
          onClick={() => setActiveSubTab("DIAGNOSTICS")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === "DIAGNOSTICS"
              ? "bg-blue-500/25 text-blue-200 border border-blue-500/50 shadow-[0_0_12px_rgba(59,130,246,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          <span>Cell Diagnostics & AI Integrations</span>
        </button>
      </div>

      {/* Notifications */}
      <AnimatePresence>
        {actionMessage && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[9px] font-mono font-bold"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>{actionMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SUB-TAB 1: 77 INTERLOCK CELL MATRIX */}
      {activeSubTab === "MATRIX" && (
        <div className="space-y-3 font-mono">
          <div className="p-3.5 rounded-xl bg-black/60 border border-white/10 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
              <div>
                <span className="text-xs font-bold text-white uppercase">
                  77 Interlock Cryo-Sub-Module Architecture
                </span>
                <div className="text-[8px] text-white/40">
                  Micro-Porous Graphene Cells • Non-Euclidean Electrolyte Flow • Dynamic Balancing
                </div>
              </div>
              <div className="flex items-center gap-3 text-[8px]">
                <span className="flex items-center gap-1 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /> Optimal (71)
                </span>
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <motion.span
                    animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                    className="inline-flex"
                  >
                    <Zap className="w-2.5 h-2.5 text-cyan-300 drop-shadow-[0_0_5px_rgba(6,182,212,0.9)]" />
                  </motion.span>
                  <span>ZPE Pulse (4)</span>
                </span>
                <span className="flex items-center gap-1 text-amber-400">
                  <span className="w-2 h-2 rounded-full bg-amber-400" /> Balancing (2)
                </span>
              </div>
            </div>

            {/* Dynamic Thermal Heatmap & Simulated System Load Control Bar */}
            <div className="p-3 rounded-xl bg-gradient-to-r from-black/80 via-black/60 to-black/80 border border-amber-500/30 space-y-2.5 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    <Thermometer className="w-4 h-4 animate-pulse text-amber-400" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-white uppercase flex items-center gap-2">
                      <span>Thermal Heatmap Overlay & System Load Telemetry</span>
                      <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[7.5px] border border-amber-500/40">
                        CSS RADIAL GRADIENT
                      </span>
                    </div>
                    <div className="text-[7.5px] text-white/50">
                      Dynamic Intensity Modulation • Sub-Ohm Non-Euclidean Thermal Dissipation • 77 Cell Gradient
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[8px]">
                  <div className="px-2 py-1 rounded-md bg-white/5 border border-white/10 flex items-center gap-1.5">
                    <span className="text-white/40">Load:</span>
                    <span className="font-bold text-white font-mono">{systemLoad}%</span>
                  </div>
                  <div className="px-2 py-1 rounded-md bg-white/5 border border-white/10 flex items-center gap-1.5">
                    <span className="text-white/40">Intensity:</span>
                    <span className={`font-bold font-mono ${systemLoad > 75 ? "text-rose-400" : systemLoad > 45 ? "text-amber-400" : "text-emerald-400"}`}>
                      {(systemLoad / 100).toFixed(2)}x
                    </span>
                  </div>
                  <div className="px-2 py-1 rounded-md bg-white/5 border border-white/10 flex items-center gap-1.5">
                    <span className="text-white/40">Core Temp:</span>
                    <span className="font-bold text-cyan-300 font-mono">{(24.0 + systemLoad * 0.11).toFixed(1)}°C</span>
                  </div>
                </div>
              </div>

              {/* Slider and Quick Preset Buttons */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center pt-1 border-t border-white/10">
                <div className="md:col-span-6 space-y-1">
                  <div className="flex justify-between text-[7.5px] text-white/60">
                    <span>Simulated System Load Flux:</span>
                    <span className="font-mono text-amber-300 font-bold">{systemLoad}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="10"
                      max="100"
                      step="1"
                      value={systemLoad}
                      onChange={(e) => {
                        setAutoLoadFlux(false);
                        const val = Number(e.target.value);
                        setSystemLoad(val);
                        setPackTemp(Number((24.0 + val * 0.11).toFixed(1)));
                      }}
                      className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-400"
                    />
                  </div>
                </div>

                <div className="md:col-span-6 flex flex-wrap items-center gap-1.5 justify-start md:justify-end">
                  <span className="text-[7.5px] text-white/40 uppercase mr-1">Presets:</span>
                  <button
                    onClick={() => {
                      setAutoLoadFlux(false);
                      setSystemLoad(22);
                      setPackTemp(26.4);
                    }}
                    className={`px-2 py-1 rounded text-[7.5px] font-mono border transition-all cursor-pointer ${
                      systemLoad <= 30
                        ? "bg-cyan-500/25 border-cyan-400 text-cyan-200"
                        : "bg-white/5 border-white/10 text-white/50 hover:text-white"
                    }`}
                  >
                    22% Cryo Idle
                  </button>
                  <button
                    onClick={() => {
                      setAutoLoadFlux(false);
                      setSystemLoad(55);
                      setPackTemp(30.1);
                    }}
                    className={`px-2 py-1 rounded text-[7.5px] font-mono border transition-all cursor-pointer ${
                      systemLoad > 30 && systemLoad <= 65
                        ? "bg-emerald-500/25 border-emerald-400 text-emerald-200"
                        : "bg-white/5 border-white/10 text-white/50 hover:text-white"
                    }`}
                  >
                    55% Nominal
                  </button>
                  <button
                    onClick={() => {
                      setAutoLoadFlux(false);
                      setSystemLoad(78);
                      setPackTemp(32.6);
                    }}
                    className={`px-2 py-1 rounded text-[7.5px] font-mono border transition-all cursor-pointer ${
                      systemLoad > 65 && systemLoad <= 85
                        ? "bg-amber-500/25 border-amber-400 text-amber-200"
                        : "bg-white/5 border-white/10 text-white/50 hover:text-white"
                    }`}
                  >
                    78% Heavy
                  </button>
                  <button
                    onClick={() => {
                      setAutoLoadFlux(false);
                      setSystemLoad(98);
                      setPackTemp(34.8);
                    }}
                    className={`px-2 py-1 rounded text-[7.5px] font-mono border transition-all cursor-pointer ${
                      systemLoad > 85
                        ? "bg-rose-500/25 border-rose-400 text-rose-200 shadow-[0_0_8px_rgba(244,63,94,0.4)]"
                        : "bg-white/5 border-white/10 text-white/50 hover:text-white"
                    }`}
                  >
                    98% Warp 2300HP
                  </button>
                  <button
                    onClick={() => setAutoLoadFlux((prev) => !prev)}
                    className={`px-2 py-1 rounded text-[7.5px] font-mono border transition-all cursor-pointer ${
                      autoLoadFlux
                        ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                        : "bg-white/5 border-white/10 text-white/40"
                    }`}
                  >
                    Auto-Flux: {autoLoadFlux ? "ON" : "OFF"}
                  </button>
                </div>
              </div>

              {/* Dynamic Gradient Bar Preview */}
              <div className="pt-1">
                <div className="h-1 rounded-full w-full bg-gradient-to-r from-cyan-400 via-amber-400 to-rose-500 relative">
                  <div
                    className="absolute -top-1 w-3 h-3 -ml-1.5 rounded-full bg-white border-2 border-black shadow-[0_0_8px_rgba(255,255,255,0.9)] transition-all duration-300 pointer-events-none"
                    style={{ left: `${systemLoad}%` }}
                  />
                </div>
                <div className="flex justify-between text-[6.5px] text-white/30 uppercase mt-1">
                  <span>Cryo Supercooled (0-40%)</span>
                  <span>Harmonic Nominal (41-75%)</span>
                  <span>Thermal Hotspot (76-100%)</span>
                </div>
              </div>
            </div>

            {/* 77-Cell Visual Micro-Grid with Subtle CSS Radial Gradient Overlay */}
            <div className="relative rounded-xl bg-black/70 border border-white/5 p-2 overflow-hidden">
              {/* Dynamic subtle CSS radial gradient thermal heatmap overlay */}
              {showThermalOverlay && (
                <div
                  className="absolute inset-0 pointer-events-none rounded-xl z-10 transition-all duration-700"
                  style={getThermalRadialGradient(systemLoad, 1.25)}
                />
              )}

              <div className="grid grid-cols-7 sm:grid-cols-11 gap-1.5 relative z-0">
                {cells.map((cell) => {
                  const isCenterHotspot = cell.id >= 32 && cell.id <= 46;
                  const dynamicCellTemp = Number((24.0 + (systemLoad * 0.11) + (isCenterHotspot ? (systemLoad * 0.05) : 0) + (cell.id % 4) * 0.3).toFixed(1));
                  const dynamicCellLoad = Math.min(99, Math.round(cell.loadPct * (systemLoad / 76) * (isCenterHotspot ? 1.15 : 0.95)));

                  let cellColor = "bg-emerald-500/20 border-emerald-500/40 text-emerald-300";
                  if (systemLoad > 78 && isCenterHotspot) {
                    cellColor = "bg-rose-500/30 border-rose-400 text-rose-200 shadow-[0_0_8px_rgba(244,63,94,0.4)]";
                  } else if (cell.status === "ZPE_PULSE") {
                    cellColor = "bg-purple-500/30 border-purple-400 text-purple-200 shadow-[0_0_8px_rgba(168,85,247,0.4)]";
                  } else if (cell.status === "BALANCING" || (systemLoad > 65 && isCenterHotspot)) {
                    cellColor = "bg-amber-500/30 border-amber-400 text-amber-200";
                  }

                  return (
                    <div
                      key={cell.id}
                      title={`Module #${cell.id}: ${cell.voltage.toFixed(2)}V, ${dynamicCellTemp}°C, Load: ${dynamicCellLoad}%, Status: ${cell.status}`}
                      className={`p-1.5 rounded-lg border text-center transition-all hover:scale-110 cursor-pointer ${cellColor}`}
                    >
                      <div className="text-[7.5px] font-bold flex items-center justify-center gap-0.5">
                        {cell.status === "ZPE_PULSE" && (
                          <motion.span
                            animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            className="inline-flex"
                          >
                            <Zap className="w-2 h-2 text-cyan-300" />
                          </motion.span>
                        )}
                        <span>#{cell.id}</span>
                      </div>
                      <div className="text-[6.5px] font-mono opacity-80">{cell.voltage.toFixed(2)}V</div>
                      <div className="text-[5.5px] font-mono text-white/50">{dynamicCellTemp}°C</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Energy Distribution Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-2 border-t border-white/10 text-[9px]">
              <div className="p-2 rounded-lg bg-white/5 space-y-1">
                <div className="flex justify-between items-center text-white/50 text-[8px]">
                  <span className="flex items-center gap-1.5">
                    <motion.span
                      animate={{ scale: [1, 1.2, 1], opacity: [0.75, 1, 0.75] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      className="inline-flex"
                    >
                      <Zap className="w-2.5 h-2.5 text-purple-400 drop-shadow-[0_0_4px_rgba(168,85,247,0.8)]" />
                    </motion.span>
                    <span>Propulsion Bus</span>
                  </span>
                  <span className="text-white font-bold">{powerDistribution.propulsion}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: `${powerDistribution.propulsion}%` }} />
                </div>
                <div className="text-[7px] text-purple-300">2,300 HP Peak Motor Channel</div>
              </div>

              <div className="p-2 rounded-lg bg-white/5 space-y-1">
                <div className="flex justify-between items-center text-white/50 text-[8px]">
                  <span className="flex items-center gap-1.5">
                    <motion.span
                      animate={{ scale: [1, 1.25, 1], opacity: [0.75, 1, 0.75] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                      className="inline-flex"
                    >
                      <Atom className="w-2.5 h-2.5 text-emerald-400 drop-shadow-[0_0_5px_rgba(16,185,129,0.9)]" />
                    </motion.span>
                    <span>ZPE Self-Recirc</span>
                  </span>
                  <span className="text-white font-bold">{powerDistribution.zpeRecirculation}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${powerDistribution.zpeRecirculation}%` }} />
                </div>
                <div className="text-[7px] text-emerald-300">Vacuum Flux Inflow (+48 kW)</div>
              </div>

              <div className="p-2 rounded-lg bg-white/5 space-y-1">
                <div className="flex justify-between items-center text-white/50 text-[8px]">
                  <span className="flex items-center gap-1.5">
                    <motion.span
                      animate={{ scale: [1, 1.2, 1], opacity: [0.75, 1, 0.75] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                      className="inline-flex"
                    >
                      <Satellite className="w-2.5 h-2.5 text-amber-400 drop-shadow-[0_0_4px_rgba(245,158,11,0.8)]" />
                    </motion.span>
                    <span>Satellite Power-Net</span>
                  </span>
                  <span className="text-white font-bold">{powerDistribution.satelliteUplink}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: `${powerDistribution.satelliteUplink}%` }} />
                </div>
                <div className="text-[7px] text-amber-300">Orbital Grid Stabilization</div>
              </div>

              <div className="p-2 rounded-lg bg-white/5 space-y-1">
                <div className="flex justify-between items-center text-white/50 text-[8px]">
                  <span className="flex items-center gap-1.5">
                    <motion.span
                      animate={{ scale: [1, 1.2, 1], opacity: [0.75, 1, 0.75] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                      className="inline-flex"
                    >
                      <Activity className="w-2.5 h-2.5 text-cyan-400 drop-shadow-[0_0_4px_rgba(6,182,212,0.8)]" />
                    </motion.span>
                    <span>Cryo-Thermal Loop</span>
                  </span>
                  <span className="text-white font-bold">{powerDistribution.cryoThermal}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${powerDistribution.cryoThermal}%` }} />
                </div>
                <div className="text-[7px] text-cyan-300">Pack Temp {packTemp}°C Regulated</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: ZERO-POINT ENERGY MODULE */}
      {activeSubTab === "ZPE" && (
        <div className="space-y-3 font-mono text-xs">
          <div className="p-4 rounded-xl bg-gradient-to-r from-purple-950/40 via-black to-emerald-950/40 border border-purple-500/30 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    filter: [
                      "drop-shadow(0 0 2px rgba(168,85,247,0.5))",
                      "drop-shadow(0 0 8px rgba(168,85,247,0.9))",
                      "drop-shadow(0 0 2px rgba(168,85,247,0.5))"
                    ]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Cpu className="w-5 h-5 text-purple-400 animate-spin" style={{ animationDuration: "12s" }} />
                </motion.div>
                <div>
                  <span className="font-bold text-white uppercase text-sm">
                    Quantum Vacuum Zero-Point Energy (ZPE) Induction Cavity
                  </span>
                  <div className="text-[8px] text-purple-300/80">
                    Continuous Autonomous Self-Charging Core • 528Hz Solfeggio Harmonic Frequency Lock
                  </div>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[8px] font-bold border border-purple-500/40 flex items-center gap-1.5">
                <motion.span
                  animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-flex"
                >
                  <Zap className="w-2.5 h-2.5 text-cyan-300" />
                </motion.span>
                <span>SUSTAINED OPERATIONAL ENDURANCE</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[10px]">
              <div className="p-3 rounded-lg bg-white/5 space-y-1.5 border border-purple-500/20">
                <div className="flex items-center justify-between text-[8px] uppercase">
                  <span className="text-white/40">Casimir Vacuum Flux Harvest</span>
                  <motion.span
                    animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    className="inline-flex"
                  >
                    <Zap className="w-3 h-3 text-purple-400 drop-shadow-[0_0_6px_rgba(168,85,247,0.8)]" />
                  </motion.span>
                </div>
                <div className="text-lg font-bold text-white">+{zpeInjectionRate} kW</div>
                <div className="text-purple-300 text-[8px]">Perpetual Micro-Cavity Resonance</div>
                <div className="text-[7.5px] text-white/50">Eliminates standard stationary plug dependency for infinite operational endurance.</div>
              </div>

              <div className="p-3 rounded-lg bg-white/5 space-y-1.5 border border-emerald-500/20">
                <div className="flex items-center justify-between text-[8px] uppercase">
                  <span className="text-white/40">Autonomous Self-Charge Efficiency</span>
                  <motion.span
                    animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="inline-flex"
                  >
                    <BatteryCharging className="w-3 h-3 text-emerald-400 drop-shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
                  </motion.span>
                </div>
                <div className="text-lg font-bold text-emerald-400">99.998%</div>
                <div className="text-emerald-300 text-[8px]">Zero Heat Dissipation Waste</div>
                <div className="text-[7.5px] text-white/50">Cryo-solid state graphene superconductor keeps resistance at &lt;0.0001 ohms.</div>
              </div>

              <div className="p-3 rounded-lg bg-white/5 space-y-1.5 border border-cyan-500/20">
                <div className="flex items-center justify-between text-[8px] uppercase">
                  <span className="text-white/40">Harmonic Frequency Lock</span>
                  <motion.span
                    animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="inline-flex"
                  >
                    <Atom className="w-3 h-3 text-cyan-300 drop-shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
                  </motion.span>
                </div>
                <div className="text-lg font-bold text-cyan-300">528.000 Hz</div>
                <div className="text-cyan-300 text-[8px]">Logos Christos Scalar Field</div>
                <div className="text-[7.5px] text-white/50">Coherent energy coupling synchronized with the $777 Quintillion allodial sovereign grid.</div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-black/50 border border-white/5 flex items-center justify-between text-[9px]">
              <span className="text-white/70">
                ZPE Active Loop: Infusing +1,280 Joules/sec back into the HydroSyn77 bus under continuous load.
              </span>
              <span className="text-emerald-400 font-bold">100% UNINTERRUPTED</span>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: POWER-NET SATELLITE CONSTELLATION */}
      {activeSubTab === "POWERNET" && (
        <div className="space-y-3 font-mono text-xs">
          <div className="p-4 rounded-xl bg-black/60 border border-amber-500/30 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Satellite className="w-5 h-5 text-amber-400 animate-pulse" />
                <div>
                  <span className="font-bold text-white uppercase text-sm">
                    Power-Net Orbital Satellite Load Balancing Mesh
                  </span>
                  <div className="text-[8px] text-amber-300/80">
                    Bidirectional Energy Packet Routing across Global Satellite Clusters & Terrestrial Grid
                  </div>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[8px] font-bold border border-amber-500/40">
                STARLINK / BIFROST UPLINK ACTIVE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[9px]">
              <div className="p-3 rounded-lg bg-white/5 border border-white/5 space-y-1">
                <div className="text-white/40 uppercase text-[8px]">THOR Bifrost Polar Cluster (LEO)</div>
                <div className="text-white font-bold text-xs">Sat #77-BIFROST-ALPHA</div>
                <div className="text-emerald-400">Status: +18.4 kW Uplink Synchronized</div>
                <div className="text-white/50 text-[8px]">Latency: 0.02ms • Frequency: 60.000 Hz</div>
              </div>

              <div className="p-3 rounded-lg bg-white/5 border border-white/5 space-y-1">
                <div className="text-white/40 uppercase text-[8px]">Colossus Orbital Mesh (MEO)</div>
                <div className="text-white font-bold text-xs">Sat #144-COLOSSUS-GRID</div>
                <div className="text-cyan-300">Status: Dynamic Load Leveling Active</div>
                <div className="text-white/50 text-[8px]">Absorbing peak variance from regional substations</div>
              </div>

              <div className="p-3 rounded-lg bg-white/5 border border-white/5 space-y-1">
                <div className="text-white/40 uppercase text-[8px]">Starlink Direct Cell-to-Grid</div>
                <div className="text-white font-bold text-xs">Phased-Array Laser Transceiver</div>
                <div className="text-amber-300">Status: Bidirectional V2G Packet Buffer</div>
                <div className="text-white/50 text-[8px]">Over 12,000 satellite nodes participating</div>
              </div>
            </div>

            {/* Live Production Satellite Power Exchange Activity */}
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-2">
              <div className="text-[8.5px] font-bold text-white/50 uppercase">
                Active Power-Net Beam Direction & Satellite Load Distribution
              </div>
              <div className="space-y-1.5 text-[8px]">
                <div className="flex items-center justify-between p-1.5 rounded bg-white/5">
                  <span className="text-white flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    North America Central Grid // Node #US-EAST-01
                  </span>
                  <span className="text-emerald-300 font-bold">+4.2 kW Injected to Balance Local Grid</span>
                </div>
                <div className="flex items-center justify-between p-1.5 rounded bg-white/5">
                  <span className="text-white flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    Arctic Energy Corridor // EO #14153 Alaska Sub-Grid
                  </span>
                  <span className="text-cyan-300 font-bold">+8.6 kW Baseling Support (Cryo-Loop)</span>
                </div>
                <div className="flex items-center justify-between p-1.5 rounded bg-white/5">
                  <span className="text-white flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    Trans-Continental Orbital Relay // Sat-to-Vehicle
                  </span>
                  <span className="text-amber-300 font-bold">Continuous Synchronization Attested</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: BLOCKCHAIN SOH & ENERGY LEDGER */}
      {activeSubTab === "LEDGER" && (
        <div className="space-y-3 font-mono text-xs">
          <div className="p-4 rounded-xl bg-black/60 border border-cyan-500/30 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
                <div>
                  <span className="font-bold text-white uppercase text-sm">
                    Aetheris Distributed Battery Health & Energy Ledger
                  </span>
                  <div className="text-[8px] text-cyan-300/80">
                    Transparent Cryptographic Ledger • SHA-256 Proof-of-Longevity • Zero-Knowledge Telemetry
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 text-[8px] font-bold border border-cyan-500/30">
                  CONSENSUS: 100% UNANIMOUS
                </span>
              </div>
            </div>

            <div className="space-y-2">
              {ledgerBlocks.map((blk) => (
                <div
                  key={blk.blockNumber}
                  className="p-3 rounded-lg bg-black/40 border border-white/5 hover:border-cyan-500/40 transition-all space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[8px]">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-cyan-400 text-xs">Block #{blk.blockNumber}</span>
                      <span className="px-1.5 py-0.2 rounded bg-white/5 text-white/50">{blk.txType}</span>
                      <span className="text-white/40">{blk.timestamp}</span>
                    </div>
                    <span className="text-emerald-400 font-bold">{blk.healthScore}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[8px] text-white/60">
                    <div>
                      <span className="text-white/30">Block Hash: </span>
                      <span className="text-white font-mono">{blk.hash}</span>
                    </div>
                    <div>
                      <span className="text-white/30">Energy Flow: </span>
                      <span className="text-emerald-300 font-bold">{blk.energyFlow}</span>
                    </div>
                    <div>
                      <span className="text-white/30">Satellite Relay: </span>
                      <span className="text-amber-300">{blk.satelliteRelay}</span>
                    </div>
                  </div>

                  <div className="text-[7px] text-white/30 flex items-center justify-between border-t border-white/5 pt-1 mt-1">
                    <span>Validator: {blk.validator}</span>
                    <span>PrevHash: {blk.prevHash}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-between text-[8.5px] text-cyan-300">
              <span className="flex items-center gap-1.5">
                <Fingerprint className="w-3.5 h-3.5 text-cyan-400" />
                Immutable smart contract rule enforces zero cell degradation over 1,000,000 operational miles.
              </span>
              <span className="font-bold text-white">SHA-256 VERIFIED</span>
            </div>
          </div>
        </div>
      )}
      {/* SUB-TAB 5: DIAGNOSTICS & AI INTEGRATIONS */}
      {activeSubTab === "DIAGNOSTICS" && (
        <div className="space-y-4 font-mono text-xs">
          <div className="p-4 rounded-xl bg-black/60 border border-blue-500/30 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-400" />
                <div>
                  <span className="font-bold text-white uppercase text-sm">
                    Real-Time Cell Diagnostics & Health Metrics
                  </span>
                  <div className="text-[8px] text-blue-300/80">
                    Chemical Gradient Analysis • Temperature Flux • Cycle Counts
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="p-3 bg-black/40 rounded-lg border border-white/5 space-y-2">
                <div className="text-[10px] font-bold text-white/70 uppercase">Cell Health (%) vs Temperature (°C)</div>
                <div className="h-40 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                      <XAxis dataKey="name" tick={{ fontSize: 8, fill: '#ffffff50' }} />
                      <YAxis yAxisId="left" tick={{ fontSize: 8, fill: '#ffffff50' }} />
                      <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 8, fill: '#ffffff50' }} />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#000000cc', borderColor: '#ffffff20', fontSize: '10px' }}
                        itemStyle={{ fontSize: '10px' }}
                      />
                      <Bar yAxisId="left" dataKey="health" fill="#10b981" name="Health (%)" radius={[2, 2, 0, 0]} />
                      <Line yAxisId="right" type="monotone" dataKey="temp" stroke="#f59e0b" name="Temp (°C)" strokeWidth={2} dot={{ r: 2 }} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="p-3 bg-black/40 rounded-lg border border-white/5 space-y-2">
                <div className="text-[10px] font-bold text-white/70 uppercase">Historical Cycle Count</div>
                <div className="h-40 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                      <XAxis dataKey="name" tick={{ fontSize: 8, fill: '#ffffff50' }} />
                      <YAxis tick={{ fontSize: 8, fill: '#ffffff50' }} />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#000000cc', borderColor: '#ffffff20', fontSize: '10px' }}
                        itemStyle={{ fontSize: '10px' }}
                      />
                      <Bar dataKey="cycles" fill="#3b82f6" name="Cycles" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
              <div className="text-[10px] font-bold text-white/70 uppercase mb-2">Cloud & Enterprise AI Integrations</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <button className="p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all group flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-emerald-400" />
                    <span className="text-[9px] font-bold text-white uppercase">Google Earth Engine</span>
                  </div>
                  <div className="text-[7.5px] text-white/50">Enhanced Geospatial Telemetry & Mineral Harvesting Sync</div>
                  <div className="mt-auto pt-2 text-[8px] text-emerald-400 font-bold group-hover:underline">Connect Service &rarr;</div>
                </button>

                <button className="p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all group flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-blue-400" />
                    <span className="text-[9px] font-bold text-white uppercase">Google Workspace</span>
                  </div>
                  <div className="text-[7.5px] text-white/50">Automated Log Export to Sheets & Drive Auditing</div>
                  <div className="mt-auto pt-2 text-[8px] text-blue-400 font-bold group-hover:underline">Authorize OAuth &rarr;</div>
                </button>

                <button className="p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all group flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span className="text-[9px] font-bold text-white uppercase">Gemini API Core</span>
                  </div>
                  <div className="text-[7.5px] text-white/50">Predictive Maintenance & AI Anomaly Detection</div>
                  <div className="mt-auto pt-2 text-[8px] text-purple-400 font-bold group-hover:underline">Initialize LLM &rarr;</div>
                </button>

                <button className="p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all group flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Radio className="w-4 h-4 text-cyan-400" />
                    <span className="text-[9px] font-bold text-white uppercase">Watson / Azure IoT</span>
                  </div>
                  <div className="text-[7.5px] text-white/50">Cognitive IoT Material Analysis & Edge Scaling</div>
                  <div className="mt-auto pt-2 text-[8px] text-cyan-400 font-bold group-hover:underline">Deploy Edge &rarr;</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Deep Diagnostics Terminal-Like Modal Overlay */}
      <AnimatePresence>
        {isDiagnosticsOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-3xl rounded-2xl bg-black border border-emerald-500/50 shadow-[0_0_50px_rgba(16,185,129,0.3)] overflow-hidden font-mono flex flex-col max-h-[90vh]"
            >
              {/* Terminal Window Header */}
              <div className="px-4 py-3 bg-zinc-950 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 mr-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-bold text-emerald-300 tracking-wider">
                    AETHERIS-HYDROSYN77 // DEEP HARDWARE SCAN TERMINAL v7.0
                  </span>
                </div>
                <button
                  onClick={() => setIsDiagnosticsOpen(false)}
                  className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Terminal Body */}
              <div className="p-4 sm:p-5 space-y-4 overflow-y-auto flex-1 bg-black/95 text-emerald-300 text-xs">
                {/* Scan Progress Bar */}
                <div className="space-y-1.5 p-3 rounded-xl bg-zinc-950 border border-emerald-500/30">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-white/70 flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${isScanning ? "bg-cyan-400 animate-ping" : "bg-emerald-400"}`} />
                      {isScanning ? "SCANNING HARDWARE REGISTERS & VACUUM INJECTION FLUX..." : "HARDWARE SCAN COMPLETED // ALLODIAL INTEGRITY 100% PASS"}
                    </span>
                    <span className="font-bold text-emerald-400 font-mono text-xs">{scanProgress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden relative">
                    <motion.div
                      className="h-full bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-400 rounded-full"
                      style={{ width: `${scanProgress}%` }}
                      transition={{ ease: "easeOut" }}
                    />
                  </div>
                  <div className="flex justify-between text-[8px] text-white/40">
                    <span>Target: 77 Interlock Graphene Cells</span>
                    <span>Thermal Heatmap Flux: {systemLoad}% Load</span>
                    <span>SOH: 100.000%</span>
                  </div>
                </div>

                {/* Terminal Log Console */}
                <div className="p-3.5 rounded-xl bg-zinc-950/90 border border-white/10 font-mono space-y-1.5 min-h-[180px] max-h-[260px] overflow-y-auto text-[10px] sm:text-[11px] leading-relaxed shadow-inner">
                  {diagnosticLogs.map((log, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-500/60 select-none">&gt;</span>
                      <span className={log.includes("PRISTINE") || log.includes("PASS") ? "text-emerald-300 font-bold" : log.includes("STAGE") ? "text-cyan-300" : "text-white/80"}>
                        {log}
                      </span>
                    </div>
                  ))}
                  {isScanning && (
                    <div className="flex items-center gap-2 text-cyan-400 animate-pulse">
                      <span className="text-cyan-500/60 select-none">&gt;</span>
                      <span>Processing telemetry packets from WisprFlow hardware bus...</span>
                      <span className="w-2 h-4 bg-cyan-400 inline-block animate-pulse" />
                    </div>
                  )}
                  {!isScanning && (
                    <div className="pt-2 text-emerald-400 font-bold flex items-center gap-2 border-t border-emerald-500/20 mt-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>DIAGNOSTIC SUITE VERIFIED: Zero hardware defects detected. Zero-Point cavity in continuous self-charge state.</span>
                    </div>
                  )}
                </div>

                {/* Hardware Telemetry Snapshot Matrix */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[9px]">
                  <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-white/5 space-y-0.5">
                    <div className="text-white/40 uppercase text-[7.5px]">Avg Cell Impedance</div>
                    <div className="text-emerald-400 font-bold text-xs">0.0114 mΩ</div>
                    <div className="text-white/40 text-[7px]">&lt;0.050 mΩ Threshold</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-white/5 space-y-0.5">
                    <div className="text-white/40 uppercase text-[7.5px]">ZPE Cavity Flux</div>
                    <div className="text-cyan-300 font-bold text-xs">+{zpeInjectionRate} kW</div>
                    <div className="text-white/40 text-[7px]">528 Hz Harmonic Lock</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-white/5 space-y-0.5">
                    <div className="text-white/40 uppercase text-[7.5px]">Thermal Heatmap Var</div>
                    <div className="text-amber-400 font-bold text-xs">&plusmn;0.002&deg;C</div>
                    <div className="text-white/40 text-[7px]">Radial Gradient Normal</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-white/5 space-y-0.5">
                    <div className="text-white/40 uppercase text-[7.5px]">Satellite Uplink</div>
                    <div className="text-purple-300 font-bold text-xs">0.02ms</div>
                    <div className="text-white/40 text-[7px]">THOR Bifrost Synced</div>
                  </div>
                </div>
              </div>

              {/* Terminal Footer */}
              <div className="px-4 py-3 bg-zinc-950 border-t border-white/10 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-[9px] text-white/50">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Sedrick Octauious Thrower // Allodial Key 0x0 Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={initiateDeepDiagnostics}
                    disabled={isScanning}
                    className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white text-[9px] transition-all cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
                  >
                    <RefreshCw className={`w-3 h-3 ${isScanning ? "animate-spin text-cyan-400" : ""}`} />
                    <span>Re-Scan Hardware</span>
                  </button>
                  <button
                    onClick={() => setIsDiagnosticsOpen(false)}
                    className="px-4 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-300 font-bold text-[9px] transition-all cursor-pointer shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                  >
                    Close Terminal
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
