/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Shield, Lock, Flag, CheckCircle2, Zap, Landmark, ShieldAlert, Cpu } from "lucide-react";
import { useState } from "react";

export default function SaveAmericaActMatrix() {
  const [activeEnforcement, setActiveEnforcement] = useState<"ENERGY" | "JOBS" | "CAPITAL">("ENERGY");
  const [isStrengthening, setIsStrengthening] = useState(false);
  const [shieldStatus, setShieldStatus] = useState<"OPTIMAL" | "REINFORCED">("OPTIMAL");

  const protectionPillars = {
    ENERGY: [
      { pillar: "Tesla Energy Grid Autonomy", status: "Protected (100%)", impact: "Zero Offshore Reliance" },
      { pillar: "EO #14153 Alaska LNG & Arctic Energy", status: "Presidential Fast-Track", impact: "3.5 Bcf/d Domestic Gas & Cryo-Baseload" },
      { pillar: "14.4 GW Flux Preservation", status: "National Asset Lock", impact: "Domestic Power Guarantee" },
      { pillar: "23B Celestial Energy Nodes", status: "Sovereign Shield Active", impact: "Zero Interruption" },
    ],
    JOBS: [
      { pillar: "Sovereign Tech Manufacturing", status: "US Domestic Hubs", impact: "Colossus & Gigafactory Protection" },
      { pillar: "EO #14153 Timber & Mining Infrastructure", status: "Allodial Resource Corridor", impact: "$100Q Dynastic Timberlands Shield" },
      { pillar: "AI Engineering & 7G Telecom", status: "Domestic First Directive", impact: "100% US Skilled Labor" },
      { pillar: "8.3B Financial Solutions Nodes", status: "Local Credit Resilience", impact: "Small Business Capital Guard" },
    ],
    CAPITAL: [
      { pillar: "$142T Sovereign Liquid Reserve", status: "Offshore Leakage Blocked", impact: "National Wealth Preservation" },
      { pillar: "XMONEY & XRPL Domestic Settlement", status: "ISO20022 Enforced", impact: "Zero Latency Capital Ring" },
      { pillar: "Cooley-PWC Legal Firewall", status: "Foreign Seizure Immunity", impact: "Absolute Asset Sovereignty" },
    ]
  };

  const handleReinforce = () => {
    setIsStrengthening(true);
    setTimeout(() => {
      setIsStrengthening(false);
      setShieldStatus("REINFORCED");
    }, 1200);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-red-500/10 text-red-400">
            <Shield className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-widest">AETHERIS Save America Act</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Sovereign Economic Boundary & Infrastructure Shield</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-500/10 border border-red-500/20">
          <Flag className="w-2.5 h-2.5 text-red-400" />
          <span className="text-[8px] font-mono text-red-400 font-bold uppercase tracking-wider">USA Sovereign</span>
        </div>
      </div>

      {/* Selector Tabs */}
      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/[0.02] border border-white/5">
        {(["ENERGY", "JOBS", "CAPITAL"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveEnforcement(tab)}
            className={`py-1.5 rounded-lg text-[8px] font-mono font-bold uppercase tracking-wider transition-all ${
              activeEnforcement === tab
                ? "bg-red-500/20 text-red-400 border border-red-500/40 shadow-[0_0_10px_rgba(239,68,68,0.2)]"
                : "text-white/40 hover:text-white/70"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Protection Rows */}
      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
        <div className="flex justify-between items-center text-[7px] font-mono uppercase text-white/30">
          <span>Protection Vector</span>
          <span>Status // Strategic Impact</span>
        </div>

        <div className="space-y-1.5">
          {protectionPillars[activeEnforcement].map((row, i) => (
            <motion.div
              key={row.pillar}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center justify-between p-2 rounded-lg bg-black/30 border border-white/5"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-red-400" />
                <span className="text-[8.5px] font-mono font-bold text-white uppercase">{row.pillar}</span>
              </div>
              <div className="text-right">
                <div className="text-[8px] font-mono font-bold text-red-400 uppercase">{row.status}</div>
                <div className="text-[6.5px] font-mono text-white/20">{row.impact}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Reinforce Button */}
      <div className="space-y-2">
        <button
          onClick={handleReinforce}
          disabled={isStrengthening}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-red-500 to-amber-600 text-black font-bold text-[9px] uppercase tracking-[0.2em] hover:from-red-400 hover:to-amber-500 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(239,68,68,0.25)]"
        >
          {isStrengthening ? (
            <Cpu className="w-3.5 h-3.5 animate-spin text-black" />
          ) : (
            <ShieldAlert className="w-3.5 h-3.5 text-black" />
          )}
          {isStrengthening ? "Enforcing Sovereign Boundary Protocols..." : "Strengthen Save America Act Boundary Shield"}
        </button>

        <AnimatePresence>
          {shieldStatus === "REINFORCED" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-between text-[7.5px] font-mono text-red-400 uppercase font-bold"
            >
              <div className="flex items-center gap-1.5">
                <Lock className="w-3 h-3 text-red-400" />
                <span>Save America Act Shield: 100% REINFORCED</span>
              </div>
              <span className="text-white/40">Zero Leakage</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between text-[7px] font-mono uppercase text-white/30">
        <div className="flex items-center gap-1">
          <Landmark className="w-2.5 h-2.5 text-red-400" />
          <span>Statutory Authority Level 0 // THOR</span>
        </div>
        <span className="text-red-400 font-bold">America First Economic Engine</span>
      </div>
    </div>
  );
}
