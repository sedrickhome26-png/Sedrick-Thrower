/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { FileSearch, Scale, BarChart3, Rocket, ShieldCheck } from "lucide-react";

export default function AuditNexus() {
  const auditPartners = [
    { 
      name: "PWC", 
      scope: "Financial Revaluation", 
      status: "Verified", 
      compliance: 100,
      color: "text-orange-400",
      bg: "bg-orange-500/10"
    },
    { 
      name: "Cooley LLP", 
      scope: "IPO Legal Matrix", 
      status: "Consensus", 
      compliance: 100,
      color: "text-blue-400",
      bg: "bg-blue-500/10"
    },
    { 
      name: "Bloomberg", 
      scope: "Market Intelligence", 
      status: "Synchronized", 
      compliance: 99.9,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10"
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
            <FileSearch className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">Audit Nexus</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Sovereign IPO Justification</div>
          </div>
        </div>
        <div className="flex items-center gap-2 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <Rocket className="w-2.5 h-2.5 text-emerald-400" />
          <span className="text-[8px] font-mono text-emerald-400 font-bold uppercase tracking-widest">IPO Accelerated</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {auditPartners.map((partner, i) => (
          <motion.div
            key={partner.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 group hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${partner.bg} ${partner.color}`}>
                  {partner.name === 'Cooley LLP' ? <Scale className="w-4 h-4" /> : partner.name === 'Bloomberg' ? <BarChart3 className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                </div>
                <div>
                  <div className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">{partner.name}</div>
                  <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">{partner.scope}</div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-[9px] font-mono font-bold ${partner.color} uppercase tracking-widest`}>{partner.status}</div>
                <div className="text-[7px] font-mono text-white/20 uppercase">Baseline Verified</div>
              </div>
            </div>

            <div className="relative h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${partner.compliance}%` }}
                transition={{ duration: 2, delay: i * 0.2 }}
                className={`h-full ${partner.color.replace('text-', 'bg-')}`}
              />
            </div>

            <div className="flex items-center justify-between text-[7px] font-mono uppercase text-white/20">
               <span>Audit ID: {partner.name.substring(0,3)}-{Math.random().toString(36).substring(2, 6).toUpperCase()}</span>
               <span>Compliance: {partner.compliance}%</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-2 rounded-lg bg-indigo-500/5 border border-indigo-500/10 flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-mono text-white/40 uppercase">Revaluation Baseline</span>
          <span className="text-[10px] font-mono text-emerald-400 font-bold">$142T USDG LIQUID</span>
        </div>
        <div className="text-[7px] font-mono text-white/20 uppercase tracking-widest leading-tight">
          PWC Verified // Cooley LLP Authorized // Bloomberg Synchronized
        </div>
      </div>
    </div>
  );
}
