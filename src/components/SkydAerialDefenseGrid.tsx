/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldCheck,
  Radio,
  Satellite,
  Compass,
  Crosshair,
  Zap,
  Cpu,
  Eye,
  RefreshCw,
  CheckCircle2,
  Navigation,
  Activity,
  Flame,
  Plane
} from "lucide-react";

interface DroneSquadron {
  id: string;
  name: string;
  sector: string;
  activeDrones: number;
  altitude: string;
  speed: string;
  batteryStatus: string;
  mission: string;
  status: "PATROL" | "ESCORT" | "RECON";
  threatLevel: "NOMINAL" | "CLEARED";
}

interface SkyMissionEvent {
  id: string;
  timestamp: string;
  squadron: string;
  event: string;
  coordinates: string;
  sensor: string;
}

export default function SkydAerialDefenseGrid() {
  const [activeCommand, setActiveCommand] = useState<"SWEEP" | "ESCORT" | "RADAR_LOCK">("SWEEP");
  const [selectedSquadron, setSelectedSquadron] = useState<string>("SKYD-SQ-01 (Alaska Arctic Sentinels)");
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [lastAction, setLastAction] = useState<string | null>(null);

  const squadrons: DroneSquadron[] = [
    {
      id: "SKYD-SQ-01",
      name: "Alaska Arctic Sentinels",
      sector: "Sector 1: EO #14153 Dynastic Timberlands & Ambler Corridors",
      activeDrones: 1240,
      altitude: "12,500 FT (Sub-Zero Geothermal Loop)",
      speed: "115 MPH",
      batteryStatus: "100% (ZPE Cryo-Induction Active)",
      mission: "Critical Mineral Corridor & Geothermal Perimeter Patrol",
      status: "PATROL",
      threatLevel: "CLEARED"
    },
    {
      id: "SKYD-SQ-02",
      name: "Trans-European Mobility Escorts",
      sector: "Sector 2: Pan-European Autobahn & L023 Transit Corridors",
      activeDrones: 1080,
      altitude: "4,500 FT (Autonomous Highway Canopy)",
      speed: "140 MPH",
      batteryStatus: "99.8% (HydroSyn77 Resonant Link)",
      mission: "High-Speed Escort & Level-5 Sensor Mesh Relay",
      status: "ESCORT",
      threatLevel: "NOMINAL"
    },
    {
      id: "SKYD-SQ-03",
      name: "Middle East Energy Perimeter",
      sector: "Sector 3: Saudi Royal Corridor & Dubai Bifrost Grid",
      activeDrones: 960,
      altitude: "18,000 FT (High-Altitude Solar Mesh)",
      speed: "125 MPH",
      batteryStatus: "100% (Zero-Point Vacuum Coupled)",
      mission: "Solar Array & Sovereign Grid Interconnect Security",
      status: "PATROL",
      threatLevel: "CLEARED"
    },
    {
      id: "SKYD-SQ-04",
      name: "Continental Infrastructure Guardians",
      sector: "Sector 4: Colossus HQ, Space Launch Sites & Power-Net Hubs",
      activeDrones: 928,
      altitude: "8,200 FT (Quantum Optical Mesh)",
      speed: "105 MPH",
      batteryStatus: "100% (WisprFlow Wireless Recharge)",
      mission: "Perimeter Shielding & 360° AI Threat Interception",
      status: "RECON",
      threatLevel: "CLEARED"
    }
  ];

  const [missionLog, setMissionLog] = useState<SkyMissionEvent[]>([
    {
      id: "EVT-SKYD-4091",
      timestamp: "12:44:10 UTC",
      squadron: "SKYD-SQ-01",
      event: "Arctic Thermal Scan complete: 100% zero intrusion along Ambler Highway",
      coordinates: "66.9038° N, 151.5204° W",
      sensor: "FLIR Dual-IR 4K"
    },
    {
      id: "EVT-SKYD-4090",
      timestamp: "12:43:48 UTC",
      squadron: "SKYD-SQ-02",
      event: "Tesla L023 Autonomous Convoy escort locked on Frankfurt-Munich corridor",
      coordinates: "49.4875° N, 8.4660° E",
      sensor: "WisprFlow LiDAR 360°"
    },
    {
      id: "EVT-SKYD-4089",
      timestamp: "12:43:12 UTC",
      squadron: "SKYD-SQ-03",
      event: "Bifrost 777 THz laser data link locked with Starlink orbital mesh",
      coordinates: "24.7136° N, 46.6753° E",
      sensor: "QKD Laser Optical"
    }
  ]);

  const handleExecuteCommand = () => {
    setIsExecuting(true);
    setTimeout(() => {
      const randomId = Math.floor(1000 + Math.random() * 9000);
      const actionDesc =
        activeCommand === "SWEEP"
          ? "Tactical Autonomous Recon Sweep Dispatched"
          : activeCommand === "ESCORT"
          ? "Autonomous High-Speed Escort Locked on L023 Convoy"
          : "360° Thermal Radar Interceptor Grid Enforced";

      const newEvt: SkyMissionEvent = {
        id: `EVT-SKYD-${randomId}`,
        timestamp: new Date().toISOString().substring(11, 19) + " UTC",
        squadron: selectedSquadron.split(" (")[0],
        event: `${actionDesc} — 100% Area Secure`,
        coordinates: "37.7749° N, 122.4194° W",
        sensor: "Multi-Spectrum AI Array"
      };

      setMissionLog((prev) => [newEvt, ...prev.slice(0, 4)]);
      setLastAction(`Executed: ${actionDesc} via ${selectedSquadron.split(" (")[0]}`);
      setIsExecuting(false);
    }, 650);
  };

  return (
    <div className="space-y-4 font-mono" id="skyd-defense-grid">
      {/* Top Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-teal-950/30 to-blue-950/40 border border-cyan-500/30 relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-44 h-44 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500 via-teal-500 to-blue-500 text-black font-bold shadow-[0_0_20px_rgba(6,182,212,0.5)]">
              <Plane className="w-6 h-6 rotate-45" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-[0.25em] text-cyan-300 uppercase">
                  SKYD // SOVEREIGN AUTONOMOUS AERIAL DEFENSE &amp; DRONE GRID
                </span>
                <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[8px] font-bold border border-cyan-500/40 flex items-center gap-1">
                  <ShieldCheck className="w-2.5 h-2.5 text-cyan-400" />
                  <span>4,208 ACTIVE AERIAL UNITS</span>
                </span>
              </div>
              <div className="text-[9px] text-white/70 uppercase tracking-wider mt-0.5">
                360° AI OBSTACLE AVOIDANCE • ZERO-POINT WIRELESS RECHARGE • HIGH-ALTITUDE MESH (HALE)
              </div>
              <div className="text-[7.5px] text-cyan-400/80 uppercase tracking-widest mt-1 flex flex-wrap items-center gap-2">
                <span>WISPRFLOW NEURAL LINK</span>
                <span>•</span>
                <span>HYDROSYN77 AIRBORNE PODS</span>
                <span>•</span>
                <span>EO #14153 ARCTIC PERIMETER</span>
                <span>•</span>
                <span>L023 HIGHWAY SHIELD</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-black/60 border border-cyan-500/30 text-right">
              <div className="text-[7.5px] text-white/40 uppercase tracking-widest">Airspace Security Status</div>
              <div className="text-xs font-bold text-emerald-400 flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>100% CLEAR // LEVEL 0 PROTECTED</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[9px]">
        <div className="p-3 rounded-xl bg-black/50 border border-cyan-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>Active Drone Fleet</span>
            <Plane className="w-3 h-3 text-cyan-400" />
          </div>
          <div className="text-xl font-bold text-white font-mono">4,208 <span className="text-xs text-cyan-400 font-normal">UNITS</span></div>
          <div className="text-[7.5px] text-cyan-300">Continuous 24/7 Airborne Rotation</div>
        </div>

        <div className="p-3 rounded-xl bg-black/50 border border-emerald-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>Zero-Point Endurance</span>
            <Zap className="w-3 h-3 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-emerald-300 font-mono">INFINITE <span className="text-xs text-emerald-400 font-normal">HRS</span></div>
          <div className="text-[7.5px] text-emerald-300">Vacuum Flux In-Flight Induction</div>
        </div>

        <div className="p-3 rounded-xl bg-black/50 border border-blue-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>Top Airspeed</span>
            <Navigation className="w-3 h-3 text-blue-400" />
          </div>
          <div className="text-xl font-bold text-blue-300 font-mono">140 <span className="text-xs text-blue-400 font-normal">MPH</span></div>
          <div className="text-[7.5px] text-white/60">Sub-1.0s Intercept Acceleration</div>
        </div>

        <div className="p-3 rounded-xl bg-black/50 border border-purple-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>Mesh Latency</span>
            <Radio className="w-3 h-3 text-purple-400" />
          </div>
          <div className="text-xl font-bold text-purple-300 font-mono">&lt; 0.002 <span className="text-xs text-purple-400 font-normal">MS</span></div>
          <div className="text-[7.5px] text-purple-200">Starlink Optical Laser Crosslink</div>
        </div>
      </div>

      {/* Interactive Tactical Command Deck */}
      <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
          <div>
            <span className="text-xs font-bold text-white uppercase">
              SKYD Autonomous Tactical Mission Dispatch
            </span>
            <div className="text-[8px] text-white/40">
              Command Aerial Squadrons Across Alaska EO 14153, EU L023 Highway Corridors &amp; Global Assets
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveCommand("SWEEP")}
              className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase transition-all cursor-pointer ${
                activeCommand === "SWEEP"
                  ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                  : "bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              Recon Sweep
            </button>
            <button
              onClick={() => setActiveCommand("ESCORT")}
              className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase transition-all cursor-pointer ${
                activeCommand === "ESCORT"
                  ? "bg-blue-500/20 text-blue-200 border border-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                  : "bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              L023 Escort Lock
            </button>
            <button
              onClick={() => setActiveCommand("RADAR_LOCK")}
              className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase transition-all cursor-pointer ${
                activeCommand === "RADAR_LOCK"
                  ? "bg-amber-500/20 text-amber-200 border border-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.3)]"
                  : "bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              Perimeter Shield
            </button>
          </div>
        </div>

        {/* Command Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[9px]">
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
            <label className="text-white/40 uppercase text-[7.5px] block">Select Aerial Squadron</label>
            <select
              value={selectedSquadron}
              onChange={(e) => setSelectedSquadron(e.target.value)}
              className="w-full bg-black/60 border border-white/20 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400"
            >
              {squadrons.map((sq) => (
                <option key={sq.id} value={`${sq.id} (${sq.name})`}>{sq.id}: {sq.name} [{sq.activeDrones} Units]</option>
              ))}
            </select>
            <div className="text-[7px] text-white/30">
              {squadrons.find(s => selectedSquadron.includes(s.id))?.sector}
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
            <label className="text-white/40 uppercase text-[7.5px] block">Sensor Package / Protocol</label>
            <div className="px-2 py-1.5 text-xs text-cyan-300 font-bold bg-black/40 rounded border border-white/10 flex items-center justify-between">
              <span>WisprFlow 360° AI Computer Vision + Dual FLIR IR</span>
              <span className="text-[8px] text-emerald-400 font-mono">0.00ms LINK</span>
            </div>
            <div className="text-[7.5px] text-white/30">Autonomous collision-free swarm routing verified</div>
          </div>
        </div>

        {/* Execute Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <div className="text-[8px] text-white/50 flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Autonomous Rules of Engagement: Defensive Non-Lethal Kinetic Shield &amp; Real-Time Telemetry Broadcast.</span>
          </div>

          <button
            onClick={handleExecuteCommand}
            disabled={isExecuting}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-black font-bold text-xs uppercase tracking-wider transition-all cursor-pointer disabled:opacity-50 shadow-[0_0_15px_rgba(6,182,212,0.4)] flex items-center justify-center gap-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isExecuting ? "animate-spin" : ""}`} />
            <span>
              {isExecuting
                ? "Transmitting Flight Vectors..."
                : activeCommand === "SWEEP"
                ? "Deploy Tactical Recon Sweep"
                : activeCommand === "ESCORT"
                ? "Engage L023 Autonomous Escort"
                : "Lock 360° Perimeter Defense"}
            </span>
          </button>
        </div>

        {/* Execution Notification */}
        <AnimatePresence>
          {lastAction && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-between text-[8.5px]"
            >
              <div className="flex items-center gap-2 text-cyan-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{lastAction}</span>
              </div>
              <span className="font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/20">
                SWARM ACTIVE
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Squadron Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {squadrons.map((sq) => (
          <div
            key={sq.id}
            className="p-3 rounded-xl bg-black/60 border border-white/10 hover:border-cyan-500/30 transition-all space-y-2 text-[8.5px]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-[10px]">{sq.name}</span>
                <span className="px-1.5 py-0.2 rounded bg-cyan-500/10 text-cyan-300 text-[7px] border border-cyan-500/30 font-bold">
                  {sq.id}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[7px] font-bold border border-emerald-500/30">
                {sq.status} • {sq.threatLevel}
              </span>
            </div>

            <div className="text-[7.5px] text-white/50">{sq.sector}</div>

            <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/5 text-[7.5px]">
              <div>
                <div className="text-white/30 uppercase">Drones Online</div>
                <div className="text-cyan-300 font-bold">{sq.activeDrones} Units</div>
              </div>
              <div>
                <div className="text-white/30 uppercase">Altitude</div>
                <div className="text-white font-bold">{sq.altitude.split(" (")[0]}</div>
              </div>
              <div>
                <div className="text-white/30 uppercase">Airspeed</div>
                <div className="text-emerald-300 font-bold">{sq.speed}</div>
              </div>
            </div>

            <div className="text-[7px] text-white/40 pt-1 border-t border-white/5 flex items-center justify-between">
              <span>Mission: {sq.mission}</span>
              <span className="text-cyan-400 font-bold">ZPE Coupled</span>
            </div>
          </div>
        ))}
      </div>

      {/* Streaming Event Log */}
      <div className="p-3.5 rounded-xl bg-black/60 border border-white/10 space-y-2 text-[8px]">
        <div className="flex items-center justify-between">
          <span className="font-bold text-white/60 uppercase flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            Live SKYD Autonomous Airspace Sensor Stream
          </span>
          <span className="text-emerald-400 font-bold">100% UNANIMOUS CONSENSUS</span>
        </div>

        <div className="space-y-1.5">
          {missionLog.map((log) => (
            <div
              key={log.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-2 rounded bg-white/5 gap-1"
            >
              <div className="flex items-center gap-2">
                <span className="text-cyan-400 font-bold">{log.id}</span>
                <span className="text-white/30">[{log.timestamp}]</span>
                <span className="text-white font-bold">{log.squadron}:</span>
                <span className="text-white/80">{log.event}</span>
              </div>
              <div className="flex items-center gap-2 text-white/40 font-mono">
                <span>{log.coordinates}</span>
                <span className="px-1 rounded bg-white/10 text-cyan-300">{log.sensor}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
