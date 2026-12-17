/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Brain, Activity, Cpu, Radio } from "lucide-react";

export default function NeuralBridgeSync() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amethyst-500/10 text-amethyst-400">
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-amethyst-400 uppercase tracking-widest">Neural Bridge V17</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Brainwave Synchronization // Stable</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amethyst-500/10 border border-amethyst-500/20">
          <Activity className="w-2.5 h-2.5 text-amethyst-400 animate-pulse" />
          <span className="text-[8px] font-mono text-amethyst-400 font-bold uppercase tracking-widest">Linked</span>
        </div>
      </div>

      <div className="relative h-24 flex items-center justify-center rounded-xl bg-black/40 border border-white/5 overflow-hidden">
        {/* Waveform Visualization */}
        <div className="absolute inset-0 flex items-center justify-center gap-1">
          {[...Array(24)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                height: [
                  Math.random() * 40 + 10 + "%", 
                  Math.random() * 80 + 20 + "%", 
                  Math.random() * 40 + 10 + "%"
                ] 
              }}
              transition={{ 
                duration: 0.5 + Math.random() * 0.5, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
              className="w-1 bg-amethyst-500/30 rounded-full"
            />
          ))}
        </div>
        
        {/* Core Icon */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="p-2 rounded-full bg-black/60 border border-amethyst-500/20 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <Radio className="w-6 h-6 text-amethyst-400 animate-pulse" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-3 h-3 text-white/40" />
            <span className="text-[7px] text-white/30 uppercase font-mono tracking-widest">Latency</span>
          </div>
          <span className="text-[10px] font-mono font-bold text-white">0.002ns</span>
        </div>
        <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-3 h-3 text-white/40" />
            <span className="text-[7px] text-white/30 uppercase font-mono tracking-widest">Sync</span>
          </div>
          <span className="text-[10px] font-mono font-bold text-emerald-400">99.9%</span>
        </div>
      </div>

      <div className="text-[7px] font-mono text-white/20 uppercase text-center tracking-widest">
        Aetheris Neural Link // Protocol SABAOTH Active
      </div>
    </div>
  );
}
