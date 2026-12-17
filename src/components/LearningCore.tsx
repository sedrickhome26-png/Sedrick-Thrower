/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Brain, Zap, Target, Network, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";

export default function LearningCore() {
  const [learningDelta, setLearningDelta] = useState(0.0001);
  const [activeTask, setActiveTask] = useState("Solar Flux Optimization");

  const tasks = [
    "Solar Flux Optimization",
    "Battery Ion Refinement",
    "Drone Swarm Syncing",
    "Entropy Deduction",
    "Mutualistic Calibration"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLearningDelta(prev => prev + (Math.random() * 0.00005));
      if (Math.random() > 0.95) {
        setActiveTask(tasks[Math.floor(Math.random() * tasks.length)]);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">Self-Learning Core</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Algorithm Refinement Active</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[8px] font-mono text-emerald-400 font-bold uppercase tracking-widest">Live Evolution</span>
        </div>
      </div>

      <div className="relative p-4 rounded-xl bg-white/[0.02] border border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent pointer-events-none" />
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[8px] font-mono text-white/40 uppercase tracking-widest leading-none mb-1">Active Optimization Task</div>
            <div className="text-xs font-bold text-white flex items-center gap-2">
              <Target className="w-3 h-3 text-cyan-400" />
              {activeTask}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[8px] font-mono text-white/40 uppercase tracking-widest leading-none mb-1">Learning Delta</div>
            <div className="text-xs font-mono font-bold text-emerald-400">+{learningDelta.toFixed(6)}</div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center text-[9px] font-mono text-white/40">
            <span>Synaptic Weight Stability</span>
            <span className="text-emerald-400">99.98%</span>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
             <motion.div 
               animate={{ width: ["90%", "99%", "95%"] }}
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
               className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" 
             />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Zap className="w-3 h-3 text-amber-400" />
            <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest">Power Efficiency Gain</span>
          </div>
          <div className="text-sm font-mono font-bold text-amber-400">+1.24%</div>
        </div>
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Network className="w-3 h-3 text-indigo-400" />
            <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest">Swarm Sync Precision</span>
          </div>
          <div className="text-sm font-mono font-bold text-indigo-400">0.002ms</div>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
        <div className="relative">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-emerald-400 rounded-full"
          />
        </div>
        <div className="flex-1">
          <div className="text-[8px] font-mono text-white/40 uppercase tracking-widest leading-none mb-1">Self-Correction Matrix</div>
          <div className="text-[10px] font-bold text-white/80">Refining predictive maintenance presets...</div>
        </div>
      </div>
    </div>
  );
}
