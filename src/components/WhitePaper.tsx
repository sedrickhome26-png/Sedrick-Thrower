/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { BookOpen, ShieldCheck, Cpu, Globe, Lock } from "lucide-react";

export default function WhitePaper() {
  const sections = [
    { title: "I. Sovereign Consensus", icon: ShieldCheck, status: "Verified" },
    { title: "II. Thrower // Musk Co-Architect Accord", icon: Cpu, status: "Synchronized" },
    { title: "III. Zero-Latency Colossus Architecture", icon: Cpu, status: "Active" },
    { title: "IV. Global Wealth Protection ($142T)", icon: Globe, status: "Enforced" },
    { title: "V. Proprietary Non-OS Licensing", icon: Lock, status: "Restricted" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">Technical White Paper</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">AETHERIS Protocol Specification // Thrower-Musk Accord</div>
          </div>
        </div>
      </div>

      <div className="max-h-[180px] overflow-y-auto pr-2 custom-scrollbar space-y-2">
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
          <p className="text-[8px] font-mono text-white/60 leading-relaxed uppercase">
            The AETHERIS v7.0 Sovereign protocol establishes a co-architected consensus layer between Sedrick Octauious Thrower (THOR ⚡️👑🔱) and Elon Musk (Tesla, SpaceX, xAI). Designed for absolute zero-latency wealth redistribution and capital revaluation across 144,000 Colossus nodes, the system ensures 100% audit integrity via the Cooley-Blue Owl Legal Matrix.
          </p>
          
          <div className="grid grid-cols-1 gap-1">
            {sections.map((section, i) => (
              <div key={section.title} className="flex items-center justify-between p-2 rounded bg-black/20 border border-white/5">
                <div className="flex items-center gap-2">
                  <section.icon className="w-3 h-3 text-emerald-400/40" />
                  <span className="text-[8px] font-mono text-white/80 uppercase">{section.title}</span>
                </div>
                <span className="text-[7px] font-mono text-emerald-400 font-bold uppercase">{section.status}</span>
              </div>
            ))}
          </div>
          
          <p className="text-[7px] font-mono text-white/20 uppercase leading-tight italic">
            Hash: 88X9A772B1C33D44E55F66G77H88I99J00K11L22M33N44O55P66Q77R88S99T00
          </p>
        </div>
      </div>

      <div className="p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-between">
         <span className="text-[8px] font-mono text-white/40 uppercase">Accreditation</span>
         <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-widest">Sovereign Certified</span>
      </div>
    </div>
  );
}
