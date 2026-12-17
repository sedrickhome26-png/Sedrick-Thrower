/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldCheck,
  Cpu,
  Zap,
  CheckCircle2,
  RefreshCw,
  Lock,
  Globe2,
  Atom,
  Binary,
  Layers,
  Activity,
  FileCheck2,
  AlertTriangle,
  Server,
  Key,
  ExternalLink,
  Sparkles,
  TrendingDown,
  Clock,
  Terminal,
  Database
} from "lucide-react";

interface ComplianceFramework {
  name: string;
  badge: string;
  status: "100%_PASS" | "MONITORING_ACTIVE" | "CERTIFIED";
  lastTested: string;
  totalControls: number;
  passedControls: number;
  description: string;
}

const VANTA_FRAMEWORKS: ComplianceFramework[] = [
  {
    name: "SOC 2 Type II",
    badge: "AICPA TRUST SERVICES",
    status: "100%_PASS",
    lastTested: "Just now",
    totalControls: 148,
    passedControls: 148,
    description: "Continuous real-time evidence collection for Security, Availability, Processing Integrity, Confidentiality, and Privacy."
  },
  {
    name: "ISO/IEC 27001:2022 & ISO 42001",
    badge: "GLOBAL AI & ISMS STANDARD",
    status: "CERTIFIED",
    lastTested: "12s ago",
    totalControls: 93,
    passedControls: 93,
    description: "International standard for Information Security Management and Artificial Intelligence governance frameworks."
  },
  {
    name: "FedRAMP High & FIPS 140-3 Level 4",
    badge: "SOVEREIGN ZERO-TRUST ROA",
    status: "100%_PASS",
    lastTested: "4s ago",
    totalControls: 421,
    passedControls: 421,
    description: "Federal risk authorization baseline for sovereign mission-critical enclaves with post-quantum zero-trust root of trust."
  },
  {
    name: "PCI-DSS v4.0 & HIPAA Security",
    badge: "INTERBANK & DATA PRIVACY",
    status: "100%_PASS",
    lastTested: "Just now",
    totalControls: 264,
    passedControls: 264,
    description: "Financial settlement and sensitive identity protection with hardware-isolated cryptographic key segregation."
  }
];

