/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Building2,
  Receipt,
  Network,
  CheckCircle2,
  Activity,
  ArrowRightLeft,
  ShieldCheck,
  Coins,
  Cpu,
  Layers,
  FileSignature
} from "lucide-react";

export default function PaystandIntegration() {
  const [activeTab, setActiveTab] = useState<"B2B_NETWORK" | "SMART_INVOICING" | "TREASURY_SYNC">("B2B_NETWORK");
  const [isVerifying, setIsVerifying] = useState(false);
  const [lastClear, setLastClear] = useState("REAL-TIME");

  const handleClear = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setLastClear(new Date().toLocaleTimeString('en-US', { hour12: false }) + " UTC");
    }, 900);
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Header */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/50 via-blue-950/30 to-black border border-indigo-500/40 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white font-bold shadow-[0_0_20px_rgba(99,102,241,0.4)]">
              <Building2 className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-[0.2em] text-indigo-400 uppercase">
                  Paystand B2B Blockchain Network
                </span>
                <span className="px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[8px] font-bold border border-indigo-500/40">
                  ZERO-FEE RAIL
                </span>
              </div>
              <div className="text-[9px] text-white/60 uppercase tracking-widest mt-1">
                Commercial AR/AP Smart Contracts • Agicap Treasury Sync • Sovereign Settlement
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleClear}
              disabled={isVerifying}
              className="px-3 py-1.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/50 text-indigo-300 text-[9px] font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 shadow-[0_0_12px_rgba(99,102,241,0.2)]"
            >
              <Network className={`w-3.5 h-3.5 ${isVerifying ? "animate-spin" : ""}`} />
              <span>{isVerifying ? "Verifying Ledger..." : "Clear Receivables"}</span>
            </button>
            <div className="px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-right">
              <div className="text-[7.5px] text-white/40 uppercase tracking-wider">Blockchain State</div>
              <div className="text-xs font-bold text-indigo-400 flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                <span>{lastClear}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-indigo-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>B2B Commercial Vol</span>
            <ArrowRightLeft className="w-3 h-3 text-indigo-400" />
          </div>
          <div className="text-xl font-bold text-white">$14.5T</div>
          <div className="text-[8px] text-indigo-400">Daily Cleared Transactions</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-blue-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Network Fees</span>
            <Coins className="w-3 h-3 text-blue-400" />
          </div>
          <div className="text-xl font-bold text-blue-300">0.00%</div>
          <div className="text-[8px] text-blue-400/70">Subsidized by Aetheris X-Money</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-purple-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Days Sales Outstanding</span>
            <Activity className="w-3 h-3 text-purple-400" />
          </div>
          <div className="text-xl font-bold text-purple-300">0 Days</div>
          <div className="text-[8px] text-purple-400/70">Instant Smart Contract Settlement</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-cyan-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Corporate Nodes</span>
            <Layers className="w-3 h-3 text-cyan-400" />
          </div>
          <div className="text-xl font-bold text-cyan-300">850,000+</div>
          <div className="text-[8px] text-cyan-400/70">Enterprise Paystand Wallets</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setActiveTab("B2B_NETWORK")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "B2B_NETWORK"
              ? "bg-indigo-500/30 text-indigo-200 border border-indigo-500/50 shadow-[0_0_12px_rgba(99,102,241,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Network className="w-3.5 h-3.5" /> Zero-Fee Commercial Rail
        </button>
        <button
          onClick={() => setActiveTab("SMART_INVOICING")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "SMART_INVOICING"
              ? "bg-blue-500/30 text-blue-200 border border-blue-500/50 shadow-[0_0_12px_rgba(59,130,246,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <FileSignature className="w-3.5 h-3.5" /> Smart Contract Invoicing
        </button>
        <button
          onClick={() => setActiveTab("TREASURY_SYNC")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "TREASURY_SYNC"
              ? "bg-cyan-500/30 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Building2 className="w-3.5 h-3.5" /> Agicap AR/AP Sync
        </button>
      </div>

      {/* B2B NETWORK TAB */}
      {activeTab === "B2B_NETWORK" && (
        <div className="p-4 rounded-xl bg-black/40 border border-indigo-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Network className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-bold text-white uppercase">Paystand Decentralized B2B Rail</span>
            </div>
            <span className="text-[9px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20 font-bold">
              BLOCKCHAIN ACTIVE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px]">
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1.5">
              <div className="text-white/40 uppercase text-[8px]">Network Architecture</div>
              <div className="text-white font-bold text-sm">Enterprise Ethereum Bridge</div>
              <div className="text-indigo-300">Direct wallet-to-wallet transfers bypassing traditional card networks</div>
            </div>
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1.5">
              <div className="text-white/40 uppercase text-[8px]">Transaction Finality</div>
              <div className="text-white font-bold text-sm">0.02ms Cryptographic Clearing</div>
              <div className="text-blue-300">Irreversible, verified, and transparent on the Aetheris ledger</div>
            </div>
          </div>
          
          <div className="p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
            <div className="text-[9px] text-indigo-300/80 leading-relaxed">
              <strong className="text-indigo-300">Zero-Fee Protocol Enforced:</strong> All credit card interchange fees and legacy ACH delays have been eradicated. B2B payments on the Paystand rail operate purely on Aetheris X-Money liquidity pools, returning 100% of revenue to the corporate ecosystem.
            </div>
          </div>
        </div>
      )}

      {/* SMART INVOICING TAB */}
      {activeTab === "SMART_INVOICING" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-blue-500/20 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <FileSignature className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-bold text-white uppercase">Automated Smart Receivables</span>
              </div>
            </div>

            <div className="space-y-2 text-[9px]">
              <div className="flex items-center justify-between p-2 rounded bg-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                  <span className="text-white font-bold">INV-9924-A (Sedrick Octauious Thrower LLC)</span>
                </div>
                <div className="text-right">
                  <span className="text-blue-300 font-bold">$125,000,000.00</span>
                  <div className="text-emerald-400 text-[7px] flex items-center justify-end gap-1"><CheckCircle2 className="w-2 h-2"/> Cleared (Smart Contract)</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                  <span className="text-white font-bold">INV-9924-B (Aetheris Fleet Logistics)</span>
                </div>
                <div className="text-right">
                  <span className="text-blue-300 font-bold">$84,500,000.00</span>
                  <div className="text-emerald-400 text-[7px] flex items-center justify-end gap-1"><CheckCircle2 className="w-2 h-2"/> Cleared (Smart Contract)</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  <span className="text-white font-bold">INV-9924-C (Global Timberlands Supply)</span>
                </div>
                <div className="text-right">
                  <span className="text-amber-300 font-bold">$210,000,000.00</span>
                  <div className="text-amber-400 text-[7px] flex items-center justify-end gap-1"><Cpu className="w-2 h-2"/> Awaiting Delivery Oracle</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TREASURY SYNC TAB */}
      {activeTab === "TREASURY_SYNC" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white uppercase">Agicap Treasury AR/AP Matrix</span>
              </div>
              <span className="text-[8px] text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded bg-cyan-500/10 font-bold">
                ERP SYNC: CONTINUOUS
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px]">
              <div className="p-3 rounded-lg bg-cyan-950/20 border border-cyan-500/20 space-y-1">
                <div className="text-cyan-400/60 uppercase text-[8px]">Real-Time Cash Flow Recon</div>
                <div className="text-cyan-300 font-bold text-sm">100% Automated Matching</div>
                <div className="text-white/50 text-[8px]">Invoices instantly reconciled with Agicap bank data</div>
              </div>
              
              <div className="p-3 rounded-lg bg-cyan-950/20 border border-cyan-500/20 space-y-1">
                <div className="text-cyan-400/60 uppercase text-[8px]">Working Capital Velocity</div>
                <div className="text-cyan-300 font-bold text-sm">+340% Capital Efficiency</div>
                <div className="text-white/50 text-[8px]">Zero float delay unlocks sovereign treasury scaling</div>
              </div>
            </div>

            <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/10">
              <Activity className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="text-[8.5px] text-white/70">
                The Paystand zero-fee rail acts as the primary B2B artery for the Agicap Enterprise Treasury, directly bypassing legacy financial clearinghouses.
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
