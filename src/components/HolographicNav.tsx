/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Orbit, 
  Compass, 
  Crosshair, 
  Zap, 
  Radio, 
  Rotate3d, 
  ShieldCheck, 
  AlertTriangle, 
  Sliders, 
  Layers, 
  Activity, 
  RefreshCw,
  Gauge,
  Sun,
  Wind,
  Maximize2,
  CheckCircle2,
  ChevronRight,
  Flame,
  Wrench
} from "lucide-react";

interface OrbitalAsset {
  id: string;
  name: string;
  designation: string;
  type: "Orbital Flagship" | "Constellation Relay" | "Station Core" | "Deep-Space Probe";
  status: "Nominal" | "Synchronized" | "Maneuvering";
  altitudeKm: number;
  velocityKms: number;
  inclinationDeg: number;
  batteryPct: number;
  thermalKelvin: number;
  latencyMs: number;
  healthScore: number;
}

interface MaintenanceAlert {
  id: string;
  component: string;
  severity: "LOW" | "MODERATE" | "OPTIMAL";
  message: string;
  remainingLifeHours: number;
  status: "NORMAL" | "RECOMMENDED" | "SERVICED";
}

export default function HolographicNav() {
  const assets: OrbitalAsset[] = [
    {
      id: "L023-ORB",
      name: "Tesla L023 Orbital Vehicle",
      designation: "ASSET-L023-ALPHA",
      type: "Orbital Flagship",
      status: "Synchronized",
      altitudeKm: 418.5,
      velocityKms: 7.674,
      inclinationDeg: 51.64,
      batteryPct: 96.8,
      thermalKelvin: 184.2,
      latencyMs: 12.4,
      healthScore: 99.4
    },
    {
      id: "SL-V4",
      name: "Starlink-V4 Hyper-Relay",
      designation: "ASSET-SL-7782",
      type: "Constellation Relay",
      status: "Nominal",
      altitudeKm: 550.0,
      velocityKms: 7.588,
      inclinationDeg: 53.20,
      batteryPct: 94.2,
      thermalKelvin: 192.6,
      latencyMs: 8.6,
      healthScore: 98.7
    },
    {
      id: "AETH-CORE",
      name: "Aetheris Prime Orbital Core",
      designation: "ASSET-AP-9901",
      type: "Station Core",
      status: "Synchronized",
      altitudeKm: 680.2,
      velocityKms: 7.512,
      inclinationDeg: 28.50,
      batteryPct: 99.1,
      thermalKelvin: 178.4,
      latencyMs: 14.8,
      healthScore: 99.9
    },
    {
      id: "DS-09",
      name: "Deep-Space Swarm Drone-09",
      designation: "ASSET-DS-009",
      type: "Deep-Space Probe",
      status: "Nominal",
      altitudeKm: 1240.0,
      velocityKms: 7.214,
      inclinationDeg: 64.80,
      batteryPct: 91.5,
      thermalKelvin: 164.0,
      latencyMs: 24.2,
      healthScore: 97.5
    }
  ];

  const [selectedAssetId, setSelectedAssetId] = useState<string>("L023-ORB");
  const selectedAsset = assets.find(a => a.id === selectedAssetId) || assets[0];

  // Hologram 3D interactive controls & attitude
  const [yawAngle, setYawAngle] = useState<number>(35);
  const [pitchAngle, setPitchAngle] = useState<number>(-15);
  const [rollAngle, setRollAngle] = useState<number>(10);
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<"ORBITAL_PERSPECTIVE" | "NADIR_SURFACE" | "SOLAR_VECTOR">("ORBITAL_PERSPECTIVE");

  // Telemetry real-time micro-fluctuations
  const [liveVelocity, setLiveVelocity] = useState<number>(selectedAsset.velocityKms);
  const [liveAltitude, setLiveAltitude] = useState<number>(selectedAsset.altitudeKm);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [isExecutingManeuver, setIsExecutingManeuver] = useState<boolean>(false);

  // Predictive Maintenance Alerts
  const [maintenanceAlerts, setMaintenanceAlerts] = useState<MaintenanceAlert[]>([
    {
      id: "MNT-01",
      component: "Quantum Ion Vector Nozzles",
      severity: "OPTIMAL",
      message: "Ion erosion within 0.04% safety margin. Grid bias calibrated.",
      remainingLifeHours: 14200,
      status: "NORMAL"
    },
    {
      id: "MNT-02",
      component: "Cryo-Stirling Thermal Heat Pipe",
      severity: "LOW",
      message: "Minor thermal gradient detected on radiator quadrant 3 (+1.2K).",
      remainingLifeHours: 8900,
      status: "RECOMMENDED"
    },
    {
      id: "MNT-03",
      component: "Gallium-Arsenide Solar Gimbal",
      severity: "OPTIMAL",
      message: "Sun-tracking rotational backlash 0.002°. Friction torque nominal.",
      remainingLifeHours: 21500,
      status: "NORMAL"
    }
  ]);

  // Keep live values updated on asset switch
  useEffect(() => {
    setLiveVelocity(selectedAsset.velocityKms);
    setLiveAltitude(selectedAsset.altitudeKm);
  }, [selectedAssetId]);

  // Periodic rotation and live telemetry drift
  useEffect(() => {
    const timer = setInterval(() => {
      if (isAutoRotating) {
        setYawAngle(y => (y + 1.2) % 360);
      }
      setLiveVelocity(prev => Number((selectedAsset.velocityKms + Math.sin(Date.now() / 2500) * 0.004).toFixed(4)));
      setLiveAltitude(prev => Number((selectedAsset.altitudeKm + Math.cos(Date.now() / 3500) * 0.15).toFixed(2)));
    }, 150);

    return () => clearInterval(timer);
  }, [isAutoRotating, selectedAsset]);

  // Command Maneuvers
  const handleExecuteRcsBurn = () => {
    setIsExecutingManeuver(true);
    setActionFeedback("EXECUTING RCS ATTITUDE RE-ORIENTATION BURN (ΔV: +1.2 m/s)...");
    setTimeout(() => {
      setPitchAngle(p => p + 5);
      setRollAngle(r => r - 4);
      setActionFeedback("RCS BURN COMPLETE // ATTITUDE VECTOR LOCKED (ACCURACY: 99.998%)");
      setIsExecutingManeuver(false);
      setTimeout(() => setActionFeedback(null), 4000);
    }, 1200);
  };

  const handleSunTrackingLock = () => {
    setActionFeedback("ALIGNING GALLIUM-ARSENIDE ARRAYS TO DIRECT SOLAR VECTOR...");
    setTimeout(() => {
      setActionFeedback("SOLAR ARRAY LOCKED // ABSORPTION INCREASED TO 98.4% FLUX");
      setTimeout(() => setActionFeedback(null), 4000);
    }, 1000);
  };

  const handleRunDiagnostics = () => {
    setActionFeedback("RUNNING AUTONOMOUS DIAGNOSTICS & TELEMETRY SWEEP...");
    setTimeout(() => {
      setMaintenanceAlerts(prev => prev.map(a => ({
        ...a,
        severity: "OPTIMAL",
        status: "SERVICED",
        message: "Calibrated via autonomous AI servo sweep. All tolerances 100% nominal."
      })));
      setActionFeedback("DIAGNOSTICS COMPLETE // ALL 4 SUBSYSTEMS NOMINAL");
      setTimeout(() => setActionFeedback(null), 4000);
    }, 1200);
  };

  return (
    <div className="space-y-4">
      {/* Header and Asset Selector Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl bg-slate-900/80 border border-indigo-500/30">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/40">
            <Orbit className="w-5 h-5 animate-[spin_8s_linear_infinite]" />
          </div>
          <div>
            <div className="text-[11px] font-mono font-bold text-white tracking-wider flex items-center gap-2">
              <span>HOLOGRAPHIC ORBITAL ASSET NAVIGATION</span>
              <span className="px-1.5 py-0.5 rounded text-[8px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                LOW-LATENCY HUD
              </span>
            </div>
            <div className="text-[8px] font-mono text-white/40 uppercase tracking-widest mt-0.5 flex items-center gap-2">
              <span>Downlink Latency: <strong className="text-emerald-400">{selectedAsset.latencyMs} ms</strong></span>
              <span>•</span>
              <span>Health Index: <strong className="text-cyan-300">{selectedAsset.healthScore}%</strong></span>
            </div>
          </div>
        </div>

        {/* View Mode Selectors */}
        <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/5">
          <button
            onClick={() => setViewMode("ORBITAL_PERSPECTIVE")}
            className={`px-2 py-1 rounded text-[8px] font-mono uppercase transition-all ${
              viewMode === "ORBITAL_PERSPECTIVE"
                ? "bg-indigo-500/30 text-indigo-200 border border-indigo-500/50"
                : "text-white/40 hover:text-white"
            }`}
          >
            Orbital
          </button>
          <button
            onClick={() => setViewMode("NADIR_SURFACE")}
            className={`px-2 py-1 rounded text-[8px] font-mono uppercase transition-all ${
              viewMode === "NADIR_SURFACE"
                ? "bg-cyan-500/30 text-cyan-200 border border-cyan-500/50"
                : "text-white/40 hover:text-white"
            }`}
          >
            Nadir
          </button>
          <button
            onClick={() => setViewMode("SOLAR_VECTOR")}
            className={`px-2 py-1 rounded text-[8px] font-mono uppercase transition-all ${
              viewMode === "SOLAR_VECTOR"
                ? "bg-amber-500/30 text-amber-200 border border-amber-500/50"
                : "text-white/40 hover:text-white"
            }`}
          >
            Solar
          </button>
        </div>
      </div>

      {/* Main Holographic 3D Visualization Canvas */}
      <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-2xl bg-gradient-to-b from-slate-950 via-indigo-950/30 to-black border border-indigo-500/30 overflow-hidden flex items-center justify-center group shadow-2xl">
        
        {/* Holographic Projection Background Grid */}
        <div 
          className="absolute inset-0 opacity-25 pointer-events-none" 
          style={{ 
            backgroundImage: 'radial-gradient(circle at 2px 2px, #818cf8 1px, transparent 0)', 
            backgroundSize: '24px 24px' 
          }} 
        />
        
        {/* Radar Ring Sweeps */}
        <div className="absolute w-48 h-48 sm:w-72 sm:h-72 border border-indigo-500/20 rounded-full animate-[spin_12s_linear_infinite]" />
        <div className="absolute w-72 h-72 sm:w-96 sm:h-96 border border-cyan-500/15 rounded-full animate-[spin_18s_linear_infinite_reverse]" />
        <div className="absolute w-32 h-32 sm:w-48 sm:h-48 border border-dashed border-amethyst-500/20 rounded-full" />

        {/* Dynamic Scan Line Sweep */}
        <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent animate-[scan_4s_ease-in-out_infinite]" />

        {/* 3D Wireframe Hologram Asset Model */}
        <div className="relative z-10 flex flex-col items-center justify-center">
          <motion.div
            animate={{ 
              rotateY: yawAngle,
              rotateX: pitchAngle,
              rotateZ: rollAngle
            }}
            transition={{ type: "tween", ease: "linear", duration: 0.15 }}
            className="relative cursor-grab active:cursor-grabbing select-none"
          >
            {/* Holographic Center Core Glow */}
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-indigo-500/10 border-2 border-indigo-400/40 backdrop-blur-sm shadow-[0_0_30px_rgba(99,102,241,0.4)] flex items-center justify-center relative">
              <Crosshair className={`w-10 h-10 sm:w-14 sm:h-14 text-cyan-300 ${isExecutingManeuver ? "animate-spin" : "animate-pulse"}`} />
              
              {/* Solar Array Projection Wings */}
              <div className="absolute -left-12 sm:-left-16 w-12 sm:w-16 h-8 sm:h-10 border border-cyan-400/50 bg-cyan-500/15 rounded-sm flex items-center justify-center">
                <span className="text-[6px] font-mono text-cyan-300">SOLAR-L</span>
              </div>
              <div className="absolute -right-12 sm:-right-16 w-12 sm:w-16 h-8 sm:h-10 border border-cyan-400/50 bg-cyan-500/15 rounded-sm flex items-center justify-center">
                <span className="text-[6px] font-mono text-cyan-300">SOLAR-R</span>
              </div>

              {/* Ion Engine Plume Indicator */}
              <div className="absolute -bottom-6 w-4 h-6 bg-gradient-to-b from-cyan-400 via-indigo-500 to-transparent rounded-b-full opacity-80 animate-pulse" />
            </div>

            {/* Projected Trajectory Waveform SVG */}
            <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-80 h-64 sm:h-80 overflow-visible pointer-events-none">
              <circle cx="160" cy="160" r="90" fill="none" stroke="rgba(99, 102, 241, 0.25)" strokeWidth="1" strokeDasharray="6 4" />
              <line x1="160" y1="40" x2="160" y2="280" stroke="rgba(168, 85, 247, 0.2)" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="40" y1="160" x2="280" y2="160" stroke="rgba(6, 182, 212, 0.2)" strokeWidth="1" strokeDasharray="3 3" />
            </svg>
          </motion.div>

          <div className="text-[9px] font-mono font-bold text-cyan-300 tracking-wider mt-3 bg-black/60 px-2 py-0.5 rounded border border-white/10">
            {selectedAsset.name} // {selectedAsset.designation}
          </div>
        </div>

        {/* HUD Overlay: Top Left Telemetry Stream */}
        <div className="absolute top-3 left-3 p-2.5 bg-slate-950/80 backdrop-blur-md rounded-xl border border-white/10 space-y-1 select-none pointer-events-none">
          <div className="text-[8px] font-mono text-indigo-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Activity className="w-2.5 h-2.5 text-emerald-400 animate-pulse" />
            <span>ORBITAL TELEMETRY</span>
          </div>
          <div className="text-[10px] font-mono text-white font-bold">
            ALT: <span className="text-cyan-300">{liveAltitude.toFixed(1)} km</span>
          </div>
          <div className="text-[10px] font-mono text-white font-bold">
            VEL: <span className="text-amethyst-300">{liveVelocity.toFixed(3)} km/s</span>
          </div>
          <div className="text-[8px] font-mono text-white/50">
            INC: {selectedAsset.inclinationDeg.toFixed(2)}° • TEMP: {selectedAsset.thermalKelvin} K
          </div>
        </div>

        {/* HUD Overlay: Top Right Environmental Sweep */}
        <div className="absolute top-3 right-3 p-2.5 bg-slate-950/80 backdrop-blur-md rounded-xl border border-white/10 space-y-1 select-none pointer-events-none text-right">
          <div className="text-[8px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
            SPACE ENVIRONMENT
          </div>
          <div className="text-[9px] font-mono text-white">
            Solar Flux: <span className="text-amber-300 font-bold">1,361 W/m²</span>
          </div>
          <div className="text-[9px] font-mono text-white">
            Cosmic Rad: <span className="text-emerald-400 font-bold">0.12 μSv/h (Nominal)</span>
          </div>
          <div className="text-[8px] font-mono text-white/40">
            Debris Collision Risk: &lt; 0.0001%
          </div>
        </div>

        {/* Action Feedback Toast */}
        <AnimatePresence>
          {actionFeedback && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute bottom-14 inset-x-4 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 px-4 py-2 rounded-xl bg-indigo-950/90 border border-cyan-400 text-[10px] font-mono text-cyan-200 shadow-2xl backdrop-blur-md text-center z-30 flex items-center justify-center gap-2"
            >
              <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>{actionFeedback}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Remote Flight Actions Bottom Bar */}
        <div className="absolute bottom-3 inset-x-3 flex flex-wrap items-center justify-between gap-2 z-20">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setIsAutoRotating(v => !v)}
              className={`p-1.5 rounded-lg border text-[8px] font-mono uppercase flex items-center gap-1 transition-all ${
                isAutoRotating
                  ? "bg-indigo-500/20 text-indigo-300 border-indigo-500/40"
                  : "bg-white/5 text-white/50 border-white/10"
              }`}
              title="Toggle Auto Rotation"
            >
              <Rotate3d className="w-3 h-3" />
              <span>{isAutoRotating ? "Auto Gyro" : "Manual"}</span>
            </button>

            <button
              onClick={() => {
                setYawAngle(0);
                setPitchAngle(0);
                setRollAngle(0);
              }}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[8px] font-mono text-white/60 hover:text-white transition-colors"
              title="Reset Gimbal Orientation"
            >
              Reset 0°
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSunTrackingLock}
              className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-[9px] font-mono font-bold text-amber-200 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Sun className="w-3 h-3 text-amber-400" />
              <span>Solar Lock</span>
            </button>

            <button
              onClick={handleExecuteRcsBurn}
              disabled={isExecutingManeuver}
              className="px-3 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-500/50 text-[9px] font-mono font-bold text-white shadow-[0_0_12px_rgba(99,102,241,0.3)] flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Flame className="w-3 h-3 text-cyan-400" />
              <span>RCS Burn</span>
            </button>
          </div>
        </div>
      </div>

      {/* Asset Selection Matrix List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {assets.map((asset) => {
          const isSelected = selectedAssetId === asset.id;
          return (
            <button
              key={asset.id}
              onClick={() => setSelectedAssetId(asset.id)}
              className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all group cursor-pointer ${
                isSelected
                  ? "bg-indigo-950/40 border-indigo-500/60 shadow-[0_0_12px_rgba(99,102,241,0.2)]"
                  : "bg-white/[0.02] border-white/5 hover:border-white/20 hover:bg-white/[0.04]"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${isSelected ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/40" : "bg-white/5 text-white/40"}`}>
                  <Zap className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {asset.name}
                  </div>
                  <div className="text-[8px] font-mono text-white/40 uppercase mt-0.5">
                    {asset.type} • {asset.altitudeKm} km
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-right">
                <div>
                  <span className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded border uppercase ${
                    asset.status === "Synchronized"
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                      : "bg-cyan-500/10 text-cyan-400 border-cyan-500/30"
                  }`}>
                    {asset.status}
                  </span>
                  <div className="text-[8px] font-mono text-white/40 mt-1">
                    {asset.latencyMs} ms
                  </div>
                </div>
                <ChevronRight className={`w-3.5 h-3.5 ${isSelected ? "text-indigo-400" : "text-white/20"}`} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Critical Mission Data & Predictive Maintenance Alerts */}
      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 text-amethyst-400" />
            <div className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
              Predictive Maintenance Matrix & Critical Mission Health
            </div>
          </div>
          
          <button
            onClick={handleRunDiagnostics}
            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[8px] font-mono text-cyan-300 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RefreshCw className="w-2.5 h-2.5 text-cyan-400" />
            <span>Auto-Calibrate Subsystems</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {maintenanceAlerts.map((alert) => (
            <div
              key={alert.id}
              className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1.5"
            >
              <div className="flex items-center justify-between text-[8px] font-mono">
                <span className="text-white/40 font-bold">{alert.id}</span>
                <span className={`px-1.5 py-0.2 rounded font-bold ${
                  alert.severity === "OPTIMAL" 
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" 
                    : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                }`}>
                  {alert.severity}
                </span>
              </div>

              <div className="text-[9px] font-mono font-bold text-white">
                {alert.component}
              </div>

              <div className="text-[8px] font-mono text-white/60 leading-relaxed">
                {alert.message}
              </div>

              <div className="pt-1 border-t border-white/5 flex items-center justify-between text-[8px] font-mono text-white/40">
                <span>Mean Time to Service:</span>
                <span className="text-cyan-300 font-bold">~{alert.remainingLifeHours.toLocaleString()} hrs</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
