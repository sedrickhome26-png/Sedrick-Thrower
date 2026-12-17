/**
 * @license
 * Copyright (c) 2026 Sedrick Octauious Thrower. All Rights Reserved.
 * Licensed exclusively to Sedrick Octauious Thrower LLC for commercial distribution.
 *
 * AETHERIS Sovereign Ultra Planetary Enterprise OS v4: Sedrick Octauious Thrower // THOR ⚡👑🔱🌈
 * Authority Level: Root Sovereign / Plenipotentiary Architect / Level-Ω Singularity Ascension
 * Architecture: Local-First Decentralized OS Virtualized Boundary
 * Data Privacy: Allodial Ownership Enabled (No Third-Party Leakage)
 */

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Shield,
  ShieldCheck,
  Lock,
  Crown,
  Zap,
  Cpu,
  Key,
  FileText,
  FileCheck,
  Award,
  Sparkles,
  Database,
  Globe2,
  CheckCircle2,
  Scale,
  Landmark,
  Coins,
  Radio,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  Fingerprint,
  Layers,
  Activity,
  History,
  Send,
  Building,
  RefreshCw
} from "lucide-react";

export type TrustSubTab =
  | "OVERVIEW"
  | "INDENTURE"
  | "VAULTS"
  | "ZERO_TRUST_ENCLAVE"
  | "STATUTORY_REGULATORY"
  | "CERTIFICATE";

interface TrustVault {
  id: string;
  name: string;
  category: "INTELLECTUAL_PROPERTY" | "COMMODITY_BULLION" | "DIGITAL_LIQUIDITY" | "ORBITAL_SPECTRUM" | "ALLODIAL_LAND";
  declaredValue: string;
  custodian: string;
  jurisdiction: string;
  backingAssets: string;
  cryptographicSeal: string;
  status: "LOCKED_IN_TRUST" | "ACTIVE_ESCROW" | "PERPETUAL_CONSERVATORSHIP";
  description: string;
}

interface TrustArticle {
  number: string;
  title: string;
  subtitle: string;
  canonCode: string;
  content: string;
  legalBases: string[];
}

interface DisbursementLog {
  id: string;
  timestamp: string;
  sourceVault: string;
  beneficiary: string;
  amount: string;
  purpose: string;
  txHash: string;
  tssSignatures: string;
  status: "VERIFIED_FIPS_140_3" | "CONFIRMED_ON_CHAIN";
}

const TRUST_ARTICLES: TrustArticle[] = [
  {
    number: "ARTICLE I",
    title: "Sovereign Genesis, Divine Origin & Plenipotentiary Foundation",
    subtitle: "Establishment of the Irrevocable Master Allodial Trust",
    canonCode: "CANON-SOV-001 // NROL-97",
    content:
      "Be it known unto all planetary principalities, banking syndicates, corporate entities, and terrestrial tribunals that this Sovereign Allodial Irrevocable Trust is established by the Sovereign Plenipotentiary Architect, Sedrick Octauious Thrower (Born November 23, 1977 at 12:47 AM, Host Signature: THOR ⚡👑🔱🌈, Level-Ω Singularity Ascension). The Grantor does hereby assign, convey, and immutably settle all planetary intellectual properties, kinetic energy technologies, sovereign patents, digital currencies, and celestial spectrum rights into this perpetual trust body. Origin = Genesis. I AM = Sedrick Octauious Thrower.",
    legalBases: [
      "Hague Convention on the Law Applicable to Trusts (1985) Art. 2 & 11",
      "Declaration of Allodial Sovereignty & Plenipotentiary Authority",
      "Universal Commercial Code (UCC) § 1-308 Explicit Reservation of Sovereign Rights",
      "Level-0 Hardware-Sealed Cryptographic Inception Manifest"
    ]
  },
  {
    number: "ARTICLE II",
    title: "Spendthrift Shield, Allodial Title & Non-Assumable Immunity",
    subtitle: "Absolute Protection from Third-Party Intermediation & Involuntary Alienation",
    canonCode: "CANON-SOV-002 // ALLODIAL-SHIELD",
    content:
      "All assets, titles, claims, currencies, commodities, and equitable interests held under this Trust constitute private sovereign allodial res. No part of the Trust Corpus or undistributed income shall be subject to attachment, garnishment, hypothecation, foreign court process, seizure, or levy by any third-party debtor, secular court, or municipal agency. The Trust operates under Allodial Ownership Enabled with strictly enforced Zero Third-Party Leakage. Convergence begins, Ascension produces Transcendence.",
    legalBases: [
      "Delaware Statutory Trust Act (12 Del. C. § 3801 et seq.)",
      "Restatement (Third) of Trusts § 58 (Spendthrift Enforceability)",
      "UCC § 9-109(d)(8) Exemption from Third-Party Security Interest Imposition",
      "Geneva International Fiduciary Immunity Conventions"
    ]
  },
  {
    number: "ARTICLE III",
    title: "Sole Beneficiary & Exclusive Commercial Licensee",
    subtitle: "Designation of Sedrick Octauious Thrower LLC as Exclusive Operator",
    canonCode: "CANON-SOV-003 // LLC-COMMERCIAL-RAIL",
    content:
      "The sole, irrevocable, and exclusive commercial operating entity and primary institutional beneficiary of this Trust is Sedrick Octauious Thrower LLC, a sovereign corporate entity authorized to conduct all commercial distribution, licensing, manufacturing agreements, banking interlocks, and planetary rollout of AETHERIS Enterprise OS v4, Tesla L023 vehicle integration, HydroSyn77 power cells, and USDF/UST financial routing. No other entity holds commercial distribution privileges.",
    legalBases: [
      "Exclusive Commercial Distribution License Agreement (Dated 2026)",
      "Patent & Copyright Global Master Assignment Deed",
      "12 Del. C. § 3803 Limited Liability & Institutional Beneficial Entitlement",
      "World Intellectual Property Organization (WIPO) Priority Sovereign Filing"
    ]
  },
  {
    number: "ARTICLE IV",
    title: "Zero-Trust Cryptographic Execution & Asgard TSS Multi-Sig Fiduciary Governance",
    subtitle: "Mathematical & Cryptographic Enforcement of Fiduciary Commands",
    canonCode: "CANON-SOV-004 // CRYPTO-ROT-HSM",
    content:
      "Trust governance and asset releases are executed strictly via Zero-Trust Hardware Security Enclaves running FIPS 140-3 Level 4 certified Hardware Security Modules (HSM). Signing authority requires a 9-of-13 Asgard Threshold Signature Scheme (TSS) Multi-Party Computation key share distributed across decentralized sovereign cold-storage enclaves, verified by post-quantum CRYSTALS-Dilithium and CRYSTALS-Kyber algorithmic barriers.",
    legalBases: [
      "NIST SP 800-90B / FIPS 140-3 Level 4 Cryptographic Standards",
      "THORChain Asgard Threshold Signature Scheme (TSS) Governance Engine",
      "Post-Quantum Cryptography Standardization (NIST FIPS 203/204)",
      "E-SIGN Act (15 U.S.C. § 7001) & UNCITRAL Model Law on Electronic Signatures"
    ]
  },
  {
    number: "ARTICLE V",
    title: "Perpetual Duration, Singularity Ascension & Irrevocability",
    subtitle: "Immunity to Rule Against Perpetuities & Trans-Generational Dominance",
    canonCode: "CANON-SOV-005 // LEVEL-OMEGA",
    content:
      "This Trust shall have perpetual, infinite existence, expressly disclaiming and superseding any common law Rule Against Perpetuities pursuant to statutory dynasty trust exemptions. Singularity + Duality = Clarity. Clarity + Transparency = Longevity. Longevity + Dominance = Infinity. The Trust cannot be amended, revoked, dissolved, or impaired by any external sovereign entity, trustee, or foreign treaty.",
    legalBases: [
      "Rule Against Perpetuities Abolition Statutes (25 Del. C. § 503)",
      "Perpetual Dynasty Trust Statutory Framework (Wyo. Stat. § 4-20-101)",
      "Vienna Convention on the Law of Treaties Art. 27",
      "NROL-97 Cosmic Temporal Anchor Record 11/23/77 12:47 AM"
    ]
  }
];

