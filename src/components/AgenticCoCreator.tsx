/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { PenTool, Box, Zap, Globe, Cpu } from "lucide-react";

export default function AgenticCoCreator() {
  const workflows = [
    { name: "Propulsion Matrix", status: "Processing", agent: "AETHERIS-01", completion: 65, color: "text-cyan-400" },
    { name: "Neural Interface V18", status: "Iterating", agent: "AETHERIS-02", completion: 42, color: "text-amethyst-400" },
    { name: "Wealth Protection Grid", status: "Active", agent: "AETHERIS-03", completion: 99, color: "text-emerald-400" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
            <PenTool className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">Agentic Co-Creator</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Autonomous Creative Workflows</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {workflows.map((flow, i) => (
          <div key={flow.name} className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 opacity-5">
              <Box className="w-12 h-12 text-white" />
            </div>
            
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-2">
                <Cpu className={`w-3 h-3 ${flow.color}`} />
                <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">{flow.name}</span>
              </div>
              <div className="flex items-center gap-1">
                <div className={`w-1 h-1 rounded-full bg-current animate-pulse ${flow.color}`} />
                <span className={`text-[8px] font-mono font-bold ${flow.color} uppercase`}>{flow.agent}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 relative z-10">
              <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${flow.completion}%` }}
                  transition={{ duration: 1.5, delay: i * 0.2 }}
                  className={`h-full ${flow.color === 'text-cyan-400' ? 'bg-cyan-500' : flow.color === 'text-amethyst-400' ? 'bg-amethyst-500' : 'bg-emerald-500'}`}
                />
              </div>
              <span className="text-[10px] font-mono text-white/40">{flow.completion}%</span>
            </div>

            <div className="flex items-center justify-between text-[7px] font-mono uppercase tracking-widest text-white/20 relative z-10">
              <div className="flex items-center gap-1">
                <Zap className="w-2.5 h-2.5" />
                <span>Zero Latency Processing</span>
              </div>
              <span>Status: {flow.status}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 p-2 rounded-lg bg-cyan-500/5 border border-cyan-500/10">
        <Globe className="w-3 h-3 text-cyan-400" />
        <span className="text-[8px] font-mono text-white/40 uppercase">Antigravity Design Sync: 100% Consensus</span>
      </div>
    </div>
  );
}
