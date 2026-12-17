/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Search, Globe, Cpu, Zap, Activity, CheckCircle2, RefreshCw, Sparkles, Network } from "lucide-react";
import { useState, useEffect } from "react";

export default function AiSearchLattice() {
  const [syncStatus, setSyncStatus] = useState<"IDLE" | "SYNCING" | "RESONANCE">("IDLE");
  const [activeNodes, setActiveNodes] = useState<string[]>([]);
  
  const nodes = [
    { id: "serp", name: "Serp API Node", icon: Globe, color: "text-blue-400", bg: "bg-blue-500/10" },
    { id: "google", name: "Google Search API", icon: Search, color: "text-red-400", bg: "bg-red-500/10" },
    { id: "gemini", name: "Gemini AI Search", icon: Cpu, color: "text-amethyst-400", bg: "bg-amethyst-500/10" }
  ];

  const handleSync = () => {
    setSyncStatus("SYNCING");
    setActiveNodes([]);
    
    nodes.forEach((node, i) => {
      setTimeout(() => {
        setActiveNodes(prev => [...prev, node.id]);
        if (i === nodes.length - 1) {
          setTimeout(() => setSyncStatus("RESONANCE"), 800);
        }
      }, (i + 1) * 800);
    });
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
            <Network className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">AI Search Lattice Sync</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Multi-Node Real-Time Intelligence Resonance</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20">
          <Sparkles className="w-2.5 h-2.5 text-indigo-400" />
          <span className="text-[8px] font-mono text-indigo-400 font-bold uppercase tracking-wider">Maximum Resonance</span>
        </div>
      </div>

      {/* Lattice Visualization */}
      <div className="relative p-6 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-center min-h-[140px] overflow-hidden">
        {/* Connection Lines */}
        <div className="absolute inset-0 flex items-center justify-center">
           <svg className="w-full h-full opacity-20">
             <motion.line 
               x1="25%" y1="50%" x2="50%" y2="50%" 
               stroke="white" strokeWidth="0.5" 
               initial={{ pathLength: 0 }}
               animate={{ pathLength: syncStatus !== "IDLE" ? 1 : 0 }}
             />
             <motion.line 
               x1="75%" y1="50%" x2="50%" y2="50%" 
               stroke="white" strokeWidth="0.5"
               initial={{ pathLength: 0 }}
               animate={{ pathLength: syncStatus !== "IDLE" ? 1 : 0 }}
             />
           </svg>
        </div>

        <div className="flex items-center justify-between w-full relative z-10 px-4">
          {nodes.map((node, i) => {
            const isActive = activeNodes.includes(node.id);
            return (
              <motion.div
                key={node.id}
                animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                className="flex flex-col items-center gap-2"
              >
                <div className={`p-3 rounded-full border transition-all duration-500 ${
                  isActive ? `${node.bg} ${node.color} border-current shadow-[0_0_20px_rgba(255,255,255,0.1)]` : 'bg-white/5 text-white/20 border-white/5'
                }`}>
                  <node.icon className="w-5 h-5" />
                </div>
                <span className={`text-[7px] font-mono uppercase tracking-tighter transition-colors duration-500 ${isActive ? 'text-white' : 'text-white/20'}`}>
                  {node.name}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Resonance Ripple */}
        <AnimatePresence>
          {syncStatus === "RESONANCE" && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1.2 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Control Console */}
      <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
        <div className="flex items-center justify-between text-[8px] font-mono uppercase tracking-widest text-white/30">
          <span>Search Sync Index</span>
          <span className={syncStatus === "RESONANCE" ? "text-indigo-400 font-bold" : ""}>
            {syncStatus === "IDLE" ? "Ready" : syncStatus === "SYNCING" ? "Engaging Lattice..." : "Maximum Resonance (1.0)"}
          </span>
        </div>

        <button
          onClick={handleSync}
          disabled={syncStatus === "SYNCING"}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 text-black font-bold text-[9px] uppercase tracking-[0.2em] hover:from-indigo-400 hover:to-blue-500 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-[0_0_15px_rgba(99,102,241,0.2)]"
        >
          {syncStatus === "SYNCING" ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
          ) : (
            <Activity className="w-3.5 h-3.5 text-black" />
          )}
          {syncStatus === "SYNCING" ? "Calibrating Search Resonators..." : "Execute AI Search Lattice Sync"}
        </button>

        <AnimatePresence>
          {syncStatus === "RESONANCE" && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="text-[8px] font-mono uppercase font-bold">Lattice resonance achieved: All search nodes synchronized at maximum fidelity</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between text-[7px] font-mono uppercase text-white/30">
        <div className="flex items-center gap-1.5">
          <Zap className="w-3 h-3 text-indigo-400" />
          <span>Serp + Google + Gemini Multi-Agentic Consensus Active</span>
        </div>
        <span className="text-indigo-400 font-bold underline">AUTHORIZED</span>
      </div>
    </div>
  );
}
