/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Zap, Battery, Sun, Wind } from "lucide-react";

export default function TeslaEnergyGrid() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-red-500/10 text-red-400">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-widest">Tesla Megapack 3</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Colossus Energy Grid // Active</div>
          </div>
        </div>
        <div className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <span className="text-[8px] font-mono text-emerald-400 font-bold uppercase tracking-widest">Stabilized</span>
        </div>
      </div>

      <div className="relative h-32 flex items-center justify-center bg-white/[0.02] rounded-xl border border-white/5 overflow-hidden">
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-10" 
             style={{ backgroundImage: 'radial-gradient(circle, #f87171 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        
        {/* Central Hub */}
        <div className="relative z-10 flex flex-col items-center">
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="p-3 rounded-full bg-red-500/20 border border-red-500/40 shadow-[0_0_20px_rgba(239,68,68,0.3)]"
          >
            <Battery className="w-8 h-8 text-red-400" />
          </motion.div>
          <div className="text-[10px] font-mono font-bold text-white mt-2 uppercase">Colossus Array</div>
        </div>

        {/* Energy Flow Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <motion.path
            d="M 20 20 Q 150 50 150 80"
            fill="none"
            stroke="#f87171"
            strokeWidth="1"
            strokeDasharray="4 4"
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: -20 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="opacity-30"
          />
          <motion.path
            d="M 280 20 Q 150 50 150 80"
            fill="none"
            stroke="#f87171"
            strokeWidth="1"
            strokeDasharray="4 4"
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: 20 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="opacity-30"
          />
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
          <Sun className="w-3 h-3 text-amber-400 mb-1" />
          <div className="text-[7px] text-white/30 uppercase font-mono tracking-widest">Solar</div>
          <div className="text-xs font-mono font-bold text-white">4.2 GW</div>
        </div>
        <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
          <Wind className="w-3 h-3 text-blue-400 mb-1" />
          <div className="text-[7px] text-white/30 uppercase font-mono tracking-widest">Wind</div>
          <div className="text-xs font-mono font-bold text-white">2.8 GW</div>
        </div>
        <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
          <Zap className="w-3 h-3 text-red-400 mb-1" />
          <div className="text-[7px] text-white/30 uppercase font-mono tracking-widest">Output</div>
          <div className="text-xs font-mono font-bold text-emerald-400">98%</div>
        </div>
      </div>
    </div>
  );
}
