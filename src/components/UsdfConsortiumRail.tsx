/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Landmark,
  ShieldCheck,
  ArrowRightLeft,
  CheckCircle2,
  Lock,
  Building2,
  RefreshCw,
  Coins,
  FileCheck2,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Cpu
} from "lucide-react";

interface MemberBank {
  id: string;
  name: string;
  charter: string;
  reserves: string;
  volume24h: string;
  routing: string;
  status: "ONLINE" | "SYNCHRONIZED";
  location: string;
}

interface USDFTransaction {
  id: string;
  timestamp: string;
  type: "MINT" | "INTERBANK_TRANSFER" | "REDEEM";
  fromBank: string;
  toBank: string;
  amount: string;
  status: "SETTLED" | "CLEARED";
  hash: string;
}

export default function UsdfConsortiumRail() {
  const [activeTab, setActiveTab] = useState<"MINT" | "TRANSFER" | "REDEEM">("TRANSFER");
  const [amount, setAmount] = useState<string>("5000000");
  const [sourceBank, setSourceBank] = useState<string>("New York Community Bank (NYCB)");
  const [destBank, setDestBank] = useState<string>("FirstBank");
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [recentTx, setRecentTx] = useState<USDFTransaction | null>(null);

  const memberBanks: MemberBank[] = [
    {
      id: "MB-01",
      name: "New York Community Bank (NYCB)",
      charter: "FDIC #16022 • NYDFS Regulated",
      reserves: "$8,240,000,000 USDF",
      volume24h: "$1,840,000,000",
      routing: "026008691",
      status: "ONLINE",
      location: "Hicksville, NY"
    },
    {
      id: "MB-02",
      name: "FirstBank",
      charter: "FDIC #12229 • Federal Reserve Member",
      reserves: "$3,450,000,000 USDF",
      volume24h: "$920,000,000",
      routing: "102000076",
      status: "ONLINE",
      location: "Lakewood, CO"
    },
    {
      id: "MB-03",
      name: "Synovus Bank",
      charter: "FDIC #487 • Federal Reserve Member",
      reserves: "$2,980,000,000 USDF",
      volume24h: "$740,000,000",
      routing: "061100606",
      status: "ONLINE",
      location: "Columbus, GA"
    },
    {
      id: "MB-04",
      name: "Webster Bank, N.A.",
      charter: "FDIC #18221 • OCC National Bank",
      reserves: "$2,510,000,000 USDF",
      volume24h: "$650,000,000",
      routing: "211170104",
      status: "ONLINE",
      location: "Stamford, CT"
    },
    {
      id: "MB-05",
      name: "National Bank of Indianapolis",
      charter: "FDIC #33816 • OCC Regulated",
      reserves: "$1,420,000,000 USDF",
      volume24h: "$380,000,000",
      routing: "074900657",
      status: "ONLINE",
      location: "Indianapolis, IN"
    },
    {
      id: "MB-06",
      name: "AETHERIS Sovereign Master Clearing Node",
      charter: "Allodial Root Authority 0x0 // Sedrick O. Thrower",
      reserves: "$142,000,000,000 USDF",
      volume24h: "$12,450,000,000",
      routing: "AETH-USDF-RTGS-777",
      status: "SYNCHRONIZED",
      location: "Sovereign Global Mesh"
    }
  ];

  const [liveLedger, setLiveLedger] = useState<USDFTransaction[]>([
    {
      id: "TX-USDF-9842",
      timestamp: "12:44:02 UTC",
      type: "INTERBANK_TRANSFER",
      fromBank: "NYCB",
      toBank: "Synovus Bank",
      amount: "$45,000,000.00 USDF",
      status: "SETTLED",
      hash: "0x88f2...b419"
    },
    {
      id: "TX-USDF-9841",
      timestamp: "12:43:55 UTC",
      type: "MINT",
      fromBank: "Commercial Demand Deposit",
      toBank: "FirstBank USDF Vault",
      amount: "$120,000,000.00 USDF",
      status: "SETTLED",
      hash: "0x33e1...fa88"
    },
    {
      id: "TX-USDF-9840",
      timestamp: "12:43:40 UTC",
      type: "INTERBANK_TRANSFER",
      fromBank: "Webster Bank",
      toBank: "AETHERIS Sovereign Node",
      amount: "$85,000,000.00 USDF",
      status: "SETTLED",
      hash: "0x77c4...aa02"
    },
    {
      id: "TX-USDF-9839",
      timestamp: "12:43:18 UTC",
      type: "REDEEM",
      fromBank: "NBI USDF Vault",
      toBank: "Fedwire Reserve Settlement",
      amount: "$18,500,000.00 USDF",
      status: "CLEARED",
      hash: "0x44a9...cd21"
    }
  ]);

  const handleExecuteOperation = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const parsedAmt = parseFloat(amount) || 1000000;
      const formattedAmt = `$${parsedAmt.toLocaleString()}.00 USDF`;
      const randomHex = Math.random().toString(16).substring(2, 8);
      const newTx: USDFTransaction = {
        id: `TX-USDF-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: new Date().toISOString().substring(11, 19) + " UTC",
        type: activeTab === "MINT" ? "MINT" : activeTab === "REDEEM" ? "REDEEM" : "INTERBANK_TRANSFER",
        fromBank: activeTab === "MINT" ? "FDIC Demand Account" : sourceBank.split(" (")[0],
        toBank: activeTab === "REDEEM" ? "Commercial Cash Reserve" : destBank.split(" (")[0],
        amount: formattedAmt,
        status: "SETTLED",
        hash: `0x${randomHex}...777a`
      };

      setRecentTx(newTx);
      setLiveLedger((prev) => [newTx, ...prev.slice(0, 5)]);
      setIsProcessing(false);
    }, 750);
  };

  return (
    <div className="space-y-4 font-mono" id="usdf-consortium-rail">
      {/* Top Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-blue-950/30 to-indigo-950/40 border border-cyan-500/30 relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-40 h-40 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-500 text-black font-bold shadow-[0_0_20px_rgba(6,182,212,0.5)]">
              <Landmark className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-[0.25em] text-cyan-300 uppercase">
                  USDF CONSORTIUM™ // BANK-MINTED DEPOSIT TOKEN RAIL
                </span>
                <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[8px] font-bold border border-cyan-500/40 flex items-center gap-1">
                  <ShieldCheck className="w-2.5 h-2.5 text-cyan-400" />
                  <span>FDIC-INSURED REPOSITORIES</span>
                </span>
              </div>
              <div className="text-[9px] text-white/70 uppercase tracking-wider mt-0.5">
                24/7/365 REAL-TIME GROSS SETTLEMENT (RTGS) • ZERO COUNTERPARTY RISK • INTERBANK CLEARING
              </div>
              <div className="text-[7.5px] text-cyan-400/80 uppercase tracking-widest mt-1 flex flex-wrap items-center gap-2">
                <span>FEDNOW DIRECT</span>
                <span>•</span>
                <span>RTP CLEARED</span>
                <span>•</span>
                <span>PROVENANCE L1 PROTOCOL</span>
                <span>•</span>
                <span>OCC & FINCEN REGULATED</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-black/60 border border-cyan-500/30 text-right">
              <div className="text-[7.5px] text-white/40 uppercase tracking-widest">USDF Peg Stability</div>
              <div className="text-xs font-bold text-cyan-300 flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span>$1.0000 USD (PARITY LOCK)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[9px]">
        <div className="p-3 rounded-xl bg-black/50 border border-cyan-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>Total USDF Minted</span>
            <Coins className="w-3 h-3 text-cyan-400" />
          </div>
          <div className="text-xl font-bold text-white font-mono">$18.600 <span className="text-xs text-cyan-400 font-normal">B</span></div>
          <div className="text-[7.5px] text-cyan-300">1:1 Backed by FDIC Demand Deposits</div>
        </div>

        <div className="p-3 rounded-xl bg-black/50 border border-blue-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>24h Interbank Settlement</span>
            <TrendingUp className="w-3 h-3 text-blue-400" />
          </div>
          <div className="text-xl font-bold text-blue-300 font-mono">$4.850 <span className="text-xs text-blue-400 font-normal">B</span></div>
          <div className="text-[7.5px] text-white/60">Zero-Latency Interbank RTGS</div>
        </div>

        <div className="p-3 rounded-xl bg-black/50 border border-emerald-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>Settlement Finality</span>
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-emerald-300 font-mono">&lt; 0.02 <span className="text-xs text-emerald-400 font-normal">MS</span></div>
          <div className="text-[7.5px] text-emerald-300">Atomic Bilateral Clear on Prov L1</div>
        </div>

        <div className="p-3 rounded-xl bg-black/50 border border-purple-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>Consortium Member Banks</span>
            <Building2 className="w-3 h-3 text-purple-400" />
          </div>
          <div className="text-xl font-bold text-purple-300 font-mono">6 <span className="text-xs text-purple-400 font-normal">INSTITUTIONS</span></div>
          <div className="text-[7.5px] text-purple-200">Chartered FDIC Commercial Banks</div>
        </div>
      </div>

      {/* Main Interactive Operation Terminal */}
      <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
          <div>
            <span className="text-xs font-bold text-white uppercase">
              USDF Interbank Settlement & Tokenization Terminal
            </span>
            <div className="text-[8px] text-white/40">
              Transform Commercial Demand Deposits into Regulated, Transferable USDF Tokens with Zero Slippage
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveTab("MINT")}
              className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase transition-all cursor-pointer ${
                activeTab === "MINT"
                  ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                  : "bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              Mint USDF
            </button>
            <button
              onClick={() => setActiveTab("TRANSFER")}
              className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase transition-all cursor-pointer ${
                activeTab === "TRANSFER"
                  ? "bg-blue-500/20 text-blue-200 border border-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                  : "bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              Interbank Transfer
            </button>
            <button
              onClick={() => setActiveTab("REDEEM")}
              className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase transition-all cursor-pointer ${
                activeTab === "REDEEM"
                  ? "bg-purple-500/20 text-purple-200 border border-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                  : "bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              Redeem Fiat
            </button>
          </div>
        </div>

        {/* Input Fields */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[9px]">
          {activeTab !== "MINT" && (
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
              <label className="text-white/40 uppercase text-[7.5px] block">Originating Member Bank</label>
              <select
                value={sourceBank}
                onChange={(e) => setSourceBank(e.target.value)}
                className="w-full bg-black/60 border border-white/20 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400"
              >
                {memberBanks.map((b) => (
                  <option key={b.id} value={b.name}>{b.name}</option>
                ))}
              </select>
              <div className="text-[7px] text-white/30">Routing: {memberBanks.find(b => b.name === sourceBank)?.routing}</div>
            </div>
          )}

          {activeTab !== "REDEEM" && (
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
              <label className="text-white/40 uppercase text-[7.5px] block">Destination Member Bank / Custody</label>
              <select
                value={destBank}
                onChange={(e) => setDestBank(e.target.value)}
                className="w-full bg-black/60 border border-white/20 rounded px-2 py-1.5 text-xs text-cyan-300 focus:outline-none focus:border-cyan-400"
              >
                {memberBanks.filter(b => b.name !== sourceBank).map((b) => (
                  <option key={b.id} value={b.name}>{b.name}</option>
                ))}
              </select>
              <div className="text-[7px] text-cyan-400/60">Routing: {memberBanks.find(b => b.name === destBank)?.routing}</div>
            </div>
          )}

          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
            <label className="text-white/40 uppercase text-[7.5px] block">USDF Transaction Amount ($)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-black/60 border border-white/20 rounded px-2 py-1.5 text-xs text-white font-bold focus:outline-none focus:border-cyan-400"
              placeholder="e.g. 5000000"
            />
            <div className="text-[7px] text-emerald-400">Parity: 1 USDF = $1.00 USD (0.00% Fee)</div>
          </div>
        </div>

        {/* Action Button & Confirmation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <div className="text-[8px] text-white/50 flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Guaranteed by participating FDIC-insured bank balance sheets and Provenance L1 smart contracts.</span>
          </div>

          <button
            onClick={handleExecuteOperation}
            disabled={isProcessing}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-xs uppercase tracking-wider transition-all cursor-pointer disabled:opacity-50 shadow-[0_0_15px_rgba(6,182,212,0.4)] flex items-center justify-center gap-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isProcessing ? "animate-spin" : ""}`} />
            <span>
              {isProcessing
                ? "Processing Interbank Clearing..."
                : activeTab === "MINT"
                ? `Mint $${parseFloat(amount || "0").toLocaleString()} USDF`
                : activeTab === "REDEEM"
                ? `Redeem $${parseFloat(amount || "0").toLocaleString()} to Demand Account`
                : `Transfer $${parseFloat(amount || "0").toLocaleString()} USDF`}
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
              className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-between text-[8.5px]"
            >
              <div className="flex items-center gap-2 text-cyan-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>
                  <strong>{recentTx.id}</strong>: Executed {recentTx.type} of {recentTx.amount} from {recentTx.fromBank} to {recentTx.toBank} • Hash: {recentTx.hash}
                </span>
              </div>
              <span className="font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/20">
                100% SETTLED (ATOMIC)
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Member Banks Node Registry */}
      <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold text-white uppercase">
              USDF Consortium Founding Member Banks
            </span>
          </div>
          <span className="text-[8px] text-white/40">Real-Time Core Banking Interconnect</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {memberBanks.map((bank) => (
            <div
              key={bank.id}
              className="p-3 rounded-lg bg-black/40 border border-white/5 hover:border-cyan-500/30 transition-all space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-white">{bank.name}</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-300 text-[7px] font-bold border border-emerald-500/30">
                  {bank.status}
                </span>
              </div>
              <div className="text-[7.5px] text-white/40">{bank.charter} • {bank.location}</div>
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/5 text-[7.5px]">
                <div>
                  <div className="text-white/30 uppercase">Vault Reserves</div>
                  <div className="text-cyan-300 font-bold">{bank.reserves}</div>
                </div>
                <div>
                  <div className="text-white/30 uppercase">24h Interbank Vol</div>
                  <div className="text-white font-bold">{bank.volume24h}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Interbank Settlement Stream */}
      <div className="p-3.5 rounded-xl bg-black/60 border border-white/10 space-y-2">
        <div className="flex items-center justify-between text-[8.5px]">
          <span className="font-bold text-white/60 uppercase flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            Live USDF Consortium Interbank RTGS Stream (FedNow / RTP / Prov L1)
          </span>
          <span className="text-emerald-400 font-bold">100% UNINTERRUPTED</span>
        </div>

        <div className="space-y-1.5 text-[8px]">
          {liveLedger.map((tx) => (
            <div
              key={tx.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-2 rounded bg-white/5 gap-1 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="text-cyan-400 font-bold">{tx.id}</span>
                <span className="text-white/30">[{tx.timestamp}]</span>
                <span className="px-1.5 py-0.2 rounded bg-white/10 text-white/70">{tx.type}</span>
                <span className="text-white">{tx.fromBank} &rarr; {tx.toBank}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold text-emerald-300">{tx.amount}</span>
                <span className="text-white/30 font-mono">{tx.hash}</span>
                <span className="text-emerald-400 font-bold">{tx.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* USDF Structural Advantage vs Legacy Non-Bank Stablecoins */}
      <div className="p-3.5 rounded-xl bg-gradient-to-r from-blue-950/20 via-black to-cyan-950/20 border border-blue-500/20 text-[8px] space-y-2">
        <div className="font-bold text-white text-[9px] uppercase flex items-center gap-1.5">
          <FileCheck2 className="w-3.5 h-3.5 text-cyan-400" />
          <span>USDF Architectural Advantage: Bank Tokenized Deposits vs. Non-Bank Stablecoins</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-white/70">
          <div className="p-2.5 rounded bg-white/5 border border-white/5 space-y-1">
            <div className="text-cyan-300 font-bold text-[8.5px]">FDIC Deposit Insurance</div>
            <div>Backed directly by commercial bank demand deposits, avoiding the bankruptcy risks inherent in non-bank private issuer balance sheets.</div>
          </div>
          <div className="p-2.5 rounded bg-white/5 border border-white/5 space-y-1">
            <div className="text-emerald-300 font-bold text-[8.5px]">Direct FedNow & RTP Settlement</div>
            <div>Settles natively against Federal Reserve master accounts, enabling instant weekend and holiday commercial clearing.</div>
          </div>
          <div className="p-2.5 rounded bg-white/5 border border-white/5 space-y-1">
            <div className="text-indigo-300 font-bold text-[8.5px]">FinCEN / OCC Regulatory Cleared</div>
            <div>Full bank-level KYC/AML compliance executed by chartered institutions prior to tokenization. Zero sanctions or freezing vulnerabilities.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
