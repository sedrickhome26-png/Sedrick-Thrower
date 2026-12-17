/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Gauge, Zap, Navigation, ShieldCheck, Compass, Mountain, BatteryCharging } from "lucide-react";

export default function VehicleMatrix() {
  const vehicles = [
    { 
      name: "Polaris RZR XP Extreme", 
      tech: "HydroSyn77 All-Terrain 4WD", 
      status: "Tactical Active", 
      metric: "1,177mi • 620Nm Torque", 
      color: "text-amber-400",
      type: "Extreme Off-Road Tactical UTV"
    },
    { 
      name: "Tesla L023 v7 QSE", 
      tech: "Quantum Synthesis Engine", 
      status: "Super-Cruise Active", 
      metric: "1,177mi • 963 HP Sustained", 
      color: "text-cyan-400",
      type: "Sovereign Executive Powertrain"
    },
    { 
      name: "Ram 1500 TRX / Aetheris", 
      tech: "STMicro SiC Heavy Haul", 
      status: "Fleet Hauling", 
      metric: "880 HP • Alaska Corridor", 
      color: "text-red-400",
      type: "Commercial Logistics"
    },
    { 
      name: "Tesla OG Roadster 2008 / Starman", 
      tech: "HydroSyn77 Solid-State Restomod", 
      status: "Heliocentric Orbit / Fleet Active", 
      metric: "850 HP • 1,177mi • 1.98s 0-60", 
      color: "text-rose-400",
      type: "Genesis EV Sports Car & Spacecraft"
    },
    { 
      name: "Jeep Wrangler Rubicon 392", 
      tech: "Arctic Cryo-Pack 4x4", 
      status: "EO 14153 Patrol", 
      metric: "-40°C Deep-Freeze Active", 
      color: "text-emerald-400",
      type: "Resource Frontier Defense"
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Mountain className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-cyan-400 to-red-400 uppercase tracking-widest">
              Sovereign Vehicle Matrix // RZR XP • Tesla L023 • CDJR
            </div>
            <div className="text-[8px] font-mono text-white/40 uppercase tracking-tighter">
              Polaris RZR XP All-Terrain • HydroSyn77 Core • Fleet Swarm Integration
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[7.5px] font-mono font-bold text-emerald-300 uppercase">
          <ShieldCheck className="w-2.5 h-2.5" />
          <span>LIVE PRODUCTION</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {vehicles.map((v, i) => (
          <motion.div
            key={v.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 group hover:bg-white/[0.04] transition-all cursor-default"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className={`p-1.5 rounded-lg bg-current/10 ${v.color}`}>
                  <Zap className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-[9.5px] font-mono font-bold text-white uppercase tracking-wider">{v.name}</div>
                  <div className="text-[7.5px] font-mono text-white/30 uppercase">{v.type}</div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-[8px] font-mono font-bold ${v.color} uppercase tracking-widest`}>{v.status}</div>
                <div className="text-[9px] font-mono text-white/70 font-bold">{v.metric}</div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1 border-t border-white/[0.04]">
              <Compass className="w-2.5 h-2.5 text-white/20" />
              <div className="flex-1 h-0.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                  className={`h-full w-1/3 ${
                    v.color === 'text-amber-400' 
                      ? 'bg-amber-400' 
                      : v.color === 'text-cyan-400' 
                      ? 'bg-cyan-400' 
                      : v.color === 'text-red-400' 
                      ? 'bg-red-400' 
                      : 'bg-emerald-400'
                  }`}
                />
              </div>
              <span className="text-[7px] font-mono text-white/30 uppercase">{v.tech}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-2 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between text-[7.5px] font-mono text-white/40 uppercase">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span>RZR XP & Global Fleet Telemetry: 100% Synced // Zero-Latency Swarm</span>
        </div>
        <span className="text-amber-400 font-bold">THOR ⚡ ALL-TERRAIN CERTIFIED</span>
      </div>
    </div>
  );
}