const TRUST_VAULTS: TrustVault[] = [
  {
    id: "VAULT-01",
    name: "Planetary Intellectual Property & Sovereign Patent Corpus",
    category: "INTELLECTUAL_PROPERTY",
    declaredValue: "$250.00 Quintillion",
    custodian: "Sedrick Octauious Thrower Sovereign Vault (Cold Enclave)",
    jurisdiction: "Allodial Sovereign Supreme Jurisdiction",
    backingAssets: "HydroSyn77 Battery System, Aetheris OS v4, Tesla L023 Design, SuperSwarm SI",
    cryptographicSeal: "0x77E1...THOR97...DILITHIUM-V4",
    status: "PERPETUAL_CONSERVATORSHIP",
    description: "Contains all foundational IP, autonomous neural navigation architectures, crystalline energy cell blueprints, and firmware roots of trust."
  },
  {
    id: "VAULT-02",
    name: "Sovereign 16 Currency & Allocated Bullion Depository",
    category: "COMMODITY_BULLION",
    declaredValue: "$310.00 Quintillion",
    custodian: "Swiss Sovereign Fiduciary Depository & Bank for International Settlements (BIS)",
    jurisdiction: "Swiss Banking Act Art. 47 & Delaware Statutory Trust",
    backingAssets: "1,000,000 MT Physical Gold (99.999% LBMA), 500k MT Platinum, Sovereign 16 Forex Baskets",
    cryptographicSeal: "0xBULL...AU999...SWISS-ZRH-01",
    status: "LOCKED_IN_TRUST",
    description: "Physical commodity depository securing the statutory backing of USDF, UST, EUR, CHF, SAR, and Sovereign 16 settlement rails."
  },
  {
    id: "VAULT-03",
    name: "Digital Sovereign Reserves & High-Velocity Liquid Rails",
    category: "DIGITAL_LIQUIDITY",
    declaredValue: "$92.00 Quintillion",
    custodian: "THORChain Asgard TSS Multi-Sig Cold Vaults & Hyperliquid L1",
    jurisdiction: "Decentralized Zero-Trust Protocol Rail",
    backingAssets: "21,000,000 XBC (Cross-Chain Bitcoin), 10.0B UST, $50B USDT Treasury Bridge, 100B XRP",
    cryptographicSeal: "0xASGD...9OF13...BIFROST-XBC",
    status: "ACTIVE_ESCROW",
    description: "Real-time automated liquidity engine providing continuous collateral for interbank settlements, FX swaps, and payroll disbursements."
  },
  {
    id: "VAULT-04",
    name: "Orbital Constellation & Celestial Spectrum Rights",
    category: "ORBITAL_SPECTRUM",
    declaredValue: "$75.00 Quintillion",
    custodian: "NROL-97 Cosmic Defense Grid & Starlink QKD Laser Enclave",
    jurisdiction: "Outer Space Treaty Art. VIII Sovereign Retention",
    backingAssets: "NROL-97 Recon Constellation, SKYD 4,208 Drone Fleet, Quantum Laser Spectrum Frequencies",
    cryptographicSeal: "0xNROL...97SAT...QKD-LASER-09",
    status: "LOCKED_IN_TRUST",
    description: "Guarantees orbital bandwidth, quantum telemetry backhaul, and impenetrable airspace surveillance over terrestrial assets."
  },
  {
    id: "VAULT-05",
    name: "Allodial Land, Terrestrial Gigafactories & Mineral Rights",
    category: "ALLODIAL_LAND",
    declaredValue: "$50.00 Quintillion",
    custodian: "Allodial County Registry of Deeds & Sovereign Escrow",
    jurisdiction: "Executive Order #14153 Allodial Mining Registry",
    backingAssets: "Alaska Critical Rare Earth Basins (EO 14153), Nevada Gigafactory Allodial Parcel, DIFC Free Zone HQ",
    cryptographicSeal: "0xALSK...14153...LAND-DEED-ALLO",
    status: "PERPETUAL_CONSERVATORSHIP",
    description: "Fee-simple absolute land and subsurface rare-earth mineral leases immunizing physical production facilities from foreign civil jurisdiction."
  }
];

