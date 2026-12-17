/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Building2,
  Landmark,
  Coins,
  ShieldCheck,
  Zap,
  Globe2,
  Layers,
  ArrowRightLeft,
  CheckCircle2,
  RefreshCw,
  ExternalLink,
  Code2,
  Clock,
  Sparkles,
  TrendingUp,
  FileCode,
  Shield,
  Activity,
  Cpu,
  Boxes,
  Database,
  FileText,
  Key,
  Flame,
  Check,
  ChevronRight,
  Radio,
  FileCheck2,
  DollarSign
} from "lucide-react";

interface RwaAsset {
  id: string;
  name: string;
  assetClass: "REAL_ESTATE" | "COMMODITIES" | "TREASURIES" | "INFRASTRUCTURE" | "TRADE_FINANCE";
  valuation: string;
  tokenTicker: string;
  onChainStandard: string;
  custodianBank: string;
  digitalTwinStatus: "SYNCED_REALTIME" | "ISSUANCE_PENDING" | "AUDITED_VERIFIED";
  oracleFeed: string;
  yieldApy: string;
  physicalLocation: string;
  specs: {
    titleDeedOrSerial: string;
    proofOfReserveHash: string;
    crossRiverBaaSAccountId: string;
    iotTelemetryUptime: string;
  };
}

