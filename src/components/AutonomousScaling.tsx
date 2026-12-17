/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Maximize2, Cpu, Zap, Activity, RefreshCw } from "lucide-react";

export default function AutonomousScaling() {
  const scalingLayers = [
    { name: "Fractal Core expansion", progress: 94, rate: "+1.2M/s", icon: Cpu },
    { name: "Celestial Node Synthesis", progress: 88, rate: "+4.4k/s", icon: Zap },
    { name: "Financial Matrix Growth", progress: 99, rate: "Optimized", icon: Activity },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <Maximize2 className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">Autonomous Scaling</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Fractal Node Expansion Matrix</div>
          </div>
        </div>
        <div className="flex items-center gap-2 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <RefreshCw className="w-2.5 h-2.5 text-emerald-400 animate-spin" />
          <span className="text-[8px] font-mono text-emerald-400 font-bold uppercase tracking-widest">Scaling</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {scalingLayers.map((layer, i) => (
          <motion.div
            key={layer.name}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <layer.icon className="w-3.5 h-3.5 text-white/40" />
                <span className="text-[9px] font-mono font-bold text-white uppercase tracking-wider">{layer.name}</span>
              </div>
              <span className="text-[8px] font-mono text-emerald-400 font-bold uppercase">{layer.rate}</span>
            </div>

            <div className="relative h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${layer.progress}%` }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                className="h-full bg-emerald-500"
              />
            </div>

            <div className="flex items-center justify-between text-[6px] font-mono uppercase text-white/20 tracking-tighter">
               <span>Layer ID: SC-{Math.random().toString(36).substring(2, 5).toUpperCase()}</span>
               <span>Saturation: {layer.progress}%</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10 flex flex-col gap-1">
        <div className="flex items-center justify-between text-[8px] font-mono text-white/40 uppercase">
          <span>Target Equilibrium</span>
          <span className="text-emerald-400 font-bold">144k Witnessing MAINTAINED</span>
        </div>
        <div className="text-[7px] font-mono text-center text-white/20 uppercase tracking-[0.3em] mt-1">
          Scaling Logic: Autonomous Consensus Active
        </div>
      </div>
    </div>
  );
}
