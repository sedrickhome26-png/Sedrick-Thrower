/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Server,
  Network,
  Cpu,
  RefreshCw,
  Zap,
  ArrowRightLeft,
  CheckCircle2,
  Clock,
  Layers,
  HardDrive,
  Copy,
  Check,
  Terminal,
  Activity,
  DollarSign,
  Send,
  RotateCcw
} from "lucide-react";

interface ManifestRecord {
  id: string;
  timestamp: string;
  amount: number;
  stellarTx: string;
  icpTx: string;
  targetBridge: string;
  status: "STATE_SYNCHRONIZED" | "EMITTED";
}

export default function GSmartTopologyDashboard() {
  // Mock State mirroring FastAPI NODE_STATE
  const [idleCapital, setIdleCapital] = useState<number>(125000.0);
  const [totalSwept, setTotalSwept] = useState<number>(0.0);
  const [lastSweepTime, setLastSweepTime] = useState<string | null>(null);
  const [isSweeping, setIsSweeping] = useState<boolean>(false);
  const [sweepStep, setSweepStep] = useState<number>(0);
  const [sweepNotice, setSweepNotice] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Manifest history log
  const [manifestHistory, setManifestHistory] = useState<ManifestRecord[]>([
    {
      id: "MAN-999-01",
      timestamp: "2026-11-04 04:00:12",
      amount: 50000.0,
      stellarTx: "st_hash_999_a4b9c1d2e3f4",
      icpTx: "icp_canister_sig_7f8e9d0a1b2c",
      targetBridge: "Stellar-ICP-Dual-Bridge",
      status: "STATE_SYNCHRONIZED"
    }
  ]);

  // Execute mock sweep routine matching GSmartYieldSweeper logic
  const handleExecuteSweep = () => {
    if (idleCapital <= 0) return;

    setIsSweeping(true);
    setSweepStep(1);
    setSweepNotice("1/3: Querying local endpoint /api/v6/balance...");

    setTimeout(() => {
      setSweepStep(2);
      const splitAmount = idleCapital / 2;
      setSweepNotice(
        `2/3: Simulating contract calls (${splitAmount.toLocaleString()} RLUSD to Soroban & ICP)...`
      );

      setTimeout(() => {
        setSweepStep(3);
        const randomHex1 = Math.random().toString(16).substring(2, 14);
        const randomHex2 = Math.random().toString(16).substring(2, 14);
        const mockStellar = `st_hash_999_${randomHex1}`;
        const mockIcp = `icp_canister_sig_${randomHex2}`;

        const newRecord: ManifestRecord = {
          id: `MAN-999-${(manifestHistory.length + 1).toString().padStart(2, "0")}`,
          timestamp: new Date().toISOString().replace("T", " ").substring(0, 19),
          amount: idleCapital,
          stellarTx: mockStellar,
          icpTx: mockIcp,
          targetBridge: "Stellar-ICP-Dual-Bridge",
          status: "STATE_SYNCHRONIZED"
        };

        setManifestHistory((prev) => [newRecord, ...prev]);
        setTotalSwept((prev) => prev + idleCapital);
        setIdleCapital(0.0);
        setLastSweepTime(new Date().toLocaleTimeString());
        setSweepNotice("3/3: State synchronized. Emitted manifest update to /api/v6/manifest/emit");

        setTimeout(() => {
          setIsSweeping(false);
          setSweepNotice(null);
        }, 1500);
      }, 900);
    }, 700);
  };

  const handleResetCapital = () => {
    setIdleCapital(125000.0);
    setSweepNotice("Operating capital reset to initial test state ($125,000.00 RLUSD).");
    setTimeout(() => setSweepNotice(null), 2500);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-5 font-mono text-white">
      {/* Top Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-slate-900/90 via-indigo-950/70 to-slate-900/90 border border-indigo-500/30 relative overflow-hidden shadow-[0_0_25px_rgba(99,102,241,0.15)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/40">
              <Network className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                  Container Topology &amp; Yield Sweeper Monitor
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[8px] font-bold border border-emerald-500/40">
                  DOCKER NETWORK: 172.26.0.0/16
                </span>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[8px] font-bold border border-cyan-500/40">
                  FASTAPI v6.0.0
                </span>
              </div>
              <p className="text-[8.5px] text-white/60 uppercase tracking-widest mt-0.5">
                Simulated Microservice Architecture • Stellar/Soroban &amp; ICP Bridges • Nightly Sweep Pipeline
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExecuteSweep}
              disabled={isSweeping || idleCapital <= 0}
              className={`px-3.5 py-1.5 rounded-xl text-[9px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                isSweeping || idleCapital <= 0
                  ? "bg-white/5 text-white/30 border border-white/10 cursor-not-allowed"
                  : "bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white border border-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.4)]"
              }`}
            >
              <Zap className={`w-3.5 h-3.5 ${isSweeping ? "animate-spin" : ""}`} />
              <span>{isSweeping ? "Sweeping Capital..." : "Run Sweep Cycle"}</span>
            </button>
            <button
              onClick={handleResetCapital}
              className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
              title="Reset Mock Capital"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Live Step Banner */}
        {sweepNotice && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 p-2.5 rounded-xl bg-indigo-950/70 border border-indigo-500/40 text-[8.5px] text-cyan-200 flex items-center gap-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSweeping ? "animate-spin text-cyan-400" : "text-emerald-400"}`} />
            <span>{sweepNotice}</span>
          </motion.div>
        )}
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Idle Operating Capital</span>
            <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-emerald-300 tracking-tight">
            ${idleCapital.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[8px] text-white/50">Asset: RLUSD (Target Sweep)</div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Total Swept Volume</span>
            <ArrowRightLeft className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-cyan-300 tracking-tight">
            ${totalSwept.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[8px] text-white/50">Cumulative Pipeline Throughput</div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Genesis Block Index</span>
            <Layers className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-purple-300">#999</div>
          <div className="text-[8px] text-purple-300/80">Local-First Baseline</div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Last Sweep Timestamp</span>
            <Clock className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-sm sm:text-base font-extrabold text-amber-300 truncate mt-1">
            {lastSweepTime || "Awaiting Run"}
          </div>
          <div className="text-[8px] text-white/50">Routine Cadence: 4h Interval</div>
        </div>
      </div>

      {/* Docker Compose Container Topology Grid */}
      <div className="p-4 rounded-xl bg-slate-900/50 border border-white/10 space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Docker Compose Service Topology (`aetheris_isolated_net`)
            </span>
          </div>
          <span className="text-[8px] text-emerald-400 font-bold flex items-center gap-1">
            <CheckCircle2 className="w-2.5 h-2.5" /> 2 / 2 Containers Healthy
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[8.5px]">
          {/* Core Node Container */}
          <div className="p-3 rounded-xl bg-black/40 border border-cyan-500/20 space-y-2">
            <div className="flex items-center justify-between text-cyan-300 font-bold">
              <span>aetheris-core</span>
              <span className="px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-200 text-[7px]">
                PORT 8000
              </span>
            </div>
            <div className="space-y-1 text-white/70">
              <div>Image: <span className="text-white font-mono">python:3.11-slim</span></div>
              <div>IPv4: <span className="text-cyan-300 font-mono">172.26.0.10</span></div>
              <div>Command: <span className="text-white font-mono">uvicorn app.main:app</span></div>
              <div>Volume: <span className="text-purple-300 font-mono">allodial_vault:/data/storage</span></div>
            </div>
          </div>

          {/* Worker Container */}
          <div className="p-3 rounded-xl bg-black/40 border border-indigo-500/20 space-y-2">
            <div className="flex items-center justify-between text-indigo-300 font-bold">
              <span>gsmart-yield-engine</span>
              <span className="px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-200 text-[7px]">
                WORKER
              </span>
            </div>
            <div className="space-y-1 text-white/70">
              <div>Image: <span className="text-white font-mono">python:3.11-slim</span></div>
              <div>IPv4: <span className="text-indigo-300 font-mono">172.26.0.20</span></div>
              <div>Target Bridge: <span className="text-emerald-300 font-mono">Stellar_ICP_Bridge</span></div>
              <div>Depends On: <span className="text-white font-mono">aetheris-core</span></div>
            </div>
          </div>

          {/* Network & Storage */}
          <div className="p-3 rounded-xl bg-black/40 border border-purple-500/20 space-y-2">
            <div className="flex items-center justify-between text-purple-300 font-bold">
              <span>Bridge &amp; Storage</span>
              <span className="px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-200 text-[7px]">
                LOCAL-FIRST
              </span>
            </div>
            <div className="space-y-1 text-white/70">
              <div>Driver: <span className="text-white font-mono">bridge (internal: true)</span></div>
              <div>Subnet: <span className="text-purple-300 font-mono">172.26.0.0/16</span></div>
              <div>Volume Driver: <span className="text-white font-mono">local (allodial_vault)</span></div>
              <div>Status: <span className="text-emerald-400 font-mono">READ_WRITE ACTIVE</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Manifest Emission Log Table */}
      <div className="p-4 rounded-xl bg-slate-900/50 border border-white/10 space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Manifest Broadcast Log (`/api/v6/manifest/emit`)
            </span>
          </div>
          <span className="text-[8px] text-white/40">
            Total Records: {manifestHistory.length}
          </span>
        </div>

        <div className="overflow-x-auto no-scrollbar max-h-60 overflow-y-auto">
          <table className="w-full text-left text-[8.5px]">
            <thead className="bg-black/50 text-white/40 uppercase sticky top-0">
              <tr>
                <th className="p-2">Manifest ID</th>
                <th className="p-2">Timestamp</th>
                <th className="p-2">Amount (RLUSD)</th>
                <th className="p-2">Stellar Soroban Tx</th>
                <th className="p-2">ICP Canister Call ID</th>
                <th className="p-2 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {manifestHistory.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-2 font-bold text-white">{item.id}</td>
                  <td className="p-2 text-white/60">{item.timestamp}</td>
                  <td className="p-2 font-bold text-emerald-300">
                    ${item.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </td>
                  <td className="p-2 font-mono text-cyan-300">
                    <div className="flex items-center gap-1">
                      <span>{item.stellarTx.substring(0, 18)}...</span>
                      <button
                        onClick={() => handleCopy(item.stellarTx, `${item.id}-st`)}
                        className="text-white/40 hover:text-white cursor-pointer"
                        title="Copy Tx"
                      >
                        {copiedId === `${item.id}-st` ? (
                          <Check className="w-2.5 h-2.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-2.5 h-2.5" />
                        )}
                      </button>
                    </div>
                  </td>
                  <td className="p-2 font-mono text-purple-300">
                    <div className="flex items-center gap-1">
                      <span>{item.icpTx.substring(0, 20)}...</span>
                      <button
                        onClick={() => handleCopy(item.icpTx, `${item.id}-icp`)}
                        className="text-white/40 hover:text-white cursor-pointer"
                        title="Copy Call ID"
                      >
                        {copiedId === `${item.id}-icp` ? (
                          <Check className="w-2.5 h-2.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-2.5 h-2.5" />
                        )}
                      </button>
                    </div>
                  </td>
                  <td className="p-2 text-right">
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[7px] font-bold border border-emerald-500/30">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
