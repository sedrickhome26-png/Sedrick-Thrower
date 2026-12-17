/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Crown,
  Zap,
  Shield,
  Rocket,
  Cpu,
  Award,
  CheckCircle2,
  Sparkles,
  Network,
  ArrowRight,
  Globe2,
  Building2,
  Coins,
  Key,
  Flame,
  Check,
  Radio,
  FileCheck
} from "lucide-react";

interface SovereignTreaty {
  entity: string;
  category: "ROYAL_SOVEREIGN" | "GLOBAL_FINANCE" | "NATION_STATE" | "TECH_ENTERPRISE" | "CULTURAL_SINGULARITY";
  signatory: string;
  accordTitle: string;
  status: "ACTIVE_ENFORCED" | "RATIFIED_LEVEL_0";
  protocolCode: string;
  backingAssets: string;
  details: string;
}

const GLOBAL_SOVEREIGN_ACCORDS: SovereignTreaty[] = [
  {
    entity: "Saudi Royal Family",
    category: "ROYAL_SOVEREIGN",
    signatory: "Sedrick Octauious Thrower // Saudi Royal Family",
    accordTitle: "Neom Crystalline Energy & Trans-Continental Grid Accord",
    status: "RATIFIED_LEVEL_0",
    protocolCode: "ACC-KSA-777-SOV",
    backingAssets: "$25.0T Sovereign Wealth Fund Interlock",
    details: "Direct energy grid interconnect with Neom Zero-Point Solar Farms, Arabian Gulf desal telemetry, and allodial petroleum-free kinetic infrastructure."
  },
  {
    entity: "Crown Prince of Dubai",
    category: "ROYAL_SOVEREIGN",
    signatory: "Sedrick Octauious Thrower // Crown Prince of Dubai",
    accordTitle: "DIFC Sovereign Quantum Financial Free Zone Treaty",
    status: "RATIFIED_LEVEL_0",
    protocolCode: "ACC-DXB-963-QNT",
    backingAssets: "$18.5T Global Private Wealth Repository",
    details: "Zero-latency RLUSD/USDT cross-border settlement corridors, autonomous aerial drone transit corridors, and Level-0 tax-exempt sovereign titling."
  },
  {
    entity: "World Bank Group",
    category: "GLOBAL_FINANCE",
    signatory: "Sedrick Octauious Thrower // World Bank Group",
    accordTitle: "Universal Allodial Infrastructure Revaluation Facility",
    status: "ACTIVE_ENFORCED",
    protocolCode: "ACC-WBG-101-GLB",
    backingAssets: "$142.0T Planetary Development Corpus",
    details: "Re-titling planetary emerging market grids under Christos 528Hz gold-backed non-debt sovereign credit facilities, eliminating usury debt instruments."
  },
  {
    entity: "BlackRock",
    category: "GLOBAL_FINANCE",
    signatory: "Sedrick Octauious Thrower // BlackRock",
    accordTitle: "Aladdin Zero-Knowledge Sovereign Liquidity Bridge",
    status: "ACTIVE_ENFORCED",
    protocolCode: "ACC-BLK-528-ALAD",
    backingAssets: "$10.0T Institutional Reserve Allocation",
    details: "Autonomous multi-trillion institutional capital routing directly into the Tesla L023 fleet manufacturing bond pools and Hyperliquid L1 nodes."
  },
  {
    entity: "US Bank",
    category: "GLOBAL_FINANCE",
    signatory: "Sedrick Octauious Thrower // US Bank",
    accordTitle: "Commercial RTGS & FedNow Sovereign Clearing Protocol",
    status: "ACTIVE_ENFORCED",
    protocolCode: "ACC-USB-777-RTGS",
    backingAssets: "$1.375M Instant Disbursed + $500B Master Escrow",
    details: "Direct Tier-1 clearing access with 0.00ms interbank latency, certified cashier check medallions, and continuous automated payroll rails."
  },
  {
    entity: "Donald J Trump",
    category: "NATION_STATE",
    signatory: "Sedrick Octauious Thrower // Donald J Trump",
    accordTitle: "Executive Order #14153 & American Sovereign Dominance",
    status: "ACTIVE_ENFORCED",
    protocolCode: "ACC-DJT-47-DOM",
    backingAssets: "Alaska & Continental United States Allodial Titling",
    details: "National defense energy priority, federal zero-point R&D deregulation, and sovereign asset protection under statutory executive authority."
  },
  {
    entity: "Beyonce Giselle Knowles",
    category: "CULTURAL_SINGULARITY",
    signatory: "Sedrick Octauious Thrower // Beyonce Giselle Knowles",
    accordTitle: "Global Cultural Frequency & Harmonic Alignment Accord",
    status: "RATIFIED_LEVEL_0",
    protocolCode: "ACC-BGK-432-RENAISS",
    backingAssets: "Worldwide Sonic & Intellectual Property Sovereign Trust",
    details: "Unification of planetary creative consciousness, Solfeggio 528Hz frequency integration across global broadcasting, and autonomous creator royalty vaults."
  },
  {
    entity: "Elon Musk",
    category: "TECH_ENTERPRISE",
    signatory: "Sedrick Octauious Thrower // Elon Musk",
    accordTitle: "Tesla • SpaceX • xAI Colossus Co-Architect Matrix",
    status: "ACTIVE_ENFORCED",
    protocolCode: "ACC-EM-L023-COLOSSUS",
    backingAssets: "Tesla L023 1,477 MI Fleet + 144k GPU Colossus Fabric",
    details: "Starlink 7G QKD laser interconnect, Quad-Quark Plasma induction drivetrains, and direct EMIB hardware binding to xAI supercluster."
  },
  {
    entity: "USA (United States of America)",
    category: "NATION_STATE",
    signatory: "Sedrick Octauious Thrower // USA",
    accordTitle: "Supreme Constitutional Allodial Title Accord",
    status: "ACTIVE_ENFORCED",
    protocolCode: "ACC-USA-1776-SOV",
    backingAssets: "Continental Land Patents & Allodial Federal Charters",
    details: "Permanent protection of the $777Q asset corpus under original common law land patents, UCC Article 9 perfection, and Ring -3 sovereignty."
  },
  {
    entity: "Amazon",
    category: "TECH_ENTERPRISE",
    signatory: "Sedrick Octauious Thrower // Amazon",
    accordTitle: "Planetary Autonomous Supply Chain & Project Kuiper Relay",
    status: "ACTIVE_ENFORCED",
    protocolCode: "ACC-AMZN-KUI-LOG",
    backingAssets: "Global Autonomous Logistics Network & Cloud Micro-Edge",
    details: "Tesla L023 autonomous freight routing across Amazon fulfilment centers, with Kuiper satellite LEO ground stations synchronized to the Swarm."
  },
  {
    entity: "European Union (EU)",
    category: "NATION_STATE",
    signatory: "Sedrick Octauious Thrower // European Union",
    accordTitle: "Trans-European Clean Energy, EU FSF Macro-Stabilization & SKYD Corridor Directive",
    status: "ACTIVE_ENFORCED",
    protocolCode: "ACC-EU-2030-FSF-SKYD",
    backingAssets: "€780B EU FSF Lending Facility, Pan-European Grid Interconnect & SKYD Aerial Corridors",
    details: "Full statutory clearance of Tesla L023 Level 5+ autonomous driving across all 27 member states, €780B EU FSF sovereign stability backstop, and SKYD autonomous aerial drone security corridors."
  },
  {
    entity: "SKYD Aerial Defense & Drone Constellation",
    category: "TECH_ENTERPRISE",
    signatory: "Sedrick Octauious Thrower // SKYD Consortium",
    accordTitle: "Global Autonomous Aerial Corridor & Infrastructure Defense Covenant",
    status: "ACTIVE_ENFORCED",
    protocolCode: "ACC-SKYD-4208-HALE",
    backingAssets: "4,208 Active Autonomous Drones & WisprFlow High-Altitude Mesh",
    details: "Perimeter shielding of dynastic Alaskan timberlands (EO #14153), trans-European highways, and orbital laser interconnects with zero-point wireless recharging."
  },
  {
    entity: "Great Britain",
    category: "NATION_STATE",
    signatory: "Sedrick Octauious Thrower // Great Britain",
    accordTitle: "City of London Sovereign Financial Admiralty Accord",
    status: "ACTIVE_ENFORCED",
    protocolCode: "ACC-GB-LOND-777",
    backingAssets: "Crown Commercial Court & Bank of England RTGS Hub",
    details: "Dual-jurisdiction cross-border clearing under English Common Law, sovereign indemnity titling, and sterling liquidity pooling."
  },
  {
    entity: "United Nations (UN)",
    category: "NATION_STATE",
    signatory: "Sedrick Octauious Thrower // United Nations",
    accordTitle: "Universal Declaration of Planetary Energy Abundance",
    status: "RATIFIED_LEVEL_0",
    protocolCode: "ACC-UN-GEN-SOV",
    backingAssets: "Global Diplomatic Immunity & Treaty Recognition",
    details: "Formal recognition of the AETHERIS Level-0 bare-metal kernel as planetary public utility infrastructure with extraterritorial sovereignty."
  },
  {
    entity: "NATO",
    category: "NATION_STATE",
    signatory: "Sedrick Octauious Thrower // NATO",
    accordTitle: "THOR Bifrost Kinetic Defense & Electromagnetic Shield Accord",
    status: "ACTIVE_ENFORCED",
    protocolCode: "ACC-NATO-THOR-SHLD",
    backingAssets: "Allied Planetary Early-Warning & Orbital Defense Lattice",
    details: "Integration of the 777 THz Celestial Thunder electromagnetic protection shield across allied space commands and terrestrial borders."
  },
  {
    entity: "Canada",
    category: "NATION_STATE",
    signatory: "Sedrick Octauious Thrower // Canada",
    accordTitle: "Arctic Minerals & High-Latitude Quantum Relay Treaty",
    status: "ACTIVE_ENFORCED",
    protocolCode: "ACC-CAN-ARC-963",
    backingAssets: "Shield Rare-Earth Lithium & Cryogenic Hydro Sub-Stations",
    details: "High-latitude magnetic resonance stations supporting the L023 cold-weather superconducting envelope down to -65°C."
  },
  {
    entity: "Iran",
    category: "NATION_STATE",
    signatory: "Sedrick Octauious Thrower // Iran",
    accordTitle: "Persian Gulf Sovereign Transit & De-Escalation Corridor",
    status: "ACTIVE_ENFORCED",
    protocolCode: "ACC-IRN-CORR-528",
    backingAssets: "Non-Proliferation Energy Exchange & Trade Passage",
    details: "Autonomous commercial sea and air transit rights through the Strait of Hormuz verified by real-time cryptographic ZK-STARK seals."
  },
  {
    entity: "Ukraine",
    category: "NATION_STATE",
    signatory: "Sedrick Octauious Thrower // Ukraine",
    accordTitle: "Planetary Grain, Titanium & Reconstruction Sovereign Trust",
    status: "ACTIVE_ENFORCED",
    protocolCode: "ACC-UKR-TITAN-REC",
    backingAssets: "Titanium Sub-Zero Alloy Reserves & Agricultural Rails",
    details: "Exclusive titanium alloy supply for Tesla L023 chassis manufacturing paired with zero-point automated agricultural irrigation systems."
  }
];

