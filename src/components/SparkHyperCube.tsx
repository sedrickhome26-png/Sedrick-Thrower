/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Box, Sparkles, Zap, Layers } from "lucide-react";

export default function SparkHyperCube() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
            <Box className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">Spark HyperCube</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Google Spark Infrastructure</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
          <Sparkles className="w-2.5 h-2.5 text-cyan-400" />
          <span className="text-[8px] font-mono text-cyan-400 font-bold uppercase tracking-widest">Computing</span>
        </div>
      </div>

      <div className="relative aspect-square max-w-[180px] mx-auto flex items-center justify-center">
        {/* Animated 3D-ish HyperCube Wireframe */}
        <motion.div 
          animate={{ rotateY: 360, rotateX: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="relative w-24 h-24 preserve-3d"
        >
          {/* Outer Cube */}
          <div className="absolute inset-0 border border-cyan-500/40" />
          <div className="absolute inset-0 border border-cyan-500/40 translate-z-12" />
          <div className="absolute inset-0 border border-cyan-500/40 -translate-z-12" />
          
          {/* Inner Core */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-4 bg-cyan-500/20 blur-xl rounded-full"
          />
          <div className="absolute inset-8 border-2 border-indigo-500/60 animate-pulse" />
        </motion.div>

        {/* Floating Data Points */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: [0, 1, 0],
                y: [0, -40],
                x: [(i - 1.5) * 40, (i - 1.5) * 40]
              }}
              transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
              className="absolute left-1/2 top-1/2 w-1 h-1 bg-cyan-400 rounded-full"
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-4">
        <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
          <div className="text-[7px] text-white/30 uppercase font-mono tracking-widest">Processing Force</div>
          <div className="text-xs font-mono font-bold text-white">4.2 EH/s</div>
        </div>
        <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
          <div className="text-[7px] text-white/30 uppercase font-mono tracking-widest">Shard Integrity</div>
          <div className="text-xs font-mono font-bold text-emerald-400">99.999%</div>
        </div>
      </div>

      <div className="flex items-center gap-2 p-2 rounded-lg bg-indigo-500/5 border border-indigo-500/10">
        <Layers className="w-3 h-3 text-indigo-400" />
        <span className="text-[8px] font-mono text-white/40 uppercase">Hyperledger Sync: V-Matrix Enabled</span>
      </div>
    </div>
  );
}
