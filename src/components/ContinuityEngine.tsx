/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Smartphone, Car, Repeat, Wifi, Share2 } from "lucide-react";

export default function ContinuityEngine() {
  const transitions = [
    { from: "Mobile Interface", to: "FSD Matrix", status: "Handover Active", strength: 99 },
    { from: "Spatial Audio", to: "Vehicle Cabin", status: "Continuity Synced", strength: 100 },
    { from: "Nav Coordinates", to: "Lucid Nav-Grid", status: "Transferring", strength: 84 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
            <Repeat className="w-5 h-5 animate-[spin_4s_linear_infinite]" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">Continuity Engine</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Mobile to Mobility Sovereign Bridge</div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {transitions.map((t, i) => (
          <motion.div
            key={t.from}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-center gap-1">
                  <Smartphone className="w-3.5 h-3.5 text-white/40" />
                  <span className="text-[6px] font-mono text-white/20 uppercase">Mobile</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <div className="w-8 h-[1px] bg-gradient-to-r from-cyan-500/50 to-transparent" />
                </div>

                <div className="flex flex-col items-center gap-1">
                  <Car className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-[6px] font-mono text-cyan-400/40 uppercase">Mobility</span>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-[8px] font-mono font-bold text-white uppercase tracking-wider">{t.from} ➔ {t.to}</div>
                <div className="text-[7px] font-mono text-cyan-400 uppercase tracking-widest font-bold">{t.status}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${t.strength}%` }}
                  transition={{ duration: 1.5, delay: i * 0.2 }}
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                />
              </div>
              <span className="text-[9px] font-mono text-white/40">{t.strength}%</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="p-2 rounded-lg bg-cyan-500/5 border border-cyan-500/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wifi className="w-3 h-3 text-cyan-400" />
            <span className="text-[7px] font-mono text-white/30 uppercase">Protocol</span>
          </div>
          <span className="text-[9px] font-mono text-cyan-400 font-bold">5G-SOVEREIGN</span>
        </div>
        <div className="p-2 rounded-lg bg-cyan-500/5 border border-cyan-500/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Share2 className="w-3 h-3 text-cyan-400" />
            <span className="text-[7px] font-mono text-white/30 uppercase">Latency</span>
          </div>
          <span className="text-[9px] font-mono text-emerald-400 font-bold">0ns HANDOVER</span>
        </div>
      </div>
    </div>
  );
}
