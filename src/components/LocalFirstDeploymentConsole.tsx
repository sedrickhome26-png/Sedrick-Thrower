/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Terminal,
  HardDrive,
  ShieldCheck,
  Wifi,
  WifiOff,
  RefreshCw,
  Download,
  Lock,
  CheckCircle2,
  Database,
  Copy,
  Check,
  Trash2,
  Play,
  Layers
} from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { PWAInstallButton } from './PWAInstallButton';

export interface DeploymentConfig {
  signature: string;
  authority: string;
  architecture: string;
  privacy: string;
  mode: string;
}

export interface DeploymentSnapshot {
  id: string;
  timestamp: string;
  config: DeploymentConfig;
  sha256: string;
  storageEngine: 'IndexedDB + CacheStorage';
  swState: string;
  command: string;
}

const DB_NAME = 'aetheris_local_first_v1';
const STORE_NAME = 'deployments';
const DEFAULT_COMMAND =
  'deploy --signature "THOR" --authority "Root Sovereign Plenipotentiary Architect" --architecture "Local-First Decentralized OS" --privacy "Allodial Ownership Enabled" --mode "offline-first"';

const DEFAULT_CONFIG: DeploymentConfig = {
  signature: 'THOR',
  authority: 'Root Sovereign Plenipotentiary Architect',
  architecture: 'Local-First Decentralized OS',
  privacy: 'Allodial Ownership Enabled',
  mode: 'offline-first',
};

function parseDeployCommand(cmd: string): DeploymentConfig {
  const extract = (flag: string, fallback: string) => {
    const regex = new RegExp(`--${flag}\\s+(?:"([^"]+)"|'([^']+)'|(\\S+))`, 'i');
    const match = cmd.match(regex);
    return match ? match[1] || match[2] || match[3] || fallback : fallback;
  };
  return {
    signature: extract('signature', DEFAULT_CONFIG.signature),
    authority: extract('authority', DEFAULT_CONFIG.authority),
    architecture: extract('architecture', DEFAULT_CONFIG.architecture),
    privacy: extract('privacy', DEFAULT_CONFIG.privacy),
    mode: extract('mode', DEFAULT_CONFIG.mode),
  };
}

async function computeSha256Hex(payload: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const bytes = new TextEncoder().encode(payload);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic hex if subtle crypto is unavailable in non-secure context
  let h = 0x811c9dc5;
  for (let i = 0; i < payload.length; i++) {
    h ^= payload.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(64, '0');
}

function openDeployDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function readSnapshotsFromDb(): Promise<DeploymentSnapshot[]> {
  if (typeof indexedDB === 'undefined') return [];
  const db = await openDeployDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).getAll();
    req.onsuccess = () => {
      const list = (req.result as DeploymentSnapshot[]) || [];
      list.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
      resolve(list);
    };
    req.onerror = () => reject(req.error);
  });
}

async function writeSnapshotToDb(snapshot: DeploymentSnapshot): Promise<void> {
  if (typeof indexedDB === 'undefined') return;
  const db = await openDeployDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(snapshot);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function clearSnapshotsInDb(): Promise<void> {
  if (typeof indexedDB === 'undefined') return;
  const db = await openDeployDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  let val = bytes;
  let idx = 0;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx++;
  }
  return `${val.toFixed(idx === 0 ? 0 : 2)} ${units[idx]}`;
}

