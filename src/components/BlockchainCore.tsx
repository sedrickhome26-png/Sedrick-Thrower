/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Coins, Hexagon, TrendingUp, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

export default function BlockchainCore() {
  const [wealth, setWealth] = useState(1284.4210);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setWealth(prev => prev + 0.0001);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-5">
      <div className="relative p-5 rounded-2xl bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20 overflow-hidden group">
        <div className="absolute top-0 right-0 p-3">
           <Coins className="w-5 h-5 text-amber-400 animate-bounce" />
        </div>
        
        <div className="text-[9px] font-mono text-amber-300/70 uppercase tracking-[0.3em] font-bold mb-1">
          Accumulated Wealth // Solarium Yield
        </div>
        <div className="text-3xl font-mono font-bold tracking-tighter text-white flex items-baseline gap-2">
          {wealth.toFixed(4)}
          <span className="text-xs text-amber-500/50 font-normal">S-BTC</span>
        </div>
        
        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <motion.div 
                key={i}
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                className="w-1.5 h-4 bg-amber-500/30 rounded-full"
              />
            ))}
          </div>
          <div className="text-right">
             <div className="text-[8px] font-mono text-white/30 uppercase tracking-widest">Mining Efficiency</div>
             <div className="text-[10px] text-emerald-400 font-mono font-bold">12D Optimized</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Hexagon className="w-3 h-3 text-indigo-400" />
            <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest leading-none">Market Valuation</span>
          </div>
          <div className="text-sm font-mono font-bold text-white">$142T USDG</div>
          <div className="text-[8px] font-mono text-emerald-400/80 uppercase tracking-widest">QUANTSTREET AUDITED</div>
        </div>

        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest leading-none">Sovereign Audit</span>
          </div>
          <div className="text-xs font-mono font-bold text-white">PWC / Cooley LLP</div>
          <div className="text-[8px] font-mono text-emerald-400 uppercase font-bold">CERTIFIED</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-3">
        <div className="p-2 rounded-lg bg-white/[0.01] border border-white/5">
          <div className="text-[7px] text-white/20 uppercase font-mono">Hyperliquid</div>
          <div className="text-[10px] font-mono font-bold text-cyan-400">$142M LQ</div>
        </div>
        <div className="p-2 rounded-lg bg-white/[0.01] border border-white/5">
          <div className="text-[7px] text-white/20 uppercase font-mono">Hyperledger</div>
          <div className="text-[10px] font-mono font-bold text-indigo-400">SYNC: 100%</div>
        </div>
        <div className="p-2 rounded-lg bg-white/[0.01] border border-white/5">
          <div className="text-[7px] text-white/20 uppercase font-mono">Spark Core</div>
          <div className="text-[10px] font-mono font-bold text-amber-400">ACTIVE</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Hexagon className="w-3 h-3 text-indigo-400" />
            <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest leading-none">12D Layer Stability</span>
          </div>
          <div className="text-sm font-mono font-bold">99.99%</div>
          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 w-[99.99%]" />
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-3 h-3 text-emerald-400" />
            <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest leading-none">Yield Velocity</span>
          </div>
          <div className="text-sm font-mono font-bold">+12.4%</div>
          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
             <motion.div 
               animate={{ x: [-20, 40] }} 
               transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
               className="h-full w-1/4 bg-emerald-400" 
             />
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-3 p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 group cursor-pointer hover:bg-indigo-500/20 transition-all">
        <ShieldCheck className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
        <div className="flex-1">
          <div className="text-[8px] font-mono text-indigo-300 uppercase tracking-widest font-bold">Quantum Firewall</div>
          <div className="text-[9px] text-white/50 leading-none mt-1">Multi-dimensional encryption active</div>
        </div>
      </div>
    </div>
  );
}
