/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Database,
  Wifi,
  WifiOff,
  RefreshCw,
  HardDrive,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  Lock,
  Layers,
  Sparkles,
  Server,
  Zap,
  Clock,
  Download,
  Trash2,
  Key
} from "lucide-react";

interface QueuedPacket {
  id: string;
  category: "TRAJECTORY" | "SOLAR_AI" | "BATTERY" | "SI_DECISION" | "AUTH_TOKEN";
  priority: "P0_CRITICAL" | "P1_HIGH" | "P2_NORMAL";
  timestamp: string;
  byteSize: number;
  hash: string;
  status: "QUEUED" | "SYNCING" | "CONFIRMED";
  payloadSummary: string;
}

interface VaultBucket {
  id: string;
  name: string;
  description: string;
  itemCount: number;
  sizeKb: number;
  encryption: "AES-GCM-256" | "POST-QUANTUM-LATTICE";
  lastUpdated: string;
}

export default function OfflineCache() {
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [autoSyncEnabled, setAutoSyncEnabled] = useState<boolean>(true);
  const [lastSyncTime, setLastSyncTime] = useState<string>("Just now");
  const [syncProgress, setSyncProgress] = useState<number>(100);
  const [latencyBenchmarkMs, setLatencyBenchmarkMs] = useState<number>(14.2);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  // Storage Vault Buckets
  const [vaultBuckets, setVaultBuckets] = useState<VaultBucket[]>([
    {
      id: "bkt-traj",
      name: "Orbital Trajectory & Ephemeris",
      description: "Low Earth Orbit state vectors, true anomaly & Keplerian orbital elements",
      itemCount: 428,
      sizeKb: 1420,
      encryption: "POST-QUANTUM-LATTICE",
      lastUpdated: "00:01:12 UTC"
    },
    {
      id: "bkt-solar",
      name: "Solar Tracking & AI Routing Logs",
      description: "Direct irradiance heatmaps, tilt angles & 1177-mi corridor predictions",
      itemCount: 914,
      sizeKb: 3840,
      encryption: "AES-GCM-256",
      lastUpdated: "00:01:28 UTC"
    },
    {
      id: "bkt-batt",
      name: "HydroSyn77 Energy Diagnostics",
      description: "Cell voltage gradients, cryo-loop delta-T & kinetic recovery streams",
      itemCount: 312,
      sizeKb: 890,
      encryption: "AES-GCM-256",
      lastUpdated: "00:01:04 UTC"
    },
    {
      id: "bkt-si",
      name: "SI Agentic Level 0 Consensus",
      description: "Multi-agent swarm state receipts & cryptographic authorization tokens",
      itemCount: 184,
      sizeKb: 560,
      encryption: "POST-QUANTUM-LATTICE",
      lastUpdated: "00:01:40 UTC"
    }
  ]);

  // Priority synchronization queue
  const [queue, setQueue] = useState<QueuedPacket[]>([
    {
      id: "PKT-9481",
      category: "TRAJECTORY",
      priority: "P0_CRITICAL",
      timestamp: "00:01:42 UTC",
      byteSize: 2480,
      hash: "8f4a...d91c",
      status: "CONFIRMED",
      payloadSummary: "L023 orbital inclination lock: 51.64° / Nadir coordinates locked"
    },
    {
      id: "PKT-9482",
      category: "SOLAR_AI",
      priority: "P1_HIGH",
      timestamp: "00:01:44 UTC",
      byteSize: 1840,
      hash: "3b7c...a28e",
      status: "CONFIRMED",
      payloadSummary: "Sun azimuth 164.2° / Rooftop panel servo alignment +3.2°"
    },
    {
      id: "PKT-9483",
      category: "SI_DECISION",
      priority: "P0_CRITICAL",
      timestamp: "00:01:45 UTC",
      byteSize: 3120,
      hash: "9e11...4fc3",
      status: "CONFIRMED",
      payloadSummary: "Level 0 consensus authorization token // Zero-delay delta sync"
    }
  ]);

  // Aggregate Vault Stats
  const totalItems = useMemo(() => vaultBuckets.reduce((acc, b) => acc + b.itemCount, 0), [vaultBuckets]);
  const totalSizeMb = useMemo(() => (vaultBuckets.reduce((acc, b) => acc + b.sizeKb, 0) / 1024).toFixed(2), [vaultBuckets]);
  const pendingSyncCount = useMemo(() => queue.filter(q => q.status === "QUEUED").length, [queue]);

  // Real browser online/offline events
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setActionFeedback("CONNECTIVITY RESTORED // INITIATING DELTA BURST SYNC");
      setTimeout(() => setActionFeedback(null), 3500);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setActionFeedback("OFFLINE DETECTED // SWITCHED TO SECURE LOCAL VAULT");
      setTimeout(() => setActionFeedback(null), 3500);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Auto-sync when online and there are queued items
  useEffect(() => {
    if (isOnline && autoSyncEnabled && pendingSyncCount > 0 && !isSyncing) {
      triggerLowLatencySync();
    }
  }, [isOnline, autoSyncEnabled, pendingSyncCount, isSyncing]);

  // Manual Trigger: Add synthetic mission packet
  const handleGeneratePacket = () => {
    const categories: QueuedPacket["category"][] = ["TRAJECTORY", "SOLAR_AI", "BATTERY", "SI_DECISION"];
    const priorities: QueuedPacket["priority"][] = ["P0_CRITICAL", "P1_HIGH", "P2_NORMAL"];
    const cat = categories[Math.floor(Math.random() * categories.length)];
    const pri = priorities[Math.floor(Math.random() * priorities.length)];
    const newId = `PKT-${Math.floor(1000 + Math.random() * 9000)}`;

    const newPacket: QueuedPacket = {
      id: newId,
      category: cat,
      priority: pri,
      timestamp: new Date().toISOString().substring(11, 19) + " UTC",
      byteSize: Math.floor(1200 + Math.random() * 3000),
      hash: Math.random().toString(16).substring(2, 6) + "..." + Math.random().toString(16).substring(2, 6),
      status: isOnline ? "SYNCING" : "QUEUED",
      payloadSummary: `Telemetry frame #${newId}: local encrypted state recorded.`
    };

    setQueue(prev => [newPacket, ...prev.slice(0, 14)]);

    // Update vault bucket item count
    setVaultBuckets(prev => prev.map(b => {
      if ((cat === "TRAJECTORY" && b.id === "bkt-traj") ||
          (cat === "SOLAR_AI" && b.id === "bkt-solar") ||
          (cat === "BATTERY" && b.id === "bkt-batt") ||
          (cat === "SI_DECISION" && b.id === "bkt-si")) {
        return { ...b, itemCount: b.itemCount + 1, sizeKb: b.sizeKb + Math.round(newPacket.byteSize / 1024) };
      }
      return b;
    }));

    if (isOnline) {
      setTimeout(() => {
        setQueue(prev => prev.map(p => p.id === newId ? { ...p, status: "CONFIRMED" } : p));
      }, 600);
    }
  };

  // Low-latency synchronization protocol
  const triggerLowLatencySync = () => {
    if (!isOnline) {
      setActionFeedback("CANNOT SYNC: NETWORK LINK OFFLINE. DATA SECURED LOCALLY.");
      setTimeout(() => setActionFeedback(null), 3000);
      return;
    }

    setIsSyncing(true);
    setSyncProgress(20);

    setTimeout(() => {
      setSyncProgress(65);
      setLatencyBenchmarkMs(Number((11.4 + Math.random() * 4).toFixed(1)));
    }, 400);

    setTimeout(() => {
      setSyncProgress(100);
      setIsSyncing(false);
      setQueue(prev => prev.map(p => ({ ...p, status: "CONFIRMED" })));
      setLastSyncTime(new Date().toISOString().substring(11, 19) + " UTC");
      setActionFeedback("BURST DELTA SYNC COMPLETE // ALL PROTOCOL PACKETS CONFIRMED");
      setTimeout(() => setActionFeedback(null), 3000);
    }, 900);
  };

  const handlePurgeQueue = () => {
    setQueue(prev => prev.filter(p => p.status === "QUEUED"));
    setActionFeedback("CLEARED CONFIRMED SYNC LOGS // UN-SYNCED QUEUE PRESERVED");
    setTimeout(() => setActionFeedback(null), 2500);
  };

  return (
    <div className="space-y-4">
      {/* Header and Online/Offline Status Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-cyan-500/30">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg border ${
            isOnline 
              ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40" 
              : "bg-amber-500/20 text-amber-300 border-amber-500/40"
          }`}>
            <Database className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[11px] font-mono font-bold text-white tracking-wider flex items-center gap-2">
              <span>SECURE OFFLINE DATA VAULT & SYNC ENGINE</span>
              <span className={`px-1.5 py-0.2 rounded text-[8px] font-mono border uppercase ${
                isOnline
                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                  : "bg-amber-500/20 text-amber-300 border-amber-500/30 animate-pulse"
              }`}>
                {isOnline ? "ORBITAL UPLINK ACTIVE" : "OFFLINE ISOLATION MODE"}
              </span>
            </div>
            <div className="text-[8px] font-mono text-white/50 tracking-tight mt-0.5 flex items-center gap-2">
              <span>Sync Protocol: Low-Latency CRDT Delta</span>
              <span>•</span>
              <span>Latency: <strong className="text-cyan-400">{latencyBenchmarkMs} ms</strong></span>
              <span>•</span>
              <span>Last Sync: {lastSyncTime}</span>
            </div>
          </div>
        </div>

        {/* Network State Uplink Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsOnline(v => !v)}
            className={`px-2.5 py-1.5 rounded-lg border text-[9px] font-mono font-bold uppercase flex items-center gap-1.5 transition-all cursor-pointer ${
              isOnline
                ? "bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border-white/10"
                : "bg-amber-500/30 text-amber-200 border-amber-500/50 shadow-[0_0_10px_rgba(245,158,11,0.3)]"
            }`}
            title="Production Network Uplink State Control (Active Live Mode)"
          >
            {isOnline ? <Wifi className="w-3.5 h-3.5 text-emerald-400" /> : <WifiOff className="w-3.5 h-3.5 text-amber-400" />}
            <span>{isOnline ? "Force Uplink Isolation" : "Restore Live Uplink"}</span>
          </button>

          <button
            onClick={triggerLowLatencySync}
            disabled={isSyncing}
            className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600/30 to-indigo-600/30 hover:from-cyan-600/50 hover:to-indigo-600/50 border border-cyan-500/40 text-[9px] font-mono font-bold text-white shadow-[0_0_12px_rgba(6,182,212,0.3)] flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-cyan-300 ${isSyncing ? "animate-spin" : ""}`} />
            <span>{isSyncing ? "Syncing..." : "Sync Delta"}</span>
          </button>
        </div>
      </div>

      {/* Action Notification Toast */}
      <AnimatePresence>
        {actionFeedback && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="p-2 rounded-lg bg-indigo-950/80 border border-cyan-400/40 text-[9px] font-mono text-cyan-200 flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
              <span>{actionFeedback}</span>
            </div>
            <span className="text-[8px] text-white/40">DISMISS</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Key Metric Gauges */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex items-center justify-between text-[8px] font-mono text-white/40 uppercase">
            <span>Pending Sync Queue</span>
            <Clock className="w-3 h-3 text-cyan-400" />
          </div>
          <div className="text-xl font-mono font-bold text-white">
            {pendingSyncCount} <span className="text-[9px] text-white/40 font-normal">Packets</span>
          </div>
          <div className="text-[8px] font-mono text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-2.5 h-2.5" />
            <span>Priority Queue Ready</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex items-center justify-between text-[8px] font-mono text-white/40 uppercase">
            <span>Vault Data Volume</span>
            <HardDrive className="w-3 h-3 text-amethyst-400" />
          </div>
          <div className="text-xl font-mono font-bold text-white">
            {totalSizeMb} <span className="text-[9px] text-white/40 font-normal">MB Stored</span>
          </div>
          <div className="text-[8px] font-mono text-white/40">
            {totalItems.toLocaleString()} encrypted items
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex items-center justify-between text-[8px] font-mono text-white/40 uppercase">
            <span>Atomic Integrity</span>
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
          </div>
          <div className="text-xl font-mono font-bold text-emerald-300">
            100.00%
          </div>
          <div className="text-[8px] font-mono text-white/40">
            Post-Quantum Lattice Lock
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex items-center justify-between text-[8px] font-mono text-white/40 uppercase">
            <span>Sync Protocol</span>
            <Zap className="w-3 h-3 text-cyan-400" />
          </div>
          <div className="text-xl font-mono font-bold text-cyan-200">
            {latencyBenchmarkMs} <span className="text-[9px] text-white/40 font-normal">ms</span>
          </div>
          <div className="text-[8px] font-mono text-white/40">
            Micro-Burst Compression
          </div>
        </div>
      </div>

      {/* Local Encrypted Storage Buckets Grid */}
      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-cyan-400" />
            <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
              Encrypted Local Data Buckets (Zero-Connectivity Safe)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleGeneratePacket}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[8px] font-mono text-cyan-300 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Download className="w-2.5 h-2.5" />
              <span>Queue Test Telemetry Frame</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {vaultBuckets.map((bucket) => (
            <div
              key={bucket.id}
              className="p-3 rounded-lg bg-black/40 border border-white/5 hover:border-cyan-500/30 transition-colors space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="text-[10px] font-mono font-bold text-white">
                  {bucket.name}
                </div>
                <span className="px-1.5 py-0.2 rounded text-[7.5px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  {bucket.encryption}
                </span>
              </div>

              <div className="text-[8.5px] text-white/60 leading-relaxed font-mono">
                {bucket.description}
              </div>

              <div className="flex items-center justify-between text-[8px] font-mono pt-1.5 border-t border-white/5 text-white/40">
                <span>Items: <strong className="text-white">{bucket.itemCount}</strong></span>
                <span>Size: <strong className="text-cyan-300">{(bucket.sizeKb / 1024).toFixed(2)} MB</strong></span>
                <span>Updated: {bucket.lastUpdated}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real-Time Priority Synchronization Queue Stream */}
      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-amethyst-400" />
            <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
              Priority Telemetry Synchronization Queue
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePurgeQueue}
              className="px-2 py-0.8 rounded text-[8px] font-mono text-white/40 hover:text-white/80 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-2.5 h-2.5" />
              <span>Clear Synced</span>
            </button>
          </div>
        </div>

        {/* Sync Progress Bar */}
        {isSyncing && (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[8px] font-mono text-cyan-300">
              <span>Streaming delta burst packets...</span>
              <span>{syncProgress}%</span>
            </div>
            <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full transition-all duration-300"
                style={{ width: `${syncProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Queue Items Table */}
        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1 text-[9px] font-mono">
          {queue.map((pkt) => (
            <div
              key={pkt.id}
              className="p-2 rounded-lg bg-black/40 border border-white/5 flex flex-wrap items-center justify-between gap-2 hover:border-white/10 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className={`px-1.5 py-0.2 rounded text-[7.5px] font-bold ${
                  pkt.priority === "P0_CRITICAL"
                    ? "bg-red-500/20 text-red-300 border border-red-500/30"
                    : pkt.priority === "P1_HIGH"
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                    : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                }`}>
                  {pkt.priority}
                </span>

                <span className="text-white/80 font-bold">{pkt.id}</span>
                <span className="text-white/40 hidden sm:inline">[{pkt.category}]</span>
                <span className="text-white/60 truncate max-w-xs">{pkt.payloadSummary}</span>
              </div>

              <div className="flex items-center gap-3 text-[8px]">
                <span className="text-white/40">{pkt.byteSize} bytes</span>
                <span className="text-white/30 hidden md:inline">Hash: {pkt.hash}</span>
                <span className={`px-1.5 py-0.2 rounded font-bold uppercase ${
                  pkt.status === "CONFIRMED"
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    : pkt.status === "SYNCING"
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 animate-pulse"
                    : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                }`}>
                  {pkt.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
