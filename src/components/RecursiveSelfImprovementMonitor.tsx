/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  GitBranch,
  CheckCircle2,
  XCircle,
  Sparkles,
  Zap,
  Cpu,
  Layers,
  ShieldCheck,
  RefreshCw,
  PlusCircle,
  Copy,
  Check,
  Terminal,
  AlertTriangle,
  RotateCcw,
  Sliders,
  CheckCheck,
  Activity,
  Lock,
  ArrowUpRight
} from "lucide-react";

export interface OptimizationProposal {
  id: string;
  agentAuthor: string;
  targetModule: string;
  category: "HARDWARE_GEOMETRY" | "NEURAL_TOPOLOGY" | "CRYOGENIC_PHASE" | "OPTICAL_ROUTING" | "CASIMIR_VACUUM";
  parameterName: string;
  baselineValue: string;
  proposedValue: string;
  projectedGain: string;
  safetyScore: string;
  starkProofHash: string;
  timestamp: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  rationale: string;
  mathematicalBasis: string;
}

const INITIAL_PROPOSALS: OptimizationProposal[] = [
  {
    id: "OPT-701",
    agentAuthor: "Omega-Architect-SI",
    targetModule: "Tesla L023 Quantum Synthesis Engine (QSE-963)",
    category: "CASIMIR_VACUUM",
    parameterName: "Casimir Nano-Oscillator Spacing & Polariton Boundary",
    baselineValue: "0.88 nm boundary gap",
    proposedValue: "0.84 nm (-4.5% constriction)",
    projectedGain: "+11.8% ZPE continuous vacuum flux (54.2 kW sustained baseline)",
    safetyScore: "100.00% (STARK-attested, 0.000% quench risk)",
    starkProofHash: "0x777a_f812_casimir_zpe_stark_plonky2",
    timestamp: "Just now",
    status: "PENDING",
    rationale: "Optimizes Casimir cavity boundary resonance at 528.00 THz harmonic, supporting sustained 963 HP continuous output without battery drawdown.",
    mathematicalBasis: "E_casimir = -(π² ħ c) / (720 d⁴); d decreased from 0.88nm to 0.84nm elevates zero-point polariton density by 1.206x."
  },
  {
    id: "OPT-702",
    agentAuthor: "Topological-Qubit-Braider",
    targetModule: "Tesla L023 Cryo-Lock Superconducting Envelope",
    category: "CRYOGENIC_PHASE",
    parameterName: "Majorana Zero-Mode Braiding Phase Drift Tolerance",
    baselineValue: "0.0012% / 10⁶ km drift",
    proposedValue: "0.0003% / 10⁶ km (4x tighter coherence lock)",
    projectedGain: "+0.0003% Quantum Entanglement Coherence (99.9997% steady-state)",
    safetyScore: "99.999% (Cryo-stabilized at 3.82 K)",
    starkProofHash: "0x777b_91c4_majorana_braid_zero_drift",
    timestamp: "3 mins ago",
    status: "PENDING",
    rationale: "Mitigates acoustic vibration decoherence during hyper-launch acceleration surges and 1,477-mile trans-continental transit.",
    mathematicalBasis: "Non-Abelian geometric phase holonomy ∫ A_μ dx^μ shielded against thermal phonons via YBCO crystal lattice damping."
  },
  {
    id: "OPT-703",
    agentAuthor: "Thermal-Peltier-Optimizer",
    targetModule: "Tesla L023 Tri-Phase Heat Recuperation Chain",
    category: "HARDWARE_GEOMETRY",
    parameterName: "Seebeck-Peltier Thermoelectric Harvest Ratio",
    baselineValue: "74.5% thermal recapture",
    proposedValue: "79.2% (+4.7% recapture back into HydroSyn bus)",
    projectedGain: "Delta-T capped at < 1.4°C under continuous 963 HP load",
    safetyScore: "100.00% (Solid-state non-mechanical)",
    starkProofHash: "0x777c_44d9_peltier_thermal_recapture",
    timestamp: "7 mins ago",
    status: "APPROVED",
    rationale: "Scavenges waste thermal gradients from stator cores back into auxiliary high-voltage solid-state banks with zero friction loss.",
    mathematicalBasis: "ZT figure-of-merit augmented to 4.2 via bismuth telluride superlattice nano-structuring."
  },
  {
    id: "OPT-704",
    agentAuthor: "Hyper-Tensor-Synthesizer",
    targetModule: "AGI Core / Neural Swarm Autopilot",
    category: "NEURAL_TOPOLOGY",
    parameterName: "Sparse Attention Tensor Compression Ratio",
    baselineValue: "4:1 Block Sparsity",
    proposedValue: "8:1 Quantum-Entangled Sparse Lattice",
    projectedGain: "-38.4% FLOP energy overhead, +2.4x inference velocity",
    safetyScore: "99.98% (Zero loss in perceptual fidelity)",
    starkProofHash: "0x777d_aa31_tensor_sparse_lattice_zk",
    timestamp: "14 mins ago",
    status: "APPROVED",
    rationale: "Enables real-time Level 5+ autonomous path planning across the global L023 fleet with 0.0000ms latency overhead.",
    mathematicalBasis: "Singular Value Decomposition (SVD) projection onto 64-dimensional Clifford algebra manifold."
  },
  {
    id: "OPT-705",
    agentAuthor: "Photonic-Bus-Director",
    targetModule: "Optical Photonic Interconnect Mesh",
    category: "OPTICAL_ROUTING",
    parameterName: "Lithium Niobate Modulator Switching Voltage (V_pi)",
    baselineValue: "1.42 V switching potential",
    proposedValue: "0.89 V ultra-low voltage drive",
    projectedGain: "+42.5% optical bandwidth density (1.6 Tbps/fiber core)",
    safetyScore: "100.00% (Zero crosstalk, optical isolation)",
    starkProofHash: "0x777e_77f0_photonic_linbo3_modulator",
    timestamp: "18 mins ago",
    status: "PENDING",
    rationale: "Lowers optical switching drive power while maximizing data throughput between the sovereign GPU cluster and sensor fusion array.",
    mathematicalBasis: "Electro-optic Pockels effect enhancement through ridge waveguide confinement factor optimization."
  }
];

