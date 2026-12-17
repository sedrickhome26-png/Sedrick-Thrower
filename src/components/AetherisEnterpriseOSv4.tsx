/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldAlert,
  ShieldCheck,
  Cpu,
  Server,
  Zap,
  Lock,
  Layers,
  Sparkles,
  Activity,
  HardDrive,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Sliders,
  Terminal,
  Key,
  Globe2,
  Atom,
  Database,
  Radio,
  BarChart3,
  Flame,
  Check
} from "lucide-react";

type OSModuleTab = "CORE_KERNEL" | "SECURITY_ENCLAVE" | "RESOURCE_FABRIC" | "SI_SWARM_ORCHESTRATOR";

interface ResourceMetric {
  name: string;
  usagePct: number;
  allocated: string;
  total: string;
  status: "OPTIMAL" | "NOMINAL" | "THROTTLED";
}

interface SelfOptimizationProposal {
  id: string;
  module: string;
  description: string;
  projectedGain: string;
  riskScore: "ZERO" | "NEGLIGIBLE";
  status: "PENDING" | "APPROVED" | "EXECUTED";
}

export default function AetherisEnterpriseOSv4() {
  const [activeTab, setActiveTab] = useState<OSModuleTab>("CORE_KERNEL");
  const [isAuditing, setIsAuditing] = useState<boolean>(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Core OS v4 Status Telemetry
  const [kernelUptime, setKernelUptime] = useState<string>("99.9999% (Continuous)");
  const [consensusLatencyUs, setConsensusLatencyUs] = useState<number>(420); // microseconds
  const [activeSwarmAgents, setActiveSwarmAgents] = useState<number>(144000);
  const [quantumSecurityLevel, setQuantumSecurityLevel] = useState<string>("ML-KEM-1024 (Post-Quantum)");
  const [activeThreads, setActiveThreads] = useState<number>(1048576);

  // Dynamic Resource Metrics
  const [resources, setResources] = useState<ResourceMetric[]>([
    {
      name: "Neuromorphic QTU Compute",
      usagePct: 42.4,
      allocated: "443.5 PFLOPS",
      total: "1,048 PFLOPS",
      status: "OPTIMAL"
    },
    {
      name: "Unified Crystalline Memory Fabric",
      usagePct: 38.6,
      allocated: "98.8 TB",
      total: "256.0 TB",
      status: "OPTIMAL"
    },
    {
      name: "Planetary Optical Bus Throughput",
      usagePct: 61.2,
      allocated: "734.4 Gbps",
      total: "1.20 Tbps",
      status: "NOMINAL"
    },
    {
      name: "ZPE & Solar Thermodynamic Budget",
      usagePct: 29.5,
      allocated: "28.4 kW",
      total: "96.3 kW",
      status: "OPTIMAL"
    }
  ]);

  // Self-Optimization Proposals (Recursive Self-Improvement for SI Agentic Level 0)
  const [proposals, setProposals] = useState<SelfOptimizationProposal[]>([
    {
      id: "OPT-0941",
      module: "AETHERIS-BUS v4.2",
      description: "Compress pub/sub message serialization headers from 64-byte to 16-byte bitmasks.",
      projectedGain: "+18.4% Inter-Agent Throughput / -42μs Latency",
      riskScore: "ZERO",
      status: "PENDING"
    },
    {
      id: "OPT-0942",
      module: "Casimir Vacuum Thermals",
      description: "Increase cryo-loop Peltier scavenging frequency to match micro-acceleration pulses.",
      projectedGain: "+1.2% Net Thermodynamic Energy Recapture",
      riskScore: "NEGLIGIBLE",
      status: "PENDING"
    },
    {
      id: "OPT-0943",
      module: "Post-Quantum Key Schedule",
      description: "Pre-compute lattice basis reductions during idle orbital nadir phases.",
      projectedGain: "-3.8ms Auth Handshake Delay on Ground Stations",
      riskScore: "ZERO",
      status: "EXECUTED"
    }
  ]);

  // Dynamic Telemetry Micro-fluctuations
  useEffect(() => {
    const timer = setInterval(() => {
      setConsensusLatencyUs(prev => Math.round(418 + Math.sin(Date.now() / 2000) * 8));
      setResources(prev => prev.map((r, i) => {
        const delta = (Math.sin(Date.now() / (3000 + i * 500)) * 1.2);
        return {
          ...r,
          usagePct: Number(Math.max(15, Math.min(95, r.usagePct + delta)).toFixed(1))
        };
      }));
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const handleApproveProposal = (id: string) => {
    setProposals(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, status: "APPROVED" };
      }
      return p;
    }));

    setNotification(`Optimization Proposal ${id} Approved // Compiled to Level 0 Kernel`);

    setTimeout(() => {
      setProposals(prev => prev.map(p => {
        if (p.id === id) {
          return { ...p, status: "EXECUTED" };
        }
        return p;
      }));
      setNotification(`Optimization ${id} Executed Live Across All 144k Witnessing Nodes`);
      setTimeout(() => setNotification(null), 3500);
    }, 1200);
  };

  const handleRunSystemAudit = () => {
    setIsAuditing(true);
    setNotification("Executing Zero-Trust Enclave Cryptographic Audit & Memory Scrubbing...");

    setTimeout(() => {
      setIsAuditing(false);
      setNotification("Enterprise OS v4 Audit Complete // Zero Faults // 100% Lattice Integrity Verified");
      setTimeout(() => setNotification(null), 4000);
    }, 1400);
  };

  return (
    <div className="space-y-4">
      {/* Top Banner: Enterprise OS v4 Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-gradient-to-r from-purple-950/70 via-slate-900 to-cyan-950/60 border border-purple-500/40 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40 relative">
            <Globe2 className="w-5 h-5 text-purple-300 animate-[spin_20s_linear_infinite]" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-white tracking-wider">
                AETHERIS SOVEREIGN ULTRA PLANETARY ENTERPRISE OS v4
              </span>
              <span className="px-1.5 py-0.2 rounded text-[8px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                ACTIVE V4.8.2
              </span>
            </div>
            <div className="text-[9px] font-mono text-cyan-300/80 flex items-center gap-2 mt-0.5">
              <span>SI Agentic Level 0 Integrated</span>
              <span>•</span>
              <span className="text-purple-300">Consensus: {consensusLatencyUs} μs</span>
              <span>•</span>
              <span className="text-white/60">Nodes: 144k Witnessing</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRunSystemAudit}
            disabled={isAuditing}
            className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[9px] font-mono font-bold text-white flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${isAuditing ? "animate-spin" : ""}`} />
            <span>{isAuditing ? "Auditing..." : "Run Enclave Audit"}</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1 rounded-xl bg-black/40 border border-white/5">
        <button
          onClick={() => setActiveTab("CORE_KERNEL")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            activeTab === "CORE_KERNEL"
              ? "bg-purple-600/30 text-purple-200 border border-purple-500/50 shadow-[0_0_10px_rgba(168,85,247,0.3)]"
              : "text-white/40 hover:text-white hover:bg-white/5"
          }`}
        >
          <Cpu className="w-3 h-3 text-purple-400" />
          <span>Core Microkernel & Bus</span>
        </button>

        <button
          onClick={() => setActiveTab("SECURITY_ENCLAVE")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            activeTab === "SECURITY_ENCLAVE"
              ? "bg-purple-600/30 text-purple-200 border border-purple-500/50 shadow-[0_0_10px_rgba(168,85,247,0.3)]"
              : "text-white/40 hover:text-white hover:bg-white/5"
          }`}
        >
          <Lock className="w-3 h-3 text-emerald-400" />
          <span>Zero-Trust Security Enclave</span>
        </button>

        <button
          onClick={() => setActiveTab("RESOURCE_FABRIC")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            activeTab === "RESOURCE_FABRIC"
              ? "bg-purple-600/30 text-purple-200 border border-purple-500/50 shadow-[0_0_10px_rgba(168,85,247,0.3)]"
              : "text-white/40 hover:text-white hover:bg-white/5"
          }`}
        >
          <Server className="w-3 h-3 text-cyan-400" />
          <span>Resource Management Fabric</span>
        </button>

        <button
          onClick={() => setActiveTab("SI_SWARM_ORCHESTRATOR")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            activeTab === "SI_SWARM_ORCHESTRATOR"
              ? "bg-purple-600/30 text-purple-200 border border-purple-500/50 shadow-[0_0_10px_rgba(168,85,247,0.3)]"
              : "text-white/40 hover:text-white hover:bg-white/5"
          }`}
        >
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>SI Agentic Level 0 & Self-Improvement</span>
        </button>
      </div>

      {/* Notification Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="p-2.5 rounded-xl bg-purple-950/90 border border-cyan-400/40 text-[9px] font-mono text-cyan-200 flex items-center justify-between shadow-2xl backdrop-blur-md"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>{notification}</span>
            </div>
            <button
              onClick={() => setNotification(null)}
              className="text-[8px] text-white/40 hover:text-white"
            >
              DISMISS
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Content Views */}
      <AnimatePresence mode="wait">
        {activeTab === "CORE_KERNEL" && (
          <motion.div
            key="CORE_KERNEL"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[8px] font-mono text-white/40 uppercase">Consensus Latency</div>
                <div className="text-xl font-mono font-bold text-cyan-300 mt-1">{consensusLatencyUs} μs</div>
                <div className="text-[8px] font-mono text-white/40 mt-1">Level 0 Microsecond Loop</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[8px] font-mono text-white/40 uppercase">Active Threads</div>
                <div className="text-xl font-mono font-bold text-white mt-1">1,048,576</div>
                <div className="text-[8px] font-mono text-emerald-400 mt-1">Zero Lock Contention</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[8px] font-mono text-white/40 uppercase">Kernel Uptime</div>
                <div className="text-xl font-mono font-bold text-emerald-300 mt-1">99.9999%</div>
                <div className="text-[8px] font-mono text-white/40 mt-1">Fault-Tolerant Hot Patch</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[8px] font-mono text-white/40 uppercase">IPC Microkernel Bus</div>
                <div className="text-xl font-mono font-bold text-purple-300 mt-1">Zero-Copy</div>
                <div className="text-[8px] font-mono text-white/40 mt-1">AETHERIS-BUS v4.2</div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-2">
              <div className="text-[10px] font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>Microkernel Subsystem Architecture</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[9px] font-mono pt-1">
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
                  <span className="text-purple-300 font-bold">1. Autonomous Task Dispatcher</span>
                  <p className="text-white/60 leading-snug">Priority preemptive scheduler for telemetry streams, quantum tensor calculations, and thermal safety loops.</p>
                </div>
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
                  <span className="text-cyan-300 font-bold">2. Shared Memory IPC Rail</span>
                  <p className="text-white/60 leading-snug">Lockless ring-buffer data exchanges passing over 1.2 Terabits/second between edge and host cores.</p>
                </div>
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
                  <span className="text-emerald-300 font-bold">3. Live Micro-Kernel Hot-Patching</span>
                  <p className="text-white/60 leading-snug">Continuous in-memory updates with zero restart requirements and atomic rollout rollbacks.</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "SECURITY_ENCLAVE" && (
          <motion.div
            key="SECURITY_ENCLAVE"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-3"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-mono text-xs font-bold uppercase">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Post-Quantum Lattice Crypto</span>
                </div>
                <p className="text-[9px] font-mono text-white/70 leading-relaxed">
                  Hardware-enforced ML-KEM-1024 and ML-DSA lattice signature validation. Immune to Shor's quantum factoring algorithms across all telemetry buses.
                </p>
                <div className="text-[8px] font-mono text-cyan-300 pt-1 border-t border-white/5">
                  Status: Active Hardware HSM Enclave
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-purple-300 font-mono text-xs font-bold uppercase">
                  <Key className="w-4 h-4 text-purple-400" />
                  <span>Sovereign Multi-Tenant RBAC</span>
                </div>
                <p className="text-[9px] font-mono text-white/70 leading-relaxed">
                  Cryptographic capability tokens enforcing zero-trust role segregation between autonomous navigation, financial liquidity bridges, and propulsion sub-routines.
                </p>
                <div className="text-[8px] font-mono text-purple-300 pt-1 border-t border-white/5">
                  Authority: Level 0 Autonomous Sovereign
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs font-bold uppercase">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  <span>Tamper-Evident Merkle Audit</span>
                </div>
                <p className="text-[9px] font-mono text-white/70 leading-relaxed">
                  Every state transition and diagnostic telemetry frame is appended to an immutable SHA-256 Merkle chain with live mathematical integrity proofs.
                </p>
                <div className="text-[8px] font-mono text-emerald-300 pt-1 border-t border-white/5">
                  Verification: 100.00% Tamper Proof
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "RESOURCE_FABRIC" && (
          <motion.div
            key="RESOURCE_FABRIC"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-3"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {resources.map((res) => (
                <div key={res.name} className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2">
                  <div className="flex items-center justify-between text-[9px] font-mono">
                    <span className="text-white font-bold">{res.name}</span>
                    <span className="text-cyan-300 font-bold">{res.usagePct}% Active</span>
                  </div>

                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 h-full transition-all duration-500"
                      style={{ width: `${res.usagePct}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[8px] font-mono text-white/40 pt-1 border-t border-white/5">
                    <span>Allocated: <strong className="text-white">{res.allocated}</strong></span>
                    <span>Cap: <strong className="text-white">{res.total}</strong></span>
                    <span className="text-emerald-400 font-bold">{res.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === "SI_SWARM_ORCHESTRATOR" && (
          <motion.div
            key="SI_SWARM_ORCHESTRATOR"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-3"
          >
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                    Recursive Self-Improvement & Parameter Optimizer (SI Agentic Level 0)
                  </span>
                </div>
                <span className="text-[8px] font-mono text-cyan-300 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20">
                  Swarm Consensus: 144k Witnessing Nodes
                </span>
              </div>

              <div className="space-y-2">
                {proposals.map((prop) => (
                  <div
                    key={prop.id}
                    className="p-3 rounded-lg bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[9px] font-mono"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-purple-300 font-bold">{prop.id}</span>
                        <span className="text-white/40">[{prop.module}]</span>
                        <span className="px-1.5 py-0.2 rounded text-[7.5px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                          Risk: {prop.riskScore}
                        </span>
                      </div>
                      <div className="text-white/80">{prop.description}</div>
                      <div className="text-cyan-300 font-bold">{prop.projectedGain}</div>
                    </div>

                    <div className="shrink-0 flex items-center gap-2">
                      {prop.status === "PENDING" ? (
                        <button
                          onClick={() => handleApproveProposal(prop.id)}
                          className="px-3 py-1.5 rounded-lg bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/50 text-white font-bold uppercase transition-all shadow-[0_0_8px_rgba(168,85,247,0.3)] flex items-center gap-1.5 cursor-pointer"
                        >
                          <Check className="w-3 h-3 text-cyan-300" />
                          <span>Approve & Deploy</span>
                        </button>
                      ) : prop.status === "APPROVED" ? (
                        <span className="px-2.5 py-1 rounded text-[8px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 animate-pulse">
                          Compiling & Hot-Patching...
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded text-[8px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          <span>Live In Kernel</span>
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
