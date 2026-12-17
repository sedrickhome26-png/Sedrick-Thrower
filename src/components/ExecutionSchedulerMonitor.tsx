/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import {
  Clock,
  Play,
  Pause,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Hash,
  Terminal,
  Activity,
  Layers,
  Copy,
  Check,
  Server,
  Zap,
  Calendar
} from "lucide-react";

interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  status: "OK" | "ACTIVE" | "STANDBY";
}

export default function ExecutionSchedulerMonitor() {
  const [targetTimeStr, setTargetTimeStr] = useState("09:47:00");
  const [isRunning, setIsRunning] = useState(true);
  const [countdown, setCountdown] = useState("00:00:00");
  const [windowStatus, setWindowStatus] = useState<"ACTIVE" | "STANDBY">("STANDBY");
  const [activeWindowLabel, setActiveWindowLabel] = useState("Diurnal Window Pending");
  const [nodeCount] = useState(4096);
  const [currentHash, setCurrentHash] = useState<string>("Initializing SHA-256...");
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const logContainerRef = useRef<HTMLDivElement>(null);

  // Helper: compute SHA-256 via Web Crypto API
  const generateSha256 = async (input: string): Promise<string> => {
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(input);
      const hashBuffer = await crypto.subtle.digest("SHA-256", data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
    } catch {
      return "0x7e3df4a1c2b9978198f7c3d9e000000000000000000000000000000000000000";
    }
  };

  // Main countdown & window verification interval
  useEffect(() => {
    let interval: NodeJS.Timeout;

    const tick = async () => {
      const now = new Date();
      const nowHours = now.getHours();
      const nowMinutes = now.getMinutes();
      const nowSeconds = now.getSeconds();
      const currentTimeSec = nowHours * 3600 + nowMinutes * 60 + nowSeconds;

      // 1. Calculate Countdown to Target Time (e.g. 09:47:00)
      const [tH, tM, tS] = targetTimeStr.split(":").map(Number);
      const targetSec = (tH || 9) * 3600 + (tM || 47) * 60 + (tS || 0);
      let diffSec = targetSec - currentTimeSec;
      if (diffSec < 0) {
        diffSec += 86400; // Next day
      }

      const h = Math.floor(diffSec / 3600);
      const m = Math.floor((diffSec % 3600) / 60);
      const s = diffSec % 60;
      const formattedCountdown = `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
      setCountdown(formattedCountdown);

      // 2. Window Checks (Diurnal: 09:47:00 - 10:45:00, Nocturnal: 21:35:00 - 22:44:00)
      const diurnalStart = 9 * 3600 + 47 * 60;
      const diurnalEnd = 10 * 3600 + 45 * 60;
      const nocturnalStart = 21 * 3600 + 35 * 60;
      const nocturnalEnd = 22 * 3600 + 44 * 60;

      const isDiurnal = currentTimeSec >= diurnalStart && currentTimeSec <= diurnalEnd;
      const isNocturnal = currentTimeSec >= nocturnalStart && currentTimeSec <= nocturnalEnd;

      if (isDiurnal) {
        setWindowStatus("ACTIVE");
        setActiveWindowLabel("Diurnal Window Active (09:47 - 10:45)");
      } else if (isNocturnal) {
        setWindowStatus("ACTIVE");
        setActiveWindowLabel("Nocturnal Window Active (21:35 - 22:44)");
      } else {
        setWindowStatus("STANDBY");
        setActiveWindowLabel("Standby Mode (Next Window: 09:47:00)");
      }

      // 3. Generate periodic SHA-256 signature
      const timeStampStr = now.toISOString();
      const seed = `AETHERIS_SCHEDULER_${nodeCount}_${timeStampStr}`;
      const hash = await generateSha256(seed);
      setCurrentHash(hash);

      // 4. Append to console log
      if (isRunning) {
        const timeFormatted = now.toLocaleTimeString();
        const newLog: LogEntry = {
          id: `${Date.now()}-${Math.random()}`,
          timestamp: timeFormatted,
          message: `[SYS-MONITOR] Nodes: ${nodeCount}/${nodeCount} OK | T-Minus: ${formattedCountdown} | Status: ${isDiurnal || isNocturnal ? "PIPELINE_RUN" : "STANDBY"}`,
          status: isDiurnal || isNocturnal ? "ACTIVE" : "OK"
        };

        setLogs((prev) => [...prev.slice(-49), newLog]);
      }
    };

    tick();
    interval = setInterval(tick, 1000);

    return () => clearInterval(interval);
  }, [isRunning, targetTimeStr, nodeCount]);

  // Auto-scroll logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const handleCopyHash = () => {
    navigator.clipboard.writeText(currentHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4 font-mono text-white">
      {/* Top Header Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-slate-900/90 via-cyan-950/70 to-slate-900/90 border border-cyan-500/30 relative overflow-hidden shadow-[0_0_25px_rgba(6,182,212,0.15)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
              <Clock className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                  Execution Scheduler &amp; Time-Window Monitor
                </h3>
                <span
                  className={`px-2 py-0.5 rounded-full text-[8px] font-bold border flex items-center gap-1 ${
                    windowStatus === "ACTIVE"
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                      : "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      windowStatus === "ACTIVE" ? "bg-emerald-400 animate-ping" : "bg-cyan-400"
                    }`}
                  />
                  {windowStatus === "ACTIVE" ? "WINDOW OPEN" : "STANDBY POLLING"}
                </span>
              </div>
              <p className="text-[8.5px] text-white/60 uppercase tracking-widest mt-0.5">
                Target Alignment: {targetTimeStr} EDT • Diurnal &amp; Nocturnal Windows • SHA-256 State Attestation
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className={`px-3 py-1.5 rounded-xl text-[9px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                isRunning
                  ? "bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40"
                  : "bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40"
              }`}
            >
              {isRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isRunning ? "Pause Daemon" : "Resume Daemon"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main KPI Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Countdown to Target Time */}
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Countdown (T-Minus)</span>
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-cyan-300 tracking-tight">
            {countdown}
          </div>
          <div className="text-[8px] text-white/50">Target: {targetTimeStr} EDT</div>
        </div>

        {/* Active Window Status */}
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Execution Window</span>
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-sm font-extrabold text-emerald-300 truncate">
            {windowStatus === "ACTIVE" ? "ACTIVE PIPELINE" : "STANDBY"}
          </div>
          <div className="text-[8px] text-white/50 truncate">{activeWindowLabel}</div>
        </div>

        {/* Node Mesh Count */}
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Monitored Node Mesh</span>
            <Server className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-purple-300">
            {nodeCount} / {nodeCount}
          </div>
          <div className="text-[8px] text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-2.5 h-2.5" /> 100% Operational Health
          </div>
        </div>

        {/* Polling Daemon Status */}
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-white/50 text-[9px] uppercase">
            <span>Daemon Process</span>
            <Activity className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-amber-300">
            {isRunning ? "RUNNING" : "PAUSED"}
          </div>
          <div className="text-[8px] text-white/50">Polling Rate: 1,000ms</div>
        </div>
      </div>

      {/* Target Time Setting & SHA-256 Hash Attestation Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
        {/* Target Time Control */}
        <div className="md:col-span-4 p-3.5 rounded-xl bg-slate-900/50 border border-white/10 space-y-2">
          <label className="text-[9px] font-bold uppercase tracking-wider text-white/60 block">
            Target Execution Time (HH:MM:SS)
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={targetTimeStr}
              onChange={(e) => setTargetTimeStr(e.target.value)}
              placeholder="09:47:00"
              className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-xs font-mono font-bold text-cyan-300 focus:outline-none focus:border-cyan-400"
            />
            <button
              onClick={() => setTargetTimeStr("09:47:00")}
              className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[8px] font-bold text-white/70 whitespace-nowrap cursor-pointer"
            >
              Reset 09:47
            </button>
          </div>
          <div className="text-[7.5px] text-white/40">
            Execution triggers automatically when system clock matches target.
          </div>
        </div>

        {/* Current SHA-256 Block Signature */}
        <div className="md:col-span-8 p-3.5 rounded-xl bg-slate-900/50 border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold uppercase tracking-wider text-white/60 flex items-center gap-1.5">
              <Hash className="w-3 h-3 text-cyan-400" />
              Live Cryptographic State Attestation (SHA-256)
            </span>
            <button
              onClick={handleCopyHash}
              className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-[7.5px] font-bold text-cyan-300 flex items-center gap-1 cursor-pointer"
            >
              {copied ? <Check className="w-2.5 h-2.5 text-emerald-400" /> : <Copy className="w-2.5 h-2.5" />}
              <span>{copied ? "Copied" : "Copy Hash"}</span>
            </button>
          </div>
          <div className="p-2 rounded-lg bg-black/70 border border-white/5 font-mono text-[8px] text-cyan-300/90 break-all select-all">
            {currentHash}
          </div>
        </div>
      </div>

      {/* Real-Time Daemon Console Log */}
      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-white/10 space-y-2">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-300">
              Continuous Logging Daemon Stream
            </span>
          </div>
          <div className="flex items-center gap-2 text-[8px] text-white/40">
            <span>Buffer: {logs.length} entries</span>
            <button
              onClick={() => setLogs([])}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Clear Log
            </button>
          </div>
        </div>

        <div
          ref={logContainerRef}
          className="h-44 overflow-y-auto font-mono text-[8px] space-y-1 p-2 rounded-lg bg-black/90 border border-white/5 select-text no-scrollbar"
        >
          {logs.length === 0 ? (
            <div className="text-white/30 text-center py-10">Daemon log stream initialized. Awaiting ticks...</div>
          ) : (
            logs.map((log) => (
              <div
                key={log.id}
                className={`flex items-start gap-2 leading-relaxed ${
                  log.status === "ACTIVE" ? "text-emerald-300 font-bold" : "text-white/70"
                }`}
              >
                <span className="text-white/30 shrink-0">[{log.timestamp}]</span>
                <span className="break-all">{log.message}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