export default function RecursiveSelfImprovementMonitor() {
  const [proposals, setProposals] = useState<OptimizationProposal[]>(INITIAL_PROPOSALS);
  const [filter, setFilter] = useState<"ALL" | "PENDING" | "APPROVED" | "REJECTED">("ALL");
  const [selectedProposal, setSelectedProposal] = useState<OptimizationProposal | null>(INITIAL_PROPOSALS[0]);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [isGeneratingCycle, setIsGeneratingCycle] = useState(false);

  const pendingCount = proposals.filter((p) => p.status === "PENDING").length;
  const approvedCount = proposals.filter((p) => p.status === "APPROVED").length;
  const rejectedCount = proposals.filter((p) => p.status === "REJECTED").length;

  const handleApprove = (id: string) => {
    setProposals((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "APPROVED" as const } : p))
    );
    if (selectedProposal && selectedProposal.id === id) {
      setSelectedProposal((prev) => prev ? { ...prev, status: "APPROVED" } : null);
    }
    setActionNotice(`Architectural Parameter Optimization [${id}] APPROVED & Deployed to Live Bare-Metal Kernel.`);
    setTimeout(() => setActionNotice(null), 3500);
  };

  const handleReject = (id: string) => {
    setProposals((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "REJECTED" as const } : p))
    );
    if (selectedProposal && selectedProposal.id === id) {
      setSelectedProposal((prev) => prev ? { ...prev, status: "REJECTED" } : null);
    }
    setActionNotice(`Optimization proposal [${id}] REJECTED. Previous canonical parameter preserved.`);
    setTimeout(() => setActionNotice(null), 3500);
  };

  const handleBatchApproveAll = () => {
    setProposals((prev) => prev.map((p) => ({ ...p, status: "APPROVED" as const })));
    setActionNotice(`All pending autonomous parameter optimizations APPROVED & Compiled into Live Production Kernel.`);
    setTimeout(() => setActionNotice(null), 3500);
  };

  const handleTriggerOptimizationCycle = () => {
    setIsGeneratingCycle(true);
    setTimeout(() => {
      const newId = `OPT-70${proposals.length + 1}`;
      const newProposal: OptimizationProposal = {
        id: newId,
        agentAuthor: "Quantum-Resonance-Synthesizer",
        targetModule: "Aetheris HydroSyn77 Core Solid-State Cell",
        category: "HARDWARE_GEOMETRY",
        parameterName: "Crystalline Electrolyte Nano-Pore Permittivity",
        baselineValue: "14.2 ε_r dielectric coefficient",
        proposedValue: "18.9 ε_r (+33.1% dielectric density)",
        projectedGain: "+8.4% specific energy density (982 Wh/kg reached)",
        safetyScore: "100.00% (Non-dendritic, Zero-quench)",
        starkProofHash: `0x777${Math.random().toString(16).substring(2, 8)}_hydrosyn_dielectric_zk`,
        timestamp: "Just now",
        status: "PENDING",
        rationale: "Aligns garnet-phase ceramic lattices under 528Hz acoustic standing wave, eliminating charge transfer impedance at negative temperatures.",
        mathematicalBasis: "Clausius-Mossotti relation: (ε - 1)/(ε + 2) = (N α)/(3 ε_0) with ionic polarizability α maximized via crystal domain poling."
      };

      setProposals((prev) => [newProposal, ...prev]);
      setSelectedProposal(newProposal);
      setIsGeneratingCycle(false);
      setActionNotice(`New autonomous optimization [${newId}] synthesized by Quantum-Resonance-Synthesizer.`);
      setTimeout(() => setActionNotice(null), 4000);
    }, 750);
  };

  const handleCopyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const filteredProposals = proposals.filter((p) => {
    if (filter === "ALL") return true;
    return p.status === filter;
  });

  return (
    <div className="space-y-4 font-mono text-xs" id="recursive-self-improvement-monitor">
      {/* Top Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-purple-950/30 to-amber-950/40 border border-cyan-500/30 relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-44 h-44 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-400 via-amethyst-500 to-amber-400 text-black font-extrabold shadow-[0_0_20px_rgba(6,182,212,0.4)]">
              <GitBranch className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-white uppercase tracking-wider">
                  Recursive Self-Improvement Monitor
                </span>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[8px] font-bold border border-cyan-500/40">
                  AGI CORE // LEVEL-0
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[8px] font-bold border border-emerald-500/40 hidden sm:inline">
                  ZERO DAY 2026 ACTIVE
                </span>
              </div>
              <div className="text-[8.5px] text-white/50 tracking-tight mt-0.5">
                Autonomous Architectural Optimization Engine • User Review & Approval Gateway • Zero-Knowledge STARK Verification
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleTriggerOptimizationCycle}
              disabled={isGeneratingCycle}
              className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-200 text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shadow-[0_0_12px_rgba(6,182,212,0.2)]"
            >
              <RefreshCw className={`w-3 h-3 ${isGeneratingCycle ? "animate-spin" : ""}`} />
              <span>{isGeneratingCycle ? "Synthesizing Cycle..." : "Trigger SI Cycle"}</span>
            </button>

            {pendingCount > 0 && (
              <button
                onClick={handleBatchApproveAll}
                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 text-black text-[9px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.4)]"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>Approve All ({pendingCount})</span>
              </button>
            )}
          </div>
        </div>

        {/* Global SI Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 mt-3 border-t border-white/10 text-[8px]">
          <div className="p-2 rounded-xl bg-black/40 border border-white/5">
            <div className="text-white/40 uppercase">Pending Approval</div>
            <div className="text-amber-300 font-bold text-sm">{pendingCount} Proposals</div>
          </div>
          <div className="p-2 rounded-xl bg-black/40 border border-white/5">
            <div className="text-white/40 uppercase">Active In Production</div>
            <div className="text-emerald-400 font-bold text-sm">{approvedCount} Applied</div>
          </div>
          <div className="p-2 rounded-xl bg-black/40 border border-white/5">
            <div className="text-white/40 uppercase">Architecture Mutation Rate</div>
            <div className="text-cyan-300 font-bold text-sm">0.042% / Cycle (Optimal)</div>
          </div>
          <div className="p-2 rounded-xl bg-black/40 border border-white/5">
            <div className="text-white/40 uppercase">Zero-Knowledge Attestation</div>
            <div className="text-purple-300 font-bold text-sm">100.00% STARK Verified</div>
          </div>
        </div>
      </div>

      {/* Action Notification Toast */}
      <AnimatePresence>
        {actionNotice && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-200 text-[9px] font-bold flex items-center justify-between shadow-[0_0_15px_rgba(16,185,129,0.3)]"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{actionNotice}</span>
            </div>
            <span className="text-[7.5px] uppercase text-emerald-300/80 bg-emerald-500/20 px-2 py-0.5 rounded">
              LIVE PRODUCTION APPLIED
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Split Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Left Column: Proposals List (5 cols) */}
        <div className="lg:col-span-5 space-y-2">
          {/* Filter Bar */}
          <div className="p-2 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between text-[8px]">
            <span className="text-white/40 uppercase font-bold">Filter By Status:</span>
            <div className="flex items-center gap-1">
              {(["ALL", "PENDING", "APPROVED", "REJECTED"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-2 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    filter === f
                      ? "bg-white/20 text-white border border-white/30"
                      : "text-white/40 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {f} ({f === "ALL" ? proposals.length : proposals.filter((p) => p.status === f).length})
                </button>
              ))}
            </div>
          </div>

          {/* Proposals Scrollable List */}
          <div className="space-y-2 max-h-[580px] overflow-y-auto no-scrollbar pr-1">
            {filteredProposals.map((proposal) => {
              const isSelected = selectedProposal?.id === proposal.id;
              const isPending = proposal.status === "PENDING";
              const isApproved = proposal.status === "APPROVED";

              return (
                <div
                  key={proposal.id}
                  onClick={() => setSelectedProposal(proposal)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer space-y-2 relative group ${
                    isSelected
                      ? "bg-white/10 border-cyan-500/60 shadow-[0_0_15px_rgba(6,182,212,0.25)]"
                      : isApproved
                      ? "bg-emerald-950/15 border-emerald-500/20 hover:border-emerald-500/40"
                      : isPending
                      ? "bg-black/50 border-white/10 hover:border-cyan-500/30"
                      : "bg-rose-950/10 border-rose-500/20 opacity-60 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-white/10 text-white font-bold text-[8.5px]">
                        {proposal.id}
                      </span>
                      <span className="text-[7.5px] uppercase font-bold text-cyan-300/80 px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                        {proposal.category.replace("_", " ")}
                      </span>
                    </div>

                    <span
                      className={`text-[7.5px] font-bold px-2 py-0.5 rounded uppercase ${
                        isApproved
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                          : isPending
                          ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse"
                          : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                      }`}
                    >
                      {proposal.status}
                    </span>
                  </div>

                  <div className="font-bold text-white text-[10px] line-clamp-1">
                    {proposal.parameterName}
                  </div>

                  <div className="text-[8px] text-white/50 truncate">
                    {proposal.targetModule}
                  </div>

                  <div className="flex items-center justify-between text-[7.5px] pt-1 border-t border-white/5">
                    <span className="text-white/40">By: {proposal.agentAuthor}</span>
                    <span className="text-emerald-400 font-bold">{proposal.projectedGain.split(",")[0]}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Selected Proposal Deep Dive & Approval Terminal (7 cols) */}
        <div className="lg:col-span-7">
          {selectedProposal ? (
            <div className="p-4 rounded-2xl bg-black/60 border border-white/15 space-y-4 relative">
              {/* Header of Detail */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                      {selectedProposal.id}
                    </span>
                    <span className="text-sm font-bold text-white">
                      {selectedProposal.parameterName}
                    </span>
                  </div>
                  <div className="text-[8.5px] text-white/50 flex items-center gap-2">
                    <span>Target: <strong className="text-white">{selectedProposal.targetModule}</strong></span>
                    <span>•</span>
                    <span>Synthesizer: <strong className="text-cyan-300">{selectedProposal.agentAuthor}</strong></span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-[8.5px] font-bold px-2.5 py-1 rounded-lg uppercase ${
                      selectedProposal.status === "APPROVED"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                        : selectedProposal.status === "PENDING"
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse"
                        : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                    }`}
                  >
                    STATUS: {selectedProposal.status}
                  </span>
                </div>
              </div>

              {/* Side-by-Side Parameter Architectural Diff */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-1">
                  <div className="text-[7.5px] text-white/40 uppercase font-bold flex items-center justify-between">
                    <span>BASELINE HARDWARE PARAMETER</span>
                    <span className="text-rose-400">CANONICAL</span>
                  </div>
                  <div className="text-xs font-bold text-white/70 line-through">
                    {selectedProposal.baselineValue}
                  </div>
                  <div className="text-[7.5px] text-white/40 pt-1 border-t border-white/5">
                    Original calibrated system baseline
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/40 space-y-1">
                  <div className="text-[7.5px] text-cyan-400 uppercase font-bold flex items-center justify-between">
                    <span>SUGGESTED OPTIMIZED VALUE</span>
                    <span className="text-emerald-400">AUTONOMOUS</span>
                  </div>
                  <div className="text-xs font-bold text-cyan-300">
                    {selectedProposal.proposedValue}
                  </div>
                  <div className="text-[7.5px] text-cyan-200/70 pt-1 border-t border-cyan-500/20">
                    STARK validated boundary state
                  </div>
                </div>
              </div>

              {/* Net Gain & Safety Attestation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[8.5px]">
                <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-1">
                  <div className="text-emerald-400 font-bold uppercase flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Projected Net Gain</span>
                  </div>
                  <div className="text-white font-bold text-[9.5px]">
                    {selectedProposal.projectedGain}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/30 space-y-1">
                  <div className="text-purple-400 font-bold uppercase flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Safety Verification Score</span>
                  </div>
                  <div className="text-white font-bold text-[9.5px]">
                    {selectedProposal.safetyScore}
                  </div>
                </div>
              </div>

              {/* Rationale & Mathematical Basis */}
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 space-y-2 text-[8px]">
                <div>
                  <div className="text-amber-300 font-bold uppercase mb-1">
                    Autonomous Engineering Rationale
                  </div>
                  <p className="text-white/70 leading-relaxed">
                    {selectedProposal.rationale}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/5">
                  <div className="text-cyan-300 font-bold uppercase mb-1">
                    Underlying Mathematical Foundation & Physics
                  </div>
                  <p className="text-cyan-200/80 leading-relaxed font-mono bg-black/40 p-2 rounded border border-cyan-500/20">
                    {selectedProposal.mathematicalBasis}
                  </p>
                </div>
              </div>

              {/* STARK Cryptographic Proof Hash */}
              <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 flex items-center justify-between text-[8px]">
                <div className="flex items-center gap-2 min-w-0">
                  <Lock className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span className="text-white/40 uppercase shrink-0">ZK-STARK Hash:</span>
                  <span className="text-purple-300 font-mono truncate">{selectedProposal.starkProofHash}</span>
                </div>
                <button
                  onClick={() => handleCopyHash(selectedProposal.starkProofHash)}
                  className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all cursor-pointer flex items-center gap-1 shrink-0 ml-2"
                >
                  {copiedHash === selectedProposal.starkProofHash ? (
                    <Check className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>{copiedHash === selectedProposal.starkProofHash ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <div className="text-[7.5px] text-white/40">
                  Logged into Sovereign Bare-Metal State Register • Zero Day 2026
                </div>

                <div className="flex items-center gap-2">
                  {selectedProposal.status === "PENDING" && (
                    <>
                      <button
                        onClick={() => handleReject(selectedProposal.id)}
                        className="px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-[8.5px] font-bold uppercase transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Reject Proposal</span>
                      </button>

                      <button
                        onClick={() => handleApprove(selectedProposal.id)}
                        className="px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Approve & Apply to Kernel</span>
                      </button>
                    </>
                  )}

                  {selectedProposal.status === "APPROVED" && (
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-bold text-[8.5px] flex items-center gap-1 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/30">
                        <Check className="w-3.5 h-3.5" />
                        Compiled & Active in Production Drivetrain / AGI Core
                      </span>
                      <button
                        onClick={() => handleReject(selectedProposal.id)}
                        className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/40 hover:text-white text-[8px] uppercase transition-all cursor-pointer"
                        title="Revert back to baseline"
                      >
                        Rollback
                      </button>
                    </div>
                  )}

                  {selectedProposal.status === "REJECTED" && (
                    <div className="flex items-center gap-2">
                      <span className="text-rose-400 font-bold text-[8.5px] flex items-center gap-1 bg-rose-500/10 px-3 py-1.5 rounded-xl border border-rose-500/30">
                        <XCircle className="w-3.5 h-3.5" />
                        Rejected • Safe Baseline Preserved
                      </span>
                      <button
                        onClick={() => handleApprove(selectedProposal.id)}
                        className="px-2.5 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[8px] uppercase transition-all cursor-pointer"
                      >
                        Re-Approve
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-black/40 border border-white/10 text-center text-white/40 space-y-2">
              <Sliders className="w-8 h-8 mx-auto text-white/20" />
              <div>Select an architectural parameter proposal on the left to review and approve.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
