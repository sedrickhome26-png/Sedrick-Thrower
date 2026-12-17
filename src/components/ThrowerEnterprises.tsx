/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import {
  Building2,
  Church,
  Briefcase,
  HeartHandshake,
  ShieldCheck,
  Globe2,
  Users,
  RefreshCw,
  Lightbulb,
  Cross
} from "lucide-react";

export default function ThrowerEnterprises() {
  const [activeTab, setActiveTab] = useState<"SCORP" | "NONPROFIT">("SCORP");
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState("ENTITIES ALIGNED");

  const handleSync = () => {
    setIsSyncing(true);
    setSyncStatus("VERIFYING CORPORATE REGISTRIES...");
    setTimeout(() => {
      setSyncStatus("SYNCING TREASURY ROUTING...");
      setTimeout(() => {
        setIsSyncing(false);
        setSyncStatus("CORPORATE & 501(C)(3) STRUCTURES SYNCED");
      }, 1200);
    }, 1000);
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Header */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/60 via-slate-900/60 to-black border border-indigo-500/40 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white font-bold shadow-[0_0_20px_rgba(99,102,241,0.4)]">
              <Building2 className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-[0.2em] text-indigo-400 uppercase">
                  Thrower Corporate Entities
                </span>
                <span className="px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[8px] font-bold border border-indigo-500/40">
                  LEGAL & PHILANTHROPIC CORE
                </span>
              </div>
              <div className="text-[9px] text-white/60 uppercase tracking-widest mt-1">
                Thrower Innovative Solutions Group S-Corp • Tabernacle of Deliverance INC 501(c)(3)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSync}
              disabled={isSyncing}
              className="px-3 py-1.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/50 text-indigo-300 text-[9px] font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 shadow-[0_0_12px_rgba(99,102,241,0.2)]"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin" : ""}`} />
              <span>{isSyncing ? "Syncing..." : "Verify Entity Standing"}</span>
            </button>
            <div className="px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-right">
              <div className="text-[7.5px] text-white/40 uppercase tracking-wider">Registry Status</div>
              <div className="text-xs font-bold text-indigo-400 flex items-center justify-end gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${isSyncing ? 'bg-amber-400' : 'bg-indigo-400'} animate-pulse`} />
                <span>{syncStatus}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-blue-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>S-Corp Status</span>
            <Briefcase className="w-3 h-3 text-blue-400" />
          </div>
          <div className="text-xl font-bold text-blue-300">ACTIVE</div>
          <div className="text-[8px] text-blue-400">Thrower Innovative Solutions</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-amber-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>501(c)(3) Standing</span>
            <Church className="w-3 h-3 text-amber-400" />
          </div>
          <div className="text-xl font-bold text-amber-300">EXEMPT</div>
          <div className="text-[8px] text-amber-400/70">Tabernacle of Deliverance</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-emerald-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Global Outreach</span>
            <Globe2 className="w-3 h-3 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-emerald-300">195</div>
          <div className="text-[8px] text-emerald-400/70">Nations Reached</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-fuchsia-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Treasury Sync</span>
            <ShieldCheck className="w-3 h-3 text-fuchsia-400" />
          </div>
          <div className="text-xl font-bold text-fuchsia-300">100%</div>
          <div className="text-[8px] text-fuchsia-400/70">Agicap / Payroll Routed</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setActiveTab("SCORP")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "SCORP"
              ? "bg-blue-900/40 text-blue-200 border border-blue-500/50 shadow-[0_0_12px_rgba(59,130,246,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-transparent"
          }`}
        >
          <Building2 className="w-3.5 h-3.5" /> Thrower Innovative Solutions Group
        </button>
        <button
          onClick={() => setActiveTab("NONPROFIT")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "NONPROFIT"
              ? "bg-amber-900/40 text-amber-200 border border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-transparent"
          }`}
        >
          <HeartHandshake className="w-3.5 h-3.5" /> Tabernacle of Deliverance INC
        </button>
      </div>

      {/* S-CORP TAB */}
      {activeTab === "SCORP" && (
        <div className="p-4 rounded-xl bg-black/40 border border-blue-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-bold text-white uppercase">Thrower Innovative Solutions Group S-Corp</span>
            </div>
            <span className="text-[9px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 font-bold">
              CORPORATE VEHICLE
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[10px]">
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold text-sm uppercase">Commercial Innovation Hub</span>
                <Lightbulb className="w-4 h-4 text-white/40" />
              </div>
              <div className="text-white/60 leading-relaxed text-[9.5px]">
                The S-Corp structure manages the commercialization, IP licensing, and operational deployment of Sovereign technologies. It acts as the primary B2B entity bridging the Aetheris OS, advanced automotive integrations, and enterprise consulting frameworks.
              </div>
            </div>

            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold text-sm uppercase">Financial Routing</span>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-white/60 leading-relaxed text-[9.5px]">
                Fully integrated with Agicap Enterprise Treasury and ADP Payroll. Handles corporate fleet acquisitions, physical real estate holdings (HQ), and structured tax-advantaged sovereign pass-through distributions.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* NON-PROFIT TAB */}
      {activeTab === "NONPROFIT" && (
        <div className="p-4 rounded-xl bg-black/40 border border-amber-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Church className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-white uppercase">Tabernacle of Deliverance INC 501(c)(3)</span>
            </div>
            <span className="text-[9px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-bold">
              TAX-EXEMPT PHILANTHROPY
            </span>
          </div>

          <div className="p-4 rounded-lg bg-amber-950/20 border border-amber-500/30 space-y-3">
            <div className="text-[12px] font-bold text-amber-300 uppercase tracking-wide">
              Global Ministry & Philanthropic Foundation
            </div>
            <p className="text-[10px] text-white/70 leading-relaxed mb-4">
              Tabernacle of Deliverance INC operates as the official 501(c)(3) non-profit arm, serving as the celestial and philanthropic foundation of the Sovereign network. It directs tax-exempt capital towards global humanitarian relief, spiritual deliverance, and planetary infrastructure healing.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[9px]">
              <div className="flex items-center gap-2 p-3 rounded bg-black/50 border border-white/5">
                <HeartHandshake className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="text-white/80">
                  <span className="text-emerald-400 font-bold">Humanitarian Relief:</span> Deployment of sovereign assets for unbanked populations, global food security, and shelter initiatives.
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded bg-black/50 border border-white/5">
                <Globe2 className="w-5 h-5 text-blue-400 shrink-0" />
                <div className="text-white/80">
                  <span className="text-blue-400 font-bold">Global Ministry:</span> Expanding the spiritual and operational mandate of the Tabernacle of Deliverance across international borders.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
