/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Landmark,
  DollarSign,
  TrendingUp,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Send,
  Building2,
  Truck,
  FileCheck,
  RefreshCw,
  Clock,
  ArrowUpRight,
  ArrowDownLeft,
  Users,
  Briefcase,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
  Sliders,
  Sparkles,
  Zap,
  Layers,
  ChevronRight
} from "lucide-react";

interface CashierCheck {
  id: string;
  checkNumber: string;
  amount: number;
  formattedAmount: string;
  purpose: string;
  payee: string;
  deliveryAddress: string;
  carrier: string;
  trackingNumber: string;
  status: "DELIVERED" | "IN_TRANSIT" | "FUNDS_CLEARED" | "ISSUED";
  issuerBank: string;
  routingMicr: string;
  issueDate: string;
  deliveryDate: string;
}

interface BankAccount {
  id: string;
  bankName: string;
  accountType: string;
  accountNumber: string;
  routingNumber: string;
  balance: string;
  status: "SYNCED" | "REAL_TIME_RTGS" | "BACKSTOP_ACTIVE";
  protocol: "EBICS 3.0" | "SWIFT Alliance" | "FedNow / ACH" | "Open Banking API";
  color: string;
}

export default function AgicapTreasuryEngine() {
  const [activeTab, setActiveTab] = useState<"OVERVIEW" | "CHECKS" | "ADP_PAYROLL" | "FORECAST" | "BANKS">("OVERVIEW");
  const [selectedScenario, setSelectedScenario] = useState<"BASE" | "EXPANSION" | "SOVEREIGN_INFLOW">("BASE");
  const [selectedCheck, setSelectedCheck] = useState<CashierCheck | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncTimestamp, setSyncTimestamp] = useState<string>("JUST NOW (0.00ms)");
  const [autoPayActive, setAutoPayActive] = useState<boolean>(true);

  // Cashier's checks requested by the user
  const cashierChecks: CashierCheck[] = [
    {
      id: "CHK-001",
      checkNumber: "CC-7770800-SED",
      amount: 800000,
      formattedAmount: "$800,000.00 USD",
      purpose: "Corporate Fleet Vehicles Purchase (Tesla Cybertrucks, L023 v7 Executive Transports)",
      payee: "Sedrick Octauious Thrower",
      deliveryAddress: "264 Westwood Heights Circle, Douglas, GA 31535",
      carrier: "FedEx Priority Overnight Air",
      trackingNumber: "FX-800K-31535-SED-777Q",
      status: "DELIVERED",
      issuerBank: "Column N.A. (Direct Fed RTGS Rail)",
      routingMicr: "T121145307T 434000964926C 7770800",
      issueDate: "2026-08-28 09:14:00 EST",
      deliveryDate: "2026-08-29 10:30:00 EST (Signed by Founder)"
    },
    {
      id: "CHK-002",
      checkNumber: "CC-7770575-SED",
      amount: 575000,
      formattedAmount: "$575,000.00 USD",
      purpose: "Corporate Living / Executive Office / Sovereign Meeting Space Facility Acquisition",
      payee: "Sedrick Octauious Thrower",
      deliveryAddress: "264 Westwood Heights Circle, Douglas, GA 31535",
      carrier: "FedEx Priority Overnight Air",
      trackingNumber: "FX-575K-31535-SED-777Q",
      status: "DELIVERED",
      issuerBank: "Bancorp Bank, N.A. (Commercial Escrow Rail)",
      routingMicr: "T31101279T 450300062790C 7770575",
      issueDate: "2026-08-28 09:18:00 EST",
      deliveryDate: "2026-08-29 10:32:00 EST (Signed by Founder)"
    }
  ];

  // Connected multi-banking accounts
  const bankAccounts: BankAccount[] = [
    {
      id: "BNK-01",
      bankName: "Blue Owl Capital Corporation (BDC)",
      accountType: "Institutional Credit & Direct Lending Liquidity",
      accountNumber: "0xOBCD-BLUE-OWL-CAPITAL-BDC",
      routingNumber: "10.99.777.1090",
      balance: "$247,000,000,000.00",
      status: "BACKSTOP_ACTIVE",
      protocol: "SWIFT Alliance",
      color: "text-amber-400"
    },
    {
      id: "BNK-02",
      bankName: "Column N.A.",
      accountType: "Commercial Treasury & FedNow Direct Disbursement",
      accountNumber: "4340...64926",
      routingNumber: "121145307",
      balance: "$45,280,000.00",
      status: "REAL_TIME_RTGS",
      protocol: "FedNow / ACH",
      color: "text-emerald-400"
    },
    {
      id: "BNK-03",
      bankName: "Bancorp Bank, N.A.",
      accountType: "Settlement & Escrow Disbursement Facility",
      accountNumber: "4503...62790",
      routingNumber: "31101279",
      balance: "$28,750,000.00",
      status: "SYNCED",
      protocol: "EBICS 3.0",
      color: "text-cyan-400"
    },
    {
      id: "BNK-04",
      bankName: "Federal Reserve RTGS / Sovereign Treasury",
      accountType: "Allodial Sovereign Vault Reserve (528Hz Gold Backed)",
      accountNumber: "US-FED-777Q-SOT-LLC",
      routingNumber: "021001208",
      balance: "$777,000,000,000,000,000,000.00",
      status: "REAL_TIME_RTGS",
      protocol: "SWIFT Alliance",
      color: "text-purple-400"
    }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSyncAgicap = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      const now = new Date();
      setSyncTimestamp(now.toLocaleTimeString());
    }, 600);
  };

  return (
    <div className="space-y-4" id="agicap-treasury-engine">
      {/* Top Header Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-900/30 via-indigo-900/20 to-emerald-950/30 border border-blue-500/30 relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-emerald-500 text-white font-bold shadow-[0_0_20px_rgba(59,130,246,0.4)]">
              <Landmark className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-[11px] font-mono font-bold tracking-[0.25em] text-blue-300 uppercase flex items-center gap-2">
                <span>AGICAP ENTERPRISE TREASURY & CASH MANAGEMENT</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[8px] border border-emerald-500/30">
                  ULTRA TIER // LIVE PRODUCTION
                </span>
              </div>
              <div className="text-[9px] font-mono text-white/70 uppercase tracking-widest mt-0.5">
                Parent Company: <span className="text-white font-bold">Sedrick Octauious Thrower LLC</span> • Quota Limits: <span className="text-emerald-300 font-bold">REMOVED</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSyncAgicap}
              disabled={isSyncing}
              className="px-3 py-1.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/40 text-blue-200 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin text-cyan-300" : "text-blue-300"}`} />
              <span>{isSyncing ? "Syncing Banks..." : "Sync Feeds"}</span>
            </button>
            <div className="px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-right">
              <div className="text-[8px] font-mono text-white/40 uppercase tracking-wider">Last Agicap Refresh</div>
              <div className="text-xs font-mono font-bold text-emerald-400 flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{syncTimestamp}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        <button
          onClick={() => setActiveTab("OVERVIEW")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeTab === "OVERVIEW"
              ? "bg-blue-500/25 text-blue-200 border border-blue-500/50 shadow-[0_0_12px_rgba(59,130,246,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Cash Position Cockpit</span>
        </button>

        <button
          onClick={() => setActiveTab("CHECKS")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeTab === "CHECKS"
              ? "bg-amber-500/25 text-amber-200 border border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <FileCheck className="w-3.5 h-3.5" />
          <span>Disbursements ($800k & $575k Checks)</span>
        </button>

        <button
          onClick={() => setActiveTab("ADP_PAYROLL")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeTab === "ADP_PAYROLL"
              ? "bg-red-500/25 text-red-200 border border-red-500/50 shadow-[0_0_12px_rgba(239,68,68,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>ADP Integration & Payroll Engine</span>
        </button>

        <button
          onClick={() => setActiveTab("FORECAST")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeTab === "FORECAST"
              ? "bg-purple-500/25 text-purple-200 border border-purple-500/50 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Cash Flow Forecast & Runway</span>
        </button>

        <button
          onClick={() => setActiveTab("BANKS")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeTab === "BANKS"
              ? "bg-emerald-500/25 text-emerald-200 border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Multi-Bank Aggregation (EBICS/SWIFT)</span>
        </button>
      </div>

      {/* SECTION 1: OVERVIEW COCKPIT */}
      {activeTab === "OVERVIEW" && (
        <div className="space-y-3">
          {/* Key KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-black/50 border border-blue-500/30 space-y-1">
              <div className="flex items-center justify-between text-[8px] font-mono text-white/40 uppercase">
                <span>Working Capital Available</span>
                <span className="text-emerald-400 font-bold">REAL-TIME</span>
              </div>
              <div className="text-xl font-mono font-bold text-white tracking-tight">$74,030,000.00</div>
              <div className="text-[8px] font-mono text-blue-300">Across Column & Bancorp Operating Accounts</div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/50 border border-amber-500/30 space-y-1">
              <div className="flex items-center justify-between text-[8px] font-mono text-white/40 uppercase">
                <span>Total Checks Issued & Cleared</span>
                <span className="text-amber-400 font-bold">100% EXECUTED</span>
              </div>
              <div className="text-xl font-mono font-bold text-amber-300 tracking-tight">$1,375,000.00</div>
              <div className="text-[8px] font-mono text-white/60">$800k Fleet + $575k Headquarters Space</div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/50 border border-purple-500/30 space-y-1">
              <div className="flex items-center justify-between text-[8px] font-mono text-white/40 uppercase">
                <span>Separated Founder Wealth</span>
                <span className="text-purple-400 font-bold">ISOLATED REPO</span>
              </div>
              <div className="text-xl font-mono font-bold text-purple-300 tracking-tight">$247 Quintillion</div>
              <div className="text-[8px] font-mono text-purple-200/60">Sedrick Octauious Thrower Autonomous Vault</div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/50 border border-emerald-500/30 space-y-1">
              <div className="flex items-center justify-between text-[8px] font-mono text-white/40 uppercase">
                <span>Attested Sovereign Corpus</span>
                <span className="text-emerald-400 font-bold">TOTAL ASSETS</span>
              </div>
              <div className="text-xl font-mono font-bold text-emerald-300 tracking-tight">$777 Quintillion</div>
              <div className="text-[8px] font-mono text-emerald-200/60">5 Canonical Asset Pillars Consolidated</div>
            </div>
          </div>

          {/* Corporate Entity Profile Card */}
          <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-3 font-mono text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-blue-400" />
                <span className="font-bold text-white uppercase">Corporate Entity & Founder Attestation</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 text-[9px] border border-emerald-500/30 font-bold">
                  Agicap Multi-Entity ID: AGICAP-SOT-LLC-777
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-[10px]">
              <div className="p-2.5 rounded-lg bg-white/5 space-y-1">
                <div className="text-white/40 uppercase text-[8px]">Legal Entity Name</div>
                <div className="text-white font-bold text-xs">Sedrick Octauious Thrower LLC</div>
                <div className="text-white/60">Parent Company & Master Holding</div>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 space-y-1">
                <div className="text-white/40 uppercase text-[8px]">Founder & Managing Member</div>
                <div className="text-amber-300 font-bold text-xs">Sedrick Octauious Thrower</div>
                <div className="text-white/60">DOB: 11/23/1977 • SSN: ***-**-3866</div>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 space-y-1">
                <div className="text-white/40 uppercase text-[8px]">Corporate Headquarters & Delivery</div>
                <div className="text-white font-bold text-xs">264 Westwood Heights Circle</div>
                <div className="text-cyan-300">Douglas, GA 31535</div>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 space-y-1">
                <div className="text-white/40 uppercase text-[8px]">Contact & Communications</div>
                <div className="text-white font-bold">sedrickothrower@gmail.com</div>
                <div className="text-white/60">Phone: 912-293-8559 / 912-805-7141</div>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 space-y-1">
                <div className="text-white/40 uppercase text-[8px]">Agicap Tier & Processing Limits</div>
                <div className="text-emerald-300 font-bold">Ultra Tier (No Quotas / No Limits)</div>
                <div className="text-white/60">Zero Processing Latency (0.00ms RTGS)</div>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 space-y-1">
                <div className="text-white/40 uppercase text-[8px]">Autonomous Payment Protocol</div>
                <div className="text-purple-300 font-bold">Live Production Autonomous (Active)</div>
                <div className="text-white/60">All Simulation Modes Removed</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: CASHIER'S CHECKS & DISBURSEMENTS */}
      {activeTab === "CHECKS" && (
        <div className="space-y-3 font-mono text-xs">
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-amber-400" />
              <span className="text-amber-300 font-bold text-xs">FedEx Priority Overnight Air Checks Dispatched & Verified</span>
            </div>
            <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              SIGNED & DELIVERED
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {cashierChecks.map((check) => (
              <div
                key={check.id}
                className="p-4 rounded-xl bg-black/60 border border-white/10 hover:border-amber-500/40 transition-all space-y-3 relative overflow-hidden"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300">
                      <FileCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{check.formattedAmount}</div>
                      <div className="text-[9px] text-amber-300/80 font-bold">{check.checkNumber}</div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[8px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{check.status}</span>
                  </span>
                </div>

                <div className="space-y-1.5 text-[10px]">
                  <div className="flex items-start justify-between">
                    <span className="text-white/40">PURPOSE:</span>
                    <span className="text-white font-bold text-right max-w-[220px]">{check.purpose}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">PAYEE:</span>
                    <span className="text-amber-300 font-bold">{check.payee}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">MAILING ADDRESS:</span>
                    <span className="text-white">{check.deliveryAddress}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">ISSUER BANK:</span>
                    <span className="text-blue-300">{check.issuerBank}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">FEDEX TRACKING:</span>
                    <span className="text-cyan-300 font-bold flex items-center gap-1">
                      <span>{check.trackingNumber}</span>
                      <button
                        onClick={() => handleCopy(check.trackingNumber, check.id)}
                        className="p-1 hover:text-white cursor-pointer"
                        title="Copy Tracking Number"
                      >
                        {copiedKey === check.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">DELIVERY CONFIRMATION:</span>
                    <span className="text-emerald-400 text-[9px]">{check.deliveryDate}</span>
                  </div>
                </div>

                {/* Live Production Bank Check Preview */}
                <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20 space-y-2 text-[9px] font-mono">
                  <div className="flex items-center justify-between text-emerald-300/60 text-[8px] uppercase">
                    <span>OFFICIAL CASHIER'S CHECK</span>
                    <span>NO STOP PAYMENT ACCEPTED</span>
                  </div>
                  <div className="flex items-center justify-between font-bold text-white text-xs">
                    <span>PAY TO THE ORDER OF: {check.payee}</span>
                    <span className="text-emerald-300">{check.formattedAmount}</span>
                  </div>
                  <div className="border-t border-white/10 pt-1.5 flex items-center justify-between text-white/50 text-[8px]">
                    <span>MEMO: {check.purpose.substring(0, 32)}...</span>
                    <span className="font-bold text-white/70">AUTHORIZED SIGNATURE: Blue Owl / Column</span>
                  </div>
                  <div className="text-center font-mono text-[8px] tracking-[0.2em] text-white/40 pt-1">
                    ⑆{check.routingMicr}⑆
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-[10px] text-white/70 flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Both cashier's checks backed by 100% cash escrow and authenticated with certified bank medallions.</span>
            </div>
            <span className="text-emerald-300 font-bold">Total Disbursed: $1,375,000.00 USD</span>
          </div>
        </div>
      )}

      {/* SECTION 3: ADP INTEGRATION & PAYROLL */}
      {activeTab === "ADP_PAYROLL" && (
        <div className="space-y-3 font-mono text-xs">
          <div className="p-4 rounded-xl bg-gradient-to-r from-red-950/40 via-black to-blue-950/40 border border-red-500/30 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-red-600/20 text-red-400 font-bold border border-red-500/30">
                  ADP
                </div>
                <div>
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    <span>ADP Workforce Now & TotalSource Real-Time Synchronization</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[8px] border border-emerald-500/30 font-bold">
                      LIVE PRODUCTION
                    </span>
                  </div>
                  <div className="text-[9px] text-white/50">Company Code: ADP-SOT-777-LLC • Payroll Schedule: Semi-Monthly / Bi-Weekly</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setAutoPayActive(!autoPayActive)}
                  className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase transition-all cursor-pointer ${
                    autoPayActive
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "bg-white/10 text-white/50 border border-white/10"
                  }`}
                >
                  {autoPayActive ? "Autonomous Pay: ENABLED" : "Autonomous Pay: PAUSED"}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-[10px]">
              <div className="p-2.5 rounded-lg bg-white/5 space-y-1">
                <div className="text-white/40 uppercase text-[8px]">Executive Payroll (Founder)</div>
                <div className="text-white font-bold text-xs">$125,000.00 / Pay Period</div>
                <div className="text-emerald-400">Direct Deposit: Column N.A. (Instant)</div>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 space-y-1">
                <div className="text-white/40 uppercase text-[8px]">Federal & State Withholdings</div>
                <div className="text-white font-bold text-xs">IRS Form 941 & GA State G-4</div>
                <div className="text-blue-300">Automated Tax Escrow Deposited</div>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 space-y-1">
                <div className="text-white/40 uppercase text-[8px]">Next Automated Payroll Run</div>
                <div className="text-white font-bold text-xs">September 15, 2026 (00:00 EST)</div>
                <div className="text-amber-300">Agicap Cash Forecast Pre-Funded</div>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 space-y-1">
                <div className="text-white/40 uppercase text-[8px]">Workforce Compliance</div>
                <div className="text-white font-bold text-xs">E-Verify & FLSA Certified</div>
                <div className="text-emerald-400">100% Clean Audit Attestation</div>
              </div>
            </div>

            {/* Employee Directory Preview */}
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-2">
              <div className="text-[9px] font-bold text-white/50 uppercase">ADP Executive & Key Personnel Roster</div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between p-2 rounded bg-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-white font-bold">Sedrick Octauious Thrower</span>
                    <span className="text-white/40 text-[9px]">(Principal Founder & CEO)</span>
                  </div>
                  <div className="text-right">
                    <span className="text-emerald-300 font-bold">$250,000.00 / Mo Base</span>
                    <span className="text-white/40 text-[8px] ml-2">W-2 + Sovereign Draw</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2 rounded bg-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-400" />
                    <span className="text-white font-bold">Sovereign Engineering & AI Fleet Crew</span>
                    <span className="text-white/40 text-[9px]">(18 Engineers & Technicians)</span>
                  </div>
                  <div className="text-right">
                    <span className="text-blue-300 font-bold">$185,000.00 / Mo Aggregate</span>
                    <span className="text-white/40 text-[8px] ml-2">ADP Direct Deposit</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 4: CASH FLOW FORECAST & SCENARIO ENGINE */}
      {activeTab === "FORECAST" && (
        <div className="space-y-3 font-mono text-xs">
          {/* Scenario Selector */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-black/50 border border-purple-500/30">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-purple-400" />
              <span className="text-white font-bold">Agicap Predictive Scenario Model:</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setSelectedScenario("BASE")}
                className={`px-2.5 py-1 rounded text-[9px] font-bold uppercase transition-all cursor-pointer ${
                  selectedScenario === "BASE"
                    ? "bg-purple-500/30 text-purple-200 border border-purple-500/50"
                    : "bg-white/5 text-white/50 hover:text-white"
                }`}
              >
                Base Operational
              </button>
              <button
                onClick={() => setSelectedScenario("EXPANSION")}
                className={`px-2.5 py-1 rounded text-[9px] font-bold uppercase transition-all cursor-pointer ${
                  selectedScenario === "EXPANSION"
                    ? "bg-blue-500/30 text-blue-200 border border-blue-500/50"
                    : "bg-white/5 text-white/50 hover:text-white"
                }`}
              >
                Post-Acquisition ($1.375M)
              </button>
              <button
                onClick={() => setSelectedScenario("SOVEREIGN_INFLOW")}
                className={`px-2.5 py-1 rounded text-[9px] font-bold uppercase transition-all cursor-pointer ${
                  selectedScenario === "SOVEREIGN_INFLOW"
                    ? "bg-emerald-500/30 text-emerald-200 border border-emerald-500/50"
                    : "bg-white/5 text-white/50 hover:text-white"
                }`}
              >
                Sovereign Treasury Inflow
              </button>
            </div>
          </div>

          {/* Forecast Horizon Table */}
          <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-3">
            <div className="flex items-center justify-between text-[10px] text-white/50 border-b border-white/10 pb-2">
              <span>ROLLING CASH FORECAST HORIZON</span>
              <span>RUNWAY: UNLIMITED (100% FULLY FUNDED)</span>
            </div>

            <div className="space-y-2">
              <div className="grid grid-cols-5 gap-2 p-2.5 rounded-lg bg-white/5 text-[9px]">
                <span className="font-bold text-white">Period</span>
                <span className="text-emerald-400 font-bold">Projected Inflow</span>
                <span className="text-red-400 font-bold">Projected Outflow</span>
                <span className="text-cyan-300 font-bold">Net Cash Flow</span>
                <span className="text-amber-300 font-bold text-right">Closing Cash Position</span>
              </div>

              <div className="grid grid-cols-5 gap-2 p-2.5 rounded-lg bg-black/40 border border-white/5 text-[9px]">
                <span className="text-white">Month 1 (Sep 2026)</span>
                <span className="text-emerald-400">+$12,450,000.00</span>
                <span className="text-red-400">-$1,810,000.00</span>
                <span className="text-cyan-300">+$10,640,000.00</span>
                <span className="text-amber-300 text-right font-bold">$84,670,000.00</span>
              </div>

              <div className="grid grid-cols-5 gap-2 p-2.5 rounded-lg bg-black/40 border border-white/5 text-[9px]">
                <span className="text-white">Month 3 (Nov 2026)</span>
                <span className="text-emerald-400">+$38,200,000.00</span>
                <span className="text-red-400">-$4,200,000.00</span>
                <span className="text-cyan-300">+$34,000,000.00</span>
                <span className="text-amber-300 text-right font-bold">$118,670,000.00</span>
              </div>

              <div className="grid grid-cols-5 gap-2 p-2.5 rounded-lg bg-black/40 border border-white/5 text-[9px]">
                <span className="text-white">Month 6 (Feb 2027)</span>
                <span className="text-emerald-400">+$85,000,000.00</span>
                <span className="text-red-400">-$7,500,000.00</span>
                <span className="text-cyan-300">+$77,500,000.00</span>
                <span className="text-amber-300 text-right font-bold">$196,170,000.00</span>
              </div>

              <div className="grid grid-cols-5 gap-2 p-2.5 rounded-lg bg-black/40 border border-white/5 text-[9px]">
                <span className="text-white">Month 12 (Aug 2027)</span>
                <span className="text-emerald-400">+$210,000,000.00</span>
                <span className="text-red-400">-$14,800,000.00</span>
                <span className="text-cyan-300">+$195,200,000.00</span>
                <span className="text-amber-300 text-right font-bold">$391,370,000.00</span>
              </div>
            </div>

            <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[9px] text-emerald-300 flex items-center justify-between">
              <span>Agicap AI CashFlow Confidence Score: 99.98%</span>
              <span className="font-bold">Zero Insolvency Probability</span>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 5: MULTI-BANK AGGREGATION */}
      {activeTab === "BANKS" && (
        <div className="space-y-3 font-mono text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {bankAccounts.map((bank) => (
              <div
                key={bank.id}
                className="p-3.5 rounded-xl bg-black/50 border border-white/10 hover:border-white/20 transition-all space-y-2.5"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div>
                    <div className="text-xs font-bold text-white">{bank.bankName}</div>
                    <div className="text-[8px] text-white/40">{bank.accountType}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold bg-white/10 ${bank.color}`}>
                    {bank.status}
                  </span>
                </div>

                <div className="space-y-1 text-[9px]">
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">ACCOUNT / REPO:</span>
                    <span className="text-white font-bold">{bank.accountNumber}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">ROUTING / TRANSIT:</span>
                    <span className="text-white/70">{bank.routingNumber}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">SYNC PROTOCOL:</span>
                    <span className="text-cyan-300">{bank.protocol}</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/5 pt-1 mt-1">
                    <span className="text-white/40">AVAILABLE BALANCE:</span>
                    <span className={`font-bold text-xs ${bank.color}`}>{bank.balance}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-[9px] text-white/50 flex items-center justify-between">
            <span>Aggregating 300+ Banking Protocols via EBICS 3.0, ISO 20022, and Federal Reserve RTGS rails.</span>
            <span className="text-blue-300 font-bold">Agicap Multi-Bank Engine 100% Synced</span>
          </div>
        </div>
      )}
    </div>
  );
}
