/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Cpu, Server, Shield, Zap, Globe, Smartphone } from "lucide-react";

export default function PartnerNetwork() {
  const partners = [
    { name: "Sedrick Thrower // Elon Musk", type: "Sovereign Co-Architect Accord", status: "Sovereign 100%", color: "text-amber-300" },
    { name: "Tesla Energy & FSD", type: "Grid & Drivetrain [L023 v7]", status: "Synchronized", color: "text-red-400" },
    { name: "xAI Colossus", type: "144k GPU Node Fabric", status: "Nominal", color: "text-cyan-400" },
    { name: "SpaceX / Starlink", type: "Orbital Compute Relay", status: "Active", color: "text-blue-400" },
    { name: "Blue Owl Capital (BDC)", type: "Private Credit [10.99.777.1090]", status: "Secured", color: "text-amber-400" },
    { name: "Nvidia", type: "H100 Hyperscale", status: "Nominal", color: "text-emerald-400" },
    { name: "Google AI Ultra", type: "Search Grounding", status: "Online", color: "text-cyan-400" },
    { name: "Samsung/SNDK", type: "Storage Matrix", status: "High-Speed", color: "text-purple-400" },
    { name: "T-Mobile", type: "7G Network", status: "Peak", color: "text-pink-400" },
    { name: "Viant/Huntress", type: "SecOps", status: "Defending", color: "text-indigo-400" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-white/5 text-white">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-white uppercase tracking-widest">Sovereign Matrix</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Hyperscaler Consensus V5.0</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {partners.map((partner, i) => (
          <motion.div
            key={partner.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-2 rounded-lg bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors group"
          >
            <div className="flex items-center justify-between mb-1">
              <span className={`text-[9px] font-mono font-bold ${partner.color} uppercase tracking-wider`}>{partner.name}</span>
              <div className="flex gap-0.5">
                {[...Array(3)].map((_, j) => (
                  <div key={j} className={`w-0.5 h-0.5 rounded-full ${partner.status === 'Nominal' ? 'bg-emerald-500' : 'bg-white/20'}`} />
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[7px] font-mono text-white/40 uppercase tracking-tighter">{partner.type}</span>
              <span className="text-[7px] font-mono text-white/20 uppercase font-bold group-hover:text-white/40">{partner.status}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center gap-2 p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
        <Cpu className="w-3 h-3 text-emerald-400" />
        <span className="text-[8px] font-mono text-white/40 uppercase">EMIB Interconnect Fabric: 0.00ns Latency Verified</span>
      </div>
    </div>
  );
}
