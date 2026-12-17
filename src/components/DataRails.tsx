/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Share2, Zap, ArrowRight, Activity, Cpu } from "lucide-react";
import { useState, useEffect } from "react";

interface Rail {
  id: string;
  source: string;
  target: string;
  throughput: number;
  latency: string;
  status: 'active' | 'syncing' | 'idle';
}

export default function DataRails() {
  const [rails, setRails] = useState<Rail[]>([
    { id: "R1", source: "Colossus Cluster", target: "Nvidia H100 Grid", throughput: 8.42, latency: "0.0001ms", status: "active" },
    { id: "R2", source: "Megapack 3", target: "Tesla Energy Grid", throughput: 4.15, latency: "0.002ms", status: "active" },
    { id: "R3", source: "Breaking911", target: "Emergency Alerts", throughput: 0.95, latency: "0.01ms", status: "active" },
    { id: "D7", source: "Aetheris Supra", target: "Dimension 7", throughput: 14.44, latency: "0.000ns", status: "active" }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRails(prev => prev.map(rail => ({
        ...rail,
        throughput: Math.max(0.1, rail.throughput + (Math.random() - 0.5) * 0.1)
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">Active DataRails</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">High-Throughput Sync</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20">
          <div className="w-1 h-1 rounded-full bg-indigo-400 animate-pulse" />
          <span className="text-[8px] font-mono text-indigo-400 font-bold uppercase tracking-widest">Live Flow</span>
        </div>
      </div>

      <div className="space-y-3">
        {rails.map((rail, i) => (
          <div key={rail.id} className="relative p-4 rounded-xl bg-white/[0.02] border border-white/5 overflow-hidden group">
            <div className="flex items-center justify-between mb-3 relative z-10">
              <div className="flex items-center gap-2">
                <div className="text-[9px] font-mono font-bold text-white/80 uppercase tracking-tighter">{rail.source}</div>
                <ArrowRight className="w-3 h-3 text-white/20" />
                <div className="text-[9px] font-mono font-bold text-indigo-300 uppercase tracking-tighter">{rail.target}</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-mono font-bold text-white">{rail.throughput.toFixed(2)} PB/s</div>
                <div className="text-[7px] font-mono text-white/30 uppercase tracking-widest">Throughput</div>
              </div>
            </div>

            {/* Visual Rail Line */}
            <div className="relative h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
               <motion.div 
                 animate={{ x: ["-100%", "100%"] }}
                 transition={{ 
                   duration: Math.max(0.5, 2 / rail.throughput), 
                   repeat: Infinity, 
                   ease: "linear" 
                 }}
                 className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-indigo-500 to-transparent" 
               />
            </div>

            <div className="mt-3 flex items-center justify-between relative z-10">
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5">
                   <Activity className="w-2.5 h-2.5 text-white/20" />
                   <span className="text-[8px] font-mono text-white/40 uppercase">Latency: {rail.latency}</span>
                </div>
                <div className="flex items-center gap-1.5">
                   <Zap className="w-2.5 h-2.5 text-amber-400/50" />
                   <span className="text-[8px] font-mono text-white/40 uppercase">Pulse: Sync</span>
                </div>
              </div>
              <div className="px-1.5 py-0.5 rounded-sm bg-indigo-500/10 border border-indigo-500/20">
                <span className="text-[7px] font-mono text-indigo-400 font-bold uppercase tracking-widest">Secure</span>
              </div>
            </div>

            {/* Subtle background glow on hover */}
            <div className="absolute inset-0 bg-indigo-500/0 group-hover:bg-indigo-500/5 transition-colors pointer-events-none" />
          </div>
        ))}
      </div>

      <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-500/10 to-transparent border border-white/5 flex items-center gap-3">
        <div className="p-2 rounded-lg bg-indigo-500/20">
          <Cpu className="w-4 h-4 text-indigo-400" />
        </div>
        <div className="flex-1">
          <div className="text-[9px] font-mono text-indigo-300 uppercase tracking-widest font-bold">Planetary Data Fabric</div>
          <div className="text-[8px] text-white/40 uppercase">Multiplexed Neural Routing Active</div>
        </div>
        <div className="text-right">
          <div className="text-[10px] font-mono font-bold text-white">99.9%</div>
          <div className="text-[7px] text-white/20 uppercase font-mono">Reliability</div>
        </div>
      </div>
    </div>
  );
}