const INITIAL_RWA_ASSETS: RwaAsset[] = [
  {
    id: "RWA-001-GOLD",
    name: "LBMA Physical Allocated Gold Bullion",
    assetClass: "COMMODITIES",
    valuation: "$450,000,000",
    tokenTicker: "XAU-TWIN",
    onChainStandard: "XRPL Trustline & XLS-20 NFT Vault Receipt",
    custodianBank: "Cross River Bank / LBMA Vault Enclave",
    digitalTwinStatus: "SYNCED_REALTIME",
    oracleFeed: "Chainlink & Field Labs Spectrometry",
    yieldApy: "4.85% (Lending Pool)",
    physicalLocation: "Zurich Freezone / London LBMA Vault #7",
    specs: {
      titleDeedOrSerial: "BAR-LBMA-9999-54819",
      proofOfReserveHash: "0x7E3D_F4A1_GOLD_LBMA_AUDIT_2026",
      crossRiverBaaSAccountId: "CRB-BAAS-ESCROW-8841-GLD",
      iotTelemetryUptime: "99.999% Vault Sensor Net"
    }
  },
  {
    id: "RWA-002-TBILLS",
    name: "Short-Dated US Sovereign Treasury Bills (0-3M)",
    assetClass: "TREASURIES",
    valuation: "$1,850,000,000",
    tokenTicker: "UST-TWIN",
    onChainStandard: "ERC-3643 Permissioned & XRPL XLS-30d",
    custodianBank: "Cross River Bank (FDIC Insured Sweep)",
    digitalTwinStatus: "SYNCED_REALTIME",
    oracleFeed: "DTCC Post-Trade & Federal Reserve Fedwire",
    yieldApy: "5.18% Daily Compound",
    physicalLocation: "Federal Reserve Bank of New York Depository",
    specs: {
      titleDeedOrSerial: "CUSIP #912797HY8",
      proofOfReserveHash: "0x99B2_TBILL_FEDWIRE_CRB_RESERVE",
      crossRiverBaaSAccountId: "CRB-BAAS-TREASURY-0097-UST",
      iotTelemetryUptime: "100.000% FedNow / RTP Bridge"
    }
  },
  {
    id: "RWA-003-TIMBER",
    name: "EO 14153 Alaska Dynastic Timberlands & Energy Corridors",
    assetClass: "REAL_ESTATE",
    valuation: "$12,400,000,000",
    tokenTicker: "AK-TIMBER-TWIN",
    onChainStandard: "XRPL XLS-20 Legal Land Deed NFT",
    custodianBank: "Cross River Bank Institutional Trust",
    digitalTwinStatus: "AUDITED_VERIFIED",
    oracleFeed: "Aetheris Satellite LiDAR & Sentinel-2 Drone Mesh",
    yieldApy: "7.40% (Sustainable Yield)",
    physicalLocation: "Yukon-Koyukuk / Southeast Alaska Allodial Tracts",
    specs: {
      titleDeedOrSerial: "DEED-EO14153-ALLODIAL-001",
      proofOfReserveHash: "0x4C1A_ALASKA_LAND_COOLEY_DEED_2026",
      crossRiverBaaSAccountId: "CRB-BAAS-ALLODIAL-7770-AK",
      iotTelemetryUptime: "99.98% Satellite Sensor Grid"
    }
  },
  {
    id: "RWA-004-FLEET",
    name: "Tesla L023 Autonomous Robotaxi Fleet (1,200 Units)",
    assetClass: "INFRASTRUCTURE",
    valuation: "$180,000,000",
    tokenTicker: "L023-FLEET-TWIN",
    onChainStandard: "XRPL Hooks & Telemetry Smart Contract",
    custodianBank: "Cross River Bank Commercial Mobility Escrow",
    digitalTwinStatus: "SYNCED_REALTIME",
    oracleFeed: "Live Starlink QKD CAN-Bus Vehicle Stream",
    yieldApy: "14.25% Cashflow Revenue Share",
    physicalLocation: "ASEAN Corridor (Singapore & Jakarta)",
    specs: {
      titleDeedOrSerial: "FLEET-VIN-RANGE-L023-0001-1200",
      proofOfReserveHash: "0x8F7C_TESLA_L023_FLEET_TELEMETRY",
      crossRiverBaaSAccountId: "CRB-BAAS-FLEET-1200-TSLA",
      iotTelemetryUptime: "100.000% 0.0000ms Latency"
    }
  },
  {
    id: "RWA-005-BILLS",
    name: "ICC MLETR Electronic Bills of Lading & Trade Receivables",
    assetClass: "TRADE_FINANCE",
    valuation: "$620,000,000",
    tokenTicker: "XDC-TRADE-TWIN",
    onChainStandard: "XDC Network ISO 20022 & XRPL XLS-66d",
    custodianBank: "Cross River Bank / Paystand Zero-Fee Rail",
    digitalTwinStatus: "AUDITED_VERIFIED",
    oracleFeed: "SWIFT GPI & Paystand Cryptographic Ledger",
    yieldApy: "6.95% Short-Term Working Capital",
    physicalLocation: "Port of Singapore & Rotterdam Terminals",
    specs: {
      titleDeedOrSerial: "BOL-MLETR-2026-SG-RT-4481",
      proofOfReserveHash: "0x3D9E_TRADE_FIN_XDC_PAYSTAND_VERIFIED",
      crossRiverBaaSAccountId: "CRB-BAAS-TRADE-4481-PAY",
      iotTelemetryUptime: "99.995% Port Sensor Matrix"
    }
  }
];

