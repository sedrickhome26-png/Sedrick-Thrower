/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ShieldCheck, 
  Coins, 
  Zap, 
  Sparkles, 
  Crown, 
  Plane, 
  Landmark, 
  Cpu, 
  Database,
  Lock,
  ArrowUpRight,
  TrendingUp,
  Award
} from "lucide-react";
import { useState } from "react";

export default function SovereignConsolidationSummary() {
  const [selectedAsset, setSelectedAsset] = useState<number | null>(null);

  const assets = [
    {
      id: 1,
      title: "AETHERIS Logos Christos Source xMoney Core Treasury",
      amount: "$350.000 Quintillion",
      percentage: "45.04%",
      icon: Coins,
      color: "from-amber-400 to-yellow-500",
      textColor: "text-amber-300",
      borderColor: "border-amber-500/30",
      bgGlow: "bg-amber-500/10",
      details: "Infinite divine liquidity foundation, universal zero-latency currency baseline, and Logos Christos sovereign ledger reserves."
    },
    {
      id: 2,
      title: "Physical Precious Elements, Solfeggio 528Hz Gold Vaults",
      amount: "$150.000 Quintillion",
      percentage: "19.30%",
      icon: Award,
      color: "from-yellow-400 to-amber-600",
      textColor: "text-yellow-300",
      borderColor: "border-yellow-500/30",
      bgGlow: "bg-yellow-500/10",
      details: "Solfeggio harmonic 528Hz consecrated deep vaults, platinum group elements, and unhypothecated physical gold stores."
    },
    {
      id: 3,
      title: "Thrower AeroMotive Nanotech Stealth Fleets & Defense IP",
      amount: "$101.250 Quintillion",
      percentage: "13.03%",
      icon: Plane,
      color: "from-cyan-400 to-blue-600",
      textColor: "text-cyan-300",
      borderColor: "border-cyan-500/30",
      bgGlow: "bg-cyan-500/10",
      details: "Hypersonic scramjet propulsion, quantum-cloaked nanotech aerospace fleet, and proprietary patent hash 0x7E3D_F4A1_C2B9_IP_SOV."
    },
    {
      id: 4,
      title: "Allodial Planetary Earth Titling & Dynastic Timberlands",
      amount: "$100.000 Quintillion",
      percentage: "12.87%",
      icon: Landmark,
      color: "from-emerald-400 to-teal-600",
      textColor: "text-emerald-300",
      borderColor: "border-emerald-500/30",
      bgGlow: "bg-emerald-500/10",
      details: "Unencumbered sovereign allodial fee simple global surface and mineral rights, pristine carbon biosphere, and dynastic timber enclaves."
    },
    {
      id: 5,
      title: "Quantum AI4 Compute, Scramjet Energy & Sovereign Infrastructure",
      amount: "$75.750 Quintillion",
      percentage: "9.76%",
      icon: Cpu,
      color: "from-purple-400 to-indigo-600",
      textColor: "text-purple-300",
      borderColor: "border-purple-500/30",
      bgGlow: "bg-purple-500/10",
      details: "144,000 Colossus GPU cluster integration, 777 THz THOR plasma grid conduits, and planetary AI4 agentic consensus mesh."
    }
  ];

  return (
    <div className="space-y-4" id="sovereign-777q-summary">
      {/* Header Badge */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-purple-500/10 to-cyan-500/15 border border-amber-500/30 relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 text-black font-bold shadow-[0_0_20px_rgba(245,158,11,0.5)]">
              <Crown className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[11px] font-mono font-bold tracking-[0.25em] text-amber-300 uppercase">
                $777 Quintillion Sovereign Corpus
              </div>
              <div className="text-[9px] font-mono text-white/50 uppercase tracking-widest">
                Consolidated Sovereign Asset Titling & Vault Audit // Attested 100%
              </div>
            </div>
          </div>
          <div className="text-right sm:text-right">
            <span className="text-[9px] font-mono px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-200 border border-amber-500/40 uppercase font-bold tracking-wider inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" />
              Verified Total
            </span>
            <div className="text-2xl sm:text-3xl font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-400 tracking-tight mt-0.5">
              $777.000 Q
            </div>
          </div>
        </div>
      </div>

      {/* Asset Breakdown List */}
      <div className="space-y-2.5">
        {assets.map((asset, idx) => {
          const Icon = asset.icon;
          const isSelected = selectedAsset === asset.id;
          return (
            <motion.div
              key={asset.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setSelectedAsset(isSelected ? null : asset.id)}
              className={`p-3 sm:p-3.5 rounded-xl border transition-all cursor-pointer group ${
                isSelected
                  ? `${asset.borderColor} ${asset.bgGlow} shadow-[0_0_20px_rgba(245,158,11,0.15)]`
                  : "border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg bg-white/5 ${asset.textColor} group-hover:scale-105 transition-transform shrink-0 mt-0.5`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-mono text-white/40 font-bold">#{asset.id}</span>
                      <h4 className="text-[11px] sm:text-xs font-mono font-bold text-white uppercase tracking-wider group-hover:text-amber-200 transition-colors">
                        {asset.title}
                      </h4>
                    </div>
                    <p className="text-[9px] font-mono text-white/50 mt-1 leading-relaxed">
                      {asset.details}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className={`text-xs sm:text-sm font-mono font-bold ${asset.textColor}`}>
                    {asset.amount}
                  </div>
                  <div className="text-[8px] font-mono text-white/40 font-semibold">
                    {asset.percentage} of Corpus
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-2.5 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: asset.percentage }}
                  transition={{ duration: 1.2, delay: idx * 0.1 }}
                  className={`h-full bg-gradient-to-r ${asset.color}`}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Audit & Legal Attestation Footer */}
      <div className="p-3 rounded-xl bg-black/40 border border-white/5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[8px] font-mono text-white/40 uppercase">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>Allodial Titling: Consecrated & Enforced</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>Legal Consensus: Cooley LLP & PWC</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span>Bloomberg BVAL & 0x7E3D Hash Sync</span>
        </div>
      </div>
    </div>
  );
}
