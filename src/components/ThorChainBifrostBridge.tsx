/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Zap,
  ShieldCheck,
  ArrowRightLeft,
  Coins,
  RefreshCw,
  CheckCircle2,
  TrendingUp,
  Layers,
  Lock,
  ExternalLink,
  Flame,
  Globe2,
  Database,
  Building2
} from "lucide-react";

interface ThorPool {
  asset: string;
  chain: string;
  depth: string;
  volume24h: string;
  apy: string;
  status: "ACTIVE" | "SYNCHRONIZED";
  colorClass: string;
}

interface ThorTransaction {
  id: string;
  timestamp: string;
  type: "SWAP" | "SAVERS_DEPOSIT" | "BIFROST_OUTBOUND";
  fromAsset: string;
  toAsset: string;
  amount: string;
  status: "OBSERVED" | "SETTLED";
  hash: string;
}

export default function ThorChainBifrostBridge() {
  const [activeTab, setActiveTab] = useState<"SWAP" | "SAVERS" | "POOLS">("SWAP");
  const [fromAsset, setFromAsset] = useState<string>("BTC (Native Bitcoin)");
  const [toAsset, setToAsset] = useState<string>("UST (Ultra Sovereign Treasury)");
  const [swapAmount, setSwapAmount] = useState<string>("1.5");
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [recentTx, setRecentTx] = useState<ThorTransaction | null>(null);

  const pools: ThorPool[] = [
    { asset: "BTC.BTC", chain: "Bitcoin Native", depth: "$1,840,000,000", volume24h: "$420,000,000", apy: "6.8% Savers", status: "ACTIVE", colorClass: "text-amber-400" },
    { asset: "ETH.ETH", chain: "Ethereum L1", depth: "$1,210,000,000", volume24h: "$310,000,000", apy: "7.4% Savers", status: "ACTIVE", colorClass: "text-blue-400" },
    { asset: "XBC.BTC", chain: "Cross-Chain Bitcoin Sovereign", depth: "$850,000,000", volume24h: "$180,000,000", apy: "9.2% Sovereign", status: "ACTIVE", colorClass: "text-yellow-400" },
    { asset: "UST.USDC", chain: "Universal Settlement Treasury", depth: "$940,000,000", volume24h: "$240,000,000", apy: "5.12% T-Bill Yield", status: "ACTIVE", colorClass: "text-emerald-400" },
    { asset: "THOR.RUNE", chain: "THORChain Native", depth: "$2,650,000,000", volume24h: "$680,000,000", apy: "14.2% Bond APY", status: "SYNCHRONIZED", colorClass: "text-cyan-400" },
    { asset: "USDF.CONS", chain: "USDF Interbank Deposit", depth: "$450,000,000", volume24h: "$120,000,000", apy: "4.8% Interbank", status: "ACTIVE", colorClass: "text-teal-400" }
  ];

  const [thorLedger, setThorLedger] = useState<ThorTransaction[]>([
    {
      id: "THOR-TX-9904",
      timestamp: "12:51:02 UTC",
      type: "SWAP",
      fromAsset: "2.4 BTC (Native)",
      toAsset: "$162,480 UST (Treasury Note)",
      amount: "2.4 BTC",
      status: "SETTLED",
      hash: "0x77ab...bifrost01"
    },
    {
      id: "THOR-TX-9903",
      timestamp: "12:50:24 UTC",
      type: "SAVERS_DEPOSIT",
      fromAsset: "XBC (Sovereign Bitcoin)",
      toAsset: "XBC Savers Vault",
      amount: "5.0 XBC",
      status: "SETTLED",
      hash: "0x9812...rune44"
    },
    {
      id: "THOR-TX-9902",
      timestamp: "12:49:50 UTC",
      type: "BIFROST_OUTBOUND",
      fromAsset: "120,000 UST",
      toAsset: "Native USDF Interbank Rail",
      amount: "120,000 UST",
      status: "SETTLED",
      hash: "0x12ef...thor77"
    }
  ]);

  const handleExecuteSwap = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const parsedAmt = parseFloat(swapAmount) || 1;
      const isBtcSource = fromAsset.includes("BTC") || fromAsset.includes("XBC");
      const estimatedOutput = isBtcSource
        ? `$${(parsedAmt * 67800).toLocaleString()} UST`
        : `${(parsedAmt / 67800).toFixed(4)} BTC`;

      const randomHex = Math.random().toString(16).substring(2, 8);
      const newTx: ThorTransaction = {
        id: `THOR-TX-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: new Date().toISOString().substring(11, 19) + " UTC",
        type: activeTab === "SAVERS" ? "SAVERS_DEPOSIT" : "SWAP",
        fromAsset: `${swapAmount} ${fromAsset.split(" (")[0]}`,
        toAsset: estimatedOutput,
        amount: `${swapAmount} ${fromAsset.split(" (")[0]}`,
        status: "SETTLED",
        hash: `0x${randomHex}...bifrost77`
      };

      setRecentTx(newTx);
      setThorLedger((prev) => [newTx, ...prev.slice(0, 4)]);
      setIsProcessing(false);
    }, 700);
  };

  return (
    <div className="space-y-4 font-mono" id="thorchain-bifrost-bridge">
      {/* Top Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-950/40 via-cyan-950/30 to-amber-950/40 border border-teal-500/30 relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-44 h-44 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-400 via-cyan-500 to-amber-500 text-black font-bold shadow-[0_0_20px_rgba(20,184,166,0.5)]">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-[0.25em] text-teal-300 uppercase">
                  THORCHAIN // NATIVE CROSS-CHAIN LIQUIDITY &amp; BIFROST PROTOCOL
                </span>
                <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[8px] font-bold border border-amber-500/40 flex items-center gap-1">
                  <span>THOR ⚡👑🔱 ACCREDITED</span>
                </span>
              </div>
              <div className="text-[9px] text-white/70 uppercase tracking-wider mt-0.5">
                NON-CUSTODIAL CROSS-CHAIN SETTLEMENT • ZERO WRAPPED TOKENS • XBC &amp; UST SOVEREIGN CORRIDORS
              </div>
              <div className="text-[7.5px] text-teal-400/80 uppercase tracking-widest mt-1 flex flex-wrap items-center gap-2">
                <span>RUNE CONTINUOUS LIQUIDITY</span>
                <span>•</span>
                <span>SAVERS ZERO-IL VAULTS</span>
                <span>•</span>
                <span>108 BIFROST VALIDATORS</span>
                <span>•</span>
                <span>ATOMIC NATIVE SWAPS</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-black/60 border border-teal-500/30 text-right">
              <div className="text-[7.5px] text-white/40 uppercase tracking-widest">Bifrost Mesh Sync</div>
              <div className="text-xs font-bold text-teal-300 flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                <span>100% UNANIMOUS CONSENSUS</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[9px]">
        <div className="p-3 rounded-xl bg-black/50 border border-teal-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>Total Value Locked (TVL)</span>
            <Coins className="w-3 h-3 text-teal-400" />
          </div>
          <div className="text-xl font-bold text-white font-mono">$4.820 <span className="text-xs text-teal-400 font-normal">B</span></div>
          <div className="text-[7.5px] text-teal-300">Continuous Liquidity Pools (CLP)</div>
        </div>

        <div className="p-3 rounded-xl bg-black/50 border border-amber-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>24h Native Cross-Chain Vol</span>
            <TrendingUp className="w-3 h-3 text-amber-400" />
          </div>
          <div className="text-xl font-bold text-amber-300 font-mono">$1.240 <span className="text-xs text-amber-400 font-normal">B</span></div>
          <div className="text-[7.5px] text-white/60">BTC, ETH, XBC, UST, RUNE</div>
        </div>

        <div className="p-3 rounded-xl bg-black/50 border border-cyan-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>XBC Sovereign Reserve</span>
            <ShieldCheck className="w-3 h-3 text-cyan-400" />
          </div>
          <div className="text-xl font-bold text-cyan-300 font-mono">$850 <span className="text-xs text-cyan-400 font-normal">M</span></div>
          <div className="text-[7.5px] text-cyan-300">Tokenized Cross-Chain Bitcoin</div>
        </div>

        <div className="p-3 rounded-xl bg-black/50 border border-emerald-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>UST Treasury Reserve</span>
            <Building2 className="w-3 h-3 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-emerald-300 font-mono">$940 <span className="text-xs text-emerald-400 font-normal">M</span></div>
          <div className="text-[7.5px] text-emerald-300">5.12% US T-Bill On-Chain Yield</div>
        </div>
      </div>

      {/* Interactive Swap / Savers Terminal */}
      <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
          <div>
            <span className="text-xs font-bold text-white uppercase">
              THORChain Bifrost Native Swap &amp; Savers Terminal
            </span>
            <div className="text-[8px] text-white/40">
              Direct L1-to-L1 swaps without wrapped tokens, bridge custodians, or KYC bottlenecks
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveTab("SWAP")}
              className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase transition-all cursor-pointer ${
                activeTab === "SWAP"
                  ? "bg-teal-500/20 text-teal-200 border border-teal-400 shadow-[0_0_10px_rgba(20,184,166,0.3)]"
                  : "bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              Native Swap
            </button>
            <button
              onClick={() => setActiveTab("SAVERS")}
              className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase transition-all cursor-pointer ${
                activeTab === "SAVERS"
                  ? "bg-amber-500/20 text-amber-200 border border-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.3)]"
                  : "bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              Savers Vault (Zero IL)
            </button>
            <button
              onClick={() => setActiveTab("POOLS")}
              className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase transition-all cursor-pointer ${
                activeTab === "POOLS"
                  ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                  : "bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              Continuous Pools
            </button>
          </div>
        </div>

        {/* Input Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[9px]">
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
            <label className="text-white/40 uppercase text-[7.5px] block">You Send (Native Inbound Asset)</label>
            <div className="flex gap-2">
              <input
                type="number"
                value={swapAmount}
                onChange={(e) => setSwapAmount(e.target.value)}
                className="w-1/2 bg-black/60 border border-white/20 rounded px-2 py-1.5 text-xs text-white font-bold focus:outline-none focus:border-teal-400"
                placeholder="1.0"
              />
              <select
                value={fromAsset}
                onChange={(e) => setFromAsset(e.target.value)}
                className="w-1/2 bg-black/60 border border-white/20 rounded px-2 py-1.5 text-xs text-amber-300 font-bold focus:outline-none focus:border-teal-400"
              >
                <option value="BTC (Native Bitcoin)">BTC (Native Bitcoin)</option>
                <option value="XBC (Sovereign Bitcoin)">XBC (Sovereign Bitcoin)</option>
                <option value="ETH (Native Ethereum)">ETH (Native Ethereum)</option>
                <option value="RUNE (THORChain)">RUNE (THORChain Native)</option>
                <option value="UST (Ultra Sovereign Treasury)">UST (Treasury Note)</option>
                <option value="USDF (Bank Deposit)">USDF (Consortium Rail)</option>
              </select>
            </div>
            <div className="text-[7px] text-white/40">Inbound Vault: Asgard TSS Vault (108/108 Nodes)</div>
          </div>

          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
            <label className="text-white/40 uppercase text-[7.5px] block">
              {activeTab === "SAVERS" ? "Savers Vault Target (Zero IL)" : "You Receive (Native Outbound Asset)"}
            </label>
            <div className="flex gap-2">
              <div className="w-1/2 bg-black/40 border border-white/10 rounded px-2 py-1.5 text-xs text-emerald-300 font-bold flex items-center">
                {activeTab === "SAVERS"
                  ? `${swapAmount} ${fromAsset.split(" (")[0]}`
                  : fromAsset.includes("BTC") || fromAsset.includes("XBC")
                  ? `$${(parseFloat(swapAmount || "0") * 67800).toLocaleString()}`
                  : `${(parseFloat(swapAmount || "0") / 67800).toFixed(4)}`}
              </div>
              <select
                value={toAsset}
                onChange={(e) => setToAsset(e.target.value)}
                className="w-1/2 bg-black/60 border border-white/20 rounded px-2 py-1.5 text-xs text-emerald-300 font-bold focus:outline-none focus:border-teal-400"
              >
                <option value="UST (Ultra Sovereign Treasury)">UST (Treasury Note 5.12%)</option>
                <option value="XBC (Sovereign Bitcoin)">XBC (Sovereign Bitcoin)</option>
                <option value="BTC (Native Bitcoin)">BTC (Native Bitcoin)</option>
                <option value="RUNE (THORChain)">RUNE (THORChain)</option>
                <option value="ETH (Native Ethereum)">ETH (Native Ethereum)</option>
                <option value="USDF (Bank Deposit)">USDF (Consortium Rail)</option>
              </select>
            </div>
            <div className="text-[7px] text-emerald-400">Slip Fee: &lt; 0.04% • Execution Time: ~5.2 seconds</div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <div className="text-[8px] text-white/50 flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-teal-400" />
            <span>Cryptographically sealed under the THOR ⚡👑🔱 Bifrost consensus protocol. No wrapped token counterparty risk.</span>
          </div>

          <button
            onClick={handleExecuteSwap}
            disabled={isProcessing}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-teal-500 via-cyan-500 to-amber-500 hover:opacity-90 text-black font-bold text-xs uppercase tracking-wider transition-all cursor-pointer disabled:opacity-50 shadow-[0_0_15px_rgba(20,184,166,0.4)] flex items-center justify-center gap-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isProcessing ? "animate-spin" : ""}`} />
            <span>
              {isProcessing
                ? "Bifrost Relaying Inbound Transaction..."
                : activeTab === "SAVERS"
                ? `Deposit to ${fromAsset.split(" (")[0]} Savers Vault`
                : `Execute Native Swap via THORChain`}
            </span>
          </button>
        </div>

        {/* Recent Execution Confirmation */}
        <AnimatePresence>
          {recentTx && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-3 rounded-lg bg-teal-500/10 border border-teal-500/30 flex items-center justify-between text-[8.5px]"
            >
              <div className="flex items-center gap-2 text-teal-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  <strong>{recentTx.id}</strong>: Executed {recentTx.type} of {recentTx.fromAsset} &rarr; {recentTx.toAsset} • Tx: {recentTx.hash}
                </span>
              </div>
              <span className="font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/20">
                100% NATIVE SETTLED
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Live Continuous Liquidity Pools Grid */}
      <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-teal-400" />
            <span className="text-xs font-bold text-white uppercase">
              THORChain Bifrost Active Pool Reserves (XBC &amp; UST Supported)
            </span>
          </div>
          <span className="text-[8px] text-white/40">108 Node Asgard TSS Multi-Sig</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {pools.map((p) => (
            <div
              key={p.asset}
              className="p-3 rounded-lg bg-black/40 border border-white/5 hover:border-teal-500/30 transition-all space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-bold ${p.colorClass}`}>{p.asset}</span>
                <span className="px-1.5 py-0.2 rounded bg-teal-500/10 text-teal-300 text-[7px] font-bold border border-teal-500/30">
                  {p.apy}
                </span>
              </div>
              <div className="text-[7.5px] text-white/40">{p.chain}</div>
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/5 text-[7.5px]">
                <div>
                  <div className="text-white/30 uppercase">Pool Depth</div>
                  <div className="text-white font-bold">{p.depth}</div>
                </div>
                <div>
                  <div className="text-white/30 uppercase">24h Volume</div>
                  <div className="text-emerald-300 font-bold">{p.volume24h}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Streaming Event Log */}
      <div className="p-3.5 rounded-xl bg-black/60 border border-white/10 space-y-2 text-[8px]">
        <div className="flex items-center justify-between">
          <span className="font-bold text-white/60 uppercase flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Live THORChain Bifrost Inbound/Outbound Stream
          </span>
          <span className="text-emerald-400 font-bold">100% UNINTERRUPTED</span>
        </div>

        <div className="space-y-1.5">
          {thorLedger.map((tx) => (
            <div
              key={tx.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-2 rounded bg-white/5 gap-1"
            >
              <div className="flex items-center gap-2">
                <span className="text-teal-400 font-bold">{tx.id}</span>
                <span className="text-white/30">[{tx.timestamp}]</span>
                <span className="px-1.5 py-0.2 rounded bg-white/10 text-white/70">{tx.type}</span>
                <span className="text-white">{tx.fromAsset} &rarr; {tx.toAsset}</span>
              </div>
              <div className="flex items-center gap-2 text-white/40 font-mono">
                <span className="text-amber-300 font-bold">{tx.amount}</span>
                <span className="text-emerald-400 font-bold">{tx.status}</span>
                <span className="font-mono text-white/30">{tx.hash}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
