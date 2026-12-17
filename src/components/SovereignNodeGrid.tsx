/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Cpu, Server, Activity } from "lucide-react";

export default function SovereignNodeGrid() {
  const nodes = Array.from({ length: 64 }, (_, i) => ({
    id: i,
    load: Math.random() * 100,
    active: Math.random() > 0.1
  }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">Sovereign Node Matrix</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">23B Celestial // 8.3B Financial // 144k Witnessing</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-8 gap-1 p-2 bg-black/40 rounded-xl border border-white/5">
        {nodes.map((node) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: 1,
              backgroundColor: node.active ? (node.load > 80 ? 'rgba(239, 68, 68, 0.4)' : 'rgba(52, 211, 153, 0.4)') : 'rgba(255, 255, 255, 0.05)'
            }}
            transition={{ duration: 0.5, delay: node.id * 0.01 }}
            className="aspect-square rounded-[2px] relative group"
          >
            {node.active && (
              <motion.div
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 2 }}
                className="absolute inset-0 bg-current rounded-[2px]"
              />
            )}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-black/80 flex items-center justify-center pointer-events-none z-10 transition-opacity">
               <span className="text-[6px] font-mono text-white">{node.load.toFixed(0)}%</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Server className="w-3 h-3 text-white/40" />
            <span className="text-[7px] text-white/30 uppercase font-mono tracking-widest">Efficiency</span>
          </div>
          <span className="text-[10px] font-mono font-bold text-white">99.8%</span>
        </div>
        <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-3 h-3 text-white/40" />
            <span className="text-[7px] text-white/30 uppercase font-mono tracking-widest">Throughput</span>
          </div>
          <span className="text-[10px] font-mono font-bold text-emerald-400">144 EB/s</span>
        </div>
      </div>
    </div>
  );
}
