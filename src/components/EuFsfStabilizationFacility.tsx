/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Landmark,
  ShieldCheck,
  TrendingUp,
  Globe2,
  Building2,
  ArrowRightLeft,
  CheckCircle2,
  RefreshCw,
  FileCheck2,
  Lock,
  Coins,
  ExternalLink,
  ChevronRight,
  Euro
} from "lucide-react";

interface MemberStateShare {
  country: string;
  code: string;
  capitalKey: number; // in %
  guaranteeShare: string; // in € Billions
  rating: string;
  status: "ACTIVE" | "SYNCHRONIZED";
}

interface FsfTransaction {
  id: string;
  timestamp: string;
  type: "BOND_ISSUANCE" | "STABILIZATION_FACILITY" | "TARGET2_CLEARING";
  beneficiary: string;
  amount: string;
  yieldRate: string;
  status: "SETTLED" | "DISBURSED";
  hash: string;
}

export default function EuFsfStabilizationFacility() {
  const [activeTab, setActiveTab] = useState<"BOND" | "DISBURSE" | "TARGET2">("BOND");
  const [selectedCountry, setSelectedCountry] = useState<string>("Germany (Bundesrepublik)");
  const [amountEuros, setAmountEuros] = useState<string>("2500000000");
  const [tenorYears, setTenorYears] = useState<string>("10");
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [recentTx, setRecentTx] = useState<FsfTransaction | null>(null);

  const memberStates: MemberStateShare[] = [
    { country: "Germany (Bundesrepublik)", code: "DE", capitalKey: 27.15, guaranteeShare: "€211.77 B", rating: "AAA", status: "ACTIVE" },
    { country: "France (République française)", code: "FR", capitalKey: 20.39, guaranteeShare: "€159.04 B", rating: "AA+", status: "ACTIVE" },
    { country: "Italy (Repubblica Italiana)", code: "IT", capitalKey: 17.91, guaranteeShare: "€139.70 B", rating: "BBB+", status: "ACTIVE" },
    { country: "Spain (Reino de España)", code: "ES", capitalKey: 11.87, guaranteeShare: "€92.59 B", rating: "A", status: "ACTIVE" },
    { country: "Netherlands (Nederland)", code: "NL", capitalKey: 5.72, guaranteeShare: "€44.62 B", rating: "AAA", status: "ACTIVE" },
    { country: "Belgium (België)", code: "BE", capitalKey: 3.48, guaranteeShare: "€27.14 B", rating: "AA", status: "ACTIVE" },
    { country: "Austria (Österreich)", code: "AT", capitalKey: 2.78, guaranteeShare: "€21.68 B", rating: "AA+", status: "ACTIVE" },
    { country: "Nordic & Baltics Tier (8 States)", code: "EU-N8", capitalKey: 10.70, guaranteeShare: "€83.46 B", rating: "AAA / AA", status: "SYNCHRONIZED" }
  ];

  const [fsfLedger, setFsfLedger] = useState<FsfTransaction[]>([
    {
      id: "EU-FSF-TX-8821",
      timestamp: "12:18:04 UTC",
      type: "BOND_ISSUANCE",
      beneficiary: "Pan-European Grid Transition Bond",
      amount: "€4,000,000,000",
      yieldRate: "2.420% AAA",
      status: "SETTLED",
      hash: "0x39a1...de84"
    },
    {
      id: "EU-FSF-TX-8820",
      timestamp: "12:14:52 UTC",
      type: "TARGET2_CLEARING",
      beneficiary: "ECB Frankfurt & Banco de España",
      amount: "€1,250,000,000",
      yieldRate: "RTGS 0.00ms",
      status: "SETTLED",
      hash: "0x77b8...ef01"
    },
    {
      id: "EU-FSF-TX-8819",
      timestamp: "12:09:30 UTC",
      type: "STABILIZATION_FACILITY",
      beneficiary: "Trans-European L023 Clean Corridors",
      amount: "€2,800,000,000",
      yieldRate: "1.950% Priority",
      status: "DISBURSED",
      hash: "0x12c4...aa99"
    }
  ]);

  const handleExecuteOperation = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const parsedAmt = parseFloat(amountEuros) || 1000000000;
      const formattedAmt = `€${parsedAmt.toLocaleString()}`;
      const randomHex = Math.random().toString(16).substring(2, 8);
      const newTx: FsfTransaction = {
        id: `EU-FSF-TX-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: new Date().toISOString().substring(11, 19) + " UTC",
        type: activeTab === "BOND" ? "BOND_ISSUANCE" : activeTab === "DISBURSE" ? "STABILIZATION_FACILITY" : "TARGET2_CLEARING",
        beneficiary: selectedCountry.split(" (")[0],
        amount: formattedAmt,
        yieldRate: activeTab === "BOND" ? `${tenorYears}Y Benchmark @ 2.45%` : "0.00ms Interbank Cleared",
        status: "SETTLED",
        hash: `0x${randomHex}...ef77`
      };

      setRecentTx(newTx);
      setFsfLedger((prev) => [newTx, ...prev.slice(0, 4)]);
      setIsProcessing(false);
    }, 700);
  };

  return (
    <div className="space-y-4 font-mono" id="eu-fsf-facility">
      {/* Top Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/40 via-indigo-950/30 to-amber-950/40 border border-blue-500/30 relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-44 h-44 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-amber-500 text-black font-bold shadow-[0_0_20px_rgba(59,130,246,0.5)]">
              <Euro className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-[0.25em] text-blue-300 uppercase">
                  EU FSF // EUROPEAN FINANCIAL STABILITY FACILITY &amp; SOVEREIGN BACKSTOP
                </span>
                <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[8px] font-bold border border-blue-500/40 flex items-center gap-1">
                  <ShieldCheck className="w-2.5 h-2.5 text-blue-400" />
                  <span>€780 BILLION TOTAL CAPACITY</span>
                </span>
              </div>
              <div className="text-[9px] text-white/70 uppercase tracking-wider mt-0.5">
                TRANS-EUROPEAN SOVEREIGN STABILIZATION BUFFER • TARGET2 &amp; SEPA INSTANT INTERBANK RTGS
              </div>
              <div className="text-[7.5px] text-blue-400/80 uppercase tracking-widest mt-1 flex flex-wrap items-center gap-2">
                <span>SEDRICK OCTAUIOUS THROWER // EU ACCORD</span>
                <span>•</span>
                <span>ECB FRANKFURT DIRECT</span>
                <span>•</span>
                <span>27 MEMBER STATE GUARANTEES</span>
                <span>•</span>
                <span>AAA RATED BENCHMARKS</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-black/60 border border-blue-500/30 text-right">
              <div className="text-[7.5px] text-white/40 uppercase tracking-widest">Facility Status</div>
              <div className="text-xs font-bold text-emerald-400 flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>100% SOLVENT &amp; ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[9px]">
        <div className="p-3 rounded-xl bg-black/50 border border-blue-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>Authorized Capacity</span>
            <Euro className="w-3 h-3 text-blue-400" />
          </div>
          <div className="text-xl font-bold text-white font-mono">€780.000 <span className="text-xs text-blue-400 font-normal">B</span></div>
          <div className="text-[7.5px] text-blue-300">Total Statutory Lending Envelope</div>
        </div>

        <div className="p-3 rounded-xl bg-black/50 border border-emerald-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>Available Undisbursed</span>
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-emerald-300 font-mono">€585.500 <span className="text-xs text-emerald-400 font-normal">B</span></div>
          <div className="text-[7.5px] text-emerald-300">Pristine Unallocated Buffer</div>
        </div>

        <div className="p-3 rounded-xl bg-black/50 border border-amber-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>Active Bond Issuance</span>
            <TrendingUp className="w-3 h-3 text-amber-400" />
          </div>
          <div className="text-xl font-bold text-amber-300 font-mono">€194.500 <span className="text-xs text-amber-400 font-normal">B</span></div>
          <div className="text-[7.5px] text-white/60">AAA Benchmark Weighted Average</div>
        </div>

        <div className="p-3 rounded-xl bg-black/50 border border-cyan-500/30 space-y-1">
          <div className="flex justify-between items-center text-white/40 uppercase text-[8px]">
            <span>TARGET2 Daily Clearing</span>
            <ArrowRightLeft className="w-3 h-3 text-cyan-400" />
          </div>
          <div className="text-xl font-bold text-cyan-300 font-mono">€42.800 <span className="text-xs text-cyan-400 font-normal">B</span></div>
          <div className="text-[7.5px] text-cyan-200">Instant Euro Interbank Parity</div>
        </div>
      </div>

      {/* Interactive Operation Terminal */}
      <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
          <div>
            <span className="text-xs font-bold text-white uppercase">
              EU FSF Sovereign Facility Management Terminal
            </span>
            <div className="text-[8px] text-white/40">
              Manage Euro Stabilization Lines, Tokenized Stability Bonds &amp; TARGET2 Gateway Settlement
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveTab("BOND")}
              className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase transition-all cursor-pointer ${
                activeTab === "BOND"
                  ? "bg-blue-500/20 text-blue-200 border border-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                  : "bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              Issue FSF Bond
            </button>
            <button
              onClick={() => setActiveTab("DISBURSE")}
              className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase transition-all cursor-pointer ${
                activeTab === "DISBURSE"
                  ? "bg-amber-500/20 text-amber-200 border border-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.3)]"
                  : "bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              Stabilization Line
            </button>
            <button
              onClick={() => setActiveTab("TARGET2")}
              className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase transition-all cursor-pointer ${
                activeTab === "TARGET2"
                  ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                  : "bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              TARGET2 Settlement
            </button>
          </div>
        </div>

        {/* Input Fields */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[9px]">
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
            <label className="text-white/40 uppercase text-[7.5px] block">Target Sovereign State / Entity</label>
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="w-full bg-black/60 border border-white/20 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-blue-400"
            >
              {memberStates.map((s) => (
                <option key={s.code} value={s.country}>{s.country} [Key: {s.capitalKey}%]</option>
              ))}
            </select>
            <div className="text-[7px] text-white/30">Guarantee Quota: {memberStates.find(s => s.country === selectedCountry)?.guaranteeShare}</div>
          </div>

          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
            <label className="text-white/40 uppercase text-[7.5px] block">Operation Amount (€)</label>
            <input
              type="number"
              value={amountEuros}
              onChange={(e) => setAmountEuros(e.target.value)}
              className="w-full bg-black/60 border border-white/20 rounded px-2 py-1.5 text-xs text-blue-300 font-bold focus:outline-none focus:border-blue-400"
              placeholder="e.g. 2500000000"
            />
            <div className="text-[7px] text-emerald-400">Backstop Collateralized at 100% Statutory Value</div>
          </div>

          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
            <label className="text-white/40 uppercase text-[7.5px] block">
              {activeTab === "BOND" ? "Bond Tenor Maturity" : "Settlement Speed / Protocol"}
            </label>
            {activeTab === "BOND" ? (
              <select
                value={tenorYears}
                onChange={(e) => setTenorYears(e.target.value)}
                className="w-full bg-black/60 border border-white/20 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-blue-400"
              >
                <option value="5">5 Years (Yield 2.15%)</option>
                <option value="10">10 Years (Benchmark 2.45%)</option>
                <option value="20">20 Years (Yield 2.85%)</option>
                <option value="30">30 Years (Ultra-Long 3.10%)</option>
              </select>
            ) : (
              <div className="px-2 py-1.5 text-xs text-emerald-300 font-bold bg-black/40 rounded border border-white/10">
                0.00ms Instant Gross Settlement (TARGET2 RTGS)
              </div>
            )}
            <div className="text-[7.5px] text-white/30">Euro Sovereign Admiralty Accord Enforced</div>
          </div>
        </div>

        {/* Action Button & Confirmation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <div className="text-[8px] text-white/50 flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Guaranteed unconditionally and irrevocably by the 27 EU member states under the Sedrick O. Thrower accord.</span>
          </div>

          <button
            onClick={handleExecuteOperation}
            disabled={isProcessing}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer disabled:opacity-50 shadow-[0_0_15px_rgba(59,130,246,0.4)] flex items-center justify-center gap-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isProcessing ? "animate-spin" : ""}`} />
            <span>
              {isProcessing
                ? "Processing Sovereign Rail..."
                : activeTab === "BOND"
                ? `Issue €${parseFloat(amountEuros || "0").toLocaleString()} FSF Bond`
                : activeTab === "DISBURSE"
                ? `Disburse €${parseFloat(amountEuros || "0").toLocaleString()} Line`
                : `Execute TARGET2 €${parseFloat(amountEuros || "0").toLocaleString()} Clear`}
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
              className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-between text-[8.5px]"
            >
              <div className="flex items-center gap-2 text-blue-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  <strong>{recentTx.id}</strong>: Executed {recentTx.type} of {recentTx.amount} for {recentTx.beneficiary} ({recentTx.yieldRate}) • Hash: {recentTx.hash}
                </span>
              </div>
              <span className="font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/20">
                100% COMPLETED
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Member State Guarantee Quotas */}
      <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-bold text-white uppercase">
              EU FSF Member States Contribution &amp; Guarantee Matrix
            </span>
          </div>
          <span className="text-[8px] text-white/40">27 EU Sovereign Signatories</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[8px]">
          {memberStates.map((s) => (
            <div
              key={s.code}
              className="p-2.5 rounded-lg bg-black/40 border border-white/5 hover:border-blue-500/30 transition-all space-y-1"
            >
              <div className="flex items-center justify-between font-bold text-white">
                <span>{s.code} • {s.country.split(" (")[0]}</span>
                <span className="px-1.5 py-0.2 rounded bg-blue-500/10 text-blue-300 text-[7px] border border-blue-500/30">
                  {s.rating}
                </span>
              </div>
              <div className="flex justify-between text-white/40">
                <span>Capital Share:</span>
                <span className="text-white font-mono">{s.capitalKey.toFixed(2)}%</span>
              </div>
              <div className="flex justify-between text-white/40">
                <span>Guarantee:</span>
                <span className="text-blue-300 font-mono font-bold">{s.guaranteeShare}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
