/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { DollarSign, ArrowRightLeft, CreditCard, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function FiatExchange() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [amount, setAmount] = useState("100");
  const [status, setStatus] = useState<"IDLE" | "SUCCESS" | "ERROR">("IDLE");

  const handleTransaction = async () => {
    setIsProcessing(true);
    setStatus("IDLE");
    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: parseFloat(amount), currency: "USD" })
      });
      const data = await res.json();
      if (data.success) {
        setStatus("SUCCESS");
      } else {
        setStatus("ERROR");
      }
    } catch (e) {
      setStatus("ERROR");
    } finally {
      setIsProcessing(false);
      if (status === "SUCCESS") {
        setTimeout(() => setStatus("IDLE"), 3000);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">Fiat Gateway</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Live Production Liquidity</div>
          </div>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-4">
        <div className="space-y-1">
          <label className="text-[8px] font-mono text-white/20 uppercase tracking-widest ml-1">Asset Conversion (USD)</label>
          <div className="relative">
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white font-mono text-sm focus:outline-none focus:border-emerald-500/50 transition-colors"
              placeholder="0.00"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-white/20 uppercase">USD</div>
          </div>
        </div>

        <button 
          onClick={handleTransaction}
          disabled={isProcessing}
          className="w-full py-3 rounded-xl bg-emerald-500 text-black font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isProcessing ? (
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
              <ArrowRightLeft className="w-4 h-4" />
            </motion.div>
          ) : (
            <>
              <CreditCard className="w-4 h-4" />
              Process Transaction
            </>
          )}
        </button>

        <AnimatePresence>
          {status === "SUCCESS" && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
            >
              <CheckCircle2 className="w-3 h-3" />
              <span className="text-[9px] font-mono uppercase font-bold">Transaction Certified</span>
            </motion.div>
          )}
          {status === "ERROR" && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400"
            >
              <AlertCircle className="w-3 h-3" />
              <span className="text-[9px] font-mono uppercase font-bold">Gate Reject: Verify Liquidity</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="p-2 rounded-lg bg-white/[0.01] border border-white/5 flex items-center gap-2">
           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
           <span className="text-[8px] font-mono text-white/30 uppercase tracking-widest leading-none">Hyperliquid: ACTIVE</span>
        </div>
        <div className="p-2 rounded-lg bg-white/[0.01] border border-white/5 flex items-center gap-2">
           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
           <span className="text-[8px] font-mono text-white/30 uppercase tracking-widest leading-none">AML/KYC: VERIFIED</span>
        </div>
      </div>
    </div>
  );
}
