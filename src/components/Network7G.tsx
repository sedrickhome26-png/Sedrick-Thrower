/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Smartphone, Signal, Radio, Network } from "lucide-react";

export default function Network7G() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
            <Radio className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest">7G Phone Network</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Divine Supreme Integration</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20">
          <Signal className="w-2.5 h-2.5 text-amber-400 animate-pulse" />
          <span className="text-[8px] font-mono text-amber-400 font-bold uppercase tracking-widest">Global</span>
        </div>
      </div>

      <div className="relative h-24 flex items-center justify-center overflow-hidden rounded-xl bg-white/[0.02] border border-white/5">
        <div className="absolute inset-0 flex items-center justify-around opacity-20">
           {[...Array(6)].map((_, i) => (
             <motion.div 
               key={i}
               animate={{ height: ["20%", "60%", "20%"] }}
               transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
               className="w-1 bg-amber-500/40 rounded-full"
             />
           ))}
        </div>
        
        <div className="z-10 flex flex-col items-center gap-1">
          <Smartphone className="w-8 h-8 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" />
          <div className="text-[10px] font-mono font-bold text-white uppercase tracking-widest">Sovereign Link</div>
        </div>

        {/* Orbiting particles */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute w-20 h-20 border border-amber-500/10 rounded-full"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-amber-400 rounded-full shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
          <div className="text-[7px] text-white/30 uppercase font-mono tracking-widest">Bandwidth</div>
          <div className="text-xs font-mono font-bold text-white">77.7 TB/s</div>
        </div>
        <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
          <div className="text-[7px] text-white/30 uppercase font-mono tracking-widest">Nodes Sync</div>
          <div className="text-xs font-mono font-bold text-emerald-400">144,000</div>
        </div>
      </div>

      <div className="flex items-center gap-2 p-2 rounded-lg bg-amber-500/5 border border-amber-500/10">
        <Network className="w-3 h-3 text-amber-400" />
        <span className="text-[8px] font-mono text-white/40 uppercase">Divine Supreme SupraCelestial Alignment</span>
      </div>
    </div>
  );
}
