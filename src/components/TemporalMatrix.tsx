/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles, Box, ShieldEllipsis, Timer } from "lucide-react";
import GlassPanel from "./GlassPanel";

export default function TemporalMatrix() {
  const modules = [
    { 
      id: "spark", 
      name: "Google Spark", 
      val: "94%", 
      desc: "Burst Compute Intensity", 
      icon: Sparkles, 
      color: "text-amber-400" 
    },
    { 
      id: "hypercube", 
      name: "HyperCube", 
      val: "7-DIM", 
      desc: "Static Volumetric Density", 
      icon: Box, 
      color: "text-indigo-400" 
    },
    { 
      id: "kalungi", 
      name: "Kalungi", 
      val: "0.00ns", 
      desc: "Zero Latency Buffer", 
      icon: ShieldEllipsis, 
      color: "text-emerald-400" 
    }
  ];

  return (
    <div className="space-y-6">
      {/* Dual Temporal Sequence */}
      <div className="grid grid-cols-2 gap-3">
        {/* Kairos Sequence */}
        <div className="flex flex-col gap-2 p-3 rounded-xl bg-amethyst-500/10 border border-amethyst-500/20 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-amethyst-500/5 to-transparent animate-pulse" />
          <div className="flex items-center gap-2 relative z-10">
            <Timer className="w-3 h-3 text-amethyst-400" />
            <span className="text-[7px] font-mono text-amethyst-300 uppercase tracking-[0.2em] font-bold">Kairos Sequence</span>
          </div>
          <div className="text-xs font-mono font-bold text-white holograph-glow relative z-10">
            ∑ K-4FB2.A9X
          </div>
          <div className="text-[7px] font-mono text-white/20 uppercase tracking-tighter relative z-10">Opportune Moment // ACTIVE</div>
        </div>

        {/* Kronos Sequence */}
        <div className="flex flex-col gap-2 p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent animate-pulse" />
          <div className="flex items-center gap-2 relative z-10">
            <Timer className="w-3 h-3 text-cyan-400" />
            <span className="text-[7px] font-mono text-cyan-300 uppercase tracking-[0.2em] font-bold">Kronos Sequence</span>
          </div>
          <div className="text-xs font-mono font-bold text-white holograph-glow relative z-10">
            {new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
          <div className="text-[7px] font-mono text-white/20 uppercase tracking-tighter relative z-10">Linear Flux // STABLE</div>
        </div>
      </div>

      {/* Quantum Modules */}
      <div className="grid grid-cols-1 gap-3">
        {modules.map((mod, i) => (
          <motion.div
            key={mod.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + i * 0.1 }}
            className="group relative p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-amethyst-500/30 hover:bg-amethyst-500/5 transition-all flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl bg-white/5 group-hover:bg-amethyst-500/20 transition-colors ${mod.color} group-hover:scale-110 transition-transform duration-500`}>
                <mod.icon className="w-5 h-5 shadow-lg" />
              </div>
              <div>
                <h4 className="text-xs font-bold tracking-tight text-white group-hover:text-amethyst-300 transition-colors">{mod.name}</h4>
                <p className="text-[9px] text-white/30 uppercase tracking-widest mt-0.5 font-mono">{mod.desc}</p>
              </div>
            </div>
            <div className="text-right">
              <div className={`text-xl font-mono font-bold leading-none ${mod.color} drop-shadow-[0_0_5px_currentColor]`}>{mod.val}</div>
              <div className="flex gap-0.5 mt-2 justify-end">
                {[1, 2, 3, 4, 5].map((idx) => (
                  <div key={idx} className={`w-1 h-3 rounded-full ${idx <= 3 ? mod.color.replace('text-', 'bg-') : 'bg-white/10'}`} />
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
