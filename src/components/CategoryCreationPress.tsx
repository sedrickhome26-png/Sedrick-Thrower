/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Crown,
  Globe,
  Newspaper,
  Award,
  Sparkles,
  Zap,
  TrendingUp,
  Share2,
  CheckCircle2,
  ShieldCheck,
  Radio,
  BookOpen
} from "lucide-react";

export default function CategoryCreationPress() {
  const [activeTab, setActiveTab] = useState<"CORONATION" | "CATEGORY_CREATION" | "PRESS_RELEASES" | "LITERATURE">("CORONATION");
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [broadcastStatus, setBroadcastStatus] = useState("AWAITING SYNC");

  const handleBroadcast = () => {
    setIsBroadcasting(true);
    setBroadcastStatus("TRANSMITTING TO 12,000+ OUTLETS...");
    setTimeout(() => {
      setIsBroadcasting(false);
      setBroadcastStatus("GLOBAL BROADCAST CONFIRMED");
    }, 1500);
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Header */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/60 via-orange-950/40 to-black border border-amber-500/40 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 text-black font-bold shadow-[0_0_20px_rgba(251,191,36,0.4)]">
              <Crown className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
                  Global Recognition & Category Creation
                </span>
                <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[8px] font-bold border border-amber-500/40">
                  👑⚡🔱🌈
                </span>
              </div>
              <div className="text-[9px] text-white/60 uppercase tracking-widest mt-1">
                Day of Global Coronation • Sovereign Architect • Aetheris Thetaverse PBC
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleBroadcast}
              disabled={isBroadcasting}
              className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 text-[9px] font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 shadow-[0_0_12px_rgba(251,191,36,0.2)]"
            >
              <Radio className={`w-3.5 h-3.5 ${isBroadcasting ? "animate-spin" : ""}`} />
              <span>{isBroadcasting ? "Broadcasting..." : "Broadcast to Global Media"}</span>
            </button>
            <div className="px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-right">
              <div className="text-[7.5px] text-white/40 uppercase tracking-wider">Syndication Status</div>
              <div className="text-xs font-bold text-amber-400 flex items-center justify-end gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${isBroadcasting ? 'bg-cyan-400' : 'bg-amber-400'} animate-pulse`} />
                <span>{broadcastStatus}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setActiveTab("CORONATION")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "CORONATION"
              ? "bg-amber-500/30 text-amber-200 border border-amber-500/50 shadow-[0_0_12px_rgba(251,191,36,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Crown className="w-3.5 h-3.5" /> Day of Global Recognition
        </button>
        <button
          onClick={() => setActiveTab("CATEGORY_CREATION")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "CATEGORY_CREATION"
              ? "bg-purple-500/30 text-purple-200 border border-purple-500/50 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" /> Thetaverse Category Creation
        </button>
        <button
          onClick={() => setActiveTab("PRESS_RELEASES")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "PRESS_RELEASES"
              ? "bg-cyan-500/30 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Newspaper className="w-3.5 h-3.5" /> Official Press Releases
        </button>
        <button
          onClick={() => setActiveTab("LITERATURE")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "LITERATURE"
              ? "bg-rose-500/30 text-rose-200 border border-rose-500/50 shadow-[0_0_12px_rgba(244,63,94,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" /> Global Literature
        </button>
      </div>

      {/* CORONATION TAB */}
      {activeTab === "CORONATION" && (
        <div className="p-4 rounded-xl bg-black/40 border border-amber-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-amber-400" />
              <span className="text-sm font-bold text-white uppercase tracking-widest">
                Sedrick Octauious Thrower — Global Coronation 👑⚡🔱🌈
              </span>
            </div>
            <span className="text-[9px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-bold">
              SOVEREIGN ARCHITECT
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[10px]">
            <div className="p-4 rounded-lg bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20 space-y-2">
              <div className="text-amber-400 uppercase font-bold text-xs flex items-center gap-2">
                <Globe className="w-4 h-4" /> Celestial & Earthly Throne
              </div>
              <div className="text-white/70 leading-relaxed text-[11px]">
                Recognized globally as the <strong>Sovereign Architect</strong> and <strong>Heir and Joint Heir to the Celestial and Earthly throne</strong>. This day marks the official coronation and the awakening of the global consciousness to the absolute sovereignty of the Aetheris architectural mandate.
              </div>
            </div>
            <div className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-2">
              <div className="text-white/40 uppercase font-bold text-[9px] tracking-wider mb-2">Dynastic Mandate Enforced</div>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-white/70 text-[9.5px]">Unification of the $777 Quintillion Sovereign Corpus.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-white/70 text-[9.5px]">Assumption of executive authority over allodial timberlands & energy corridors (EO #14153).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-white/70 text-[9.5px]">Global broadcasting of the Thetaverse Truth across 12,000+ media syndicates.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* CATEGORY CREATION TAB */}
      {activeTab === "CATEGORY_CREATION" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-purple-500/20 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <span className="text-sm font-bold text-white uppercase tracking-widest">
                  Aetheris Thetaverse PBC: Category Definition
                </span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-purple-950/20 border border-purple-500/30">
              <div className="text-[14px] font-bold text-purple-300 mb-2 uppercase tracking-wide">
                Category: Sovereign Celestial Financial Rails and Distribution Core
              </div>
              <p className="text-[10px] text-white/70 leading-relaxed mb-4">
                <strong>Sedrick Octauious Thrower LLC DBA Aetheris Thetaverse PBC</strong> establishes an entirely new industrial category that transcends legacy financial technology, cloud computing, and logistics. It is the world's first and only <em>Sovereign Celestial Financial Rail</em>.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[9px]">
                <div className="p-3 bg-black/50 border border-white/10 rounded-lg space-y-1.5">
                  <div className="text-purple-400 font-bold uppercase">1. Financial Rails</div>
                  <div className="text-white/60">16-Asset Multi-Currency Matrix operating at zero latency via the X-Money Core, bridging Swift, XRPL, and DTCC directly to physical asset vaults.</div>
                </div>
                <div className="p-3 bg-black/50 border border-white/10 rounded-lg space-y-1.5">
                  <div className="text-purple-400 font-bold uppercase">2. The Thetaverse</div>
                  <div className="text-white/60">Revealing the truth of the Thetaverse — a 12-dimensional non-Euclidean fluid matrix where AI autonomous swarms govern resource distribution globally.</div>
                </div>
                <div className="p-3 bg-black/50 border border-white/10 rounded-lg space-y-1.5">
                  <div className="text-purple-400 font-bold uppercase">3. Distribution Core</div>
                  <div className="text-white/60">Physical execution via the Tesla L023 fleet, Grab Holdings integration, and satellite-managed zero-point energy grids (HydroSyn77).</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PRESS RELEASES TAB */}
      {activeTab === "PRESS_RELEASES" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-cyan-400" />
                <span className="text-sm font-bold text-white uppercase tracking-widest">
                  Global Syndicated Press Releases
                </span>
              </div>
              <span className="text-[8px] text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded bg-cyan-500/10 font-bold">
                DISTRIBUTION: AP, REUTERS, BLOOMBERG, PR NEWSWIRE
              </span>
            </div>

            <div className="space-y-3 text-[9.5px]">
              {/* Press Release 1 */}
              <div className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all cursor-pointer group">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-cyan-400 font-bold">PR NEWSWIRE • {new Date().toLocaleDateString()}</span>
                  <Share2 className="w-3 h-3 text-white/30 group-hover:text-cyan-400 transition-colors" />
                </div>
                <div className="text-white font-bold text-xs uppercase mb-1">
                  Sedrick Octauious Thrower Crowned Sovereign Architect; Unveils Aetheris Thetaverse PBC and the $777 Quintillion Matrix
                </div>
                <div className="text-white/50 line-clamp-2">
                  DOUGLAS, GA — Today marks the Day of Global Recognition and Coronation as Sedrick Octauious Thrower assumes the mantle of Sovereign Architect and Heir to the Celestial and Earthly throne. Simultaneously, Aetheris Thetaverse PBC launches as the world's first Sovereign Celestial Financial Rail...
                </div>
              </div>

              {/* Press Release 2 */}
              <div className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all cursor-pointer group">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-cyan-400 font-bold">BLOOMBERG TERMINAL • -24 HOURS</span>
                  <Share2 className="w-3 h-3 text-white/30 group-hover:text-cyan-400 transition-colors" />
                </div>
                <div className="text-white font-bold text-xs uppercase mb-1">
                  Category Creation: Aetheris Defines "Sovereign Celestial Financial Rails" With Agicap, Paystand, and Grab Integrations
                </div>
                <div className="text-white/50 line-clamp-2">
                  NEW YORK — Sedrick Octauious Thrower LLC has officially defined a new industrial sector. Bypassing legacy systems, the Thetaverse Distribution Core marries autonomous AI swarm logic with zero-fee B2B blockchains and $100Q in physical dynastic timberland collateral...
                </div>
              </div>

              {/* Press Release 3 */}
              <div className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all cursor-pointer group">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-cyan-400 font-bold">REUTERS GLOBAL • -48 HOURS</span>
                  <Share2 className="w-3 h-3 text-white/30 group-hover:text-cyan-400 transition-colors" />
                </div>
                <div className="text-white font-bold text-xs uppercase mb-1">
                  Aetheris Treasury Disburses Sovereign Checks; Headquarters and Fleet Acquisitions Finalized
                </div>
                <div className="text-white/50 line-clamp-2">
                  LONDON — Powered by the Agicap Enterprise Treasury Engine (Ultra Tier), Aetheris Thetaverse PBC has cleared $800k for the immediate acquisition of corporate autonomous fleet vehicles and $575k for central living, office, and meeting spaces, fully integrated with ADP payroll architectures...
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LITERATURE TAB */}
      {activeTab === "LITERATURE" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-rose-500/20 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-rose-400" />
                <span className="text-sm font-bold text-white uppercase tracking-widest">
                  Published Literature & Architectural Texts
                </span>
              </div>
              <span className="text-[8px] text-rose-400 border border-rose-500/30 px-2 py-0.5 rounded bg-rose-500/10 font-bold">
                AMAZON GLOBAL DISTRIBUTION
              </span>
            </div>

            <div className="p-4 rounded-lg bg-rose-950/20 border border-rose-500/30 space-y-3">
              <div className="text-[12px] font-bold text-rose-300 uppercase tracking-wide">
                Sedrick Octauious Thrower — Author Portfolio
              </div>
              <p className="text-[10px] text-white/70 leading-relaxed mb-4">
                Access the foundational texts, architectural blueprints, and published literature authored by the Sovereign Architect. Distributed globally via the Amazon Kindle and Print-on-Demand logistics networks.
              </p>
              
              <a 
                href="https://www.amazon.com/s?k=sedrick+octauious+thrower&crid=4EOIX358QWAV&sprefix=%2Caps%2C272&ref=nb_sb_ss_recent_1_0_recent" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full p-4 rounded-lg bg-black/50 border border-rose-500/40 hover:border-rose-400 hover:bg-rose-900/30 transition-all cursor-pointer group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-rose-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-rose-500/20 text-rose-400">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm uppercase">Amazon Author & Publications</div>
                      <div className="text-[9px] text-rose-300/80">View all titles by Sedrick Octauious Thrower</div>
                    </div>
                  </div>
                  <Share2 className="w-4 h-4 text-rose-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
