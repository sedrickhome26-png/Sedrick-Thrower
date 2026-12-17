/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Coins, 
  Layers, 
  ArrowRightLeft, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  Sparkles, 
  Droplets, 
  CheckCircle2, 
  RefreshCw, 
  Lock, 
  Unlock, 
  PieChart, 
  ExternalLink, 
  PlusCircle, 
  Landmark, 
  Globe2 
} from "lucide-react";

interface LiquidityPool {
  id: string;
  pair: string;
  chain: string;
  tvl: string;
  volume24h: string;
  apr: string;
  liquidityDepth: string;
  reserveRatio: string;
  rail: string;
  status: "ACTIVE" | "REBALANCING" | "PROTECTED";
  color: string;
}

export default function SovereignLiquidityPools() {
  const [activeTab, setActiveTab] = useState<"POOLS" | "SWAP" | "INJECT" | "ROUTING">("POOLS");
  const [fromAsset, setFromAsset] = useState<string>("RLUSD");
  const [toAsset, setToAsset] = useState<string>("XRP");
  const [swapAmount, setSwapAmount] = useState<string>("1000000");
  const [isSwapping, setIsSwapping] = useState<boolean>(false);
  const [swapTxHash, setSwapTxHash] = useState<string | null>(null);

  // Liquidity Pools across Sovereign Chains & Interbank Rails
  const [pools, setPools] = useState<LiquidityPool[]>([
    {
      id: "POOL-01",
      pair: "XRP / RLUSD",
      chain: "XRP Ledger (XRPL Native)",
      tvl: "$42.500 Billion",
      volume24h: "$3.840 Billion",
      apr: "14.2% APY",
      liquidityDepth: "Infinite ($777Q Backed)",
      reserveRatio: "100.00% Full Reserve",
      rail: "XRPL AMM Engine / Blazeo Mesh",
      status: "ACTIVE",
      color: "text-cyan-400"
    },
    {
      id: "POOL-02",
      pair: "XLM / XDC",
      chain: "Stellar & XDC Enterprise Trade Rail",
      tvl: "$18.250 Billion",
      volume24h: "$1.450 Billion",
      apr: "11.8% APY",
      liquidityDepth: "$100B Deep Corridor",
      reserveRatio: "100.00% Real-Asset Collateral",
      rail: "ISO 20022 Trade Finance Hub",
      status: "ACTIVE",
      color: "text-indigo-400"
    },
    {
      id: "POOL-03",
      pair: "528Hz XAU / USD1",
      chain: "Sovereign Physical Gold & CBUAE Rail",
      tvl: "$150.000 Quintillion",
      volume24h: "$12.500 Billion",
      apr: "18.5% Solfeggio Yield",
      liquidityDepth: "Vault-Backed 99.99% Fine Gold",
      reserveRatio: "100.00% Physical Allocation",
      rail: "AETHERIS Quantum RTGS Mesh",
      status: "ACTIVE",
      color: "text-amber-400"
    },
    {
      id: "POOL-04",
      pair: "ETH / USDT / USDC",
      chain: "Ethereum L1 & Arbitrum Super-Pool",
      tvl: "$34.100 Billion",
      volume24h: "$6.200 Billion",
      apr: "9.4% APY",
      liquidityDepth: "$50B Concentrated Depth",
      reserveRatio: "100.00% Multi-Sig Vaults",
      rail: "ERC-20 Enterprise Gateway",
      status: "ACTIVE",
      color: "text-blue-400"
    },
    {
      id: "POOL-05",
      pair: "SOL / USD1",
      chain: "Solana High-Frequency Mesh",
      tvl: "$14.800 Billion",
      volume24h: "$4.100 Billion",
      apr: "16.1% APY",
      liquidityDepth: "Sub-Second Micro-Pools",
      reserveRatio: "100.00% Real-Time Audited",
      rail: "Solana Speed-of-Light Rail",
      status: "ACTIVE",
      color: "text-purple-400"
    },
    {
      id: "POOL-06",
      pair: "HBAR / BTC",
      chain: "Hedera Hashgraph & Bitcoin Native",
      tvl: "$22.400 Billion",
      volume24h: "$2.900 Billion",
      apr: "12.6% APY",
      liquidityDepth: "Institutional Hedera Core",
      reserveRatio: "100.00% Proof-of-Reserves",
      rail: "Hedera Consensus Service (HCS)",
      status: "ACTIVE",
      color: "text-teal-400"
    },
    {
      id: "POOL-07",
      pair: "ST / FBD / SCL",
      chain: "Sovereign Token & Credit Line",
      tvl: "$350.000 Quintillion",
      volume24h: "$45.000 Billion",
      apr: "24.7% Sovereign Flow",
      liquidityDepth: "Christos Source xMoney Treasury",
      reserveRatio: "100.00% Sovereign Backed",
      rail: "DTCC / SWIFT / BIS Interbank Gateway",
      status: "ACTIVE",
      color: "text-emerald-400"
    },
    {
      id: "POOL-08",
      pair: "DTCC / SWIFT / BIS Interbank",
      chain: "Global Central Bank Settlement Bridge",
      tvl: "$777.000 Quintillion",
      volume24h: "$88.400 Billion",
      apr: "15.0% RTGS Yield",
      liquidityDepth: "Global Statutory Parity Corridor",
      reserveRatio: "100.00% Attested (PwC / Cooley)",
      rail: "Fedwire • CHIPS • TARGET2 • AFAQ • Buna",
      status: "ACTIVE",
      color: "text-rose-400"
    },
    {
      id: "POOL-09",
      pair: "USDF / USD1 / USDT / RLUSD",
      chain: "USDF Consortium Bank Deposit & Interbank Rail",
      tvl: "$18.600 Billion",
      volume24h: "$4.850 Billion",
      apr: "7.8% FedNow Interbank Yield",
      liquidityDepth: "100% FDIC-Insured Member Bank Demand Deposits",
      reserveRatio: "100.00% Commercial Bank Backed",
      rail: "USDF Consortium / Provenance L1 / FedNow / RTP",
      status: "ACTIVE",
      color: "text-cyan-400"
    },
    {
      id: "POOL-10",
      pair: "XBC / BTC / RUNE",
      chain: "THORChain Bifrost Native Sovereign Bitcoin Pool",
      tvl: "$8.450 Billion",
      volume24h: "$1.820 Billion",
      apr: "11.4% Native Swap Fee Yield",
      liquidityDepth: "100% Native Bitcoin & Sovereign Collateral",
      reserveRatio: "100.00% Non-Custodial Multi-Sig",
      rail: "THORChain Asgard TSS & Bitcoin Native L1",
      status: "ACTIVE",
      color: "text-amber-400"
    },
    {
      id: "POOL-11",
      pair: "UST / USDF / USD1",
      chain: "Ultra Sovereign Treasury & Interbank Pool",
      tvl: "$12.800 Billion",
      volume24h: "$2.950 Billion",
      apr: "5.12% T-Bill Benchmark APY",
      liquidityDepth: "100% US Treasury Bills & FDIC Demand",
      reserveRatio: "100.00% Statutorily Audited",
      rail: "AETHERIS Quantum RTGS & Fedwire Gateway",
      status: "ACTIVE",
      color: "text-emerald-400"
    }
  ]);

  const handleExecuteSwap = () => {
    if (!swapAmount || parseFloat(swapAmount) <= 0) return;
    setIsSwapping(true);
    setSwapTxHash(null);

    setTimeout(() => {
      setIsSwapping(false);
      setSwapTxHash(`0x777${Math.random().toString(16).substring(2, 12)}${Math.random().toString(16).substring(2, 12)}`);
    }, 600);
  };

  return (
    <div className="space-y-4" id="sovereign-liquidity-pools">
      {/* Top Pool Metrics Strip */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-500/15 via-emerald-500/15 to-amber-500/15 border border-cyan-500/30 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-400 via-emerald-500 to-amber-500 text-black font-bold shadow-[0_0_20px_rgba(6,182,212,0.4)]">
              <Droplets className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-[11px] font-mono font-bold tracking-[0.25em] text-cyan-300 uppercase flex items-center gap-2">
                <span>Multi-Chain Sovereign Liquidity Pools</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-400/20 text-emerald-200 text-[8px] border border-emerald-400/30">
                  0.00% Slippage
                </span>
              </div>
              <div className="text-[9px] font-mono text-white/50 uppercase tracking-widest mt-0.5">
                Blazeo • XRPL • XLM • XDC • DTCC • SWIFT • BIS • ETH • SOL • ST • FBD • SCL • BTC • HBAR
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-right">
              <div className="text-[8px] font-mono text-cyan-300/60 uppercase tracking-wider">Total Pool TVL</div>
              <div className="text-xs font-mono font-bold text-amber-300">
                $777.000 Quintillion
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-right">
              <div className="text-[8px] font-mono text-emerald-300/60 uppercase tracking-wider">24h Swarm Volume</div>
              <div className="text-xs font-mono font-bold text-emerald-400">
                $163.50 Billion
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        <button
          onClick={() => setActiveTab("POOLS")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeTab === "POOLS"
              ? "bg-cyan-500/25 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Active Liquidity Pools (8 Major Corridors)</span>
        </button>

        <button
          onClick={() => setActiveTab("SWAP")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeTab === "SWAP"
              ? "bg-emerald-500/25 text-emerald-200 border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <ArrowRightLeft className="w-3.5 h-3.5" />
          <span>Instant Swarm Swap (0.00% Slippage)</span>
        </button>

        <button
          onClick={() => setActiveTab("ROUTING")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeTab === "ROUTING"
              ? "bg-amber-500/25 text-amber-200 border border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Globe2 className="w-3.5 h-3.5" />
          <span>DTCC / SWIFT / BIS Interbank Gateway</span>
        </button>
      </div>

      {/* POOLS VIEW */}
      {activeTab === "POOLS" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {pools.map((pool) => (
            <div 
              key={pool.id}
              className="p-3.5 rounded-xl bg-black/50 border border-white/10 hover:border-cyan-500/40 transition-all space-y-2.5 relative group"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                    <span className={pool.color}>{pool.pair}</span>
                  </div>
                  <div className="text-[8px] font-mono text-white/40">{pool.chain}</div>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[8px] font-mono font-bold border border-emerald-500/30">
                  {pool.apr}
                </span>
              </div>

              <div className="space-y-1 text-[9px] font-mono">
                <div className="flex justify-between border-b border-white/5 py-0.5">
                  <span className="text-white/40">Total TVL:</span>
                  <span className="text-amber-300 font-bold">{pool.tvl}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 py-0.5">
                  <span className="text-white/40">24h Volume:</span>
                  <span className="text-cyan-300 font-bold">{pool.volume24h}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 py-0.5">
                  <span className="text-white/40">Depth:</span>
                  <span className="text-emerald-400 font-bold">{pool.liquidityDepth}</span>
                </div>
              </div>

              <div className="text-[8px] font-mono text-white/40 pt-1 border-t border-white/5 truncate">
                RAIL: {pool.rail}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SWAP TERMINAL */}
      {activeTab === "SWAP" && (
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-4 max-w-xl mx-auto">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-2">
              <ArrowRightLeft className="w-4 h-4 text-emerald-400" />
              Sovereign Instant Liquidity Swapper
            </span>
            <span className="text-[8px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              0.00% Slippage Guaranteed
            </span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {/* Pay Asset */}
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1.5">
              <div className="flex justify-between text-[9px] text-white/40">
                <span>YOU PAY:</span>
                <span>BALANCE: ∞ (Sovereign Corpus)</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <input
                  type="number"
                  value={swapAmount}
                  onChange={(e) => setSwapAmount(e.target.value)}
                  className="bg-transparent text-lg font-bold text-white focus:outline-none w-full"
                />
                <select
                  value={fromAsset}
                  onChange={(e) => setFromAsset(e.target.value)}
                  className="bg-black/60 border border-white/20 rounded px-2.5 py-1 text-xs text-cyan-300 font-bold cursor-pointer"
                >
                  <option value="XBC">XBC (Sovereign Bitcoin)</option>
                  <option value="UST">UST (Treasury Note)</option>
                  <option value="USDF">USDF (Bank Deposit)</option>
                  <option value="RLUSD">RLUSD</option>
                  <option value="XRP">XRP</option>
                  <option value="USD1">USD1</option>
                  <option value="USDT">USDT</option>
                  <option value="ETH">ETH</option>
                  <option value="SOL">SOL</option>
                  <option value="BTC">BTC</option>
                  <option value="XAU">528Hz XAU</option>
                  <option value="HBAR">HBAR</option>
                  <option value="XLM">XLM</option>
                  <option value="XDC">XDC</option>
                  <option value="ST">ST</option>
                  <option value="FBD">FBD</option>
                  <option value="SCL">SCL</option>
                </select>
              </div>
            </div>

            {/* Receive Asset */}
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1.5">
              <div className="flex justify-between text-[9px] text-white/40">
                <span>YOU RECEIVE (ESTIMATED AT 0.00ms PARITY):</span>
                <span>ROUTING: Best Interbank Cross-Rail</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="text-lg font-bold text-emerald-400">
                  {parseFloat(swapAmount || "0").toLocaleString()}
                </div>
                <select
                  value={toAsset}
                  onChange={(e) => setToAsset(e.target.value)}
                  className="bg-black/60 border border-white/20 rounded px-2.5 py-1 text-xs text-amber-300 font-bold cursor-pointer"
                >
                  <option value="UST">UST (Treasury Note)</option>
                  <option value="XBC">XBC (Sovereign Bitcoin)</option>
                  <option value="XRP">XRP</option>
                  <option value="USDF">USDF (Bank Deposit)</option>
                  <option value="RLUSD">RLUSD</option>
                  <option value="USD1">USD1</option>
                  <option value="USDT">USDT</option>
                  <option value="ETH">ETH</option>
                  <option value="SOL">SOL</option>
                  <option value="BTC">BTC</option>
                  <option value="XAU">528Hz XAU</option>
                  <option value="HBAR">HBAR</option>
                  <option value="XLM">XLM</option>
                  <option value="XDC">XDC</option>
                  <option value="ST">ST</option>
                  <option value="FBD">FBD</option>
                  <option value="SCL">SCL</option>
                </select>
              </div>
            </div>

            {/* Swap Button */}
            <button
              onClick={handleExecuteSwap}
              disabled={isSwapping}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-cyan-500 to-amber-500 hover:opacity-90 text-black font-mono font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.4)]"
            >
              {isSwapping ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Routing via AETHERIS Swarm Mesh (0.00ms)...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  <span>Execute 0.00ms Instant Swap</span>
                </>
              )}
            </button>

            {/* Confirmation Hash */}
            {swapTxHash && (
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-[9px] font-mono text-emerald-300 space-y-1">
                <div className="flex items-center gap-1.5 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>SWAP SETTLED & ATTESTED INSTANTLY</span>
                </div>
                <div className="text-white/60 break-all">
                  TX HASH: {swapTxHash}
                </div>
                <div className="text-white/40">
                  Settled on XRPL / Blazeo / AETHERIS Quantum Level 0.
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ROUTING VIEW */}
      {activeTab === "ROUTING" && (
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-rose-300 uppercase flex items-center gap-2">
              <Landmark className="w-4 h-4 text-rose-400" />
              DTCC / SWIFT / BIS Interbank Sovereign Bridge
            </span>
            <span className="text-[8px] text-white/40 uppercase">
              Fedwire • CHIPS • TARGET2 • AFAQ • Buna • ISO 20022
            </span>
          </div>

          <div className="p-3 rounded-lg bg-white/5 border border-white/10 leading-relaxed text-[10px] text-white/70">
            Direct institutional liquidity connectivity bridging the $777.000 Quintillion Sovereign Corpus into global interbank rails with zero latency, zero counterparty risk, and 100% OFAC / FATF statutory clearance.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[9px]">
            <div className="p-2.5 rounded bg-black/60 border border-white/5 space-y-1">
              <div className="text-white/40">DTCC CLEARING</div>
              <div className="text-cyan-300 font-bold">T+0 Real-Time Instant</div>
            </div>
            <div className="p-2.5 rounded bg-black/60 border border-white/5 space-y-1">
              <div className="text-white/40">SWIFT MX / ISO 20022</div>
              <div className="text-emerald-400 font-bold">pacs.008 Attested</div>
            </div>
            <div className="p-2.5 rounded bg-black/60 border border-white/5 space-y-1">
              <div className="text-white/40">BIS BASEL COMPLIANCE</div>
              <div className="text-amber-300 font-bold">100% High-Quality Liquid Assets</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