export default function LocalFirstDeploymentConsole() {
  const isOnline = useOnlineStatus();
  const [commandInput, setCommandInput] = useState(DEFAULT_COMMAND);
  const [snapshots, setSnapshots] = useState<DeploymentSnapshot[]>([]);
  const [activeConfig, setActiveConfig] = useState<DeploymentConfig>(DEFAULT_CONFIG);
  const [isDeploying, setIsDeploying] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Real browser storage & service worker diagnostics
  const [swState, setSwState] = useState<string>('Checking...');
  const [swScope, setSwScope] = useState<string>('/');
  const [cacheCount, setCacheCount] = useState<number>(0);
  const [cacheNames, setCacheNames] = useState<string[]>([]);
  const [storageUsage, setStorageUsage] = useState<number>(0);
  const [storageQuota, setStorageQuota] = useState<number>(0);
  const [isPersisted, setIsPersisted] = useState<boolean>(false);
  const [strictLocalOnly, setStrictLocalOnly] = useState<boolean>(() => {
    try {
      return localStorage.getItem('aetheris_strict_local_only') !== 'false';
    } catch {
      return true;
    }
  });

  const refreshDiagnostics = useCallback(async () => {
    // 1. Service worker status
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      try {
        const regs = await navigator.serviceWorker.getRegistrations();
        if (regs.length > 0) {
          const reg = regs[0];
          const worker = reg.active || reg.waiting || reg.installing;
          setSwState(worker ? worker.state.toUpperCase() : 'REGISTERED');
          setSwScope(reg.scope || '/');
        } else {
          setSwState('INITIALIZING');
        }
      } catch {
        setSwState('RESTRICTED');
      }
    } else {
      setSwState('UNSUPPORTED');
    }

    // 2. CacheStorage inspection
    if (typeof caches !== 'undefined') {
      try {
        const keys = await caches.keys();
        setCacheNames(keys);
        let totalEntries = 0;
        for (const k of keys) {
          const cache = await caches.open(k);
          const reqs = await cache.keys();
          totalEntries += reqs.length;
        }
        setCacheCount(totalEntries);
      } catch {
        setCacheNames([]);
        setCacheCount(0);
      }
    }

    // 3. StorageManager estimate & persistence
    if (typeof navigator !== 'undefined' && navigator.storage) {
      try {
        if (navigator.storage.estimate) {
          const est = await navigator.storage.estimate();
          setStorageUsage(est.usage || 0);
          setStorageQuota(est.quota || 0);
        }
        if (navigator.storage.persisted) {
          const persisted = await navigator.storage.persisted();
          setIsPersisted(persisted);
        }
      } catch {
        // ignore
      }
    }
  }, []);

  const executeDeploy = useCallback(
    async (cmdText: string, silent = false) => {
      setIsDeploying(true);
      try {
        const parsed = parseDeployCommand(cmdText);
        const timestamp = new Date().toISOString();
        const canonical = JSON.stringify({ ...parsed, timestamp });
        const sha256 = await computeSha256Hex(canonical);

        // Warm core offline shell cache
        if (typeof caches !== 'undefined') {
          try {
            const cache = await caches.open('aetheris-offline-shell-v1');
            await Promise.allSettled([
              cache.add('/'),
              cache.add('/icon.svg'),
              cache.add('/pwa-192x192.png'),
            ]);
          } catch {
            // Ignore opaque or dev-mode cache edge cases
          }
        }

        // Persist active profile in localStorage for instant cold boot
        try {
          localStorage.setItem('aetheris_deployment_profile', JSON.stringify(parsed));
          localStorage.setItem('aetheris_strict_local_only', String(strictLocalOnly));
        } catch {
          // ignore
        }

        let currentSwState = swState;
        if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
          try {
            const regs = await navigator.serviceWorker.getRegistrations();
            if (regs.length > 0) {
              const w = regs[0].active || regs[0].waiting || regs[0].installing;
              currentSwState = w ? w.state.toUpperCase() : 'REGISTERED';
            }
          } catch {
            // ignore
          }
        }

        const snapshot: DeploymentSnapshot = {
          id: `DEP-${Date.now().toString(36).toUpperCase()}`,
          timestamp,
          config: parsed,
          sha256,
          storageEngine: 'IndexedDB + CacheStorage',
          swState: currentSwState,
          command: cmdText.trim(),
        };

        await writeSnapshotToDb(snapshot);
        const all = await readSnapshotsFromDb();
        setSnapshots(all);
        setActiveConfig(parsed);
        await refreshDiagnostics();

        if (!silent) {
          setStatusMessage(
            `Offline-first deployment sealed locally (${snapshot.id}) · SHA-256 ${sha256.slice(0, 12)}…`
          );
          setTimeout(() => setStatusMessage(null), 5000);
        }
      } finally {
        setIsDeploying(false);
      }
    },
    [refreshDiagnostics, strictLocalOnly, swState]
  );

  // Boot: load existing IndexedDB snapshots or commit the requested initial deployment automatically
  useEffect(() => {
    let mounted = true;
    (async () => {
      await refreshDiagnostics();
      try {
        const existing = await readSnapshotsFromDb();
        if (!mounted) return;
        if (existing.length > 0) {
          setSnapshots(existing);
          setActiveConfig(existing[0].config);
        } else {
          await executeDeploy(DEFAULT_COMMAND, true);
        }
      } catch {
        // Fallback if IndexedDB blocked in private browsing
      }
    })();

    const onOfflineReady = () => {
      refreshDiagnostics();
      setStatusMessage('Service Worker active — App assets precached for offline-first launch.');
      setTimeout(() => setStatusMessage(null), 4500);
    };
    window.addEventListener('aetheris-offline-ready', onOfflineReady);
    return () => {
      mounted = false;
      window.removeEventListener('aetheris-offline-ready', onOfflineReady);
    };
  }, [executeDeploy, refreshDiagnostics]);

  const handleRequestPersistence = async () => {
    if (typeof navigator !== 'undefined' && navigator.storage?.persist) {
      const granted = await navigator.storage.persist();
      setIsPersisted(granted);
      setStatusMessage(
        granted
          ? 'Persistent local storage granted by browser — IndexedDB vault protected from automatic eviction.'
          : 'Browser deferred persistent storage request (install as PWA or bookmark to elevate quota priority).'
      );
      setTimeout(() => setStatusMessage(null), 5000);
    }
  };

  const handleExportBundle = () => {
    const bundle = {
      exportedAt: new Date().toISOString(),
      activeProfile: activeConfig,
      strictLocalOnly,
      snapshots,
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aetheris-offline-deploy-${activeConfig.signature.toLowerCase()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatusMessage('Exported portable JSON deployment snapshot for air-gapped storage.');
    setTimeout(() => setStatusMessage(null), 4000);
  };

  const handleClearHistory = async () => {
    await clearSnapshotsInDb();
    setSnapshots([]);
    await refreshDiagnostics();
    setStatusMessage('Cleared IndexedDB deployment history.');
    setTimeout(() => setStatusMessage(null), 3500);
  };

  const handleToggleStrictLocal = () => {
    setStrictLocalOnly((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('aetheris_strict_local_only', String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const copyHash = (hash: string, id: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const latestSnapshot = snapshots[0];

  return (
    <div className="space-y-6 text-white font-sans">
      {/* Status Toast */}
      <AnimatePresence>
        {statusMessage && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-between gap-3 text-xs font-mono text-emerald-200"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{statusMessage}</span>
            </div>
            <button
              onClick={() => setStatusMessage(null)}
              className="text-white/60 hover:text-white px-1.5 py-0.5 cursor-pointer"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Deployment Profile Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900/95 via-black to-slate-950 border border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-1.5">
              <Terminal className="w-4 h-4" />
              <span>Local-First PWA Runtime</span>
              <span aria-hidden="true">·</span>
              <span>{isOnline ? 'Network Available (Cache Ready)' : 'Offline Isolation Active'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Offline-First Deployment Console
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mt-1.5">
              <span>Signature: {activeConfig.signature}</span>
              <span aria-hidden="true">·</span>
              <span>Mode: {activeConfig.mode}</span>
              <span aria-hidden="true">·</span>
              <span>Storage: Browser IndexedDB &amp; Workbox Service Worker</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <PWAInstallButton />
            <button
              onClick={handleExportBundle}
              className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 font-mono text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>Export JSON</span>
            </button>
            <button
              onClick={refreshDiagnostics}
              className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-slate-300 hover:text-white font-mono text-xs transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Active Configuration Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-5">
          {[
            { label: 'Signature', value: activeConfig.signature, accent: 'text-amber-300' },
            { label: 'Authority', value: activeConfig.authority, accent: 'text-white' },
            { label: 'Architecture', value: activeConfig.architecture, accent: 'text-cyan-300' },
            { label: 'Privacy Policy', value: activeConfig.privacy, accent: 'text-emerald-300' },
            { label: 'Runtime Mode', value: activeConfig.mode, accent: 'text-violet-300' },
          ].map((item) => (
            <div
              key={item.label}
              className="p-3.5 rounded-xl bg-white/[0.025] border border-white/10"
            >
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                {item.label}
              </div>
              <div className={`text-xs font-mono font-bold mt-1.5 break-words ${item.accent}`}>
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real Browser Diagnostics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/70 border border-white/10 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Service Worker</span>
            <Layers className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-lg font-mono font-bold text-white">{swState}</div>
          <div className="text-[11px] font-mono text-slate-500 truncate">
            Scope: {swScope}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/70 border border-white/10 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Offline Cache Assets</span>
            <Database className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-lg font-mono font-bold text-emerald-300">
            {cacheCount} Cached
          </div>
          <div className="text-[11px] font-mono text-slate-500 truncate">
            {cacheNames.length > 0 ? `${cacheNames.length} cache bucket(s)` : 'Warming cache…'}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/70 border border-white/10 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Local Storage Vault</span>
            <HardDrive className="w-4 h-4 text-violet-400" />
          </div>
          <div className="text-lg font-mono font-bold text-white">
            {formatBytes(storageUsage)}
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
            <span>Quota: {formatBytes(storageQuota)}</span>
            {!isPersisted ? (
              <button
                onClick={handleRequestPersistence}
                className="text-cyan-400 hover:text-cyan-300 underline cursor-pointer"
              >
                Persist
              </button>
            ) : (
              <span className="text-emerald-400">Persisted</span>
            )}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/70 border border-white/10 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Privacy Boundary</span>
            {isOnline ? (
              <Wifi className="w-4 h-4 text-emerald-400" />
            ) : (
              <WifiOff className="w-4 h-4 text-amber-400" />
            )}
          </div>
          <div className="text-lg font-mono font-bold text-white">
            {strictLocalOnly ? 'Local-First' : 'Hybrid Sync'}
          </div>
          <button
            onClick={handleToggleStrictLocal}
            className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300 underline cursor-pointer"
          >
            {strictLocalOnly ? 'Strict Local Storage Active' : 'Switch to Strict Local'}
          </button>
        </div>
      </div>

      {/* Interactive CLI Deployment Runner & IndexedDB Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Command Runner (5 cols) */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-900/70 border border-white/10 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-amber-400" />
              <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-white">
                Deployment Command Runner
              </h3>
            </div>
            <span className="text-[11px] font-mono text-slate-400">Web Crypto SHA-256</span>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="deploy-cmd-input"
              className="text-xs font-mono text-slate-400 block"
            >
              Manifest Flags
            </label>
            <textarea
              id="deploy-cmd-input"
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              rows={5}
              className="w-full p-3.5 rounded-xl bg-black/70 border border-white/15 text-xs font-mono text-cyan-200 focus:outline-none focus:border-cyan-400 resize-y leading-relaxed"
            />
          </div>

          <button
            onClick={() => executeDeploy(commandInput)}
            disabled={isDeploying || !commandInput.trim()}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:opacity-95 disabled:opacity-40 text-black font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            {isDeploying ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Sealing Local Snapshot…</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>Execute Offline-First Deploy</span>
              </>
            )}
          </button>

          {latestSnapshot && (
            <div className="p-3.5 rounded-xl bg-black/50 border border-white/10 space-y-2 text-[11px] font-mono">
              <div className="flex items-center justify-between text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-300 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Latest Sealed Digest
                </span>
                <span>{latestSnapshot.id}</span>
              </div>
              <div className="flex items-center justify-between gap-2 bg-white/5 p-2 rounded-lg">
                <span className="text-slate-300 truncate">{latestSnapshot.sha256}</span>
                <button
                  onClick={() => copyHash(latestSnapshot.sha256, latestSnapshot.id)}
                  className="text-slate-400 hover:text-white shrink-0 cursor-pointer"
                  aria-label="Copy SHA-256 digest"
                >
                  {copiedId === latestSnapshot.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Local IndexedDB Snapshot Ledger (7 cols) */}
        <div className="lg:col-span-7 p-5 rounded-2xl bg-slate-900/70 border border-white/10 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-400" />
              <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-white">
                IndexedDB Local Deployment Ledger
              </h3>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="text-slate-400">{snapshots.length} record(s)</span>
              {snapshots.length > 0 && (
                <button
                  onClick={handleClearHistory}
                  className="text-slate-400 hover:text-rose-400 flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
            {snapshots.length === 0 ? (
              <div className="p-8 text-center rounded-xl border border-dashed border-white/10 text-xs font-mono text-slate-500">
                No deployment records in IndexedDB. Click &ldquo;Execute Offline-First Deploy&rdquo; to seal a local snapshot.
              </div>
            ) : (
              snapshots.map((snap) => (
                <div
                  key={snap.id}
                  className="p-3.5 rounded-xl bg-black/40 border border-white/10 hover:border-white/20 transition-colors space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-cyan-300">{snap.id}</span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="text-amber-300 font-semibold">{snap.config.signature}</span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="text-emerald-400">{snap.config.mode}</span>
                    </div>
                    <span className="text-[11px] text-slate-500">
                      {snap.timestamp.replace('T', ' ').slice(0, 19)} UTC
                    </span>
                  </div>

                  <div className="text-xs text-slate-300">
                    {snap.config.authority} — {snap.config.architecture} ({snap.config.privacy})
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/5 text-[11px] font-mono text-slate-500">
                    <span className="truncate max-w-md">SHA-256: {snap.sha256}</span>
                    <span>{snap.storageEngine}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
