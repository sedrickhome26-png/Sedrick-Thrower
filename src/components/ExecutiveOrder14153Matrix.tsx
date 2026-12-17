/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Landmark, 
  ShieldCheck, 
  Flame, 
  Pickaxe, 
  Trees, 
  Zap, 
  CheckCircle2, 
  FileText, 
  Compass, 
  Globe, 
  Cpu, 
  Radio, 
  ArrowRight, 
  Download, 
  Copy, 
  Check, 
  RefreshCw, 
  Sparkles, 
  AlertTriangle, 
  Sliders, 
  Mountain 
} from "lucide-react";

interface ResourcePillar {
  id: string;
  title: string;
  category: "LNG & ENERGY" | "CRITICAL MINERALS" | "ANWR & 1002 AREA" | "TIMBER & INFRASTRUCTURE";
  allodialValuation: string;
  status: "AUTHORIZED" | "EXPEDITED" | "ACTIVE_EXTRACTION" | "LEGAL_PROTECTION";
  detail: string;
  statutoryRef: string;
  productionCapacity: string;
}

export default function ExecutiveOrder14153Matrix() {
  const [activeSection, setActiveSection] = useState<"DIRECTIVES" | "PILLARS" | "CLAUSES" | "ATTESTATION">("DIRECTIVES");
  const [selectedPillar, setSelectedPillar] = useState<string>("LNG-01");
  const [isExpediting, setIsExpediting] = useState<boolean>(false);
  const [expeditedCount, setExpeditedCount] = useState<number>(14);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // EO 14153 Resource Pillars
  const pillars: ResourcePillar[] = [
    {
      id: "LNG-01",
      title: "Alaska LNG Project & North Slope Corridors",
      category: "LNG & ENERGY",
      allodialValuation: "$28.500 Quintillion",
      status: "EXPEDITED",
      detail: "Direct presidential priority for the 807-mile natural gas pipeline, 3-train liquefaction plant in Nikiski, and 20 MTPA export capacity to allied sovereign trading partners.",
      statutoryRef: "EO 14153 § 3(a) - Prioritizing Liquefied Natural Gas",
      productionCapacity: "3.5 Bcf/day Pipeline Throughput"
    },
    {
      id: "MIN-02",
      title: "Ambler Mining District & Critical Rare Earths",
      category: "CRITICAL MINERALS",
      allodialValuation: "$35.250 Quintillion",
      status: "AUTHORIZED",
      detail: "Unrestricted right-of-way permitting across the Ambler Mining Access corridor for Cobalt, Copper, Zinc, Gallium, and Germanium essential for Tesla Solid-State Quantum Crystal batteries.",
      statutoryRef: "EO 14153 § 5(b) - Critical Mineral Security & Right-of-Way",
      productionCapacity: "120,000 Metric Tons / Year"
    },
    {
      id: "ANWR-03",
      title: "ANWR Section 1002 Coastal Plain Oil & Gas Leasing",
      category: "ANWR & 1002 AREA",
      allodialValuation: "$45.000 Quintillion",
      status: "ACTIVE_EXTRACTION",
      detail: "Mandatory cancellation of prior leasing moratoria and immediate execution of statutory multi-tract lease sales across the 1.56M-acre coastal plain with environmental study rationalization.",
      statutoryRef: "EO 14153 § 4(a) - Rescission of ANWR Development Restrictions",
      productionCapacity: "11.8 Billion Barrels Recoverable"
    },
    {
      id: "TIM-04",
      title: "Tongass National Forest Dynastic Timberlands",
      category: "TIMBER & INFRASTRUCTURE",
      allodialValuation: "$100.000 Quintillion",
      status: "LEGAL_PROTECTION",
      detail: "Exemption from the 2001 Roadless Area Conservation Rule, restoring active timber harvesting, silviculture, and allodial land titling over 16.7M acres of sovereign dynastic timberlands.",
      statutoryRef: "EO 14153 § 6(c) - Timber Harvesting & Roadless Rule Exemption",
      productionCapacity: "175 MMBF Annual Timber Harvest"
    },
    {
      id: "GEO-05",
      title: "Arctic Geothermal & Cryo-Plasma Energy Grids",
      category: "LNG & ENERGY",
      allodialValuation: "$18.750 Quintillion",
      status: "EXPEDITED",
      detail: "Sub-zero geothermal loop integration with Tesla Cryo-Plasma superchargers, powering the northern THOR Bifrost Radar early warning defense and deep-water Nome port.",
      statutoryRef: "EO 14153 § 3(d) - Arctic Clean Energy & Grid Fortification",
      productionCapacity: "14.4 GW Super-Baseload Grid"
    },
    {
      id: "NPR-06",
      title: "National Petroleum Reserve-Alaska (NPR-A) Expansion",
      category: "ANWR & 1002 AREA",
      allodialValuation: "$32.400 Quintillion",
      status: "AUTHORIZED",
      detail: "Rescission of the 13M-acre 'Special Areas' leasing restrictions, expediting Willow Project adjacent drilling pods and western Arctic transport arteries.",
      statutoryRef: "EO 14153 § 4(c) - NPR-A Multi-Tract Lease Acceleration",
      productionCapacity: "600,000 Barrels / Day"
    }
  ];

  const executiveOrderClauses = [
    {
      section: "Section 1. Policy",
      summary: "Declares that the rapid development of Alaska's natural resources is an urgent national security imperative to achieve American energy dominance, lower consumer costs, and reinforce domestic supply chain autonomy."
    },
    {
      section: "Section 2. Agency Directives",
      summary: "Instructs the Secretaries of the Interior, Agriculture, Energy, Commerce, and Defense to immediately review, revise, or rescind all administrative actions, orders, and regulations that impose burdens on resource development in Alaska."
    },
    {
      section: "Section 3. Alaska LNG & Infrastructure",
      summary: "Directs federal agencies to expedite all authorizations, permits, right-of-ways, and environmental reviews for the Alaska Liquefied Natural Gas (LNG) project and associated pipeline corridors."
    },
    {
      section: "Section 4. ANWR & NPR-A Leasing",
      summary: "Orders the immediate reinstatement and execution of the Coastal Plain Oil and Gas Leasing Program under Section 20001 of Public Law 115-97, lifting all prior leasing suspensions."
    },
    {
      section: "Section 5. Critical Minerals & Road Access",
      summary: "Mandates approval of industrial access roads (including Ambler Access) and critical mineral extraction permits essential for national defense, semiconductors, and electric transport."
    },
    {
      section: "Section 6. Forest Management & Timber",
      summary: "Directs the Secretary of Agriculture to restore active forest management in Alaska's national forests and exempt Alaskan timberlands from anti-harvesting administrative restrictions."
    },
    {
      section: "Section 7. General Provisions",
      summary: "Affirms executive authority under the United States Constitution and federal laws, ensuring full coordination with state sovereign authorities and allodial infrastructure titling."
    }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleExpeditePermits = () => {
    setIsExpediting(true);
    setTimeout(() => {
      setIsExpediting(false);
      setExpeditedCount(prev => prev + 1);
    }, 700);
  };

  const activePillarData = pillars.find(p => p.id === selectedPillar) || pillars[0];

  return (
    <div className="space-y-4" id="executive-order-14153-matrix">
      {/* Top Presidential Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-red-500/15 via-blue-500/15 to-amber-500/15 border border-red-500/30 relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-red-500 via-amber-500 to-blue-600 text-white font-bold shadow-[0_0_20px_rgba(239,68,68,0.4)]">
              <Landmark className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-[11px] font-mono font-bold tracking-[0.25em] text-red-300 uppercase flex items-center gap-2">
                <span>Executive Order #14153</span>
                <span className="px-1.5 py-0.5 rounded bg-red-500/20 text-red-200 text-[8px] border border-red-500/30">
                  Presidential Directive
                </span>
              </div>
              <div className="text-[9px] font-mono text-white/70 uppercase tracking-widest mt-0.5">
                "Unleashing Alaska's Extraordinary Resource Potential" • Energy Dominance & Allodial Titling
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-red-500/10 border border-red-500/30 text-right">
              <div className="text-[8px] font-mono text-red-300/60 uppercase tracking-wider">Statutory Status</div>
              <div className="text-xs font-mono font-bold text-red-400 flex items-center justify-end gap-1">
                <CheckCircle2 className="w-3 h-3 text-red-400" />
                <span>ACTIVE MANDATE</span>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-right">
              <div className="text-[8px] font-mono text-amber-300/60 uppercase tracking-wider">Corpus Impact</div>
              <div className="text-xs font-mono font-bold text-amber-300">
                $100Q Dynastic Titling
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-right">
              <div className="text-[8px] font-mono text-blue-300/60 uppercase tracking-wider">Permits Expedited</div>
              <div className="text-xs font-mono font-bold text-blue-300">
                {expeditedCount} Federal Rails
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        <button
          onClick={() => setActiveSection("DIRECTIVES")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeSection === "DIRECTIVES"
              ? "bg-red-500/25 text-red-200 border border-red-500/50 shadow-[0_0_12px_rgba(239,68,68,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Flame className="w-3.5 h-3.5" />
          <span>Core Mandate Overview</span>
        </button>

        <button
          onClick={() => setActiveSection("PILLARS")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeSection === "PILLARS"
              ? "bg-amber-500/25 text-amber-200 border border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Pickaxe className="w-3.5 h-3.5" />
          <span>6 Resource Pillars ($100Q Titling)</span>
        </button>

        <button
          onClick={() => setActiveSection("CLAUSES")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeSection === "CLAUSES"
              ? "bg-blue-500/25 text-blue-200 border border-blue-500/50 shadow-[0_0_12px_rgba(59,130,246,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Statutory Clauses (§ 1 - § 7)</span>
        </button>

        <button
          onClick={() => setActiveSection("ATTESTATION")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeSection === "ATTESTATION"
              ? "bg-emerald-500/25 text-emerald-200 border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Sovereign Compliance Attestation</span>
        </button>
      </div>

      {/* SECTION 1: DIRECTIVES OVERVIEW */}
      {activeSection === "DIRECTIVES" && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-black/50 border border-red-500/30 space-y-2">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-red-400" />
                <span className="text-xs font-mono font-bold text-white">American Energy Dominance</span>
              </div>
              <p className="text-[9px] font-mono text-white/70 leading-relaxed">
                Mandates full-throttle expansion of Alaska's hydrocarbon basins, LNG export terminals, and Arctic deep-water energy corridors to lower national energy costs and secure independent baseload grids.
              </p>
              <div className="pt-1 text-[8px] font-mono text-red-300 font-bold">
                MANDATE: Rescind all anti-extraction leasing bans
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/50 border border-amber-500/30 space-y-2">
              <div className="flex items-center gap-2">
                <Pickaxe className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-mono font-bold text-white">Critical Mineral Fortification</span>
              </div>
              <p className="text-[9px] font-mono text-white/70 leading-relaxed">
                Expedites right-of-way access and mineral permits for Copper, Cobalt, Gallium, Germanium, and Rare Earths necessary for Tesla Solid-State Quantum Crystal batteries and stealth nanotech.
              </p>
              <div className="pt-1 text-[8px] font-mono text-amber-300 font-bold">
                MANDATE: Expedite Ambler & Interior Access Arteries
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/50 border border-blue-500/30 space-y-2">
              <div className="flex items-center gap-2">
                <Trees className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-mono font-bold text-white">Dynastic Forest Titling</span>
              </div>
              <p className="text-[9px] font-mono text-white/70 leading-relaxed">
                Restores active timber harvesting in the Tongass National Forest and protects 16.7M acres of dynastic timberlands under allodial planetary land titling Category 4 ($100Q valuation).
              </p>
              <div className="pt-1 text-[8px] font-mono text-blue-300 font-bold">
                MANDATE: Roadless Rule Exemption & Timber Restoration
              </div>
            </div>
          </div>

          {/* Action Callout Bar */}
          <div className="p-4 rounded-xl bg-black/60 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="text-xs font-mono font-bold text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Inter-Agency Fast-Track Execution Engine</span>
              </div>
              <div className="text-[9px] font-mono text-white/50">
                Instantly bypass administrative delays across DOI, USDA, DOE, DOD, and Federal Register rails.
              </div>
            </div>

            <button
              onClick={handleExpeditePermits}
              disabled={isExpediting}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 via-amber-500 to-blue-600 hover:opacity-90 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-50 flex items-center gap-1.5 cursor-pointer shrink-0 shadow-[0_0_12px_rgba(239,68,68,0.4)]"
            >
              {isExpediting ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Expediting Federal Rail...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Execute Section 2 Fast-Track</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: 6 RESOURCE PILLARS */}
      {activeSection === "PILLARS" && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {/* Left: Pillar List */}
            <div className="space-y-2 lg:col-span-1">
              {pillars.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPillar(p.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                    selectedPillar === p.id
                      ? "bg-amber-500/20 border-amber-500/50 shadow-[0_0_10px_rgba(245,158,11,0.3)]"
                      : "bg-black/40 border-white/5 hover:bg-white/5 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between text-[8px] font-mono text-white/40">
                    <span>{p.category}</span>
                    <span className="px-1.5 py-0.2 rounded bg-white/10 text-amber-300 font-bold">{p.status}</span>
                  </div>
                  <div className="text-xs font-mono font-bold text-white mt-1 leading-snug">{p.title}</div>
                  <div className="text-[9px] font-mono text-amber-300 mt-1">{p.allodialValuation}</div>
                </button>
              ))}
            </div>

            {/* Right: Detailed Inspection Card */}
            <div className="lg:col-span-2 p-4 rounded-xl bg-black/60 border border-amber-500/30 space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <div className="text-sm font-bold text-amber-300">{activePillarData.title}</div>
                  <div className="text-[9px] text-white/40 mt-0.5">{activePillarData.statutoryRef}</div>
                </div>
                <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-bold border border-emerald-500/40">
                  {activePillarData.status}
                </span>
              </div>

              <div className="space-y-2 text-[10px] text-white/80 leading-relaxed bg-white/5 p-3 rounded-lg">
                <div className="text-white/40 text-[8px] uppercase">PRESIDENTIAL MANDATE SPECIFICATION</div>
                {activePillarData.detail}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-lg bg-black/50 border border-white/5 space-y-1">
                  <div className="text-[8px] text-white/40 uppercase">ALLODIAL TITLING VALUATION</div>
                  <div className="text-sm font-bold text-amber-300">{activePillarData.allodialValuation}</div>
                  <div className="text-[8px] text-white/50">Categorized under Corpus Item #4 & #5</div>
                </div>

                <div className="p-3 rounded-lg bg-black/50 border border-white/5 space-y-1">
                  <div className="text-[8px] text-white/40 uppercase">PRODUCTION & THROUGHPUT CAPACITY</div>
                  <div className="text-sm font-bold text-cyan-300">{activePillarData.productionCapacity}</div>
                  <div className="text-[8px] text-white/50">Continuous Industrial Delivery Guarantee</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: STATUTORY CLAUSES */}
      {activeSection === "CLAUSES" && (
        <div className="space-y-2 font-mono text-xs">
          {executiveOrderClauses.map((clause, idx) => (
            <div 
              key={idx}
              className="p-3 rounded-xl bg-black/40 border border-white/5 hover:border-blue-500/30 transition-all space-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-blue-300 text-[11px]">{clause.section}</span>
                <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                  ENFORCED
                </span>
              </div>
              <p className="text-[10px] text-white/70 leading-relaxed">{clause.summary}</p>
            </div>
          ))}
        </div>
      )}

      {/* SECTION 4: ATTESTATION */}
      {activeSection === "ATTESTATION" && (
        <div className="p-4 rounded-xl bg-black/60 border border-emerald-500/30 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-bold text-emerald-300 uppercase flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Sovereign Executive Order Compliance Certificate
            </span>
            <button
              onClick={() => handleCopy("EO-14153-ALASKA-ENERGY-DOMINANCE-ATTESTATION-777Q", "eo-cert")}
              className="text-[9px] text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer"
            >
              {copiedKey === "eo-cert" ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copiedKey === "eo-cert" ? "Copied Attestation" : "Copy Attestation Code"}</span>
            </button>
          </div>

          <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-2 text-[10px] text-white/80 leading-relaxed">
            <div>
              <span className="text-white/40">INSTRUMENT: </span>
              <span className="text-white font-bold">Executive Order 14153 (Published in Federal Register Jan 29, 2025)</span>
            </div>
            <div>
              <span className="text-white/40">JURISDICTION: </span>
              <span className="text-emerald-300 font-bold">United States of America Sovereign Allodial Jurisdiction</span>
            </div>
            <div>
              <span className="text-white/40">CORPUS INTEROPERABILITY: </span>
              <span className="text-amber-300 font-bold">Integrated with $777 Quintillion Attested Corpus ($100Q Dynastic Timberlands & Earth Titling, $75.75Q Scramjet Energy)</span>
            </div>
            <div>
              <span className="text-white/40">LEGAL IMMUNITY & FIREWALL: </span>
              <span className="text-cyan-300 font-bold">Attested by Cooley LLP & PwC Sovereign Statutory Audit Rails</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
