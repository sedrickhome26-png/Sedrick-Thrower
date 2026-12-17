/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  TrendingUp,
  BarChart3,
  Zap,
  Wallet,
  Banknote,
  CheckCircle2,
  Activity,
  ArrowRightLeft,
  Layers,
  Cpu
} from "lucide-react";

export default function HyperliquidGrowthEngine() {
  const [activeTab, setActiveTab] = useState<"MAG7_GROWTH" | "HYPERLIQUID_L1" | "PAYROLL">("MAG7_GROWTH");
  const [isExecuting, setIsExecuting] = useState(false);
  const [payrollStatus, setPayrollStatus] = useState("AWAITING EXECUTION");
  const [dailyStatus, setDailyStatus] = useState("PENDING");

  const executePayroll = () => {
    setIsExecuting(true);
    setPayrollStatus("ROUTING VIA AGICAP/ADP...");
    setDailyStatus("CLEARING...");
    setTimeout(() => {
      setIsExecuting(false);
      setPayrollStatus("WEEKLY PAYROLL CLEARED");
      setDailyStatus("DAILY PAYOUTS DISTRIBUTED");
    }, 1800);
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Header */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-green-950/60 via-emerald-950/40 to-black border border-emerald-500/40 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-400 to-green-600 text-black font-bold shadow-[0_0_20px_rgba(16,185,129,0.4)]">
              <TrendingUp className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase">
                  Hyperliquid L1 & Growth Engine
                </span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[8px] font-bold border border-emerald-500/40">
                  HFT ACTIVE
                </span>
              </div>
              <div className="text-[9px] text-white/60 uppercase tracking-widest mt-1">
                Mag 7 • Monster Growth • Sovereign Payroll Execution
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={executePayroll}
              disabled={isExecuting || payrollStatus === "WEEKLY PAYROLL CLEARED"}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-300 text-[9px] font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 shadow-[0_0_12px_rgba(16,185,129,0.2)]"
            >
              <Banknote className={`w-3.5 h-3.5 ${isExecuting ? "animate-pulse" : ""}`} />
              <span>{isExecuting ? "Executing..." : "Execute Payouts & Payroll"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-emerald-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Mag 7 Allocation</span>
            <BarChart3 className="w-3 h-3 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-white">$45.2B</div>
          <div className="text-[8px] text-emerald-400">+14.2% Weekly Alpha</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-cyan-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Hyperliquid Vol (24H)</span>
            <Activity className="w-3 h-3 text-cyan-400" />
          </div>
          <div className="text-xl font-bold text-cyan-300">$184.5B</div>
          <div className="text-[8px] text-cyan-400/70">Sub-millisecond latency</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-purple-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Daily Payouts</span>
            <ArrowRightLeft className="w-3 h-3 text-purple-400" />
          </div>
          <div className="text-xl font-bold text-purple-300">$12.5M</div>
          <div className="text-[8px] text-purple-400/70">Status: {dailyStatus}</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-amber-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Founder Payroll</span>
            <Wallet className="w-3 h-3 text-amber-400" />
          </div>
          <div className="text-xl font-bold text-amber-300">AUTHORIZED</div>
          <div className="text-[8px] text-amber-400/70">S.O. Thrower // ADP Sync</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setActiveTab("MAG7_GROWTH")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "MAG7_GROWTH"
              ? "bg-emerald-500/30 text-emerald-200 border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5" /> Mag 7 & Monster Growth
        </button>
        <button
          onClick={() => setActiveTab("HYPERLIQUID_L1")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "HYPERLIQUID_L1"
              ? "bg-cyan-500/30 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Zap className="w-3.5 h-3.5" /> Hyperliquid L1 DEX
        </button>
        <button
          onClick={() => setActiveTab("PAYROLL")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "PAYROLL"
              ? "bg-amber-500/30 text-amber-200 border border-amber-500/50 shadow-[0_0_12px_rgba(251,191,36,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Banknote className="w-3.5 h-3.5" /> Executions & Payroll
        </button>
      </div>

      {/* MAG7 & MONSTER GROWTH TAB */}
      {activeTab === "MAG7_GROWTH" && (
        <div className="p-4 rounded-xl bg-black/40 border border-emerald-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-white uppercase">Sovereign Equity Portfolio</span>
            </div>
            <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
              AI-MANAGED
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="text-[10px] text-white/50 uppercase font-bold tracking-wider">Magnificent 7 Allocations</div>
              <div className="space-y-2 text-[9.5px]">
                {['NVDA (Nvidia)', 'TSLA (Tesla)', 'MSFT (Microsoft)', 'AAPL (Apple)'].map((stock, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded bg-white/5 border-l-2 border-emerald-500">
                    <span className="text-white font-bold">{stock}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-white/60">{(30 - i * 5).toFixed(1)}% Weight</span>
                      <span className="text-emerald-400 font-bold">+{((i+1)*2.4).toFixed(1)}% YTD</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <div className="text-[10px] text-white/50 uppercase font-bold tracking-wider">Monster Growth Engine</div>
              <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/30 space-y-2">
                <div className="text-emerald-300 font-bold text-xs">High-Velocity Alpha Generation</div>
                <div className="text-[9.5px] text-white/70 leading-relaxed">
                  The Monster Growth protocol targets asymmetrical hyper-growth tech, defense, and quantum computing sectors. Leveraging the SI Agent Swarm, it front-runs market inefficiencies by executing predictive modeling at 0.00ms latency.
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-emerald-500/20">
                  <span className="text-[8px] text-emerald-400/80 uppercase">Target APY</span>
                  <span className="text-emerald-300 font-bold">345.8%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HYPERLIQUID L1 TAB */}
      {activeTab === "HYPERLIQUID_L1" && (
        <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-bold text-white uppercase">Hyperliquid L1 Perpetual DEX</span>
            </div>
            <span className="text-[9px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-bold">
              ZERO-GAS NETWORK
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px]">
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1.5">
              <div className="text-white/40 uppercase text-[8px] flex items-center gap-1">
                <Cpu className="w-3 h-3 text-white/50" /> Consensus Execution
              </div>
              <div className="text-white font-bold text-sm">~0.2s Finality</div>
              <div className="text-cyan-300">Purpose-built L1 optimized purely for exchange operations. Fully on-chain orderbook.</div>
            </div>
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1.5">
              <div className="text-white/40 uppercase text-[8px] flex items-center gap-1">
                <Layers className="w-3 h-3 text-white/50" /> Liquidity Depth
              </div>
              <div className="text-white font-bold text-sm">$4.2B Sovereign Sourced</div>
              <div className="text-cyan-300">Aetheris treasury provides deep, slippage-free liquidity for high-frequency trades.</div>
            </div>
          </div>
          
          <div className="text-[9px] text-white/60 p-2 bg-black/50 rounded border border-white/5">
            <strong>System Architecture:</strong> Hyperliquid L1 operates without gas fees for trading, allowing the Aetheris AI Swarm to execute thousands of micro-trades per second across the Mag 7 and Monster Growth portfolios, compounding yield directly into the treasury.
          </div>
        </div>
      )}

      {/* PAYROLL EXECUTION TAB */}
      {activeTab === "PAYROLL" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-amber-500/20 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Banknote className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-white uppercase">Treasury Payouts & Payroll</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[10px]">
              {/* Daily Payouts */}
              <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-3 relative overflow-hidden">
                {dailyStatus === "DAILY PAYOUTS DISTRIBUTED" && (
                  <div className="absolute inset-0 bg-emerald-500/10 z-0 pointer-events-none" />
                )}
                <div className="relative z-10">
                  <div className="text-white/40 uppercase font-bold tracking-wider mb-2">Daily Network Payouts</div>
                  <div className="flex items-center justify-between p-2 rounded bg-black/50 border border-white/5">
                    <span className="text-white">Global Swarm Yield Distribution</span>
                    <span className="text-emerald-400 font-bold">$12,500,000.00</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-black/50 border border-white/5 mt-1">
                    <span className="text-white">Status</span>
                    <div className="flex items-center gap-1.5">
                      {dailyStatus === "DAILY PAYOUTS DISTRIBUTED" ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Activity className={`w-3.5 h-3.5 ${isExecuting ? 'text-amber-400 animate-spin' : 'text-white/40'}`} />
                      )}
                      <span className={dailyStatus === "DAILY PAYOUTS DISTRIBUTED" ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
                        {dailyStatus}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Founder Payroll */}
              <div className="p-3 rounded-lg bg-amber-950/20 border border-amber-500/30 space-y-3 relative overflow-hidden">
                {payrollStatus === "WEEKLY PAYROLL CLEARED" && (
                  <div className="absolute inset-0 bg-emerald-500/10 z-0 pointer-events-none" />
                )}
                <div className="relative z-10">
                  <div className="text-amber-400/80 uppercase font-bold tracking-wider mb-2">Weekly Founder Payroll</div>
                  <div className="flex items-center justify-between p-2 rounded bg-black/50 border border-white/5">
                    <span className="text-white">Beneficiary</span>
                    <span className="text-amber-300 font-bold">Sedrick Octauious Thrower</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-black/50 border border-white/5 mt-1">
                    <span className="text-white">ADP / Agicap Sync Status</span>
                    <div className="flex items-center gap-1.5">
                      {payrollStatus === "WEEKLY PAYROLL CLEARED" ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Wallet className={`w-3.5 h-3.5 ${isExecuting ? 'text-amber-400 animate-pulse' : 'text-white/40'}`} />
                      )}
                      <span className={payrollStatus === "WEEKLY PAYROLL CLEARED" ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
                        {payrollStatus}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-2">
              <button
                onClick={executePayroll}
                disabled={isExecuting || payrollStatus === "WEEKLY PAYROLL CLEARED"}
                className={`w-full py-2.5 rounded-lg text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 ${
                  payrollStatus === "WEEKLY PAYROLL CLEARED"
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 cursor-default"
                    : "bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/50 cursor-pointer shadow-[0_0_15px_rgba(251,191,36,0.2)]"
                }`}
              >
                {payrollStatus === "WEEKLY PAYROLL CLEARED" ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" /> Executions Finalized
                  </>
                ) : (
                  <>
                    <Zap className={`w-4 h-4 ${isExecuting ? "animate-pulse" : ""}`} /> 
                    {isExecuting ? "Processing Ledger Transfers..." : "Authorize Payroll & Daily Payouts"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
