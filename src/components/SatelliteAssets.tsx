/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Satellite, Car, Globe, Zap } from "lucide-react";

export default function SatelliteAssets() {
  const assets = [
    { name: "Starlink Mobile", status: "Linked", signal: 98, icon: Satellite, color: "text-blue-400" },
    { name: "Tesla Roadster", status: "Orbital", signal: 100, icon: Car, color: "text-red-400" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">Orbital Assets</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Starlink & Tesla Integration</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {assets.map((asset, i) => (
          <motion.div
            key={asset.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between group hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg bg-current/10 ${asset.color}`}>
                <asset.icon className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">{asset.name}</div>
                <div className="text-[8px] font-mono text-white/30 uppercase">{asset.status}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-right">
                <div className="text-[10px] font-mono font-bold text-emerald-400">{asset.signal}%</div>
                <div className="text-[7px] font-mono text-white/20 uppercase tracking-tighter">Signal</div>
              </div>
              <div className="h-8 w-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${asset.signal}%` }}
                  className="bg-emerald-500 w-full"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-2 rounded-lg bg-blue-500/5 border border-blue-500/10 flex items-center gap-2">
        <Zap className="w-3 h-3 text-blue-400 animate-pulse" />
        <span className="text-[8px] font-mono text-white/40 uppercase">High-Bandwidth Starlink Uplink Active</span>
      </div>
    </div>
  );
}
