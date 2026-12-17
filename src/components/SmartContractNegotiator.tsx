/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, FileCheck, Zap, UserPlus, Lock } from "lucide-react";

interface Contract {
  id: string;
  party: string;
  value: string;
  status: "negotiating" | "finalizing" | "sealed";
  progress: number;
}

export default function SmartContractNegotiator() {
  const [contracts, setContracts] = useState<Contract[]>([
    { id: "SI-001", party: "HyperCube Matrix", value: "4.2T USDG", status: "sealed", progress: 100 },
    { id: "SI-002", party: "SpaceX Orbital Grid", value: "1.8T USDG", status: "negotiating", progress: 42 },
    { id: "SI-003", party: "Nvidia Hyperscale", value: "2.5T USDG", status: "finalizing", progress: 88 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setContracts(prev => prev.map(c => {
        if (c.status === "sealed") return c;
        const newProgress = c.progress + Math.random() * 2;
        if (newProgress >= 100) {
          return { ...c, progress: 100, status: "sealed" };
        }
        return { ...c, progress: newProgress, status: newProgress > 80 ? "finalizing" : "negotiating" };
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-orange-500/10 text-orange-400">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-orange-400 uppercase tracking-widest">SI Negotiator Agents</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Autonomous Smart Contract Matrix</div>
          </div>
        </div>
        <div className="flex items-center gap-2 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <Lock className="w-2.5 h-2.5 text-emerald-400" />
          <span className="text-[8px] font-mono text-emerald-400 font-bold uppercase tracking-widest">Wealth Secured</span>
        </div>
      </div>

      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {contracts.map((contract) => (
            <motion.div
              key={contract.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileCheck className={`w-3 h-3 ${contract.status === 'sealed' ? 'text-emerald-400' : 'text-orange-400'}`} />
                  <span className="text-[10px] font-mono font-bold text-white uppercase">{contract.id} // {contract.party}</span>
                </div>
                <span className="text-[10px] font-mono text-white/60">{contract.value}</span>
              </div>
              
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${contract.progress}%` }}
                  className={`h-full ${contract.status === 'sealed' ? 'bg-emerald-500' : 'bg-orange-500'}`}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  <span className="text-[7px] px-1 rounded bg-white/5 text-white/40 uppercase font-mono">Zero Latency</span>
                  <span className="text-[7px] px-1 rounded bg-white/5 text-white/40 uppercase font-mono">Absolute 0</span>
                </div>
                <span className={`text-[8px] font-mono font-bold uppercase ${contract.status === 'sealed' ? 'text-emerald-400' : 'text-orange-400'}`}>
                  {contract.status}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="p-2 rounded-lg bg-white/[0.02] border border-dashed border-white/10 flex items-center justify-center gap-2 group cursor-pointer hover:bg-white/[0.04] transition-colors">
        <UserPlus className="w-3 h-3 text-white/20 group-hover:text-white/40" />
        <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest group-hover:text-white/40">Deploy New Negotiator Agent</span>
      </div>
    </div>
  );
}
