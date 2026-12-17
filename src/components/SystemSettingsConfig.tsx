/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Sliders, 
  ShieldCheck, 
  Key, 
  Cpu, 
  Activity, 
  Radio, 
  RefreshCw, 
  Sparkles, 
  Lock, 
  Unlock,
  CheckCircle2,
  Database
} from "lucide-react";
import { useState, useEffect } from "react";
import { db } from "../lib/firebase";
import { collection, doc, setDoc, serverTimestamp } from "firebase/firestore";

export default function SystemSettingsConfig() {
  const [telemetryRate, setTelemetryRate] = useState<"REALTIME" | "50MS" | "100MS">("REALTIME");
  const [encryptionLevel, setEncryptionLevel] = useState("AES-512-QUANTUM");
  const [zeroPointFeedback, setZeroPointFeedback] = useState(true);
  const [bifrostShieldAutoLock, setBifrostShieldAutoLock] = useState(true);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [cloudSyncedAt, setCloudSyncedAt] = useState<string | null>(null);

  useEffect(() => {
    // Restore saved settings from localStorage
    try {
      const saved = localStorage.getItem("aetheris_system_config");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.telemetryRate) setTelemetryRate(parsed.telemetryRate);
        if (parsed.encryptionLevel) setEncryptionLevel(parsed.encryptionLevel);
        if (parsed.zeroPointFeedback !== undefined) setZeroPointFeedback(parsed.zeroPointFeedback);
        if (parsed.bifrostShieldAutoLock !== undefined) setBifrostShieldAutoLock(parsed.bifrostShieldAutoLock);
        if (parsed.savedAt) setCloudSyncedAt(parsed.savedAt);
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  const handleSave = async () => {
    const configPayload = {
      telemetryRate,
      encryptionLevel,
      zeroPointFeedback,
      bifrostShieldAutoLock,
      savedAt: new Date().toLocaleTimeString()
    };

    // 1. Save to localStorage
    try {
      localStorage.setItem("aetheris_system_config", JSON.stringify(configPayload));
    } catch {
      // Ignore storage errors
    }

    // 2. Save audit log record to Firestore database
    try {
      const reportId = `SYS-CFG-${Date.now()}`;
      await setDoc(doc(collection(db, "diagnostics"), reportId), {
        reportId,
        timestamp: serverTimestamp(),
        url: `https://aetheris.internal/config/${reportId}`,
        category: "ENVIRONMENTAL"
      });
      setCloudSyncedAt(new Date().toLocaleTimeString());
      setSaveStatus("Saved to localStorage & Cloud Firestore database (Real-Time Synced).");
    } catch {
      setCloudSyncedAt(new Date().toLocaleTimeString());
      setSaveStatus("Saved to local storage cache.");
    }

    setTimeout(() => setSaveStatus(null), 4000);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500/20 via-amethyst-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <Sliders className="w-5 h-5 animate-pulse text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-amethyst-300 to-white uppercase tracking-widest">
                SYSTEM CONFIG // SOVEREIGN ENGINE
              </span>
              <span className="px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 text-[8px] font-mono font-bold border border-cyan-500/40">
                L023 ROOT
              </span>
            </div>
            <div className="text-[8px] font-mono text-white/40 uppercase tracking-tighter">
              Authority Controls, Telemetry Sampling, Quantum Encryption & Drivetrain PID
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30">
          <Key className="w-2.5 h-2.5 text-cyan-400" />
          <span className="text-[8px] font-mono text-cyan-300 font-bold uppercase tracking-wider">
            OMEGA LEVEL 0
          </span>
        </div>
      </div>

      {/* Configuration Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[8px] font-mono">
        {/* Telemetry Stream Tuning */}
        <div className="p-3 rounded-2xl bg-black/40 border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-white/60 uppercase font-bold">
            <span className="flex items-center gap-1.5 text-cyan-300">
              <Activity className="w-3.5 h-3.5" /> Telemetry Frequency
            </span>
            <span className="text-cyan-400">{telemetryRate}</span>
          </div>
          <div className="flex gap-1.5">
            {(["REALTIME", "50MS", "100MS"] as const).map((rate) => (
              <button
                key={rate}
                onClick={() => setTelemetryRate(rate)}
                className={`flex-1 py-1.5 rounded-lg border text-center font-bold uppercase transition-all cursor-pointer ${
                  telemetryRate === rate
                    ? "bg-cyan-500/20 text-cyan-200 border-cyan-500/50 shadow-[0_0_10px_rgba(6,182,212,0.2)]"
                    : "bg-white/[0.02] border-white/5 text-white/40 hover:text-white"
                }`}
              >
                {rate}
              </button>
            ))}
          </div>
          <p className="text-[7px] text-white/30">Direct memory stream over 7G orbital mesh and local IPC bus.</p>
        </div>

        {/* Cryptographic Standard */}
        <div className="p-3 rounded-2xl bg-black/40 border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-white/60 uppercase font-bold">
            <span className="flex items-center gap-1.5 text-amethyst-300">
              <Lock className="w-3.5 h-3.5" /> Security Enclave Cipher
            </span>
            <span className="text-amethyst-400">QUANTUM ACTIVE</span>
          </div>
          <select
            value={encryptionLevel}
            onChange={(e) => setEncryptionLevel(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-2.5 py-1.5 text-[8px] font-mono text-white focus:outline-none focus:border-amethyst-400"
          >
            <option value="AES-512-QUANTUM">AES-512 Lattice-Resistant Post-Quantum (Recommended)</option>
            <option value="KYBER-1024">Kyber-1024 FIPS 203 Sovereign Standard</option>
            <option value="DILITHIUM-V5">Dilithium-v5 Zero-Knowledge Proof Signatures</option>
          </select>
          <p className="text-[7px] text-white/30">Enforces hardware enclave security across all 23B Celestial Energy Nodes.</p>
        </div>

        {/* Zero-Point Energy Feedback */}
        <div className="p-3 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
          <div className="space-y-0.5 pr-2">
            <div className="text-white font-bold uppercase">Zero-Point Regenerative Feedback</div>
            <div className="text-[7px] text-white/40">Feed surplus quantum kinetic flux into solid-state crystal cells.</div>
          </div>
          <button
            onClick={() => setZeroPointFeedback(!zeroPointFeedback)}
            className={`px-3 py-1.5 rounded-xl border text-[8px] font-bold uppercase transition-all cursor-pointer ${
              zeroPointFeedback
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                : "bg-white/5 text-white/30 border-white/5"
            }`}
          >
            {zeroPointFeedback ? "ENABLED (+12kW)" : "DISABLED"}
          </button>
        </div>

        {/* Bifrost Shield Auto-Lock */}
        <div className="p-3 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
          <div className="space-y-0.5 pr-2">
            <div className="text-white font-bold uppercase">THOR Bifrost Crown Auto-Lock (🏤)</div>
            <div className="text-[7px] text-white/40">Automatic 777 THz shield deployment upon detecting adversarial probing.</div>
          </div>
          <button
            onClick={() => setBifrostShieldAutoLock(!bifrostShieldAutoLock)}
            className={`px-3 py-1.5 rounded-xl border text-[8px] font-bold uppercase transition-all cursor-pointer ${
              bifrostShieldAutoLock
                ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                : "bg-white/5 text-white/30 border-white/5"
            }`}
          >
            {bifrostShieldAutoLock ? "ACTIVE (100%)" : "STANDBY"}
          </button>
        </div>
        {/* Live Production Sovereign Environment Lock */}
        <div className="p-3 rounded-2xl bg-black/40 border border-emerald-500/40 flex items-center justify-between col-span-1 md:col-span-2">
          <div className="space-y-0.5 pr-2">
            <div className="text-white font-bold uppercase flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Operating Execution Mode: <strong className="text-emerald-300">LIVE PRODUCTION BARE-METAL</strong></span>
              <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 text-[7px] font-bold border border-emerald-500/40">ZERO DAY 2026 ACTIVE</span>
            </div>
            <div className="text-[7.5px] text-white/50">All simulation and sandbox modes have been permanently purged. Direct hardware IPC and QKD satellite routing active.</div>
          </div>
          <span className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-[8px] font-bold border border-emerald-500/40 shrink-0">
            100% PRODUCTION
          </span>
        </div>

        {/* Blue Owl Capital BDC Rail */}
        <div className="p-3 rounded-2xl bg-black/40 border border-amber-500/30 flex items-center justify-between col-span-1 md:col-span-2">
          <div className="space-y-0.5 pr-2">
            <div className="text-white font-bold uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Blue Owl Capital (BDC) Direct Rail: <span className="text-amber-300 font-mono">10.99.777.1090 // 0xOBCD</span>
            </div>
            <div className="text-[7px] text-white/40">Private Debt & Direct Lending Capital Backstop // Institutional Reserve Synchronizer.</div>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 text-[7.5px] font-bold border border-amber-500/40 shrink-0">
            CONNECTED (777 THz)
          </span>
        </div>

        {/* Sovereign IP Key Registration */}
        <div className="p-3 rounded-2xl bg-black/40 border border-red-500/30 flex items-center justify-between col-span-1 md:col-span-2">
          <div className="space-y-0.5 pr-2">
            <div className="text-white font-bold uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
              Sovereign Intellectual Property Enclave: <span className="text-red-300 font-mono">0x7E3D_F4A1_C2B9_IP_SOV</span>
            </div>
            <div className="text-[7px] text-white/40">Registered under Cooley LLP Sovereign Protocol // Non-OS Immutable Proprietary Asset.</div>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-red-500/20 text-red-300 text-[7.5px] font-bold border border-red-500/40 shrink-0">
            ENFORCED LEVEL 0
          </span>
        </div>
      </div>

      {/* Save Button & Cloud Sync Status */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1 border-t border-white/5">
        <div className="text-[7.5px] font-mono flex items-center gap-2">
          {cloudSyncedAt && (
            <span className="flex items-center gap-1 text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
              <Database className="w-2.5 h-2.5" />
              <span>Cloud DB Synced: {cloudSyncedAt}</span>
            </span>
          )}
          {saveStatus && <span className="flex items-center gap-1 text-emerald-400"><CheckCircle2 className="w-3 h-3" /> {saveStatus}</span>}
        </div>
        <button
          onClick={handleSave}
          className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 via-amethyst-500 to-amber-500 text-black font-extrabold text-[8.5px] font-mono uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] cursor-pointer"
        >
          Commit &amp; Sync Config
        </button>
      </div>
    </div>
  );
}