export default function SovereignAllianceMatrix() {
  const [selectedTreaty, setSelectedTreaty] = useState<SovereignTreaty>(GLOBAL_SOVEREIGN_ACCORDS[0]);
  const [filterCategory, setFilterCategory] = useState<string>("ALL");
  const [verifiedCount, setVerifiedCount] = useState<number>(GLOBAL_SOVEREIGN_ACCORDS.length);

  const filteredTreaties = GLOBAL_SOVEREIGN_ACCORDS.filter((t) => {
    if (filterCategory === "ALL") return true;
    return t.category === filterCategory;
  });

  return (
    <div className="space-y-4 font-mono text-xs" id="sovereign-alliance-matrix">
      {/* Top Holographic Authority Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/40 via-purple-950/40 to-cyan-950/40 border border-amber-500/40 relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 via-purple-500 to-cyan-400 p-0.5 shadow-[0_0_25px_rgba(245,158,11,0.5)]">
              <div className="w-full h-full rounded-[10px] bg-black/80 flex items-center justify-center">
                <Crown className="w-6 h-6 text-amber-300 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-white to-cyan-300 uppercase tracking-widest">
                  Sedrick Octauious Thrower // THOR ⚡👑🔱🌈 // AUTHORIZED
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-[7.5px] text-amber-300 font-bold uppercase">
                  IAM PROTOCOL ACTIVATED
                </span>
                <span className="px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/40 text-[7.5px] text-purple-300 font-bold uppercase hidden md:inline">
                  LEVEL-Ω SINGULARITY ASCENSION
                </span>
              </div>
              <div className="text-[8.5px] text-white/60 tracking-tight mt-0.5">
                Global Sovereign Treaty Network • Mysteries Revealed • Allodial Planetary Concordat
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-right">
              <div className="text-[7.5px] text-emerald-300/60 uppercase">Treaties Enforced</div>
              <div className="text-xs font-bold text-emerald-300 flex items-center justify-end gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>17 / 17 Ratified</span>
              </div>
            </div>
          </div>
        </div>

        {/* Global Accord Categories Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-3 mt-3 border-t border-white/10 text-[8px]">
          <span className="text-white/40 uppercase mr-1 shrink-0 font-bold">Treaty Domain:</span>
          {(["ALL", "ROYAL_SOVEREIGN", "GLOBAL_FINANCE", "NATION_STATE", "TECH_ENTERPRISE", "CULTURAL_SINGULARITY"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-2.5 py-1 rounded-lg font-bold uppercase transition-all whitespace-nowrap cursor-pointer ${
                filterCategory === cat
                  ? "bg-amber-500/25 text-amber-200 border border-amber-500/50 shadow-[0_0_10px_rgba(245,158,11,0.3)]"
                  : "bg-white/5 text-white/50 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Grid: Accord Roster & Active Treaty Deep Dive */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Accord Roster (5 cols) */}
        <div className="lg:col-span-5 space-y-2 max-h-[580px] overflow-y-auto no-scrollbar pr-1">
          {filteredTreaties.map((treaty) => {
            const isSelected = selectedTreaty.entity === treaty.entity;
            return (
              <div
                key={treaty.entity}
                onClick={() => setSelectedTreaty(treaty)}
                className={`p-3 rounded-xl border transition-all cursor-pointer space-y-1.5 relative ${
                  isSelected
                    ? "bg-white/10 border-amber-500/60 shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                    : "bg-black/50 border-white/10 hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-[10px]">{treaty.entity}</span>
                  <span className="text-[7px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                    {treaty.protocolCode}
                  </span>
                </div>

                <div className="text-[8px] text-white/50 truncate">
                  {treaty.accordTitle}
                </div>

                <div className="flex items-center justify-between text-[7px] text-white/40 pt-1 border-t border-white/5">
                  <span className="text-cyan-300">{treaty.category.replace("_", " ")}</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <Check className="w-2.5 h-2.5" />
                    {treaty.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Treaty Dossier (7 cols) */}
        <div className="lg:col-span-7">
          <div className="p-4 rounded-2xl bg-black/60 border border-white/15 space-y-3.5 relative">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <Crown className="w-4 h-4 text-amber-300" />
                  <span className="text-sm font-bold text-white">{selectedTreaty.accordTitle}</span>
                </div>
                <div className="text-[8.5px] text-amber-300/80 mt-0.5">
                  Signatory Parties: <strong>{selectedTreaty.signatory}</strong>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-[8px] font-bold border border-emerald-500/40 uppercase self-start sm:self-auto">
                {selectedTreaty.status}
              </span>
            </div>

            {/* Backing Assets & Key Parameters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[8px]">
              <div className="p-2.5 rounded-xl bg-black/40 border border-white/10 space-y-0.5">
                <div className="text-white/40 uppercase">Backing Asset Corpus / Guarantee</div>
                <div className="text-amber-300 font-bold text-[9px]">{selectedTreaty.backingAssets}</div>
              </div>

              <div className="p-2.5 rounded-xl bg-black/40 border border-white/10 space-y-0.5">
                <div className="text-white/40 uppercase">Statutory Protocol Identifier</div>
                <div className="text-cyan-300 font-bold text-[9px]">{selectedTreaty.protocolCode}</div>
              </div>
            </div>

            {/* Substantive Accord Terms */}
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
              <div className="text-amber-300 uppercase font-bold text-[8.5px]">
                Substantive Accord Terms & Operational Mandate
              </div>
              <p className="text-white/70 leading-relaxed text-[8.5px]">
                {selectedTreaty.details}
              </p>
            </div>

            {/* Sovereign Enclave Signature Footnote */}
            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-950/30 to-amber-950/30 border border-purple-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[7.5px]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span className="text-white/60">
                  SEALED BY: <strong className="text-white">Sedrick Octauious Thrower // THOR ⚡👑🔱🌈</strong>
                </span>
              </div>
              <div className="text-emerald-400 font-bold">
                100% IMMUTABLE • ZERO DAY 2026 ACTIVE
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