export default function RwaTokenizationDashboard() {
  const [activeModule, setActiveModule] = useState<"DIGITAL_TWIN" | "CRYPTO_LAB" | "XRP_TREASURY" | "CROSS_RIVER_BAAS">("DIGITAL_TWIN");
  const [selectedAsset, setSelectedAsset] = useState<RwaAsset>(INITIAL_RWA_ASSETS[0]);
  const [searchFilter, setSearchFilter] = useState("");
  const [assetClassFilter, setAssetClassFilter] = useState<string>("ALL");

  // Digital Twin Issuance Simulator State
  const [isMinting, setIsMinting] = useState(false);
  const [mintStep, setMintStep] = useState(0);
  const [mintNotice, setMintNotice] = useState<string | null>(null);

  // New Digital Twin Mock Form State
  const [formAssetName, setFormAssetName] = useState("Tokyo Corporate Headquarters Tower");
  const [formAssetClass, setFormAssetClass] = useState<"REAL_ESTATE" | "COMMODITIES" | "TREASURIES" | "INFRASTRUCTURE" | "TRADE_FINANCE">("REAL_ESTATE");
  const [formValuation, setFormValuation] = useState("320000000");

  const filteredAssets = INITIAL_RWA_ASSETS.filter((item) => {
    const matchesClass = assetClassFilter === "ALL" || item.assetClass === assetClassFilter;
    const matchesSearch =
      item.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.tokenTicker.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.custodianBank.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.onChainStandard.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesClass && matchesSearch;
  });

  const handleRunIssuanceSimulation = () => {
    setIsMinting(true);
    setMintStep(1);
    setMintNotice("1/5: INITIATING CROSS RIVER BANK BAAS CUSTODIAL ESCROW & TITLE ATTESTATION...");

    setTimeout(() => {
      setMintStep(2);
      setMintNotice("2/5: GENERATING CRYPTOGRAPHIC PROOF OF RESERVE (BLOCKCHAIN CRYPTO LAB)...");
      setTimeout(() => {
        setMintStep(3);
        setMintNotice("3/5: BINDING IOT TELEMETRY & SATELLITE ORACLE FEED TO DIGITAL TWIN STATE...");
        setTimeout(() => {
          setMintStep(4);
          setMintNotice(`4/5: MINTING ASSET-BACKED XLS-20 NFT & XRPL TRUSTLINE FOR ${selectedAsset.tokenTicker}...`);
          setTimeout(() => {
            setMintStep(5);
            setMintNotice("5/5: DIGITAL TWIN ISSUED // CROSS RIVER BANK BAAS SYNCED • XLS-30d AMM SEEDED");
            setTimeout(() => {
              setIsMinting(false);
            }, 2500);
          }, 1100);
        }, 1000);
      }, 1000);
    }, 900);
  };

  return (
    <div className="space-y-6 font-mono text-white">
      {/* Top Banner with Cross River Bank & Crypto Lab branding */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/70 via-slate-900/90 to-blue-950/70 border border-emerald-500/40 relative overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.2)]">
        <div className="absolute -top-16 -right-16 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.5)]">
              <Boxes className="w-7 h-7" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-white">
                  RWA Tokenization Dashboard &amp; Digital Twin Issuance
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[8px] font-bold border border-emerald-500/40 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  REAL-TIME TWIN SYNC
                </span>
                <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[8px] font-bold border border-blue-500/40">
                  CROSS RIVER BANK BAAS ACTIVE
                </span>
              </div>
              <p className="text-[9px] text-white/70 uppercase tracking-widest mt-1">
                Blockchain Crypto Lab • XRP Treasury &amp; RWA Suite • Cross River Bank Fiat Clearing Gateway
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRunIssuanceSimulation}
              disabled={isMinting}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                isMinting
                  ? "bg-amber-500/30 text-amber-200 border border-amber-500/50"
                  : "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white border border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)]"
              }`}
            >
              <Zap className={`w-3.5 h-3.5 ${isMinting ? "animate-spin" : ""}`} />
              <span>{isMinting ? "Minting Digital Twin..." : "Issue Digital Twin Asset"}</span>
            </button>
          </div>
        </div>

        {/* Live Issuance Step Banner */}
        {mintNotice && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 p-3 rounded-xl border text-[9.5px] font-mono font-bold flex items-center justify-between gap-3 ${
              mintStep === 5
                ? "bg-emerald-950/80 border-emerald-500/60 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                : "bg-blue-950/80 border-blue-500/50 text-cyan-200"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <RefreshCw className={`w-3.5 h-3.5 ${mintStep < 5 ? "animate-spin text-cyan-400" : "text-emerald-400"}`} />
              <span>{mintNotice}</span>
            </div>
            <div className="text-[8px] px-2 py-0.5 rounded bg-black/40 border border-white/10 uppercase">
              Step {mintStep} of 5
            </div>
          </motion.div>
        )}
      </div>

      {/* KPI Overview Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Total Tokenized RWA TVL</span>
            <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-xl font-extrabold text-white">$15.50 Billion</div>
          <div className="text-[8px] text-emerald-400 flex items-center gap-1">
            <TrendingUp className="w-2.5 h-2.5" /> 100% Fully Backed Reserves
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Cross River Bank Escrow</span>
            <Landmark className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div className="text-xl font-extrabold text-blue-300">FDIC Insured Sweep</div>
          <div className="text-[8px] text-white/60">BaaS FedNow / RTP / ACH Rails</div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Digital Twins in Custody</span>
            <Boxes className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="text-xl font-extrabold text-purple-300">5 Master Portfolios</div>
          <div className="text-[8px] text-purple-400">XRPL XLS-20 &amp; ERC-3643</div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Average Annualized Yield</span>
            <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-xl font-extrabold text-amber-300">6.72% APY</div>
          <div className="text-[8px] text-amber-400">Real Yield Paid in RLUSD/USD</div>
        </div>
      </div>

      {/* Navigation Subsystem Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-3 overflow-x-auto no-scrollbar">
        {[
          { id: "DIGITAL_TWIN", label: "Asset-Backed Digital Twins", icon: Boxes },
          { id: "CRYPTO_LAB", label: "Blockchain Crypto Lab", icon: Cpu },
          { id: "XRP_TREASURY", label: "XRP Treasury & RWA Suite", icon: Coins },
          { id: "CROSS_RIVER_BAAS", label: "Cross River Bank BaaS Gateway", icon: Landmark }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveModule(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-[9px] font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeModule === tab.id
                  ? "bg-gradient-to-r from-emerald-500/30 to-blue-500/30 text-white border border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                  : "text-white/50 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: ASSET-BACKED DIGITAL TWINS */}
      {activeModule === "DIGITAL_TWIN" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Portfolios Directory (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="p-4 rounded-xl bg-slate-900/50 border border-white/10 space-y-3">
              {/* Filter Row */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto">
                  {["ALL", "REAL_ESTATE", "COMMODITIES", "TREASURIES", "INFRASTRUCTURE", "TRADE_FINANCE"].map((cls) => (
                    <button
                      key={cls}
                      onClick={() => setAssetClassFilter(cls)}
                      className={`px-2 py-1 rounded-lg text-[8px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                        assetClassFilter === cls
                          ? "bg-emerald-500/30 text-emerald-200 border border-emerald-400"
                          : "text-white/40 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {cls.replace("_", " ")}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-44 shrink-0">
                  <input
                    type="text"
                    placeholder="Search asset..."
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    className="w-full pl-3 pr-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-[9px] text-white placeholder-white/40 focus:outline-none focus:border-emerald-400"
                  />
                </div>
              </div>

              {/* Cards List */}
              <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
                {filteredAssets.map((asset) => {
                  const isSelected = selectedAsset.id === asset.id;
                  return (
                    <div
                      key={asset.id}
                      onClick={() => setSelectedAsset(asset)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer relative overflow-hidden group ${
                        isSelected
                          ? "bg-emerald-950/60 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                          : "bg-black/30 border-white/5 hover:border-white/20 hover:bg-white/[0.02]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold text-white tracking-wider font-mono">
                            {asset.tokenTicker}
                          </span>
                          <span className="text-[7.5px] px-1.5 py-0.2 rounded font-bold uppercase border bg-blue-500/10 text-blue-300 border-blue-500/30">
                            {asset.assetClass.replace("_", " ")}
                          </span>
                        </div>
                        <span className="text-[8.5px] font-mono text-emerald-400 font-bold">
                          {asset.valuation}
                        </span>
                      </div>

                      <div className="text-[10.5px] font-semibold text-white/90 mt-1 truncate">
                        {asset.name}
                      </div>

                      <div className="text-[8px] text-white/50 truncate mt-0.5">
                        Custodian: <span className="text-cyan-300 font-semibold">{asset.custodianBank}</span>
                      </div>

                      <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between text-[8px]">
                        <span className="text-amber-300 font-bold">
                          Yield: {asset.yieldApy}
                        </span>
                        <span className="text-emerald-400 flex items-center gap-1 font-mono">
                          <ShieldCheck className="w-3 h-3 text-emerald-400" /> {asset.digitalTwinStatus}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Digital Twin Inspector (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-emerald-500/30 space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-white">
                    Digital Twin Specimen: {selectedAsset.tokenTicker}
                  </span>
                </div>
                <span className="text-[8px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                  {selectedAsset.onChainStandard.split(" ")[0]}
                </span>
              </div>

              <div className="space-y-1">
                <div className="text-sm font-extrabold text-white">
                  {selectedAsset.name}
                </div>
                <div className="text-[8.5px] text-white/50 uppercase tracking-widest">
                  Location: {selectedAsset.physicalLocation}
                </div>
              </div>

              {/* Digital Twin Telemetry & Bank Attestation */}
              <div className="space-y-2 pt-1 text-[8.5px]">
                <div className="p-2.5 rounded bg-black/50 border border-white/5 space-y-1">
                  <div className="flex justify-between text-white/40 uppercase">
                    <span>Cross River BaaS Sub-Account</span>
                    <span className="text-blue-300 font-bold">VERIFIED</span>
                  </div>
                  <div className="text-white font-mono font-bold text-[9px]">
                    {selectedAsset.specs.crossRiverBaaSAccountId}
                  </div>
                </div>

                <div className="p-2.5 rounded bg-black/50 border border-white/5 space-y-1">
                  <div className="flex justify-between text-white/40 uppercase">
                    <span>Proof of Reserve Cryptographic Hash</span>
                    <span className="text-emerald-300 font-bold">COOLEY AUDITED</span>
                  </div>
                  <div className="text-cyan-300 font-mono text-[8px] truncate">
                    {selectedAsset.specs.proofOfReserveHash}
                  </div>
                </div>

                <div className="p-2.5 rounded bg-black/50 border border-white/5 space-y-1">
                  <div className="flex justify-between text-white/40 uppercase">
                    <span>Title Deed / Physical Serial ID</span>
                    <span className="text-amber-300 font-bold">REGISTERED</span>
                  </div>
                  <div className="text-white font-mono font-bold text-[8.5px]">
                    {selectedAsset.specs.titleDeedOrSerial}
                  </div>
                </div>

                <div className="p-2.5 rounded bg-black/50 border border-white/5 space-y-1">
                  <div className="flex justify-between text-white/40 uppercase">
                    <span>IoT Telemetry &amp; Oracle Grid</span>
                    <span className="text-emerald-400 font-bold">{selectedAsset.specs.iotTelemetryUptime}</span>
                  </div>
                  <div className="text-white/70 text-[8px]">
                    Oracle Feed: {selectedAsset.oracleFeed}
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-[8px] text-white/50 border-t border-white/10">
                <span>Standard: {selectedAsset.onChainStandard}</span>
                <span className="text-emerald-400 font-bold">100% Attested</span>
              </div>
            </div>

            {/* Quick Digital Twin Issuance Form */}
            <div className="p-4 rounded-xl bg-slate-900/40 border border-white/10 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  Instant Digital Twin Provisioning
                </span>
                <span className="text-[7.5px] text-white/40">BaaS Escrow Gateway</span>
              </div>

              <div className="space-y-2 text-[8.5px]">
                <div>
                  <label className="text-white/50 uppercase block mb-1">Asset Asset Description</label>
                  <input
                    type="text"
                    value={formAssetName}
                    onChange={(e) => setFormAssetName(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded bg-black/50 border border-white/10 text-white focus:outline-none focus:border-cyan-400 text-[9px]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-white/50 uppercase block mb-1">Asset Class</label>
                    <select
                      value={formAssetClass}
                      onChange={(e) => setFormAssetClass(e.target.value as any)}
                      className="w-full px-2 py-1.5 rounded bg-black/50 border border-white/10 text-white text-[8.5px]"
                    >
                      <option value="REAL_ESTATE">Real Estate</option>
                      <option value="COMMODITIES">Commodities</option>
                      <option value="TREASURIES">Treasuries</option>
                      <option value="INFRASTRUCTURE">Infrastructure</option>
                      <option value="TRADE_FINANCE">Trade Finance</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-white/50 uppercase block mb-1">Valuation ($ USD)</label>
                    <input
                      type="number"
                      value={formValuation}
                      onChange={(e) => setFormValuation(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded bg-black/50 border border-white/10 text-white focus:outline-none focus:border-cyan-400 text-[9px]"
                    />
                  </div>
                </div>

                <button
                  onClick={handleRunIssuanceSimulation}
                  disabled={isMinting}
                  className="w-full mt-2 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-300 font-bold uppercase tracking-wider text-[8.5px] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Key className="w-3 h-3" />
                  <span>Issue via Cross River Bank BaaS</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BLOCKCHAIN CRYPTO LAB */}
      {activeModule === "CRYPTO_LAB" && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-cyan-500/30 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <Cpu className="w-5 h-5 text-cyan-400" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                    Blockchain Crypto Lab // Cryptographic Proof of Reserve Core
                  </h3>
                  <div className="text-[8px] text-white/50 uppercase">
                    Zero-Knowledge Merkle Trees • SHA-256 State Attestation • Automated Contract Verification
                  </div>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 text-[8px] font-bold border border-cyan-500/30">
                ACTIVE AUDIT ENGINE
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[9px]">
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-cyan-300 font-bold">
                  <span>ZK-SNARK RESERVE PROOFS</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <div className="text-white/70 text-[8.5px]">
                  Validates 100% solvency across all physical real world assets without disclosing private institutional balances or client addresses.
                </div>
                <div className="text-[7.5px] font-mono text-cyan-400 bg-cyan-950/50 p-2 rounded border border-cyan-500/20">
                  Proof Root: 0x981A_MERKLE_TREE_ROOT_SOLVENT
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-emerald-300 font-bold">
                  <span>ORACLE TELEMETRY BRIDGE</span>
                  <Radio className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="text-white/70 text-[8.5px]">
                  Direct IoT ingestion from vault environmental sensors, satellite geospatial cameras, and Federal Reserve Fedwire liquidity feeds.
                </div>
                <div className="text-[7.5px] font-mono text-emerald-400 bg-emerald-950/50 p-2 rounded border border-emerald-500/20">
                  Heartbeat: 0.0000ms Latency // 100% Heartbeat
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-purple-300 font-bold">
                  <span>CROSS-CHAIN STATE SYNC</span>
                  <ArrowRightLeft className="w-3.5 h-3.5 text-purple-400" />
                </div>
                <div className="text-white/70 text-[8.5px]">
                  Bi-directional atomic synchronization between XRPL XLS-20/30d tokens, Ethereum ERC-3643 securities, and XDC trade paper rails.
                </div>
                <div className="text-[7.5px] font-mono text-purple-400 bg-purple-950/50 p-2 rounded border border-purple-500/20">
                  Bridge: Non-Custodial Multi-Sig TSS 9/13
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: XRP TREASURY & RWA SUITE */}
      {activeModule === "XRP_TREASURY" && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-amber-500/30 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <Coins className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                    XRP Treasury &amp; RWA Suite // Liquidity &amp; Secondary AMM Rails
                  </h3>
                  <div className="text-[8px] text-white/50 uppercase">
                    XLS-30d Native AMM Pools • RLUSD Sovereign Liquidity • Secondary Fractional Trading
                  </div>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 text-[8px] font-bold border border-amber-500/30">
                XRPL LEDGER ENGINE
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[9px]">
              <div className="p-3.5 rounded-xl bg-black/40 border border-amber-500/20 space-y-2">
                <div className="text-amber-300 font-bold text-[10px]">
                  XLS-30d Continuous Auction AMM Pools
                </div>
                <div className="text-white/70 leading-relaxed text-[8.5px]">
                  Every digital twin asset is paired against RLUSD and XRP in a native on-ledger automated market maker pool, providing instant institutional liquidity without reliance on centralized orderbooks.
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 text-[8px]">
                  <div className="p-2 rounded bg-black/60 border border-white/5">
                    <span className="text-white/40 block">RLUSD / RWA POOL</span>
                    <span className="text-emerald-400 font-bold">$2.85B 24H Vol</span>
                  </div>
                  <div className="p-2 rounded bg-black/60 border border-white/5">
                    <span className="text-white/40 block">SLIPPAGE SPREAD</span>
                    <span className="text-cyan-300 font-bold">&lt; 0.001% (Wholesale)</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 border border-blue-500/20 space-y-2">
                <div className="text-blue-300 font-bold text-[10px]">
                  Automated Yield Distribution Engine
                </div>
                <div className="text-white/70 leading-relaxed text-[8.5px]">
                  Real estate leases, T-Bill interest, and mobility fleet revenues are automatically converted into RLUSD or USDC and streamed to digital twin token holders every 24 hours.
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 text-[8px]">
                  <div className="p-2 rounded bg-black/60 border border-white/5">
                    <span className="text-white/40 block">DISTRIBUTION FREQ</span>
                    <span className="text-blue-300 font-bold">Daily Atomic Stream</span>
                  </div>
                  <div className="p-2 rounded bg-black/60 border border-white/5">
                    <span className="text-white/40 block">TAX WITHHOLDING</span>
                    <span className="text-amber-300 font-bold">Smart Contract Automated</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: CROSS RIVER BANK BAAS GATEWAY */}
      {activeModule === "CROSS_RIVER_BAAS" && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-blue-500/40 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/10 pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-600/30 text-blue-300 border border-blue-400/50">
                  <Landmark className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                    Cross River Bank // Institutional Banking-as-a-Service (BaaS) Rail
                  </h3>
                  <div className="text-[8.5px] text-white/50 uppercase">
                    New Jersey State-Chartered Commercial Bank • FDIC Member • Regulatory Crypto On/Off-Ramp
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[8px] font-bold border border-emerald-500/40 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  FDIC PASS-THROUGH ACTIVE
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[9px]">
              <div className="p-3.5 rounded-xl bg-black/50 border border-blue-500/30 space-y-2">
                <div className="flex items-center justify-between text-blue-300 font-bold">
                  <span>CUSTODIAL FIAT ESCROW</span>
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-white/70 text-[8.5px]">
                  Institutional fiat funds are held in dedicated FBO (For Benefit Of) accounts at Cross River Bank, ensuring 100% principal protection and regulatory segregation.
                </div>
                <div className="text-[7.5px] text-blue-400 pt-1 font-mono">
                  Escrow Balance: $1.85B USD (Audited)
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/50 border border-emerald-500/30 space-y-2">
                <div className="flex items-center justify-between text-emerald-300 font-bold">
                  <span>FEDNOW &amp; RTP CLEARING</span>
                  <Zap className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-white/70 text-[8.5px]">
                  Instant 24/7/365 US dollar clearing connects directly into token mint/burn smart contracts. Cash deposits instantly mint asset digital twins.
                </div>
                <div className="text-[7.5px] text-emerald-400 pt-1 font-mono">
                  Settlement Window: Sub-Second Fedwire/RTP
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/50 border border-purple-500/30 space-y-2">
                <div className="flex items-center justify-between text-purple-300 font-bold">
                  <span>COMPLIANCE &amp; KYC/AML SUITE</span>
                  <Shield className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-white/70 text-[8.5px]">
                  Automated Bank Secrecy Act (BSA) &amp; OFAC screening integrated directly into digital twin transfer restrictions (ERC-3643 &amp; XRPL Hooks).
                </div>
                <div className="text-[7.5px] text-purple-400 pt-1 font-mono">
                  Sanction Screening: 100% Cleared Daily
                </div>
              </div>
            </div>

            {/* API Webhook and Telemetry status */}
            <div className="p-3 rounded-lg bg-black/40 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[8px] font-mono">
              <div className="flex items-center gap-2 text-white/70">
                <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>CROSS RIVER BANK API GATEWAY: <strong>api.crossriver.com/v2/baas/custody</strong></span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-emerald-400 font-bold">STATUS: 200 OK</span>
                <span className="text-white/40">•</span>
                <span className="text-blue-300 font-bold">ISO 20022 camt.053 ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
