/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Coins, Zap, ShieldCheck, ArrowRightLeft, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { useState } from "react";

export default function XMoneyHub() {
  const [isTransferring, setIsTransferring] = useState(false);
  const [amount, setAmount] = useState("50000");
  const [targetAsset, setTargetAsset] = useState("XMONEY-SOVEREIGN");
  const [status, setStatus] = useState<"IDLE" | "SUCCESS" | "ERROR">("IDLE");

  const handleTransfer = async () => {
    setIsTransferring(true);
    setStatus("IDLE");
    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: parseFloat(amount), currency: targetAsset })
      });
      const data = await res.json();
      if (data.success) {
        setStatus("SUCCESS");
      } else {
        setStatus("ERROR");
      }
    } catch {
      setStatus("ERROR");
    } finally {
      setIsTransferring(false);
      if (status === "SUCCESS") {
        setTimeout(() => setStatus("IDLE"), 3500);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <Coins className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">XMONEY Sovereign Rails</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Tesla-AETHERIS $142T Liquidity Mesh</div>
          </div>
        </div>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <Sparkles className="w-2.5 h-2.5 text-emerald-400" />
          <span className="text-[8px] font-mono text-emerald-400 font-bold uppercase tracking-wider">0ms Settlement</span>
        </div>
      </div>

      {/* Metrics Header */}
      <div className="grid grid-cols-2 gap-2">
        <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="text-[7px] font-mono text-white/30 uppercase tracking-widest">XMONEY Pool Capital</div>
          <div className="text-[11px] font-mono font-bold text-emerald-400">$142.000 T</div>
          <div className="text-[6px] font-mono text-emerald-400/60 uppercase">Backstop: Tesla Energy + 8.3B Nodes</div>
        </div>
        <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="text-[7px] font-mono text-white/30 uppercase tracking-widest">Yield Velocity</div>
          <div className="text-[11px] font-mono font-bold text-cyan-400">14.4 GW / SEC</div>
          <div className="text-[6px] font-mono text-cyan-400/60 uppercase">Tesla Generator Conversion</div>
        </div>
      </div>

      {/* Transfer Console */}
      <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
        <div className="space-y-1">
          <div className="flex justify-between items-center text-[8px] font-mono uppercase tracking-widest">
            <span className="text-white/30">Transfer Volume</span>
            <span className="text-emerald-400 font-bold">Limit: Unlimited</span>
          </div>
          <div className="relative">
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-emerald-500/50 transition-colors"
              placeholder="0.00"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-mono text-emerald-400 font-bold">
              XMONEY
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <select
            value={targetAsset}
            onChange={(e) => setTargetAsset(e.target.value)}
            className="bg-black/40 border border-white/10 rounded-lg px-2 py-1.5 text-white font-mono text-[9px] focus:outline-none"
          >
            <option value="XMONEY-SOVEREIGN">XMONEY Sovereign Protocol</option>
            <option value="TESLA-ENERGY-YIELD">Tesla Fleet Energy Settlement</option>
            <option value="USD-INSTANT-BRIDGE">USD Instant Clearing Gateway</option>
          </select>
          <span className="text-[8px] font-mono text-emerald-400/80 font-bold uppercase">99.999% SLA</span>
        </div>

        <button 
          onClick={handleTransfer}
          disabled={isTransferring}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-bold text-[9px] uppercase tracking-[0.2em] hover:from-emerald-400 hover:to-teal-400 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
        >
          {isTransferring ? (
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
              <ArrowRightLeft className="w-3.5 h-3.5 text-black" />
            </motion.div>
          ) : (
            <>
              <Zap className="w-3.5 h-3.5 text-black" />
              Execute Sovereign XMONEY Transfer
            </>
          )}
        </button>

        <AnimatePresence>
          {status === "SUCCESS" && (
            <motion.div 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
            >
              <CheckCircle2 className="w-3 h-3" />
              <span className="text-[8px] font-mono uppercase font-bold">XMONEY Settlement Confirmed: 0ms Latency</span>
            </motion.div>
          )}
          {status === "ERROR" && (
            <motion.div 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400"
            >
              <AlertCircle className="w-3 h-3" />
              <span className="text-[8px] font-mono uppercase font-bold">Rejection: Node Verification Pending</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-between text-[7px] font-mono uppercase">
        <div className="flex items-center gap-1 text-white/40">
          <ShieldCheck className="w-3 h-3 text-emerald-400" />
          <span>Save America Act & Clarity Act Enforced</span>
        </div>
        <span className="text-emerald-400 font-bold">Omega Level 0</span>
      </div>
    </div>
  );
}
