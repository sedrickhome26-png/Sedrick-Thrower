/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Zap, ArrowRightLeft, BatteryCharging, Share2, Activity } from "lucide-react";

export default function PowerRedistribution() {
  const powerNodes = [
    { name: "H100 Cluster Alpha", load: 78, excess: 22, status: "Redistributing" },
    { name: "Orbital Relay S1", load: 45, excess: 55, status: "Converting" },
    { name: "Mobile Mobility Link", load: 92, excess: 8, status: "Stabilizing" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-yellow-500/10 text-yellow-400">
            <Zap className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-yellow-400 uppercase tracking-widest">Generator Conversion</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Excess Power Redistribution Matrix</div>
          </div>
        </div>
        <div className="flex items-center gap-2 px-2 py-0.5 rounded-full bg-yellow-500/10 border border-yellow-500/20">
          <ArrowRightLeft className="w-2.5 h-2.5 text-yellow-400" />
          <span className="text-[8px] font-mono text-yellow-400 font-bold uppercase tracking-widest">Active Sink</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {powerNodes.map((node, i) => (
          <motion.div
            key={node.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 group hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white/5 text-white/40">
                  <BatteryCharging className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">{node.name}</div>
                  <div className="text-[8px] font-mono text-white/20 uppercase">Load: {node.load}%</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[9px] font-mono font-bold text-yellow-400 uppercase tracking-widest">+{node.excess}% Excess</div>
                <div className="text-[7px] font-mono text-white/20 uppercase">{node.status}</div>
              </div>
            </div>

            <div className="relative h-1.5 w-full bg-white/5 rounded-full overflow-hidden flex">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${node.load}%` }}
                transition={{ duration: 1.5 }}
                className="h-full bg-white/20"
              />
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${node.excess}%` }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="h-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]"
              />
            </div>

            <div className="flex items-center justify-between text-[7px] font-mono uppercase text-white/20">
               <div className="flex items-center gap-1">
                 <Share2 className="w-2 h-2" />
                 <span>Target: Global Redistribution Grid</span>
               </div>
               <div className="flex items-center gap-1">
                 <Activity className="w-2 h-2" />
                 <span>Efficiency: 99.9%</span>
               </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-2 rounded-lg bg-yellow-500/5 border border-yellow-500/10 flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-mono text-white/40 uppercase">Total Recovered Flux</span>
          <span className="text-[10px] font-mono text-yellow-400 font-bold">14.4 GW // SUSTAINED</span>
        </div>
        <div className="text-[7px] font-mono text-white/20 uppercase tracking-widest text-center mt-1">
          Grid Consensus: Sovereign Power Protocol Active
        </div>
      </div>
    </div>
  );
}
