/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Shield, Eye, DollarSign, CheckCircle2, AlertCircle, Landmark, Flame } from "lucide-react";

export default function DominanceAgenda() {
  const directives = [
    { 
      name: "Executive Order #14153", 
      status: "Active Mandate", 
      icon: Flame, 
      desc: "Unleashing Alaska's Resource Potential ($100Q Dynastic Timberlands, LNG & Critical Minerals).",
      color: "text-amber-400",
      bg: "bg-amber-500/10"
    },
    { 
      name: "Save America Act", 
      status: "Active", 
      icon: Shield, 
      desc: "Sovereign boundary enforcement and economic protection.",
      color: "text-red-400",
      bg: "bg-red-500/10"
    },
    { 
      name: "Clarity Act", 
      status: "Verified", 
      icon: Eye, 
      desc: "Absolute transparency in node consensus and revaluation.",
      color: "text-cyan-400",
      bg: "bg-cyan-500/10"
    },
    { 
      name: "XMONEY Protocol", 
      status: "Synchronized", 
      icon: DollarSign, 
      desc: "Universal liquidity baseline for zero-latency wealth.",
      color: "text-emerald-400",
      bg: "bg-emerald-500/10"
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amethyst-500/10 text-amethyst-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-amethyst-400 uppercase tracking-widest">Dominance Agenda</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Transparency & Clarity Framework</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {directives.map((directive, i) => (
          <motion.div
            key={directive.name}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 group hover:bg-white/[0.04] transition-all cursor-default"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-1.5 rounded-lg ${directive.bg} ${directive.color}`}>
                  <directive.icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">{directive.name}</div>
                  <div className="text-[8px] font-mono text-white/20 uppercase tracking-tighter">{directive.status}</div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <div className={`w-1 h-1 rounded-full ${directive.color.replace('text-', 'bg-')} animate-pulse`} />
                <span className={`text-[8px] font-mono font-bold ${directive.color} uppercase`}>Live</span>
              </div>
            </div>
            
            <p className="text-[8px] font-mono text-white/40 uppercase leading-relaxed tracking-tight">
              {directive.desc}
            </p>

            <div className="h-0.5 w-full bg-white/5 rounded-full overflow-hidden">
               <motion.div 
                 initial={{ x: "-100%" }}
                 animate={{ x: "100%" }}
                 transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                 className={`h-full w-1/4 ${directive.color.replace('text-', 'bg-')}`}
               />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-center gap-2">
         <AlertCircle className="w-3 h-3 text-amethyst-400/40" />
         <span className="text-[7px] font-mono text-white/20 uppercase tracking-[0.2em]">Dominance Agenda: 100% Transparency Verified</span>
      </div>
    </div>
  );
}
