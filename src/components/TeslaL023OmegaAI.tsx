/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sun,
  BatteryCharging,
  Cpu,
  Navigation,
  Compass,
  Zap,
  TrendingDown,
  ShieldCheck,
  RotateCw,
  Sliders,
  Sparkles,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Radio,
  Gauge,
  Thermometer,
  Layers,
  Activity,
  Wind
} from "lucide-react";

interface Waypoint {
  id: string;
  name: string;
  distanceMi: number;
  solarFluxWm2: number;
  elevationFt: number;
  predictedDrawWhMi: number;
  batterySocPct: number;
  solarHarvestRateKw: number;
}

export default function TeslaL023OmegaAI() {
  // Optimization & Driving Modes
  const [navMode, setNavMode] = useState<"SOLAR_MAX" | "SPEED_PRIORITY" | "BALANCED_HYBRID">("SOLAR_MAX");
  const [targetRange] = useState<number>(1177); // Certified 1,177 Mile Range requirement
  const [autoOptimizing, setAutoOptimizing] = useState<boolean>(true);
  const [activeSegmentIndex, setActiveSegmentIndex] = useState<number>(1);
  const [productionPulseTick, setProductionPulseTick] = useState<number>(0);

  // Real-Time Solar Tracking Metrics
  const [sunAzimuth, setSunAzimuth] = useState<number>(164.2);
  const [sunElevation, setSunElevation] = useState<number>(58.4);
  const [directSolarIrradiance, setDirectSolarIrradiance] = useState<number>(1048); // W/m^2
  const [panelTiltAngle, setPanelTiltAngle] = useState<number>(34.8); // Servo adjustment degrees
  const [solarAbsorptionRate, setSolarAbsorptionRate] = useState<number>(4.82); // kW generated
  const [cloudAttenuationPct, setCloudAttenuationPct] = useState<number>(2.4); // % loss

  // Battery Optimization & Consumption Metrics
  const [batterySoc, setBatterySoc] = useState<number>(93.8); // %
  const [packTempC, setPackTempC] = useState<number>(22.4); // °C
  const [projectedTotalRange, setProjectedTotalRange] = useState<number>(1184.6); // mi (surpasses 1177)
  const [currentPowerDrawWhMi, setCurrentPowerDrawWhMi] = useState<number>(124.5); // Wh/mi
  const [netEnergyHarvestKwh, setNetEnergyHarvestKwh] = useState<number>(38.7); // kWh collected en route
  const [regenRecapturePct, setRegenRecapturePct] = useState<number>(97.2); // %

  // Aetheris Omega Supra Intelligence Core Metrics
  const [neuralInferenceLatencyMs, setNeuralInferenceLatencyMs] = useState<number>(1.84);
  const [decisionEntropyScore, setDecisionEntropyScore] = useState<number>(0.9994);
  const [trajectoryConvergenceRate, setTrajectoryConvergenceRate] = useState<number>(99.88);
  const [activeOmegaStatus, setActiveOmegaStatus] = useState<"AUTONOMOUS_OPTIMAL" | "RECALCULATING" | "HARVEST_SURGE">("AUTONOMOUS_OPTIMAL");

  // Dynamic waypoint corridor
  const waypoints: Waypoint[] = useMemo(() => [
    {
      id: "WP-01",
      name: "Austin Giga Departure Vector",
      distanceMi: 0,
      solarFluxWm2: 980,
      elevationFt: 480,
      predictedDrawWhMi: 132,
      batterySocPct: 98.0,
      solarHarvestRateKw: 4.2
    },
    {
      id: "WP-02",
      name: "West Texas High-Solar Corridor",
      distanceMi: 285,
      solarFluxWm2: 1085,
      elevationFt: 2840,
      predictedDrawWhMi: 118,
      batterySocPct: 84.6,
      solarHarvestRateKw: 5.1
    },
    {
      id: "WP-03",
      name: "Continental Divide Plateau Pass",
      distanceMi: 610,
      solarFluxWm2: 1140,
      elevationFt: 5120,
      predictedDrawWhMi: 142,
      batterySocPct: 65.2,
      solarHarvestRateKw: 5.4
    },
    {
      id: "WP-04",
      name: "Mojave Sun-Tracking Basin",
      distanceMi: 890,
      solarFluxWm2: 1120,
      elevationFt: 1850,
      predictedDrawWhMi: 109,
      batterySocPct: 49.8,
      solarHarvestRateKw: 5.3
    },
    {
      id: "WP-05",
      name: "Pacific Coastal Terminal / 1177 MI Milestone",
      distanceMi: 1177,
      solarFluxWm2: 1010,
      elevationFt: 120,
      predictedDrawWhMi: 114,
      batterySocPct: 38.4,
      solarHarvestRateKw: 4.6
    }
  ], []);

  // Periodic live hardware telemetry pulse
  useEffect(() => {
    const timer = setInterval(() => {
      setProductionPulseTick(t => t + 1);

      // Micro-fluctuations around optimal telemetry
      setDirectSolarIrradiance(prev => Math.round(1040 + Math.sin(Date.now() / 3000) * 45));
      setSunAzimuth(prev => Number((164.2 + (Math.sin(Date.now() / 5000) * 1.8)).toFixed(1)));
      setSunElevation(prev => Number((58.4 + (Math.cos(Date.now() / 4000) * 1.2)).toFixed(1)));
      setPanelTiltAngle(prev => Number((34.8 + (Math.sin(Date.now() / 3500) * 0.9)).toFixed(1)));
      
      const fluxBoost = (Math.sin(Date.now() / 3000) * 0.25);
      setSolarAbsorptionRate(prev => Number((4.82 + fluxBoost).toFixed(2)));
      setCurrentPowerDrawWhMi(prev => Number((124.5 - fluxBoost * 8).toFixed(1)));
      
      setNeuralInferenceLatencyMs(prev => Number((1.84 + Math.random() * 0.12).toFixed(2)));
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const triggerRecalculateRoute = () => {
    setActiveOmegaStatus("RECALCULATING");
    setTimeout(() => {
      setProjectedTotalRange(1188.4);
      setSolarAbsorptionRate(5.08);
      setCurrentPowerDrawWhMi(119.8);
      setActiveOmegaStatus("AUTONOMOUS_OPTIMAL");
    }, 800);
  };

  const triggerSolarHarvestSurge = () => {
    setActiveOmegaStatus("HARVEST_SURGE");
    setPanelTiltAngle(42.5);
    setSolarAbsorptionRate(5.34);
    setTimeout(() => {
      setActiveOmegaStatus("AUTONOMOUS_OPTIMAL");
    }, 3500);
  };

  return (
    <div className="space-y-4">
      {/* Top Header / Core Identification */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-gradient-to-r from-amethyst-950/60 via-slate-900/80 to-cyan-950/50 border border-amethyst-500/30">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amethyst-500/20 text-amethyst-300 border border-amethyst-500/40 relative">
            <Cpu className="w-5 h-5 text-amethyst-400" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-white tracking-wider">
                AETHERIS OMEGA SUPRA INTELLIGENCE CORE
              </span>
              <span className="px-1.5 py-0.5 rounded text-[8px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                ACTIVE V9.4
              </span>
            </div>
            <div className="text-[9px] font-mono text-cyan-300/80 flex items-center gap-2 mt-0.5">
              <span>Autonomous Solar-Predictive Navigation</span>
              <span>•</span>
              <span className="text-amethyst-300">Target Range: 1,177 MI Sustained</span>
            </div>
          </div>
        </div>

        {/* Operational Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={triggerRecalculateRoute}
            disabled={activeOmegaStatus === "RECALCULATING"}
            className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[9px] font-mono text-white/90 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RotateCw className={`w-3 h-3 text-cyan-400 ${activeOmegaStatus === "RECALCULATING" ? "animate-spin" : ""}`} />
            <span>Recalculate Route</span>
          </button>
          <button
            onClick={triggerSolarHarvestSurge}
            className="px-2.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-[9px] font-mono text-amber-200 flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Sun className="w-3 h-3 text-amber-400" />
            <span>Surge Solar Lock</span>
          </button>
        </div>
      </div>

      {/* Primary 3-Metric KPI Banners */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* KPI 1: Certified 1,177-Mile Target & Live Forecast */}
        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-amethyst-500/40 transition-colors">
          <div className="flex items-center justify-between text-[9px] font-mono text-white/50 mb-1">
            <span className="flex items-center gap-1 text-amethyst-300">
              <Navigation className="w-3 h-3" />
              ENDURANCE RANGE FORECAST
            </span>
            <span className="text-emerald-400 font-bold">+7.6 MI Surplus</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-mono font-bold text-white tracking-tight">
              {projectedTotalRange.toFixed(1)}
            </span>
            <span className="text-[10px] font-mono text-amethyst-300 font-semibold uppercase">
              MILES SUSTAINED
            </span>
          </div>
          <div className="text-[8px] font-mono text-white/40 mt-1 flex justify-between">
            <span>Req: 1,177.0 mi</span>
            <span className="text-cyan-300 font-bold">100.6% Target Lock</span>
          </div>
          <div className="w-full bg-white/10 h-1 rounded-full mt-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-amethyst-500 via-indigo-500 to-cyan-400 h-full transition-all duration-500"
              style={{ width: `${Math.min(100, (projectedTotalRange / targetRange) * 100)}%` }}
            />
          </div>
        </div>

        {/* KPI 2: Live Solar Photogeneration */}
        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-amber-500/40 transition-colors">
          <div className="flex items-center justify-between text-[9px] font-mono text-white/50 mb-1">
            <span className="flex items-center gap-1 text-amber-300">
              <Sun className="w-3 h-3" />
              LIVE SOLAR HARVEST RATE
            </span>
            <span className="text-amber-400 font-bold">{directSolarIrradiance} W/m²</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-mono font-bold text-amber-200 tracking-tight">
              +{solarAbsorptionRate.toFixed(2)}
            </span>
            <span className="text-[10px] font-mono text-amber-300/80 font-semibold uppercase">
              kW Continuous
            </span>
          </div>
          <div className="text-[8px] font-mono text-white/40 mt-1 flex justify-between">
            <span>Cumulative: {netEnergyHarvestKwh.toFixed(1)} kWh</span>
            <span className="text-amber-300 font-bold">Tilt: {panelTiltAngle}° Auto</span>
          </div>
          <div className="w-full bg-white/10 h-1 rounded-full mt-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-amber-500 to-yellow-300 h-full transition-all duration-500"
              style={{ width: `${Math.min(100, (solarAbsorptionRate / 6.0) * 100)}%` }}
            />
          </div>
        </div>

        {/* KPI 3: Dynamic Battery Draw & Net Consumption */}
        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-500/40 transition-colors">
          <div className="flex items-center justify-between text-[9px] font-mono text-white/50 mb-1">
            <span className="flex items-center gap-1 text-cyan-300">
              <BatteryCharging className="w-3 h-3" />
              NET ENERGY CONSUMPTION
            </span>
            <span className="text-emerald-400 font-bold">SOC {batterySoc}%</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-mono font-bold text-cyan-200 tracking-tight">
              {currentPowerDrawWhMi.toFixed(1)}
            </span>
            <span className="text-[10px] font-mono text-cyan-300/80 font-semibold uppercase">
              Wh / Mile Draw
            </span>
          </div>
          <div className="text-[8px] font-mono text-white/40 mt-1 flex justify-between">
            <span>Pack Temp: {packTempC}°C (Cryo-Nominal)</span>
            <span className="text-cyan-300 font-bold">Regen: {regenRecapturePct}%</span>
          </div>
          <div className="w-full bg-white/10 h-1 rounded-full mt-2 overflow-hidden">
            <div 
              className="bg-cyan-400 h-full transition-all duration-500"
              style={{ width: `${Math.min(100, (180 - currentPowerDrawWhMi))}%` }}
            />
          </div>
        </div>
      </div>

      {/* Mode Selection and Autonomous Navigation Controls */}
      <div className="p-3 rounded-xl bg-slate-900/60 border border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-mono text-white/50 uppercase">Optimization Profile:</span>
          <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/5">
            <button
              onClick={() => setNavMode("SOLAR_MAX")}
              className={`px-2.5 py-1 rounded text-[8px] font-mono font-bold uppercase transition-all ${
                navMode === "SOLAR_MAX"
                  ? "bg-amber-500/30 text-amber-200 border border-amber-500/50 shadow-[0_0_8px_rgba(245,158,11,0.3)]"
                  : "text-white/40 hover:text-white"
              }`}
            >
              ☀️ Solar-Max Corridor (1,177 MI Target)
            </button>
            <button
              onClick={() => setNavMode("BALANCED_HYBRID")}
              className={`px-2.5 py-1 rounded text-[8px] font-mono font-bold uppercase transition-all ${
                navMode === "BALANCED_HYBRID"
                  ? "bg-cyan-500/30 text-cyan-200 border border-cyan-500/50 shadow-[0_0_8px_rgba(6,182,212,0.3)]"
                  : "text-white/40 hover:text-white"
              }`}
            >
              ⚡ Balanced Hybrid
            </button>
            <button
              onClick={() => setNavMode("SPEED_PRIORITY")}
              className={`px-2.5 py-1 rounded text-[8px] font-mono font-bold uppercase transition-all ${
                navMode === "SPEED_PRIORITY"
                  ? "bg-purple-500/30 text-purple-200 border border-purple-500/50 shadow-[0_0_8px_rgba(168,85,247,0.3)]"
                  : "text-white/40 hover:text-white"
              }`}
            >
              🚀 Velocity Trajectory
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 text-[9px] font-mono">
          <div className="flex items-center gap-1.5 text-white/60">
            <Activity className="w-3 h-3 text-amethyst-400" />
            <span>Neural Inference: <strong className="text-white">{neuralInferenceLatencyMs} ms</strong></span>
          </div>
          <div className="flex items-center gap-1.5 text-white/60">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>Convergence: <strong className="text-emerald-300">{trajectoryConvergenceRate}%</strong></span>
          </div>
        </div>
      </div>

      {/* Interactive Autonomous Route Corridor & Solar Exposure Visualizer */}
      <div className="p-3.5 rounded-xl bg-slate-900/90 border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-cyan-400" />
            <div className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
              1,177-Mile Hyper-Efficient Trajectory & Solar Exposure Matrix
            </div>
          </div>
          <div className="text-[8px] font-mono text-cyan-300/80 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20">
            Autonomous Waypoint Dynamic Tracking Active
          </div>
        </div>

        {/* Visual Waypoint Stepper Corridor */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 pt-1">
          {waypoints.map((wp, idx) => {
            const isSelected = activeSegmentIndex === idx;
            return (
              <div
                key={wp.id}
                onClick={() => setActiveSegmentIndex(idx)}
                className={`p-2.5 rounded-lg border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-amethyst-950/50 border-amethyst-500/60 shadow-[0_0_12px_rgba(168,85,247,0.25)]"
                    : "bg-white/[0.02] border-white/5 hover:border-white/20 hover:bg-white/[0.04]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[8px] font-mono mb-1">
                    <span className="text-amethyst-300 font-bold">{wp.id}</span>
                    <span className="text-white/40">{wp.distanceMi} MI</span>
                  </div>
                  <div className="text-[9px] font-mono font-bold text-white leading-tight">
                    {wp.name}
                  </div>
                </div>

                <div className="mt-2.5 pt-2 border-t border-white/5 space-y-1 text-[8px] font-mono">
                  <div className="flex items-center justify-between text-white/50">
                    <span>Solar Flux:</span>
                    <span className="text-amber-300 font-bold">{wp.solarFluxWm2} W/m²</span>
                  </div>
                  <div className="flex items-center justify-between text-white/50">
                    <span>Pred. Draw:</span>
                    <span className="text-cyan-300 font-bold">{wp.predictedDrawWhMi} Wh/mi</span>
                  </div>
                  <div className="flex items-center justify-between text-white/50">
                    <span>Harvest:</span>
                    <span className="text-emerald-300 font-bold">+{wp.solarHarvestRateKw} kW</span>
                  </div>
                  <div className="flex items-center justify-between text-white/50">
                    <span>SOC Arrival:</span>
                    <span className="text-white font-bold">{wp.batterySocPct}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Segment Detailed Telemetry Breakdown */}
        {waypoints[activeSegmentIndex] && (
          <div className="p-3 rounded-lg bg-black/40 border border-white/5 flex flex-wrap items-center justify-between gap-4 text-[9px] font-mono">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-amethyst-400" />
              <div>
                <span className="text-white/40 uppercase">Selected Waypoint Segment: </span>
                <span className="text-white font-bold">{waypoints[activeSegmentIndex].name} ({waypoints[activeSegmentIndex].distanceMi} MI)</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-white/60">
              <div>Elevation: <strong className="text-white">{waypoints[activeSegmentIndex].elevationFt} FT</strong></div>
              <div>Solar Photogeneration: <strong className="text-amber-300">+{waypoints[activeSegmentIndex].solarHarvestRateKw} kW</strong></div>
              <div>Battery Reserve: <strong className="text-emerald-300">{waypoints[activeSegmentIndex].batterySocPct}%</strong></div>
            </div>
          </div>
        )}
      </div>

      {/* Autonomous AI Decision Matrix Logs */}
      <div className="p-3 rounded-xl bg-slate-900/60 border border-white/10 space-y-2">
        <div className="flex items-center justify-between text-[9px] font-mono text-white/60">
          <span className="uppercase flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            Omega Supra Decision Stream (Live Autonomous Adjustments)
          </span>
          <span className="text-emerald-400 font-bold">Latency: {neuralInferenceLatencyMs} ms</span>
        </div>

        <div className="space-y-1.5">
          <div className="p-2 rounded bg-black/30 border border-white/5 text-[9px] font-mono text-white/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>[SOLAR_SERVO_ALIGN]: Adjusting rooftop collector panels +3.2° to track Azimuth {sunAzimuth}° at incident angle {sunElevation}°.</span>
            </div>
            <span className="text-amber-300 font-bold">+0.38 kW Recapture</span>
          </div>

          <div className="p-2 rounded bg-black/30 border border-white/5 text-[9px] font-mono text-white/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>[AERO_REGULATION]: Lowering air suspension 12mm across high-speed stretch to reduce frontal drag coefficient to Cd 0.185.</span>
            </div>
            <span className="text-cyan-300 font-bold">-6.2 Wh/mi Draw</span>
          </div>

          <div className="p-2 rounded bg-black/30 border border-white/5 text-[9px] font-mono text-white/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amethyst-400" />
              <span>[1177_ENDURANCE_VERIFY]: HydroSyn77 kinetic dissipation buffer locked. 1,177-mile destination guaranteed with 38.4% surplus reserve.</span>
            </div>
            <span className="text-emerald-300 font-bold">Endurance OK</span>
          </div>
        </div>
      </div>
    </div>
  );
}
