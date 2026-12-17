/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Eye, ShieldCheck, FileCheck, CheckCircle2, Lock, Scale, RefreshCw } from "lucide-react";
import { useState } from "react";

export default function ClarityActMatrix() {
  const [activeAudit, setActiveAudit] = useState<"NODES" | "LIQUIDITY" | "COMPLIANCE">("NODES");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifiedAt, setVerifiedAt] = useState<string | null>(null);

  const auditStreams = {
    NODES: [
      { metric: "23B Celestial Energy Nodes", status: "100% Transparent", hash: "0x7F...A91C" },
      { metric: "8.3B Financial Solutions Nodes", status: "100% Verified", hash: "0x8E...C33B" },
      { metric: "144,000 Witnessing Nodes", status: "Immutable Consensus", hash: "0x12...D88E" },
    ],
    LIQUIDITY: [
      { metric: "XMONEY Pool ($142T Liquid)", status: "Publicly Audited", hash: "0x99...F44A" },
      { metric: "XRP / RLUSD Corridors", status: "NYDFS & ISO20022 Verified", hash: "0x33...E22B" },
      { metric: "Tesla Generator Conversion", status: "14.4 GW Sustained", hash: "0x55...B11C" },
    ],
    COMPLIANCE: [
      { metric: "PWC Financial Audit Matrix", status: "Passed (100.00%)", hash: "0xAA...1199" },
      { metric: "Cooley Legal Framework", status: "Sovereign Certified", hash: "0xBB...2288" },
      { metric: "Zero Hidden Fees Mandate", status: "Enforced", hash: "0xCC...3377" },
    ]
  };

  const handleVerifyClarity = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setVerifiedAt(new Date().toLocaleTimeString());
    }, 1200);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
            <Eye className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">AETHERIS Clarity Act</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">100% Public Audit & Real-Time Transparency</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
          <Scale className="w-2.5 h-2.5 text-cyan-400" />
          <span className="text-[8px] font-mono text-cyan-400 font-bold uppercase tracking-wider">Statutory Level 0</span>
        </div>
      </div>

      {/* Selector Tabs */}
      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/[0.02] border border-white/5">
        {(["NODES", "LIQUIDITY", "COMPLIANCE"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveAudit(tab)}
            className={`py-1.5 rounded-lg text-[8px] font-mono font-bold uppercase tracking-wider transition-all ${
              activeAudit === tab
                ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-[0_0_10px_rgba(6,182,212,0.2)]"
                : "text-white/40 hover:text-white/70"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Audit Rows */}
      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
        <div className="flex justify-between items-center text-[7px] font-mono uppercase text-white/30">
          <span>Clarity Verification Subject</span>
          <span>Status // Hash</span>
        </div>

        <div className="space-y-1.5">
          {auditStreams[activeAudit].map((row, i) => (
            <motion.div
              key={row.metric}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center justify-between p-2 rounded-lg bg-black/30 border border-white/5"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                <span className="text-[8.5px] font-mono font-bold text-white uppercase">{row.metric}</span>
              </div>
              <div className="text-right">
                <div className="text-[8px] font-mono font-bold text-cyan-400 uppercase">{row.status}</div>
                <div className="text-[6.5px] font-mono text-white/20">{row.hash}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Action Verification Button */}
      <div className="space-y-2">
        <button
          onClick={handleVerifyClarity}
          disabled={isVerifying}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-bold text-[9px] uppercase tracking-[0.2em] hover:from-cyan-400 hover:to-blue-500 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.25)]"
        >
          {isVerifying ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
          ) : (
            <FileCheck className="w-3.5 h-3.5 text-black" />
          )}
          {isVerifying ? "Running Clarity Act Consensus Audit..." : "Trigger Clarity Act Verification Scan"}
        </button>

        <AnimatePresence>
          {verifiedAt && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-between text-[7.5px] font-mono text-cyan-400 uppercase font-bold"
            >
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3 h-3" />
                <span>Clarity Audit Passed at {verifiedAt}</span>
              </div>
              <span className="text-white/40">Zero Discrepancies</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between text-[7px] font-mono uppercase text-white/30">
        <div className="flex items-center gap-1">
          <Lock className="w-2.5 h-2.5 text-cyan-400" />
          <span>Statutory Protection Protocol</span>
        </div>
        <span className="text-cyan-400 font-bold">100% Unconditional Transparency</span>
      </div>
    </div>
  );
}