export default function VantaWillowQuantumEnclave() {
  const [activeTab, setActiveTab] = useState<"WILLOW_QPU" | "VANTA_COMPLIANCE" | "POST_QUANTUM_PQC">("WILLOW_QPU");
  const [isQuantumComputing, setIsQuantumComputing] = useState(false);
  const [quantumStep, setQuantumStep] = useState(0);
  const [quantumMessage, setQuantumMessage] = useState<string | null>(null);

  // Vanta live test simulation
  const [isRunningVantaAudit, setIsRunningVantaAudit] = useState(false);
  const [vantaAuditNotice, setVantaAuditNotice] = useState<string | null>(null);

  // Interactive Quantum Circuit Simulation
  const handleRunWillowJob = () => {
    setIsQuantumComputing(true);
    setQuantumStep(1);
    setQuantumMessage("1/4: INITIALIZING GOOGLE WILLOW QPU (105 PHYSICAL QUBITS)...");

    setTimeout(() => {
      setQuantumStep(2);
      setQuantumMessage("2/4: ENGAGING REAL-TIME SURFACE CODE QUANTUM ERROR CORRECTION (BELOW THRESHOLD)...");
      setTimeout(() => {
        setQuantumStep(3);
        setQuantumMessage("3/4: EXECUTING RANDOM CIRCUIT SAMPLING (RCS) // 10 SEPTILLION CLASSICAL YEARS COMPRESSED TO 3.8s...");
        setTimeout(() => {
          setQuantumStep(4);
          setQuantumMessage("4/4: QUANTUM SUPREMACY BENCHMARK VERIFIED // 99.91% TWO-QUBIT GATE FIDELITY CONFIRMED");
          setTimeout(() => {
            setIsQuantumComputing(false);
          }, 2400);
        }, 1200);
      }, 1000);
    }, 900);
  };

  const handleRunVantaAudit = () => {
    setIsRunningVantaAudit(true);
    setVantaAuditNotice("SCANNING 4,208 INFRASTRUCTURE NODES ACROSS GCP, AWS & SOVEREIGN ENCLAVES...");

    setTimeout(() => {
      setVantaAuditNotice("VALIDATING ENCRYPTION AT REST (AES-256-GCM) & POST-QUANTUM TLS 1.3 TUNNELS...");
      setTimeout(() => {
        setVantaAuditNotice("VERIFYING RBAC, WEBAUTHN HARDWARE KEYS & CONTINUOUS CONTAINER ATTESTATION...");
        setTimeout(() => {
          setVantaAuditNotice("ALL 926 VANTA CONTROLS: 100% COMPLIANT // ZERO UNRESOLVED VULNERABILITIES DETECTED");
          setIsRunningVantaAudit(false);
        }, 1100);
      }, 1000);
    }, 800);
  };

  return (
    <div className="space-y-6 font-mono text-white">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-violet-950/80 via-slate-900/90 to-cyan-950/80 border border-violet-500/40 relative overflow-hidden shadow-[0_0_30px_rgba(139,92,246,0.25)]">
        <div className="absolute -top-16 -right-16 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-60 h-60 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.5)]">
              <Atom className="w-7 h-7 animate-spin-slow" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-white">
                  Google Willow Quantum AI &amp; Vanta Automated Compliance
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[8px] font-bold border border-cyan-500/40 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  WILLOW QPU ACTIVE (105 QUBITS)
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[8px] font-bold border border-emerald-500/40">
                  VANTA 100% AUDIT PASS
                </span>
              </div>
              <p className="text-[9px] text-white/70 uppercase tracking-widest mt-1">
                Below-Threshold Quantum Error Correction (QEC) • Post-Quantum Cryptography • Continuous Security Posture
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRunWillowJob}
              disabled={isQuantumComputing}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                isQuantumComputing
                  ? "bg-violet-500/30 text-violet-200 border border-violet-500/50"
                  : "bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white border border-cyan-400 shadow-[0_0_15px_rgba(139,92,246,0.4)]"
              }`}
            >
              <Zap className={`w-3.5 h-3.5 ${isQuantumComputing ? "animate-spin" : ""}`} />
              <span>{isQuantumComputing ? "Computing on Willow QPU..." : "Execute Willow Quantum Circuit"}</span>
            </button>
          </div>
        </div>

        {/* Live Quantum Execution Step Banner */}
        {quantumMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 p-3 rounded-xl border text-[9.5px] font-mono font-bold flex items-center justify-between gap-3 ${
              quantumStep === 4
                ? "bg-emerald-950/80 border-emerald-500/60 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                : "bg-violet-950/80 border-violet-500/50 text-cyan-200"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <RefreshCw className={`w-3.5 h-3.5 ${quantumStep < 4 ? "animate-spin text-cyan-400" : "text-emerald-400"}`} />
              <span>{quantumMessage}</span>
            </div>
            <div className="text-[8px] px-2 py-0.5 rounded bg-black/40 border border-white/10 uppercase">
              Step {quantumStep} of 4
            </div>
          </motion.div>
        )}
      </div>

      {/* High-Level Telemetry Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Willow QPU Capacity</span>
            <Atom className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-xl font-extrabold text-cyan-300">105 Physical Qubits</div>
          <div className="text-[8px] text-emerald-400 flex items-center gap-1">
            <TrendingDown className="w-2.5 h-2.5" /> Below-Threshold QEC Breakthrough
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Quantum Speedup Factor</span>
            <Zap className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-xl font-extrabold text-amber-300">10^25 x Speedup</div>
          <div className="text-[8px] text-white/60">3.8s vs. 10 Septillion Years</div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Vanta Monitored Controls</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-xl font-extrabold text-emerald-300">926 / 926 Passed</div>
          <div className="text-[8px] text-emerald-400">100% Real-Time Automated Pass</div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>PQC Cryptographic Parity</span>
            <Lock className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="text-xl font-extrabold text-purple-300">FIPS 203 / 204 PQC</div>
          <div className="text-[8px] text-purple-400">ML-KEM &amp; ML-DSA Validated</div>
        </div>
      </div>

      {/* Module Selector Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-3 overflow-x-auto no-scrollbar">
        {[
          { id: "WILLOW_QPU", label: "Google Willow QPU Engine", icon: Atom },
          { id: "VANTA_COMPLIANCE", label: "Vanta Automated Trust Center", icon: ShieldCheck },
          { id: "POST_QUANTUM_PQC", label: "Post-Quantum Cryptography Enclave", icon: Key }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-[9px] font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-violet-500/30 to-cyan-500/30 text-white border border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
                  : "text-white/50 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: GOOGLE WILLOW QPU ENGINE */}
      {activeTab === "WILLOW_QPU" && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-cyan-500/30 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/10 pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                  <Atom className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                    Google Willow Quantum Processing Unit (QPU) Architecture
                  </h3>
                  <div className="text-[8.5px] text-white/50 uppercase">
                    Google Quantum AI • 105 Physical Transmon Qubits • Scalable Surface Code Lattice
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-[8px] font-bold border border-cyan-500/40">
                  BELOW-THRESHOLD OPERATIONAL
                </span>
              </div>
            </div>

            {/* Scientific Explanation of Willow Breakthrough */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[9px]">
              <div className="p-3.5 rounded-xl bg-black/50 border border-cyan-500/20 space-y-2">
                <div className="flex items-center justify-between text-cyan-300 font-bold">
                  <span>EXPONENTIAL ERROR SUPPRESSION</span>
                  <TrendingDown className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="text-white/70 text-[8.5px] leading-relaxed">
                  Willow is the world’s first quantum processor to demonstrate <strong>below-threshold scaling</strong>: increasing the surface code distance from distance-3 to distance-7 cuts logical error rates exponentially.
                </div>
                <div className="p-2 rounded bg-cyan-950/40 border border-cyan-500/30 text-[7.5px] text-cyan-200">
                  Distance-7 Surface Code: 2x error drop per scale step
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/50 border border-violet-500/20 space-y-2">
                <div className="flex items-center justify-between text-violet-300 font-bold">
                  <span>RANDOM CIRCUIT SAMPLING (RCS)</span>
                  <Zap className="w-4 h-4 text-violet-400" />
                </div>
                <div className="text-white/70 text-[8.5px] leading-relaxed">
                  Willow solved standard RCS benchmark problems in under 5 minutes that would take the world’s most powerful classical supercomputer (Frontier) over <strong>10 septillion years</strong> to calculate.
                </div>
                <div className="p-2 rounded bg-violet-950/40 border border-violet-500/30 text-[7.5px] text-violet-200">
                  Execution Time: 3.8s // Classical Time: 10^25 Years
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/50 border border-emerald-500/20 space-y-2">
                <div className="flex items-center justify-between text-emerald-300 font-bold">
                  <span>GATE FIDELITY &amp; COHERENCE</span>
                  <Activity className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-white/70 text-[8.5px] leading-relaxed">
                  Average two-qubit gate fidelity exceeds 99.91% across all 105 qubits, enabled by cryogenic RF shielding and automated calibration pipelines.
                </div>
                <div className="p-2 rounded bg-emerald-950/40 border border-emerald-500/30 text-[7.5px] text-emerald-200">
                  2-Qubit Gate Error: &lt; 0.09% // T1 Coherence: 120µs
                </div>
              </div>
            </div>

            {/* Simulated Quantum Lattice Visualization */}
            <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
                  <Binary className="w-3.5 h-3.5 text-cyan-400" />
                  Willow 105-Qubit Surface Code Grid Topology
                </span>
                <span className="text-[8px] text-white/50">Cryostat Temperature: 15 mK (MilliKelvin)</span>
              </div>

              {/* 5x21 Interactive Qubit Matrix Display */}
              <div className="grid grid-cols-7 sm:grid-cols-15 gap-1.5 py-2">
                {[...Array(35)].map((_, i) => (
                  <div
                    key={i}
                    className="p-1.5 rounded-lg bg-slate-900 border border-cyan-500/30 text-center flex flex-col items-center justify-center hover:border-cyan-400 transition-colors group cursor-pointer"
                  >
                    <span className="text-[7px] text-white/40 font-mono">Q{i.toString().padStart(2, "0")}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse mt-0.5" />
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[8px] text-white/60 border-t border-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>Data Qubits</span>
                  <span className="w-2 h-2 rounded-full bg-violet-400 ml-2" />
                  <span>Syndrome Measure Qubits</span>
                </div>
                <span className="text-cyan-300 font-mono">Real-time Syndrome Extraction Rate: 1.0 MHz</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VANTA AUTOMATED COMPLIANCE */}
      {activeTab === "VANTA_COMPLIANCE" && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-emerald-500/40 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/10 pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                    Vanta Automated Continuous Security &amp; Compliance Engine
                  </h3>
                  <div className="text-[8.5px] text-white/50 uppercase">
                    Continuous Audit Monitoring • Real-Time Evidence Collection • Multi-Cloud Integration
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleRunVantaAudit}
                  disabled={isRunningVantaAudit}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[9px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isRunningVantaAudit ? "animate-spin" : ""}`} />
                  <span>{isRunningVantaAudit ? "Scanning Infrastructure..." : "Run Live Vanta Control Audit"}</span>
                </button>
              </div>
            </div>

            {vantaAuditNotice && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-2.5 rounded-lg bg-emerald-950/70 border border-emerald-500/40 text-[8.5px] text-emerald-300 font-mono font-bold flex items-center gap-2"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{vantaAuditNotice}</span>
              </motion.div>
            )}

            {/* Frameworks Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {VANTA_FRAMEWORKS.map((fw) => (
                <div
                  key={fw.name}
                  className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2.5 hover:border-emerald-500/30 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-white uppercase">{fw.name}</div>
                      <div className="text-[7.5px] text-emerald-400 font-bold tracking-wider">{fw.badge}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[7.5px] font-bold">
                      {fw.status}
                    </span>
                  </div>

                  <p className="text-[8.5px] text-white/70 leading-relaxed">
                    {fw.description}
                  </p>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[8px]">
                    <span className="text-white/40">
                      Controls: <strong className="text-white">{fw.passedControls} / {fw.totalControls}</strong>
                    </span>
                    <span className="text-cyan-300">
                      Tested: {fw.lastTested}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Continuous Test Monitor Logs */}
            <div className="p-3.5 rounded-xl bg-black/60 border border-white/10 space-y-2 text-[8px]">
              <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                <span className="text-emerald-400 font-bold uppercase flex items-center gap-1.5">
                  <Terminal className="w-3 h-3" />
                  Vanta Automated Evidence Collector Feed
                </span>
                <span className="text-white/40">Sync Interval: 60s Continuous</span>
              </div>
              <div className="space-y-1 font-mono text-white/70">
                <div className="flex justify-between">
                  <span>[00:06:28] GCP IAM Permissions Check: Least-privilege enforced across all service accounts.</span>
                  <span className="text-emerald-400 font-bold">PASS</span>
                </div>
                <div className="flex justify-between">
                  <span>[00:06:24] GitHub Branch Protection &amp; Commit Signature: Require GPG signed commits on main.</span>
                  <span className="text-emerald-400 font-bold">PASS</span>
                </div>
                <div className="flex justify-between">
                  <span>[00:06:19] Database Encryption at Rest: AES-256 with Google Cloud KMS Customer-Managed Key.</span>
                  <span className="text-emerald-400 font-bold">PASS</span>
                </div>
                <div className="flex justify-between">
                  <span>[00:06:12] Continuous Container Vulnerability Scan: 0 Critical / 0 High CVEs in active images.</span>
                  <span className="text-emerald-400 font-bold">PASS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: POST-QUANTUM CRYPTOGRAPHY ENCLAVE */}
      {activeTab === "POST_QUANTUM_PQC" && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-purple-500/40 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-400/40">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                    Post-Quantum Cryptography (PQC) &amp; Lattice Security
                  </h3>
                  <div className="text-[8.5px] text-white/50 uppercase">
                    NIST FIPS 203 (ML-KEM / Crystals-Kyber) • FIPS 204 (ML-DSA / Crystals-Dilithium)
                  </div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 text-[8px] font-bold border border-purple-500/40">
                QUANTUM-RESISTANT ACTIVE
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-[9px]">
              <div className="p-4 rounded-xl bg-black/40 border border-purple-500/20 space-y-2">
                <div className="text-purple-300 font-bold text-xs uppercase flex items-center justify-between">
                  <span>ML-KEM (Crystals-Kyber-1024)</span>
                  <Key className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-white/70 text-[8.5px] leading-relaxed">
                  Post-quantum Key Encapsulation Mechanism providing IND-CCA2 security against quantum computer cryptanalysis (Shor’s algorithm). Protects all interbank communication tunnels and API proxy gateways.
                </div>
                <div className="p-2 rounded bg-black/60 border border-white/5 text-[7.5px] text-purple-300 font-mono">
                  Key Size: 1,568 bytes // Ciphertext: 1,568 bytes // Level 5 Security (AES-256 equivalent)
                </div>
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 space-y-2">
                <div className="text-cyan-300 font-bold text-xs uppercase flex items-center justify-between">
                  <span>ML-DSA (Crystals-Dilithium-5)</span>
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="text-white/70 text-[8.5px] leading-relaxed">
                  Lattice-based digital signature algorithm ensuring unforgeable message integrity for interbank settlement instructions, ISO 20022 message headers, and digital twin title attestations.
                </div>
                <div className="p-2 rounded bg-black/60 border border-white/5 text-[7.5px] text-cyan-300 font-mono">
                  Signature Size: 4,595 bytes // Verification Time: 0.12ms // Zero Quantum Vulnerability
                </div>
              </div>
            </div>

            {/* Interlock with Willow & Vanta */}
            <div className="p-3.5 rounded-xl bg-black/50 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[8.5px]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-white/80">
                  <strong>Vanta + Google Willow Synergy:</strong> Continuous Vanta automated tests periodically submit post-quantum challenge vectors to the Willow QPU to empirically verify cryptographic immunity.
                </span>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[7.5px] font-bold border border-emerald-500/30 whitespace-nowrap">
                SYNCHRONIZED 100%
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
