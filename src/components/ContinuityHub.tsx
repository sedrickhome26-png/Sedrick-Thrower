/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Smartphone, Car, Repeat, Zap, Layers } from "lucide-react";

export default function ContinuityHub() {
  const platforms = [
    { name: "Apple CarPlay", status: "Connected", icon: Smartphone, color: "text-white" },
    { name: "Android Auto", status: "Connected", icon: Smartphone, color: "text-emerald-400" },
    { name: "Continuity Engine", status: "Active", icon: Repeat, color: "text-cyan-400" },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        {platforms.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + i * 0.1 }}
            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/5 transition-colors"
          >
            <p.icon className={`w-4 h-4 ${p.color}`} />
            <div className="text-[8px] font-mono text-center uppercase tracking-tighter text-white/40 leading-none">
              {p.name}
            </div>
            <div className="text-[9px] font-bold text-white/80">{p.status}</div>
          </motion.div>
        ))}
      </div>

      <div className="relative p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 border border-white/5 overflow-hidden">
        <div className="absolute top-0 right-0 p-2">
          <Zap className="w-3 h-3 text-cyan-400 animate-pulse" />
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-white/5">
            <Layers className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="flex-1">
            <div className="text-[9px] font-mono text-cyan-300 uppercase tracking-widest font-bold">Celestial PowerGrid</div>
            <div className="text-[8px] text-white/40 uppercase">Unlimited Backup Online</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-mono font-bold text-white">∞ Pwr</div>
          </div>
        </div>
        <div className="mt-3 h-1 w-full bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="h-full w-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-cyan-500 bg-[length:200%_auto]" 
          />
        </div>
      </div>
    </div>
  );
}