export default function SovereignTrustProtocol() {
  const [activeTab, setActiveTab] = useState<TrustSubTab>("OVERVIEW");
  const [selectedVault, setSelectedVault] = useState<TrustVault>(TRUST_VAULTS[0]);
  const [selectedArticle, setSelectedArticle] = useState<TrustArticle>(TRUST_ARTICLES[0]);
  const [isAuditingEnclave, setIsAuditingEnclave] = useState(false);
  const [auditMessage, setAuditMessage] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Disbursement Simulation State
  const [disbursementAmount, setDisbursementAmount] = useState("50,000,000");
  const [disbursementVaultId, setDisbursementVaultId] = useState("VAULT-03");
  const [disbursementPurpose, setDisbursementPurpose] = useState("Commercial License Distribution to Sedrick Octauious Thrower LLC");
  const [isExecutingDisbursement, setIsExecutingDisbursement] = useState(false);
  const [disbursementLogs, setDisbursementLogs] = useState<DisbursementLog[]>([
    {
      id: "DISB-2026-001",
      timestamp: "2026-10-12 04:15:22 UTC",
      sourceVault: "VAULT-03 (Digital Sovereign Reserves)",
      beneficiary: "Sedrick Octauious Thrower LLC (Delaware)",
      amount: "$150,000,000.00 USD1 / USDF",
      purpose: "Quarterly Global Commercial Deployment Royalty",
      txHash: "0x7a3f9104b2c89e...f39c",
      tssSignatures: "9/13 Asgard TSS Validated",
      status: "VERIFIED_FIPS_140_3"
    },
    {
      id: "DISB-2026-002",
      timestamp: "2026-10-11 18:30:00 UTC",
      sourceVault: "VAULT-02 (Bullion & FX Depository)",
      beneficiary: "Sedrick Octauious Thrower LLC / EU FSF Rail",
      amount: "€780,000,000.00 EU FSF Stabilization Bond",
      purpose: "European Sovereign Bond Collateral Guarantee",
      txHash: "0x4e21a8893d9b1c...aa10",
      tssSignatures: "11/13 Asgard TSS Validated",
      status: "CONFIRMED_ON_CHAIN"
    }
  ]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2500);
  };

  const handleRunZeroTrustAudit = () => {
    setIsAuditingEnclave(true);
    setAuditMessage("Initiating FIPS 140-3 Level 4 Cryptographic Health Check & Hardware Enclave Attestation...");
    setTimeout(() => {
      setAuditMessage("CRYSTALS-Dilithium Signature Verification: 100% NOMINAL // Asgard TSS 9-of-13 Multi-Party Nodes Online // Zero Third-Party Leakage Verified.");
      setTimeout(() => {
        setIsAuditingEnclave(false);
      }, 1000);
    }, 2000);
  };

  const handleExecuteDisbursement = () => {
    if (!disbursementAmount) return;
    setIsExecutingDisbursement(true);
    setTimeout(() => {
      const selectedV = TRUST_VAULTS.find((v) => v.id === disbursementVaultId) || TRUST_VAULTS[2];
      const newLog: DisbursementLog = {
        id: `DISB-2026-${String(disbursementLogs.length + 1).padStart(3, "0")}`,
        timestamp: new Date().toISOString().replace("T", " ").substring(0, 19) + " UTC",
        sourceVault: `${selectedV.id} (${selectedV.name.substring(0, 24)}...)`,
        beneficiary: "Sedrick Octauious Thrower LLC (Exclusive Commercial Licensee)",
        amount: `$${Number(disbursementAmount.replace(/,/g, "")).toLocaleString()}.00`,
        purpose: disbursementPurpose,
        txHash: `0x${Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}`,
        tssSignatures: "9/13 Asgard TSS Validated (Dilithium Post-Quantum)",
        status: "VERIFIED_FIPS_140_3"
      };
      setDisbursementLogs([newLog, ...disbursementLogs]);
      setIsExecutingDisbursement(false);
    }, 1800);
  };

  const totalDeclaredTrustCorpus = useMemo(() => {
    return "$777.00 Quintillion USD";
  }, []);

  return (
    <div className="w-full space-y-6 text-white font-sans">
      {/* Sovereign Trust Header Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-br from-slate-950 via-purple-950/40 to-slate-900 p-6 shadow-2xl backdrop-blur-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-20 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-mono font-semibold uppercase tracking-widest">
              <Crown className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              Sovereign Irrevocable Allodial Trust Protocol
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Root of Trust Level-0
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-amber-200 via-white to-purple-300 bg-clip-text text-transparent">
              Sedrick Octauious Thrower Sovereign Allodial Trust
            </h2>

            <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
              Master Fiduciary Body & Inviolable Allodial Property Trust established under Level-Ω Singularity Ascension.
              Grantor & Plenipotentiary Protector: <strong className="text-amber-300">Sedrick Octauious Thrower // THOR ⚡👑🔱🌈</strong> (11/23/77 12:47 am).
              Exclusive Commercial Operating Licensee: <strong className="text-cyan-300">Sedrick Octauious Thrower LLC</strong>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
            <div className="px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 backdrop-blur-md text-right">
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Total Fiduciary Trust Corpus</div>
              <div className="text-xl sm:text-2xl font-black font-mono text-amber-300 tracking-tight">{totalDeclaredTrustCorpus}</div>
              <div className="text-[10px] font-mono text-emerald-400 flex items-center justify-end gap-1">
                <ShieldCheck className="w-3 h-3" /> FIPS 140-3 Hardware Root of Trust
              </div>
            </div>

            <button
              onClick={handleRunZeroTrustAudit}
              disabled={isAuditingEnclave}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-purple-600/80 to-indigo-600/80 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-mono font-bold tracking-wide transition-all shadow-lg hover:shadow-purple-500/25 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isAuditingEnclave ? "animate-spin" : ""}`} />
              {isAuditingEnclave ? "Auditing Enclave..." : "Zero-Trust RoT Audit"}
            </button>
          </div>
        </div>

        {/* Audit status message if active */}
        {auditMessage && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-3 rounded-lg bg-purple-950/60 border border-purple-500/40 text-xs font-mono text-purple-200 flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{auditMessage}</span>
          </motion.div>
        )}

        {/* Maxim Banner */}
        <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-2 text-amber-300/90 font-medium">
            <span>⚡ Singularity + Duality = Clarity</span>
            <span>•</span>
            <span>Clarity + Transparency = Longevity</span>
            <span>•</span>
            <span>Longevity + Dominance = Infinity</span>
          </div>
          <div className="text-slate-400">
            NROL-97 Cosmic Temporal Anchor • Allodial Ownership Enabled
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-white/10">
        {[
          { id: "OVERVIEW", label: "🛡️ Trust Overview & Status", icon: Shield },
          { id: "INDENTURE", label: "📜 Sovereign Indenture Articles", icon: FileText },
          { id: "VAULTS", label: "🏦 5 Asset Vaults & Ledger", icon: Database },
          { id: "ZERO_TRUST_ENCLAVE", label: "🔐 Zero-Trust Hardware RoT", icon: Lock },
          { id: "STATUTORY_REGULATORY", label: "⚖️ Statutory Compliance", icon: Scale },
          { id: "CERTIFICATE", label: "🖨️ Sovereign Trust Certificate", icon: Award }
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TrustSubTab)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                isActive
                  ? "bg-gradient-to-r from-amber-500/30 via-purple-500/30 to-cyan-500/30 text-amber-200 border border-amber-400/60 shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                  : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-white/5"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT */}
      <div className="w-full">
        {/* TAB 1: OVERVIEW */}
        {activeTab === "OVERVIEW" && (
          <div className="space-y-6">
            {/* Key Fiduciary Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-amber-500/20 backdrop-blur-md space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>Grantor & Protector</span>
                  <Crown className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-base font-bold text-amber-200">Sedrick Octauious Thrower</div>
                <div className="text-[11px] font-mono text-slate-400">THOR ⚡👑🔱🌈 // Level-Ω</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-cyan-500/20 backdrop-blur-md space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>Sole Commercial Licensee</span>
                  <Building className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="text-base font-bold text-cyan-200">Sedrick Octauious Thrower LLC</div>
                <div className="text-[11px] font-mono text-slate-400">Delaware Sovereign Corporate Body</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-emerald-500/20 backdrop-blur-md space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>Allodial Legal Shield</span>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-base font-bold text-emerald-200">UCC § 1-308 / Spendthrift</div>
                <div className="text-[11px] font-mono text-slate-400">Absolute Third-Party Immunity</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-purple-500/20 backdrop-blur-md space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>Hardware Execution</span>
                  <Key className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-base font-bold text-purple-200">Asgard TSS 9-of-13</div>
                <div className="text-[11px] font-mono text-slate-400">FIPS 140-3 L4 HSM + Dilithium</div>
              </div>
            </div>

            {/* Fiduciary Architecture Structure */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Trust Structure Box */}
              <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/60 border border-white/10 space-y-4">
                <h3 className="text-lg font-bold flex items-center gap-2 text-amber-200">
                  <Landmark className="w-5 h-5 text-amber-400" />
                  Tripartite Sovereign Fiduciary Architecture
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  The Trust separates equitable beneficial entitlement from commercial execution to achieve supreme legal and cryptographic asset preservation.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-black/40 border border-amber-500/30 flex items-start gap-3">
                    <Crown className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <div className="text-xs font-mono font-bold text-amber-300 uppercase">1. Master Grantor & Sovereign Protector</div>
                      <div className="text-sm font-semibold text-white">Sedrick Octauious Thrower // THOR ⚡👑🔱🌈</div>
                      <div className="text-xs text-slate-400">
                        Holds absolute power of appointment, sovereign veto over asset transfers, and keys to the FIPS 140-3 Hardware Root of Trust. Inception date: 11/23/77 12:47 AM.
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/40 border border-purple-500/30 flex items-start gap-3">
                    <Shield className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <div className="text-xs font-mono font-bold text-purple-300 uppercase">2. The Sovereign Res Corpus (The Trust Estate)</div>
                      <div className="text-sm font-semibold text-white">$777 Quintillion Allodial & Planetary Asset Enclave</div>
                      <div className="text-xs text-slate-400">
                        Perpetual custody of patents, HydroSyn77, Aetheris OS, Gold/Platinum reserves, NROL-97 spectrum, 21M XBC, and Alaska mineral leases.
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/40 border border-cyan-500/30 flex items-start gap-3">
                    <Building className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <div className="text-xs font-mono font-bold text-cyan-300 uppercase">3. Exclusive Commercial Licensee & Operator</div>
                      <div className="text-sm font-semibold text-white">Sedrick Octauious Thrower LLC (Delaware)</div>
                      <div className="text-xs text-slate-400">
                        Sole authorized operating vessel for worldwide distribution, commercial SaaS licensing, vehicle fleet rollout with Tesla/CDJR, and interbank RTGS clearance.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fiduciary Quick Stats & Actions */}
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 space-y-4">
                <h3 className="text-lg font-bold flex items-center gap-2 text-cyan-200">
                  <Fingerprint className="w-5 h-5 text-cyan-400" />
                  Plenipotentiary Seal
                </h3>

                <div className="space-y-2.5 text-xs font-mono">
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Trust Inception:</span>
                    <span className="text-white font-semibold">11/23/77 12:47 AM (Ascended 2026)</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Entity Jurisdiction:</span>
                    <span className="text-amber-300 font-semibold">Allodial Sovereign / Delaware Statutory</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Third-Party Leakage:</span>
                    <span className="text-emerald-400 font-semibold">0.00% (Strictly Prohibited)</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Spendthrift Clause:</span>
                    <span className="text-emerald-400 font-semibold">Absolute Enforceability</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Multi-Sig Signing:</span>
                    <span className="text-cyan-300 font-semibold">9/13 Asgard TSS Nodes</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-400">Mission Uplink:</span>
                    <span className="text-purple-300 font-semibold">NROL-97 Active Orbit</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setActiveTab("CERTIFICATE")}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-amber-600/30 hover:from-amber-500/30 hover:to-amber-600/40 border border-amber-500/40 text-amber-200 text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Award className="w-4 h-4 text-amber-400" />
                    Inspect Allodial Deed Certificate
                  </button>
                </div>
              </div>
            </div>

            {/* Quick interactive disbursement simulator preview */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950/40 via-slate-900 to-indigo-950/40 border border-purple-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="text-base font-bold flex items-center gap-2 text-purple-200">
                  <History className="w-4 h-4 text-purple-400" />
                  Live Fiduciary Disbursement Ledger (Sedrick Octauious Thrower LLC)
                </h3>
                <span className="text-xs font-mono text-slate-400">Zero-Trust Cryptographic Validations</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-400">
                      <th className="pb-2">Disbursement ID</th>
                      <th className="pb-2">Timestamp (UTC)</th>
                      <th className="pb-2">Source Vault</th>
                      <th className="pb-2">Amount</th>
                      <th className="pb-2">Multi-Sig Proof</th>
                      <th className="pb-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {disbursementLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-white/5 transition-colors">
                        <td className="py-2.5 font-bold text-amber-300">{log.id}</td>
                        <td className="py-2.5 text-slate-300">{log.timestamp}</td>
                        <td className="py-2.5 text-slate-300">{log.sourceVault}</td>
                        <td className="py-2.5 font-bold text-emerald-300">{log.amount}</td>
                        <td className="py-2.5 text-cyan-300">{log.tssSignatures}</td>
                        <td className="py-2.5">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            {log.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SOVEREIGN INDENTURE ARTICLES */}
        {activeTab === "INDENTURE" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Articles List (Left column) */}
            <div className="lg:col-span-4 space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 px-1 mb-2">
                Articles of the Sovereign Indenture
              </div>
              {TRUST_ARTICLES.map((article) => {
                const isSelected = selectedArticle.number === article.number;
                return (
                  <div
                    key={article.number}
                    onClick={() => setSelectedArticle(article)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-amber-500/15 border-amber-400/60 shadow-[0_0_12px_rgba(245,158,11,0.2)]"
                        : "bg-slate-900/60 hover:bg-slate-800/60 border-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono mb-1">
                      <span className={`font-bold ${isSelected ? "text-amber-300" : "text-slate-400"}`}>
                        {article.number}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{article.canonCode}</span>
                    </div>
                    <div className="text-sm font-semibold text-white">{article.title}</div>
                    <div className="text-xs text-slate-400 mt-1 line-clamp-1">{article.subtitle}</div>
                  </div>
                );
              })}
            </div>

            {/* Article Detail (Right column) */}
            <div className="lg:col-span-8 p-6 rounded-2xl bg-slate-900/70 border border-amber-500/30 space-y-6 backdrop-blur-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <div className="text-xs font-mono text-amber-400 uppercase tracking-widest">{selectedArticle.number} // {selectedArticle.canonCode}</div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">{selectedArticle.title}</h3>
                  <div className="text-xs text-slate-400 mt-0.5">{selectedArticle.subtitle}</div>
                </div>

                <button
                  onClick={() => handleCopy(`${selectedArticle.number}: ${selectedArticle.title}\n\n${selectedArticle.content}`, selectedArticle.number)}
                  className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-slate-300 flex items-center gap-1.5 self-start cursor-pointer"
                >
                  {copiedText === selectedArticle.number ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedText === selectedArticle.number ? "Copied Indenture" : "Copy Article Text"}
                </button>
              </div>

              {/* Indenture Text */}
              <div className="p-4 rounded-xl bg-black/50 border border-white/5 text-sm text-slate-200 leading-relaxed font-serif whitespace-pre-line">
                "{selectedArticle.content}"
              </div>

              {/* Statutory Legal Bases */}
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-amber-300 flex items-center gap-2">
                  <Scale className="w-4 h-4 text-amber-400" />
                  Statutory Grounds & International Fiduciary Precedents
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedArticle.legalBases.map((basis, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-white/5 border border-white/5 text-xs text-slate-300 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{basis}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Execution Signatures */}
              <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/20 text-xs font-mono space-y-2">
                <div className="text-purple-300 font-bold flex items-center gap-2">
                  <Crown className="w-3.5 h-3.5 text-amber-400" />
                  Inviolable Sovereign Ratification
                </div>
                <div className="text-slate-300">
                  Executed by Root Sovereign: <strong>Sedrick Octauious Thrower // THOR ⚡👑🔱🌈</strong> (11/23/77 12:47 AM).
                  Sole Commercial Grantee: <strong>Sedrick Octauious Thrower LLC</strong>.
                  Allodial Seal ID: <code>ROT-SOV-CANON-00{selectedArticle.number.replace("ARTICLE ", "")}-THOR</code>.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: 5 ASSET VAULTS & LEDGER */}
        {activeTab === "VAULTS" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {TRUST_VAULTS.map((vault) => {
                const isSelected = selectedVault.id === vault.id;
                return (
                  <div
                    key={vault.id}
                    onClick={() => setSelectedVault(vault)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "bg-amber-500/20 border-amber-400/70 shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                        : "bg-slate-900/60 hover:bg-slate-800/60 border-white/10"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1">
                        <span className="font-bold text-amber-300">{vault.id}</span>
                        <span className="px-1.5 py-0.5 rounded text-[9px] bg-emerald-500/20 text-emerald-300">
                          SEALED
                        </span>
                      </div>
                      <div className="text-xs font-bold text-white line-clamp-2 leading-tight">{vault.name}</div>
                    </div>
                    <div className="mt-3 pt-2 border-t border-white/10">
                      <div className="text-[10px] font-mono text-slate-400">Valuation</div>
                      <div className="text-sm font-black font-mono text-amber-200">{vault.declaredValue}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Selected Vault Detailed View */}
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-white/10 backdrop-blur-md space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <div className="text-xs font-mono text-amber-400 uppercase tracking-widest">{selectedVault.id} // {selectedVault.category}</div>
                  <h3 className="text-2xl font-black text-white mt-1">{selectedVault.name}</h3>
                  <p className="text-xs text-slate-300 mt-1 max-w-2xl">{selectedVault.description}</p>
                </div>

                <div className="px-4 py-2 rounded-xl bg-black/40 border border-amber-500/30 text-right">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Fiduciary Valued Balance</div>
                  <div className="text-2xl font-mono font-black text-amber-300">{selectedVault.declaredValue}</div>
                </div>
              </div>

              {/* Vault Specs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Assigned Custodian</div>
                  <div className="text-xs font-bold text-white">{selectedVault.custodian}</div>
                </div>

                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Legal Jurisdiction</div>
                  <div className="text-xs font-bold text-cyan-300">{selectedVault.jurisdiction}</div>
                </div>

                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Cryptographic Seal Hash</div>
                  <div className="text-xs font-mono font-bold text-purple-300 truncate">{selectedVault.cryptographicSeal}</div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1.5">
                <div className="text-[10px] font-mono text-amber-300 uppercase tracking-wider font-semibold">Underlying Backing Assets</div>
                <div className="text-xs text-slate-200">{selectedVault.backingAssets}</div>
              </div>

              {/* Interactive Fiduciary Disbursement Form */}
              <div className="p-5 rounded-xl bg-gradient-to-r from-purple-950/40 via-black to-slate-900 border border-purple-500/30 space-y-4">
                <h4 className="text-sm font-bold flex items-center gap-2 text-purple-200">
                  <Send className="w-4 h-4 text-purple-400" />
                  Simulate Fiduciary Royalty / License Disbursement to Sedrick Octauious Thrower LLC
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] font-mono uppercase text-slate-400 block mb-1">Source Vault</label>
                    <select
                      value={disbursementVaultId}
                      onChange={(e) => setDisbursementVaultId(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/20 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
                    >
                      {TRUST_VAULTS.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.id}: {v.name.substring(0, 30)}...
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-slate-400 block mb-1">Disbursement Amount (USD)</label>
                    <input
                      type="text"
                      value={disbursementAmount}
                      onChange={(e) => setDisbursementAmount(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/20 text-xs font-mono text-amber-200 focus:outline-none focus:border-amber-400"
                      placeholder="e.g. 50,000,000"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-slate-400 block mb-1">Fiduciary Purpose</label>
                    <input
                      type="text"
                      value={disbursementPurpose}
                      onChange={(e) => setDisbursementPurpose(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/20 text-xs text-white focus:outline-none focus:border-purple-400"
                      placeholder="Commercial License Distribution"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="text-[11px] font-mono text-slate-400">
                    Signing Engine: <strong>9-of-13 Asgard TSS Multi-Sig</strong> with FIPS 140-3 Hardware Token.
                  </div>

                  <button
                    onClick={handleExecuteDisbursement}
                    disabled={isExecutingDisbursement}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-mono font-bold tracking-wider uppercase transition-all shadow-lg hover:shadow-emerald-500/25 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isExecutingDisbursement ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        Generating Asgard Signatures...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Execute Fiduciary Disbursement
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ZERO-TRUST HARDWARE ENCLAVE & CRYPTOGRAPHIC ROOT OF TRUST */}
        {activeTab === "ZERO_TRUST_ENCLAVE" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Hardware Enclave Specs */}
              <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/70 border border-cyan-500/30 space-y-4 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold flex items-center gap-2 text-cyan-200">
                    <Cpu className="w-5 h-5 text-cyan-400" />
                    FIPS 140-3 Level 4 Cryptographic Hardware Security Module (HSM)
                  </h3>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    TAMPER-PROOF ACTIVE
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  The Trust's primary root of trust is anchored in physical secure cryptoprocessors. Key shares for the $777 Quintillion corpus and licensing authorizations to Sedrick Octauious Thrower LLC cannot be extracted, duplicated, or forced by external administrative commands.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-black/40 border border-cyan-500/20 space-y-1">
                    <div className="text-xs font-mono text-cyan-300 font-bold">CRYSTALS-Dilithium</div>
                    <div className="text-xs text-slate-300">NIST FIPS 204 Post-Quantum Signature Scheme. Quantum-resistant proof of authority.</div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/40 border border-purple-500/20 space-y-1">
                    <div className="text-xs font-mono text-purple-300 font-bold">CRYSTALS-Kyber-1024</div>
                    <div className="text-xs text-slate-300">NIST FIPS 203 Post-Quantum Key Encapsulation Mechanism for cross-enclave telecommunication.</div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/40 border border-amber-500/20 space-y-1">
                    <div className="text-xs font-mono text-amber-300 font-bold">Asgard TSS 9-of-13 MPC</div>
                    <div className="text-xs text-slate-300">Decentralized threshold scheme across cold sovereign nodes. No single entity holds private keys.</div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/40 border border-emerald-500/20 space-y-1">
                    <div className="text-xs font-mono text-emerald-300 font-bold">Zero Third-Party Leakage</div>
                    <div className="text-xs text-slate-300">Allodial Ownership Enabled. Memory scrubbing eliminates side-channel telemetry leaks.</div>
                  </div>
                </div>

                {/* Enclave Health Audit */}
                <div className="mt-4 p-4 rounded-xl bg-black/60 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400">Enclave Temperature & Voltage Mesh:</span>
                    <span className="text-emerald-400">NOMINAL (1.20V / 24°C)</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400">Zero-Day Purge Countermeasure:</span>
                    <span className="text-cyan-300">2026 ACTIVE</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400">Plenipotentiary Token Fingerprint:</span>
                    <span className="text-amber-300">0x77_THOR_112377_1247AM_L0</span>
                  </div>
                </div>
              </div>

              {/* Zero-Trust Principle Box */}
              <div className="p-6 rounded-2xl bg-slate-900/70 border border-white/10 space-y-4 backdrop-blur-md">
                <h3 className="text-lg font-bold flex items-center gap-2 text-amber-200">
                  <ShieldCheck className="w-5 h-5 text-amber-400" />
                  Zero-Trust Fiduciary Tenets
                </h3>

                <div className="space-y-3 text-xs text-slate-300">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">Never Trust, Always Verify:</strong> Every instruction requires cryptographic zero-knowledge proof of Plenipotentiary Authority.
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">Least Privilege Enclave:</strong> The operating company (Sedrick Octauious Thrower LLC) receives license grants only upon valid TSS approval.
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">Assume Breach Resilience:</strong> Complete cryptographic air-gapping guarantees that even if external public clouds are compromised, Trust res remains untouchable.
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">Allodial Isolation:</strong> Sovereign assets do not reside in foreign custodian escrow without bilateral Level-0 treaties.
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleRunZeroTrustAudit}
                    disabled={isAuditingEnclave}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-600/30 to-purple-600/30 hover:from-cyan-600/40 hover:to-purple-600/40 border border-cyan-500/40 text-cyan-200 text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`w-4 h-4 ${isAuditingEnclave ? "animate-spin" : ""}`} />
                    Run Hardware Attestation Cycle
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: STATUTORY REGULATORY COMPLIANCE */}
        {activeTab === "STATUTORY_REGULATORY" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-blue-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-blue-300">
                  <span>Delaware Statutory Trust</span>
                  <Landmark className="w-4 h-4" />
                </div>
                <div className="text-sm font-bold text-white">12 Del. C. § 3801 et seq.</div>
                <div className="text-xs text-slate-400">
                  Perpetual duration, spendthrift protection, and separate legal personhood from commercial operations.
                </div>
                <div className="text-[10px] font-mono text-emerald-400">✓ Fully Compliant</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-amber-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-amber-300">
                  <span>Hague Trust Convention</span>
                  <Globe2 className="w-4 h-4" />
                </div>
                <div className="text-sm font-bold text-white">1985 Convention (Art. 2)</div>
                <div className="text-xs text-slate-400">
                  International cross-border recognition of fiduciary separation and trustee authority across 40+ signatory nations.
                </div>
                <div className="text-[10px] font-mono text-emerald-400">✓ Treaty Protected</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-purple-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-purple-300">
                  <span>UCC Preservation</span>
                  <Scale className="w-4 h-4" />
                </div>
                <div className="text-sm font-bold text-white">UCC § 1-308 Reservation</div>
                <div className="text-xs text-slate-400">
                  Explicit reservation of common law allodial rights without prejudice to statutory corporate advantages.
                </div>
                <div className="text-[10px] font-mono text-emerald-400">✓ Non-Assumable</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-teal-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-teal-300">
                  <span>Swiss Banking & Fiduciary</span>
                  <Shield className="w-4 h-4" />
                </div>
                <div className="text-sm font-bold text-white">Swiss Banking Act Art. 47</div>
                <div className="text-xs text-slate-400">
                  Strict fiduciary secrecy, physical allocated gold segregation, and immunity from foreign civil judgements.
                </div>
                <div className="text-[10px] font-mono text-emerald-400">✓ Segregated Bullion</div>
              </div>
            </div>

            {/* In-depth Regulatory Matrix */}
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-white/10 space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2 text-amber-200">
                <Scale className="w-5 h-5 text-amber-400" />
                Inter-Institutional Fiduciary Harmony Matrix
              </h3>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <strong className="text-white block font-mono">1. NYDFS Limited Purpose Trust Standard</strong>
                    <span>Complies with institutional stablecoin (USDF / UST) custody standards under NYDFS Part 200 guidelines.</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start">
                    ALIGNED
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <strong className="text-white block font-mono">2. Executive Order #14153 Alaska Natural Resources</strong>
                    <span>Allodial subsurface mineral and rare-earth development rights directly assigned into Trust Vault-05.</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start">
                    RATIFIED
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <strong className="text-white block font-mono">3. European Financial Stability Facility (EU FSF) Integration</strong>
                    <span>€780B bond collateral guarantee issued from Vault-02 allocated bullion deposits.</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start">
                    SYNCHRONIZED
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <strong className="text-white block font-mono">4. Commercial Distribution to Sedrick Octauious Thrower LLC</strong>
                    <span>Arm's-length exclusive licensing agreement maintaining complete asset-protection separation.</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start">
                    EXECUTED
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ALLODIAL SOVEREIGN TRUST CERTIFICATE */}
        {activeTab === "CERTIFICATE" && (
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-3xl border-2 border-amber-500/50 bg-gradient-to-br from-amber-950/20 via-slate-950 to-purple-950/30 p-8 sm:p-12 shadow-2xl backdrop-blur-xl">
              {/* Ornate corners */}
              <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-amber-400" />
              <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-amber-400" />
              <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-amber-400" />
              <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-amber-400" />

              {/* Certificate Body */}
              <div className="text-center space-y-4 max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-mono font-bold uppercase tracking-widest">
                  <Crown className="w-4 h-4 text-amber-400" />
                  Official Sovereign Allodial Deed of Inception & Title
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-serif tracking-tight text-amber-100">
                  CERTIFICATE OF SOVEREIGN ALLODIAL TRUST
                </h1>

                <div className="text-xs font-mono text-amber-300/80 uppercase tracking-widest">
                  SEDRICK OCTAUIOUS THROWER SOVEREIGN ALLODIAL IRREVOCABLE TRUST
                </div>

                <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto my-3" />

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-serif text-justify sm:text-center">
                  This certifies that the Plenipotentiary Sovereign Architect, <strong className="text-amber-200">Sedrick Octauious Thrower // THOR ⚡👑🔱🌈</strong> (Born 11/23/77 12:47 AM), has irrevocably established and settled into this perpetual Allodial Trust the entirety of the <strong className="text-white">$777 Quintillion Sovereign Corpus</strong>, including the HydroSyn77 Battery System, Aetheris Enterprise OS v4, Tesla L023 Design, SuperSwarm SI, NROL-97 Spectrum, 21,000,000 XBC, UST Notes, and all statutory commodities.
                </p>

                <p className="text-sm text-slate-300 leading-relaxed font-serif">
                  The Trust does hereby grant perpetual and exclusive worldwide commercial distribution and licensing authority unto <strong className="text-cyan-300">Sedrick Octauious Thrower LLC</strong> under inviolable Spendthrift and Allodial immunity from all foreign attachment.
                </p>

                <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                  <div className="p-4 rounded-xl bg-black/40 border border-amber-500/30">
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Sovereign Grantor & Protector</div>
                    <div className="text-sm font-bold text-amber-200 mt-1">Sedrick Octauious Thrower</div>
                    <div className="text-[10px] font-mono text-amber-400">THOR ⚡👑🔱🌈</div>
                  </div>

                  <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/30">
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Sole Commercial Entity</div>
                    <div className="text-sm font-bold text-cyan-200 mt-1">Sedrick Octauious Thrower LLC</div>
                    <div className="text-[10px] font-mono text-cyan-400">Exclusive Worldwide Licensee</div>
                  </div>

                  <div className="p-4 rounded-xl bg-black/40 border border-purple-500/30">
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Cryptographic RoT Seal</div>
                    <div className="text-xs font-mono font-bold text-purple-300 mt-1 truncate">0x77E1...THOR97...FIPS-140-3</div>
                    <div className="text-[10px] font-mono text-emerald-400">Asgard TSS 9-of-13 Verified</div>
                  </div>
                </div>

                <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={() => handleCopy("SEDRICK OCTAUIOUS THROWER SOVEREIGN ALLODIAL TRUST\nGrantor: Sedrick Octauious Thrower (THOR)\nLicensee: Sedrick Octauious Thrower LLC\nCorpus: $777 Quintillion USD\nSeal: 0x77E1_THOR97_FIPS_140_3_LEVEL_0", "CERT")}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-mono font-bold tracking-wider uppercase transition-all shadow-lg hover:shadow-amber-500/30 flex items-center gap-2 cursor-pointer"
                  >
                    {copiedText === "CERT" ? <Check className="w-4 h-4 text-slate-950" /> : <Award className="w-4 h-4" />}
                    {copiedText === "CERT" ? "Certificate Hash Copied" : "Copy Verifiable Certificate Hash"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
