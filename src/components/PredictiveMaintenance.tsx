/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Wrench, AlertTriangle, Activity, ShieldCheck, Sparkles, Cpu, BatteryCharging, Zap, Satellite, ShieldAlert, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";

interface ComponentStatus {
  id: string;
  name: string;
  health: number;
  temp: number;
  status: "OPTIMAL" | "WARNING" | "CRITICAL";
  icon: any;
  metric: string;
}

export default function PredictiveMaintenance() {
  const [prediction, setPrediction] = useState<string>("Initializing L023 entropy diagnostics...");
  const [isLoading, setIsLoading] = useState(false);
  const [lastScan, setLastScan] = useState<string>("--:--:--");

  const [components, setComponents] = useState<ComponentStatus[]>([
    { id: "C1", name: "Quark-Kinetic Engine", health: 99.8, temp: 32.4, status: "OPTIMAL", icon: Zap, metric: "2,300 HP" },
    { id: "C2", name: "HydroSyn77 Battery", health: 99.9, temp: 28.5, status: "OPTIMAL", icon: BatteryCharging, metric: "1,177 MI" },
    { id: "C3", name: "Zero-Point Energy Flux", health: 98.4, temp: -270.1, status: "OPTIMAL", icon: Cpu, metric: "+48.6 kW" },
    { id: "C4", name: "THOR Celestial Defense", health: 100.0, temp: 18.2, status: "OPTIMAL", icon: ShieldCheck, metric: "777 THz" },
    { id: "C5", name: "Power-Net Satellite", health: 87.5, temp: -45.0, status: "WARNING", icon: Satellite, metric: "60.0 Hz" },
  ]);

  const fetchPrediction = async () => {
    setIsLoading(true);
    setPrediction("Synthesizing L023 hardware telemetry & quantum variance...");
    try {
      const telemetryPayload = components.map(c => `${c.name} (${c.health}% SOH, ${c.temp}°C)`).join(", ");
      const res = await fetch("/api/predictive-maintenance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ telemetry: { 
          vehicle: "Tesla AETHERIS L023 v7",
          systems: telemetryPayload,
          entropy: 0.042,
          stability: 99.98
        }})
      });
      const data = await res.json();
      setPrediction(data.prediction);
      setLastScan(new Date().toLocaleTimeString('en-US', { hour12: false }));

      // Live production sensor telemetry variance tracking
      setComponents(prev => prev.map(c => ({
        ...c,
        health: Math.min(100, Math.max(0, c.health + (Math.random() - 0.3) * 0.5)),
        temp: c.temp + (Math.random() - 0.5) * 1.5,
        status: (c.health < 80) ? "CRITICAL" : (c.health < 92) ? "WARNING" : "OPTIMAL"
      })));
    } catch (e) {
      setPrediction("Maintenance analyzer sync failure. AETHERIS OS falling back to local heuristic lock.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPrediction();
    const interval = setInterval(fetchPrediction, 45000); // Auto-scan every 45s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4 font-mono">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20 text-amber-400 border border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400 uppercase tracking-widest">
              L023 Predictive Diagnostics
            </div>
            <div className="text-[8px] text-white/40 uppercase tracking-tighter mt-0.5">
              AETHERIS OS v4 AI Engine Active
            </div>
          </div>
        </div>
        <button 
          onClick={fetchPrediction}
          disabled={isLoading}
          className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center gap-1.5 disabled:opacity-50"
        >
          <Activity className={`w-3.5 h-3.5 text-amber-400 ${isLoading ? 'animate-spin' : ''}`} />
          <span className="text-[8px] font-bold uppercase text-amber-400/80 hidden sm:inline">Scan</span>
        </button>
      </div>

      {/* Components Grid */}
      <div className="grid grid-cols-1 gap-2">
        {components.map((c) => (
          <div key={c.id} className="p-2.5 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between relative overflow-hidden group hover:border-white/20 transition-all">
            <div className="flex items-center gap-2.5 relative z-10">
              <div className={`p-1.5 rounded-md ${
                c.status === 'OPTIMAL' ? 'bg-emerald-500/10 text-emerald-400' :
                c.status === 'WARNING' ? 'bg-amber-500/10 text-amber-400' :
                'bg-red-500/10 text-red-400 animate-pulse'
              }`}>
                <c.icon className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-[9.5px] font-bold text-white uppercase">{c.name}</div>
                <div className="flex items-center gap-2 text-[7.5px] text-white/50 uppercase mt-0.5">
                  <span>Temp: {c.temp.toFixed(1)}°C</span>
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  <span>Out: {c.metric}</span>
                </div>
              </div>
            </div>
            
            <div className="text-right relative z-10">
              <div className="text-sm font-bold text-white flex items-baseline justify-end gap-0.5">
                {c.health.toFixed(1)}<span className="text-[9px] text-white/40 font-normal">%</span>
              </div>
              <div className={`text-[7px] font-bold uppercase tracking-wider flex items-center justify-end gap-1 ${
                c.status === 'OPTIMAL' ? 'text-emerald-400' :
                c.status === 'WARNING' ? 'text-amber-400' :
                'text-red-400'
              }`}>
                {c.status === 'OPTIMAL' && <CheckCircle2 className="w-2 h-2" />}
                {c.status === 'WARNING' && <AlertTriangle className="w-2 h-2" />}
                {c.status === 'CRITICAL' && <ShieldAlert className="w-2 h-2" />}
                {c.status}
              </div>
            </div>
            
            {/* Background Health Bar */}
            <div className="absolute bottom-0 left-0 h-[2px] bg-white/5 w-full">
              <motion.div 
                className={`h-full ${
                  c.status === 'OPTIMAL' ? 'bg-emerald-500' :
                  c.status === 'WARNING' ? 'bg-amber-500' :
                  'bg-red-500'
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${c.health}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* AI Recommendation Box */}
      <div className="relative p-3.5 rounded-xl bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent border border-amber-500/20 overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-center justify-between mb-2.5 relative z-10">
          <div className="flex items-center gap-1.5 text-[8.5px] font-bold text-amber-400 uppercase tracking-widest">
            <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
            AETHERIS AI Maintenance Directive
          </div>
          <div className="text-[7px] text-white/40 uppercase">
            T-MINUS SCAN: {lastScan}
          </div>
        </div>
        
        <p className="text-[10px] text-white/80 leading-relaxed italic relative z-10 min-h-[40px] flex items-center">
          {isLoading ? (
            <span className="flex items-center gap-2 text-amber-400/60">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Processing entropy permutations...
            </span>
          ) : (
            `"${prediction}"`
          )}
        </p>
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-[8px] text-emerald-400 uppercase tracking-widest font-bold">Hardware Longevity Optimized</span>
        </div>
        <span className="text-[7.5px] text-white/30 uppercase">L023 Uptime: 99.999%</span>
      </div>
    </div>
  );
}

