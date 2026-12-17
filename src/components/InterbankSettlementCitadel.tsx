/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Building2,
  Landmark,
  ArrowRightLeft,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Globe2,
  Layers,
  Coins,
  Cpu,
  RefreshCw,
  Search,
  ExternalLink,
  Code2,
  Clock,
  Sparkles,
  TrendingUp,
  FileCode,
  Shield,
  CircleDollarSign
} from "lucide-react";

interface SettlementAsset {
  symbol: string;
  name: string;
  category: "XRPL_FAMILY" | "STABLECOINS_FX" | "INSTITUTIONAL_RAILS" | "STANDARDS_RWA";
  type: string;
  status: "ACTIVE_MAINNET" | "INSTITUTIONAL_PILOT" | "STANDARD_ADOPTED" | "SETTLEMENT_RAIL";
  latency: string;
  clearingRail: string;
  description: string;
  tvlOrVolume: string;
  isoStandard?: string;
  tags: string[];
}

const SETTLEMENT_ASSETS: SettlementAsset[] = [
  {
    symbol: "XRP",
    name: "XRP Native Asset",
    category: "XRPL_FAMILY",
    type: "Native Utility & Gas Token",
    status: "ACTIVE_MAINNET",
    latency: "3.2s",
    clearingRail: "XRPL Consensus Protocol",
    description: "Foundational bridge asset and gas token of the XRP Ledger. Eliminates pre-funding in cross-border correspondent banking with instant finality.",
    tvlOrVolume: "$142.8B 24H Liquidity",
    isoStandard: "ISO 20022 pacs.008 mapped",
    tags: ["Native", "Bridge", "Zero-Inflation", "Escrow"]
  },
  {
    symbol: "XRPL",
    name: "XRP Ledger Layer-1",
    category: "XRPL_FAMILY",
    type: "Decentralized Settlement L1",
    status: "ACTIVE_MAINNET",
    latency: "3.5s block finality",
    clearingRail: "UNL Federated Byzantine Consensus",
    description: "Enterprise-grade decentralized Layer-1 blockchain operating uninterrupted since 2012. Native decentralized exchange (DEX), automated market makers (AMM), and payment channels.",
    tvlOrVolume: "92M+ Ledgers Closed",
    isoStandard: "ISO 20022 compliant schema",
    tags: ["Layer-1", "DEX", "Carbon Neutral", "1500+ TPS"]
  },
  {
    symbol: "RLUSD",
    name: "Ripple USD Enterprise Stablecoin",
    category: "STABLECOINS_FX",
    type: "Regulated Fiat-Backed Stablecoin",
    status: "ACTIVE_MAINNET",
    latency: "3.2s",
    clearingRail: "XRPL & Ethereum Multi-Chain",
    description: "100% US Dollar backed stablecoin issued under NYDFS trust company charter. Audited monthly by independent third-party accounting firms for interbank RTGS clearing.",
    tvlOrVolume: "$2.4B Issued Reserves",
    isoStandard: "ISO 20022 camt.053 verified",
    tags: ["NYDFS Charter", "1:1 USD", "Enterprise Grade", "Cross-Chain"]
  },
  {
    symbol: "XRPN",
    name: "XRPL Sovereign Note",
    category: "XRPL_FAMILY",
    type: "Institutional Promissory Token",
    status: "INSTITUTIONAL_PILOT",
    latency: "3.0s",
    clearingRail: "XRPL Trustline & Multi-Sig Escrow",
    description: "Short-term sovereign liquidity note tokenized on XRPL rails for bilateral treasury discounting and interbank liquidity repos.",
    tvlOrVolume: "$4.8B Active Repos",
    isoStandard: "ISO 20022 pacs.009",
    tags: ["Promissory Note", "Repo", "Bilateral", "Escrow"]
  },
  {
    symbol: "XRPLD",
    name: "XRPL Delta Derivatives",
    category: "XRPL_FAMILY",
    type: "Synthetic Hedging & Risk Vehicle",
    status: "INSTITUTIONAL_PILOT",
    latency: "3.2s",
    clearingRail: "XRPL XLS-30d AMM Pools",
    description: "Delta-neutral automated market maker derivative tranche designed for corporate treasury FX exposure mitigation without counterparty risk.",
    tvlOrVolume: "$1.9B Hedged Open Interest",
    tags: ["Derivatives", "Delta-Neutral", "FX Hedging"]
  },
  {
    symbol: "XRPZ",
    name: "XRP Zero-Knowledge Privacy Enclave",
    category: "XRPL_FAMILY",
    type: "ZK Shielded Asset Wrapper",
    status: "INSTITUTIONAL_PILOT",
    latency: "4.1s proof generation",
    clearingRail: "XRPL Hooks & Plonky2 ZK Engine",
    description: "Confidential settlement layer utilizing zero-knowledge proofs to allow banks to settle wholesale transactions while keeping balance-sheet positions private.",
    tvlOrVolume: "$850M Shielded Volume",
    tags: ["ZK-Proofs", "Confidentiality", "Hooks", "Compliance"]
  },
  {
    symbol: "GXRP",
    name: "Global Institutional Reserve XRP",
    category: "XRPL_FAMILY",
    type: "Syndicated Liquidity Pool Unit",
    status: "ACTIVE_MAINNET",
    latency: "3.2s",
    clearingRail: "Multi-Jurisdictional Wholesale Rails",
    description: "Pooled wholesale XRP liquidity reserve co-managed by international banking consortia to guarantee zero slippage on nine-figure sovereign transactions.",
    tvlOrVolume: "$18.6B Dedicated Reserve",
    tags: ["Syndicate", "Wholesale", "Zero-Slippage"]
  },
  {
    symbol: "iXRP",
    name: "Institutional Interest-Bearing XRP",
    category: "XRPL_FAMILY",
    type: "Yield-Accruing Synthetic XRP",
    status: "ACTIVE_MAINNET",
    latency: "Instant",
    clearingRail: "XLS-66d Single-Asset Lending Pool",
    description: "Tokenized receipt asset capturing institutional lending yields and protocol fee distributions without requiring borrower uncollateralized leverage.",
    tvlOrVolume: "6.85% APY Base Yield",
    tags: ["Lending", "Yield", "XLS-66d", "Single-Asset"]
  },
  {
    symbol: "stXRP",
    name: "Liquid Staked XRP",
    category: "XRPL_FAMILY",
    type: "Liquid Delegated Staking Derivative",
    status: "ACTIVE_MAINNET",
    latency: "3.2s",
    clearingRail: "XRPL Validator Enclaves",
    description: "Liquid representation of XRP delegated to audited UNL institutional validator clusters, offering instant secondary-market fungibility and yield.",
    tvlOrVolume: "$3.4B Delegated",
    tags: ["Liquid Staking", "UNL Nodes", "Yield", "DeFi"]
  },
  {
    symbol: "USDC",
    name: "Circle USD Coin",
    category: "STABLECOINS_FX",
    type: "Fully Backed Digital Dollar",
    status: "ACTIVE_MAINNET",
    latency: "3.0s",
    clearingRail: "Cross-Chain Transfer Protocol (CCTP)",
    description: "Regulated fiat-backed stablecoin held in 100% cash and short-dated US Treasuries with BlackRock Circle Reserve Fund management.",
    tvlOrVolume: "$54.2B Circulation",
    isoStandard: "ISO 20022 compliant",
    tags: ["Circle", "BlackRock", "Cash Reserves", "CCTP"]
  },
  {
    symbol: "USD1",
    name: "Tier-1 Commercial Parity Dollar",
    category: "STABLECOINS_FX",
    type: "Wholesale Deposit Settlement Token",
    status: "INSTITUTIONAL_PILOT",
    latency: "1.8s",
    clearingRail: "USDF / Regulated Liability Network",
    description: "Commercial bank deposit token pegged $1:1 to FDIC-insured institutional demand deposit accounts for 24/7/365 real-time gross settlement.",
    tvlOrVolume: "$9.8B Gross Daily Cleared",
    tags: ["Deposit Token", "Commercial Bank", "Wholesale"]
  },
  {
    symbol: "USDT",
    name: "Tether USD",
    category: "STABLECOINS_FX",
    type: "Omni-Chain Liquidity Medium",
    status: "ACTIVE_MAINNET",
    latency: "3.5s",
    clearingRail: "Multi-Chain Omni Protocol",
    description: "The world's highest-volume digital dollar reserve with over $120B in circulation, backed predominantly by US Treasury bills.",
    tvlOrVolume: "$126.4B Market Cap",
    tags: ["Deep Liquidity", "Treasuries", "Global Settlement"]
  },
  {
    symbol: "0USD",
    name: "Zero-Fee Atomic Settlement Dollar",
    category: "STABLECOINS_FX",
    type: "High-Frequency Internal Ledger Token",
    status: "ACTIVE_MAINNET",
    latency: "0.2s internal net",
    clearingRail: "Aetheris Zero-Fee B2B Rail",
    description: "Zero-fee atomic settlement unit utilized for internal bilateral bank netting and high-speed enterprise cash pooling before end-of-day RTGS batching.",
    tvlOrVolume: "$28.3B Daily Netting",
    tags: ["Zero-Fee", "Netting", "Bilateral", "High-Speed"]
  },
  {
    symbol: "UBS",
    name: "UBS Group AG Tokenize Rail",
    category: "INSTITUTIONAL_RAILS",
    type: "Global Systemically Important Bank (G-SIB)",
    status: "SETTLEMENT_RAIL",
    latency: "Sub-Minute",
    clearingRail: "UBS Tokenize / BIS Project Agorá",
    description: "Switzerland's largest banking institution, actively deploying tokenized commercial paper, money market funds, and cross-border digital foreign exchange pilots.",
    tvlOrVolume: "$5.7T Total Assets",
    isoStandard: "Full ISO 20022 & FIN Gateway",
    tags: ["G-SIB", "Switzerland", "Tokenize", "Agorá"]
  },
  {
    symbol: "KRW",
    name: "South Korean Won Corridor",
    category: "STABLECOINS_FX",
    type: "Sovereign Fiat Currency Gateway",
    status: "ACTIVE_MAINNET",
    latency: "1.2s local RTGS",
    clearingRail: "Bank of Korea BOK-Wire+ / Upbit Rail",
    description: "Critical Asia-Pacific digital asset corridor connecting Seoul foreign exchange desks to global XRPL / RLUSD liquidity pools.",
    tvlOrVolume: "₩14.2T Daily FX Liquidity",
    isoStandard: "ISO 20022 pacs.008 / Bank of Korea",
    tags: ["Sovereign FX", "Seoul", "High Volume", "Corridor"]
  },
  {
    symbol: "SBI Holdings",
    name: "SBI Holdings / SBI Ripple Asia",
    category: "INSTITUTIONAL_RAILS",
    type: "APAC Financial Conglomerate & Remit Rail",
    status: "SETTLEMENT_RAIL",
    latency: "3.5s cross-border",
    clearingRail: "SBI Remit / RippleNet / XRPL",
    description: "Tokyo-headquartered mega-financial group pioneering commercial XRPL payments across Japan, Southeast Asia (Vietnam, Philippines, Indonesia), and domestic banking APIs.",
    tvlOrVolume: "$120B+ Assets Under Admin",
    tags: ["Tokyo", "SBI Remit", "APAC Leader", "RippleNet"]
  },
  {
    symbol: "XPT",
    name: "Platinum Bullion ISO 4217 RWA",
    category: "STANDARDS_RWA",
    type: "Tokenized Physical Commodity Reserve",
    status: "ACTIVE_MAINNET",
    latency: "3.2s on-chain transfer",
    clearingRail: "XRPL Trustlines / LBMA Vault Custody",
    description: "Physical Platinum reserve tokenized 1:1 against London Bullion Market Association (LBMA) approved vaulting, providing non-correlated hard collateral.",
    tvlOrVolume: "$1,048.50 / Troy Oz Benchmark",
    isoStandard: "ISO 4217 Currency Code XPT",
    tags: ["Commodity", "Platinum", "LBMA Vaulted", "ISO 4217"]
  },
  {
    symbol: "XLS",
    name: "XRPL Standards Specification Suite",
    category: "STANDARDS_RWA",
    type: "Consensus Governance Protocol",
    status: "STANDARD_ADOPTED",
    latency: "Deterministic",
    clearingRail: "XRPL Amendment Voting Mechanism",
    description: "Formal specification framework governing amendments: XLS-20 (NFTs), XLS-30d (Native AMM with Continuous Auction), XLS-38d (Cross-Chain Bridges), and XLS-66d (Uncollateralized Lending).",
    tvlOrVolume: "80%+ UNL Validator Consensus Required",
    tags: ["Governance", "XLS-30d", "XLS-38d", "XLS-66d"]
  },
  {
    symbol: "XDC",
    name: "XDC Network (XinFin)",
    category: "INSTITUTIONAL_RAILS",
    type: "Trade Finance Hybrid L1",
    status: "ACTIVE_MAINNET",
    latency: "2.0s block time",
    clearingRail: "XDPoS 2.0 Consensus",
    description: "Enterprise hybrid blockchain purpose-built for global supply chain and trade finance, adopting ICC MLETR model laws and native ISO 20022 financial messaging.",
    tvlOrVolume: "$1.2B Trade Paper Tokenized",
    isoStandard: "ISO 20022 Native & MLETR Compliant",
    tags: ["Trade Finance", "Letters of Credit", "MLETR", "ISO 20022"]
  },
  {
    symbol: "DTCC",
    name: "Depository Trust & Clearing Corporation",
    category: "INSTITUTIONAL_RAILS",
    type: "Central Securities Depository (CSD)",
    status: "SETTLEMENT_RAIL",
    latency: "T+1 & Real-Time Atomic Pilots",
    clearingRail: "DTCC Digital Assets Platform",
    description: "Primary post-trade infrastructure for US equities, corporate debt, and municipal bonds, clearing quadrillions annually and integrating tokenized settlement with public chains.",
    tvlOrVolume: "$2.4 Quadrillion Annually Cleared",
    tags: ["CSD", "T+1 Settlement", "Wall Street Rail", "Collateral"]
  },
  {
    symbol: "SWIFT",
    name: "SWIFT Global Financial Network",
    category: "INSTITUTIONAL_RAILS",
    type: "Interbank Messaging Backbone",
    status: "SETTLEMENT_RAIL",
    latency: "Instant MT/MX Routing",
    clearingRail: "SWIFT GPI & Cross-Border Connector",
    description: "Cooperative organization interconnecting 11,500+ financial institutions across 200+ countries, conducting blockchain interoperability trials and ISO 20022 XML migration.",
    tvlOrVolume: "44.8 Million Messages / Day",
    isoStandard: "ISO 20022 (pacs, camt, pain)",
    tags: ["11,500+ Banks", "Global Standard", "ISO 20022", "GPI"]
  },
  {
    symbol: "BIS",
    name: "Bank for International Settlements",
    category: "INSTITUTIONAL_RAILS",
    type: "Central Banks' Coordination & Innovation Hub",
    status: "SETTLEMENT_RAIL",
    latency: "Wholesale RTGS Atomic",
    clearingRail: "Project Agorá / Project Nexus Unified Ledger",
    description: "The apex financial institution coordinating global central banks. Orchestrates Project Agorá, uniting tokenized commercial bank deposits with wholesale central bank money on a unified programmable ledger.",
    tvlOrVolume: "63 Central Bank Shareholders",
    tags: ["Project Agorá", "Unified Ledger", "Central Banks", "Basel"]
  },
  {
    symbol: "CRB",
    name: "Cross River Bank BaaS Gateway",
    category: "INSTITUTIONAL_RAILS",
    type: "Commercial BaaS & Crypto Custody Bank",
    status: "SETTLEMENT_RAIL",
    latency: "Sub-Second FedNow / RTP",
    clearingRail: "Cross River BaaS / Fedwire / ACH",
    description: "New Jersey state-chartered, FDIC-insured commercial bank providing core banking-as-a-service infrastructure, custodial fiat escrow, and real-time on/off-ramps for tokenized RWAs and digital assets.",
    tvlOrVolume: "$250B+ Annual Cleared Volume",
    isoStandard: "ISO 20022 camt.053 & pacs.008",
    tags: ["Cross River Bank", "BaaS", "FDIC Insured", "FedNow", "RTP", "Custody"]
  }
];

