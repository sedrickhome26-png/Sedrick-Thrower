/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Presentation, TrendingUp, Users, Target, Rocket } from "lucide-react";

export default function PitchDeck() {
  const slides = [
    { title: "$777Q Sovereign Corpus", desc: "Consolidated allodial asset backing: Treasury, Gold Vaults, AeroMotive, Earth Titling, AI4.", icon: Target },
    { title: "Sovereign Alliance", desc: "Sedrick Thrower // Elon Musk Root Co-Architect Accord.", icon: Users },
    { title: "The Sovereign Vision", desc: "Autonomous AI ecosystem with $142T immediate liquid mesh.", icon: Target },
    { title: "IPO & Direct Rail", desc: "Blue Owl BDC & Cooley LLP sovereign liquidity event.", icon: Rocket },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400">
            <Presentation className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-pink-400 uppercase tracking-widest">Investor Pitchdeck</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Sovereign Capital Revaluation v5.5</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {slides.map((slide, i) => (
          <motion.div
            key={slide.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 group hover:bg-white/[0.04] transition-all cursor-default"
          >
            <div className="flex items-center gap-2">
              <slide.icon className="w-3 h-3 text-pink-400/60" />
              <div className="text-[9px] font-mono font-bold text-white uppercase tracking-wider">{slide.title}</div>
            </div>
            <div className="text-[7px] font-mono text-white/40 uppercase leading-tight">
              {slide.desc}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-3 rounded-xl bg-pink-500/5 border border-pink-500/10 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-mono text-white/40 uppercase">Valuation Baseline</span>
          <span className="text-[10px] font-mono text-pink-400 font-bold">$142,000,000,000,000</span>
        </div>
        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 3, repeat: Infinity }}
            className="h-full bg-gradient-to-r from-pink-500 to-purple-500"
          />
        </div>
        <div className="text-[7px] font-mono text-center text-white/20 uppercase tracking-[0.2em]">
          Investor Consensus: MAXIMUM CONVICTION
        </div>
      </div>
    </div>
  );
}