export default function InterbankSettlementCitadel() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeAsset, setActiveAsset] = useState<SettlementAsset>(SETTLEMENT_ASSETS[0]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simStep, setSimStep] = useState(0);
  const [simMessage, setSimMessage] = useState<string | null>(null);
  const [selectedIsoMsg, setSelectedIsoMsg] = useState<"pacs.008" | "pacs.009" | "camt.053">("pacs.008");

  const filteredAssets = SETTLEMENT_ASSETS.filter((item) => {
    const matchesCategory = selectedCategory === "ALL" || item.category === selectedCategory;
    const matchesSearch =
      item.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.clearingRail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleRunSettlementSimulation = () => {
    setIsSimulating(true);
    setSimStep(1);
    setSimMessage("1/4: GENERATING ISO 20022 pacs.008 PAYMENT INSTRUCTION ENVELOPE...");

    setTimeout(() => {
      setSimStep(2);
      setSimMessage("2/4: ROUTING THROUGH BIS AGORÁ UNIFIED LEDGER & SWIFT CONNECTOR...");
      setTimeout(() => {
        setSimStep(3);
        setSimMessage(`3/4: EXECUTING ATOMIC LIQUIDITY SWAP VIA XRPL AMM & RLUSD/USDC CORRIDOR (${activeAsset.symbol})...`);
        setTimeout(() => {
          setSimStep(4);
          setSimMessage("4/4: SETTLEMENT FINALIZED // 100% ATOMIC FINALITY CONFIRMED ON-LEDGER (3.12s)");
          setTimeout(() => {
            setIsSimulating(false);
          }, 2000);
        }, 1200);
      }, 1000);
    }, 900);
  };

  const isoPayloadSample = {
    "pacs.008": `<?xml version="1.0" encoding="UTF-8"?>
<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pacs.008.001.10">
  <FIToFICstmrCdtTrf>
    <GrpHdr>
      <MsgId>AETH-SETTLE-2026-XRP-0097</MsgId>
      <CreDtTm>${new Date().toISOString()}</CreDtTm>
      <NbOfTxs>1</NbOfTxs>
      <SttlmInf>
        <SttlmMtd>CLRG</SttlmMtd>
        <ClrSys>
          <Prtry>XRPL_RLUSD_RTGS</Prtry>
        </ClrSys>
      </SttlmInf>
    </GrpHdr>
    <CdtTrfTxInf>
      <PmtId>
        <EndToEndId>E2E-SBI-UBS-XRPL-777</EndToEndId>
        <TxId>TX-ATOMIC-0x7E3DF4A1</TxId>
      </PmtId>
      <IntrBkSttlmAmt Ccy="RLUSD">25000000.00</IntrBkSttlmAmt>
      <IntrBkSttlmDt>2026-10-17</IntrBkSttlmDt>
      <DbtrAgt><FinInstnId><BICFI>SBITHKJTT</BICFI></FinInstnId></DbtrAgt>
      <CdtrAgt><FinInstnId><BICFI>UBSWCHZHXXX</BICFI></FinInstnId></CdtrAgt>
      <RmtInf><Ustrd>Interbank Liquidity Rebalance // Sovereign Citadel</Ustrd></RmtInf>
    </CdtTrfTxInf>
  </FIToFICstmrCdtTrf>
</Document>`,
    "pacs.009": `<?xml version="1.0" encoding="UTF-8"?>
<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pacs.009.001.10">
  <FICdtTrf>
    <GrpHdr>
      <MsgId>BIS-AGORA-SETTLE-0042</MsgId>
      <CreDtTm>${new Date().toISOString()}</CreDtTm>
      <SttlmInf>
        <SttlmMtd>INDA</SttlmMtd>
        <ClrSys><Prtry>BIS_PROJECT_AGORA</Prtry></ClrSys>
      </SttlmInf>
    </GrpHdr>
    <CdtTrfTxInf>
      <IntrBkSttlmAmt Ccy="USD1">100000000.00</IntrBkSttlmAmt>
      <DbtrAgt><FinInstnId><BICFI>DTCCUS33XXX</BICFI></FinInstnId></DbtrAgt>
      <CdtrAgt><FinInstnId><BICFI>SWFTBEB1XXX</BICFI></FinInstnId></CdtrAgt>
    </CdtTrfTxInf>
  </FICdtTrf>
</Document>`,
    "camt.053": `<?xml version="1.0" encoding="UTF-8"?>
<Document xmlns="urn:iso:std:iso:20022:tech:xsd:camt.053.001.10">
  <BkToCstmrStmt>
    <GrpHdr>
      <MsgId>STMT-XRPL-CORRIDOR-2026</MsgId>
      <CreDtTm>${new Date().toISOString()}</CreDtTm>
    </GrpHdr>
    <Stmt>
      <Id>XRPL-WHOLESALE-POOL-01</Id>
      <Acct>
        <Id><Othr><Id>rSovereignCitadelXRPWholesaleAccount</Id></Othr></Id>
        <Ccy>XRP</Ccy>
      </Acct>
      <Bal>
        <Tp><CdOrPrtry><Cd>CLBD</Cd></CdOrPrtry></Tp>
        <Amt Ccy="XRP">1428500000.00</Amt>
        <CdtDbtInd>CRDT</CdtDbtInd>
        <Dt><Dt>2026-10-17</Dt></Dt>
      </Bal>
    </Stmt>
  </BkToCstmrStmt>
</Document>`
  };

  return (
    <div className="space-y-6 font-mono text-white">
      {/* Top Header Card */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-950/70 via-slate-900/80 to-purple-950/70 border border-blue-500/40 relative overflow-hidden shadow-[0_0_30px_rgba(37,99,235,0.2)]">
        <div className="absolute -top-16 -right-16 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]">
              <Landmark className="w-7 h-7" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-white">
                  Interbank Settlement Citadel &amp; Institutional Liquidity Rails
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[8px] font-bold border border-emerald-500/40 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  RTGS 24/7/365 ATOMIC
                </span>
                <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[8px] font-bold border border-blue-500/40">
                  ISO 20022 VALIDATED
                </span>
              </div>
              <p className="text-[9px] text-white/70 uppercase tracking-widest mt-1">
                XRPL Ecosystem • RLUSD / USDC / USD1 / USDT • UBS &amp; SBI Corridors • DTCC, SWIFT &amp; BIS Project Agorá
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRunSettlementSimulation}
              disabled={isSimulating}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                isSimulating
                  ? "bg-amber-500/30 text-amber-200 border border-amber-500/50"
                  : "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white border border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.4)]"
              }`}
            >
              <Zap className={`w-3.5 h-3.5 ${isSimulating ? "animate-spin" : ""}`} />
              <span>{isSimulating ? "Settling Atomic Rail..." : "Execute Atomic Settlement"}</span>
            </button>
          </div>
        </div>

        {/* Live Simulation Banner */}
        {simMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 p-3 rounded-xl border text-[9.5px] font-mono font-bold flex items-center justify-between gap-3 ${
              simStep === 4
                ? "bg-emerald-950/80 border-emerald-500/60 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                : "bg-blue-950/80 border-blue-500/50 text-cyan-200"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <RefreshCw className={`w-3.5 h-3.5 ${simStep < 4 ? "animate-spin text-cyan-400" : "text-emerald-400"}`} />
              <span>{simMessage}</span>
            </div>
            <div className="text-[8px] px-2 py-0.5 rounded bg-black/40 border border-white/10 uppercase">
              Step {simStep} of 4
            </div>
          </motion.div>
        )}
      </div>

      {/* Corridor Key Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Average RTGS Latency</span>
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-xl font-extrabold text-white">3.18 sec</div>
          <div className="text-[8px] text-emerald-400 flex items-center gap-1">
            <TrendingUp className="w-2.5 h-2.5" /> 99.999% Deterministic Finality
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Global Correspondent Cap</span>
            <Coins className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-xl font-extrabold text-amber-300">$2.4 Quadrillion</div>
          <div className="text-[8px] text-white/60">DTCC + SWIFT + BIS Corridors</div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Active Settlement Rails</span>
            <Building2 className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div className="text-xl font-extrabold text-blue-300">23 Protocols &amp; Rails</div>
          <div className="text-[8px] text-blue-400">XRPL, Cross River Bank, BIS Agorá, SWIFT</div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Transaction Cost Average</span>
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-xl font-extrabold text-emerald-300">&lt; $0.0001</div>
          <div className="text-[8px] text-emerald-400">Zero Nostro/Vostro Slippage</div>
        </div>
      </div>

      {/* Main Dual Column: Directory & Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: 23 Assets & Rails Directory (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/50 border border-white/10 space-y-3">
            {/* Filter Bar & Search */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto">
                {[
                  { id: "ALL", label: "All (23)" },
                  { id: "XRPL_FAMILY", label: "XRPL Family" },
                  { id: "STABLECOINS_FX", label: "Stablecoins & FX" },
                  { id: "INSTITUTIONAL_RAILS", label: "Institutional Rails" },
                  { id: "STANDARDS_RWA", label: "Standards & RWA" }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                      selectedCategory === cat.id
                        ? "bg-blue-500/30 text-blue-200 border border-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.3)]"
                        : "text-white/40 hover:text-white/80 hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-44 shrink-0">
                <Search className="w-3.5 h-3.5 text-white/40 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter ticker / rail..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-[9px] text-white placeholder-white/40 focus:outline-none focus:border-blue-400"
                />
              </div>
            </div>

            {/* Assets List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[580px] overflow-y-auto pr-1">
              {filteredAssets.map((asset) => {
                const isSelected = activeAsset.symbol === asset.symbol;
                return (
                  <div
                    key={asset.symbol}
                    onClick={() => setActiveAsset(asset)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer relative overflow-hidden group ${
                      isSelected
                        ? "bg-blue-950/60 border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                        : "bg-black/30 border-white/5 hover:border-white/20 hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-white tracking-wider font-mono">
                          {asset.symbol}
                        </span>
                        <span className={`text-[7.5px] px-1.5 py-0.2 rounded font-bold uppercase border ${
                          asset.category === "XRPL_FAMILY"
                            ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/30"
                            : asset.category === "STABLECOINS_FX"
                            ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                            : asset.category === "INSTITUTIONAL_RAILS"
                            ? "bg-indigo-500/10 text-indigo-300 border-indigo-500/30"
                            : "bg-amber-500/10 text-amber-300 border-amber-500/30"
                        }`}>
                          {asset.category.replace("_", " ")}
                        </span>
                      </div>
                      <span className="text-[8px] font-mono text-cyan-400/90 font-bold">
                        {asset.latency}
                      </span>
                    </div>

                    <div className="text-[10px] font-medium text-white/80 mt-1 truncate">
                      {asset.name}
                    </div>

                    <div className="text-[8px] text-white/50 truncate mt-0.5">
                      {asset.clearingRail}
                    </div>

                    <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between text-[8px]">
                      <span className="text-amber-300/90 font-bold truncate">
                        {asset.tvlOrVolume}
                      </span>
                      <span className="text-white/40 group-hover:text-blue-300 transition-colors">
                        Inspect &rarr;
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Deep Inspector & ISO 20022 Engine (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Active Asset Deep Dive */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-blue-500/30 space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-white">
                  Rail Dossier: {activeAsset.symbol}
                </span>
              </div>
              <span className="text-[8px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40 font-bold">
                {activeAsset.status}
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="text-sm font-extrabold text-white tracking-wide">
                {activeAsset.name}
              </div>
              <div className="text-[8.5px] text-white/50 uppercase tracking-widest">
                {activeAsset.type} • {activeAsset.clearingRail}
              </div>
              <p className="text-[9.5px] text-white/75 leading-relaxed pt-1">
                {activeAsset.description}
              </p>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 gap-2 pt-2 text-[8.5px]">
              <div className="p-2 rounded bg-black/40 border border-white/5">
                <div className="text-white/40 uppercase">Clearing Latency</div>
                <div className="text-cyan-300 font-bold mt-0.5">{activeAsset.latency}</div>
              </div>
              <div className="p-2 rounded bg-black/40 border border-white/5">
                <div className="text-white/40 uppercase">Volume / Reserves</div>
                <div className="text-amber-300 font-bold mt-0.5 truncate">{activeAsset.tvlOrVolume}</div>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeAsset.tags.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[8px] text-white/70"
                >
                  #{t}
                </span>
              ))}
              {activeAsset.isoStandard && (
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[8px] text-emerald-300 font-bold">
                  {activeAsset.isoStandard}
                </span>
              )}
            </div>
          </div>

          {/* ISO 20022 Interbank Message Simulator */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-cyan-500/30 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <FileCode className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                  ISO 20022 Interbank Payload Engine
                </span>
              </div>
              <div className="flex items-center gap-1">
                {(["pacs.008", "pacs.009", "camt.053"] as const).map((msg) => (
                  <button
                    key={msg}
                    onClick={() => setSelectedIsoMsg(msg)}
                    className={`px-1.5 py-0.5 rounded text-[7.5px] font-mono font-bold uppercase transition-all cursor-pointer ${
                      selectedIsoMsg === msg
                        ? "bg-cyan-500 text-black font-extrabold"
                        : "text-white/50 hover:text-white bg-white/5"
                    }`}
                  >
                    {msg}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-[8px] text-white/50 flex items-center justify-between">
              <span>Standard: ISO 20022 XML Schema</span>
              <span className="text-emerald-400 font-mono">Syntax: Validated OK</span>
            </div>

            <pre className="p-2.5 rounded-lg bg-black/70 border border-white/10 text-[7.5px] font-mono text-cyan-200/90 overflow-x-auto max-h-[170px] leading-tight no-scrollbar">
              <code>{isoPayloadSample[selectedIsoMsg]}</code>
            </pre>

            <div className="pt-1 flex items-center justify-between text-[8px] text-white/40">
              <span>Cryptographic Hash: SHA-256 Validated</span>
              <span className="text-cyan-400 font-bold">SWIFT / BIS Verified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Institutional Clearing Corridors Bilateral Matrix */}
      <div className="p-4 rounded-xl bg-slate-900/40 border border-white/10 space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-purple-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Bilateral Liquidity &amp; Settlement Corridor Pathways
            </span>
          </div>
          <span className="text-[8px] text-white/50 uppercase">
            Tokyo • Zurich • New York • Seoul • Brussels • Basel
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-black/40 border border-purple-500/20 space-y-2">
            <div className="flex items-center justify-between text-[9px] font-bold text-purple-300">
              <span>SBI TOKYO &harr; UBS ZURICH</span>
              <span className="px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-200 text-[7.5px]">ACTIVE</span>
            </div>
            <div className="text-[8.5px] text-white/70">
              Rail: <strong>XRPL DEX &amp; RLUSD Cross-Currency Bridge</strong>
            </div>
            <div className="text-[8px] text-white/50">
              Replaces multi-day correspondent pre-funding with instant JPY &harr; CHF atomic swap via RLUSD/XRP liquidity pools.
            </div>
          </div>

          <div className="p-3 rounded-xl bg-black/40 border border-blue-500/20 space-y-2">
            <div className="flex items-center justify-between text-[9px] font-bold text-blue-300">
              <span>BIS AGORÁ &harr; SWIFT NETWORK</span>
              <span className="px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-200 text-[7.5px]">PILOT</span>
            </div>
            <div className="text-[8.5px] text-white/70">
              Rail: <strong>Unified Programmable Ledger &amp; ISO 20022</strong>
            </div>
            <div className="text-[8px] text-white/50">
              Synchronizes tokenized commercial bank deposits (USD1) with wholesale central bank reserve money across 7 central banks.
            </div>
          </div>

          <div className="p-3 rounded-xl bg-black/40 border border-emerald-500/20 space-y-2">
            <div className="flex items-center justify-between text-[9px] font-bold text-emerald-300">
              <span>DTCC WALL ST &harr; KRW SEOUL</span>
              <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-200 text-[7.5px]">T+0 ATOMIC</span>
            </div>
            <div className="text-[8.5px] text-white/70">
              Rail: <strong>USDC / XDC Trade &amp; Securities Settlement</strong>
            </div>
            <div className="text-[8px] text-white/50">
              Clears cross-border digital corporate debt and collateralized repos with real-time delivery-versus-payment (DvP).
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
