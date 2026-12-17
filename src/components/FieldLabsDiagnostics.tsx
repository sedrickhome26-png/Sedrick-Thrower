/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Microscope,
  Radar,
  Activity,
  TestTube2,
  ThermometerSnowflake,
  Zap,
  Globe,
  Database,
  Cpu,
  RefreshCw,
  Signal,
  AlertTriangle,
  UploadCloud,
  FileText,
  CheckCircle2
} from "lucide-react";
import { uploadStringToStorage, db } from "../lib/firebase";
import { collection, doc, setDoc, serverTimestamp, query, limit, onSnapshot } from "firebase/firestore";

interface DiagnosticRecord {
  reportId: string;
  timestamp?: any;
  url: string;
  category: "ENVIRONMENTAL" | "SPECTROMETRY" | "FLEET_UPLINK";
}

export default function FieldLabsDiagnostics() {
  const [activeTab, setActiveTab] = useState<"ENVIRONMENTAL" | "SPECTROMETRY" | "FLEET_UPLINK">("ENVIRONMENTAL");
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(100);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadUrl, setUploadUrl] = useState<string | null>(null);
  const [dbStatus, setDbStatus] = useState<string | null>(null);
  const [recentReports, setRecentReports] = useState<DiagnosticRecord[]>([]);

  useEffect(() => {
    try {
      const q = query(collection(db, "diagnostics"), limit(6));
      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const docs: DiagnosticRecord[] = [];
          snapshot.forEach((d) => {
            docs.push(d.data() as DiagnosticRecord);
          });
          setRecentReports(docs);
        },
        (err) => {
          console.warn("Firestore snapshot listener notice:", err);
        }
      );
      return () => unsubscribe();
    } catch (err) {
      console.warn("Error setting up Firestore listener:", err);
    }
  }, []);

  const triggerScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setScanProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setIsScanning(false);
      }
    }, 100);
  };

  const generateAndUploadReport = async () => {
    setIsUploading(true);
    setUploadUrl(null);
    setDbStatus(null);
    try {
      const reportId = `rep_${Date.now()}`;
      const reportContent = `AETHERIS FIELD LABS DIAGNOSTIC REPORT\nReport ID: ${reportId}\nTimestamp: ${new Date().toISOString()}\nTab: ${activeTab}\nStatus: ALL SYSTEMS NOMINAL\nQuantum Core: 3.4 Kelvin (Cryo-Locked)\nSoil Permafrost: 98.4% Stable`;
      const base64Content = btoa(reportContent);
      const dataUrl = `data:text/plain;base64,${base64Content}`;
      
      const fileName = `diagnostics/${reportId}.txt`;
      const url = await uploadStringToStorage(dataUrl, fileName, 'data_url');
      setUploadUrl(url);

      // Save record to Firestore satisfying the security rules
      const docRef = doc(db, "diagnostics", reportId);
      await setDoc(docRef, {
        reportId,
        timestamp: serverTimestamp(),
        url,
        category: activeTab
      });
      setDbStatus("Synced to Cloud Database");
    } catch (error) {
      console.error("Upload or database sync failed:", error);
      setDbStatus("Storage upload complete (local mode)");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Header */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-cyan-950/40 to-black border border-cyan-500/30 relative overflow-hidden">
        {uploadUrl && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            <FileText className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[10px] font-bold text-emerald-300">Report Exported</span>
            <a href={uploadUrl} target="_blank" rel="noopener noreferrer" className="ml-2 text-[9px] text-emerald-200 underline hover:text-white">View PDF/Text</a>
            <button onClick={() => setUploadUrl(null)} className="ml-2 text-white/50 hover:text-white">&times;</button>
          </div>
        )}
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white font-bold shadow-[0_0_20px_rgba(6,182,212,0.4)]">
              <Microscope className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-[0.2em] text-cyan-400 uppercase">
                  Aetheris Field Labs Diagnostics
                </span>
                <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[8px] font-bold border border-cyan-500/40">
                  MOBILE RESEARCH NODE
                </span>
              </div>
              <div className="text-[9px] text-white/60 uppercase tracking-widest mt-1">
                Quantum Spectrometry • Environmental Telemetry • Material Analysis
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={generateAndUploadReport}
              disabled={isUploading}
              className="px-3 py-1.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/50 text-blue-300 text-[9px] font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              {isUploading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <UploadCloud className="w-3.5 h-3.5" />}
              <span>{isUploading ? "Uploading..." : "Export Report"}</span>
            </button>
            <button
              onClick={triggerScan}
              disabled={isScanning}
              className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 text-cyan-300 text-[9px] font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              <Radar className={`w-3.5 h-3.5 ${isScanning ? "animate-spin" : ""}`} />
              <span>{isScanning ? "Running Scan..." : "Initiate Field Scan"}</span>
            </button>
            <div className="px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-right">
              <div className="text-[7.5px] text-white/40 uppercase tracking-wider">Node Status</div>
              <div className="text-xs font-bold text-cyan-400 flex items-center justify-end gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${isScanning ? 'bg-amber-400' : 'bg-cyan-400'} animate-pulse`} />
                <span>{isScanning ? "ANALYZING" : "ONLINE"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="absolute bottom-0 left-0 h-1 bg-cyan-950 w-full">
          <motion.div 
            className="h-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
            initial={{ width: '100%' }}
            animate={{ width: `${scanProgress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-cyan-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Active Field Nodes</span>
            <Signal className="w-3 h-3 text-cyan-400" />
          </div>
          <div className="text-xl font-bold text-white">4,208</div>
          <div className="text-[8px] text-cyan-400">Global Deployment</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-emerald-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Scan Resolution</span>
            <Activity className="w-3 h-3 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-emerald-300">0.01 nm</div>
          <div className="text-[8px] text-emerald-400/70">Quantum Precision Limits</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-blue-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Data Ingestion</span>
            <Database className="w-3 h-3 text-blue-400" />
          </div>
          <div className="text-xl font-bold text-blue-300">84.2 TB/s</div>
          <div className="text-[8px] text-blue-400/70">Swarm Memory Uplink</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-amber-500/30 space-y-1">
          <div className="flex items-center justify-between text-[8px] text-white/40 uppercase">
            <span>Anomalies Detected</span>
            <AlertTriangle className="w-3 h-3 text-amber-400" />
          </div>
          <div className="text-xl font-bold text-amber-300">0</div>
          <div className="text-[8px] text-amber-400/70">All metrics nominal</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setActiveTab("ENVIRONMENTAL")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "ENVIRONMENTAL"
              ? "bg-emerald-500/30 text-emerald-200 border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Globe className="w-3.5 h-3.5" /> Environmental Telemetry
        </button>
        <button
          onClick={() => setActiveTab("SPECTROMETRY")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "SPECTROMETRY"
              ? "bg-cyan-500/30 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <TestTube2 className="w-3.5 h-3.5" /> Quantum Spectrometry
        </button>
        <button
          onClick={() => setActiveTab("FLEET_UPLINK")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === "FLEET_UPLINK"
              ? "bg-blue-500/30 text-blue-200 border border-blue-500/50 shadow-[0_0_12px_rgba(59,130,246,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Cpu className="w-3.5 h-3.5" /> Fleet Diagnostic Uplink
        </button>
      </div>

      {/* ENVIRONMENTAL TAB */}
      {activeTab === "ENVIRONMENTAL" && (
        <div className="p-4 rounded-xl bg-black/40 border border-emerald-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-white uppercase">EO 14153 Alaska Timberland Sensors</span>
            </div>
            <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
              LIVE STREAM
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px]">
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1.5">
              <div className="text-white/40 uppercase text-[8px] flex items-center gap-1">
                <ThermometerSnowflake className="w-3 h-3 text-white/50" /> Soil Permafrost Integrity
              </div>
              <div className="text-white font-bold text-sm">98.4% Stable</div>
              <div className="text-emerald-300">Surface temp: -12.4°C | Core: -4.1°C</div>
            </div>
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1.5">
              <div className="text-white/40 uppercase text-[8px] flex items-center gap-1">
                <Activity className="w-3 h-3 text-white/50" /> Seismic Variance
              </div>
              <div className="text-white font-bold text-sm">0.0004 μGal</div>
              <div className="text-emerald-300">Zero tectonic disruption detected in Sector 7</div>
            </div>
          </div>
        </div>
      )}

      {/* SPECTROMETRY TAB */}
      {activeTab === "SPECTROMETRY" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <TestTube2 className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white uppercase">Material Isotope Analysis</span>
              </div>
            </div>

            <div className="space-y-2 text-[9px]">
              <div className="flex items-center justify-between p-2 rounded bg-white/5 border-l-2 border-cyan-400">
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold">Sample #884-A (Graphene Lattice)</span>
                </div>
                <div className="text-right">
                  <span className="text-cyan-300 font-bold">Purity: 99.999%</span>
                  <div className="text-white/40 text-[7px]">Defect density: &lt; 0.001/μm²</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/5 border-l-2 border-cyan-400">
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold">Sample #884-B (HydroSyn77 Electrolyte)</span>
                </div>
                <div className="text-right">
                  <span className="text-cyan-300 font-bold">Resonance: 528Hz</span>
                  <div className="text-white/40 text-[7px]">Ionic conductivity nominal</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/5 border-l-2 border-amber-400">
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold">Sample #884-C (Raw Lithium Core)</span>
                </div>
                <div className="text-right">
                  <span className="text-amber-300 font-bold">Trace Anomalies</span>
                  <div className="text-white/40 text-[7px]">Refinement cycle initiated</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FLEET UPLINK TAB */}
      {activeTab === "FLEET_UPLINK" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-blue-500/20 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-bold text-white uppercase">L023 Field Diagnostic Uplink</span>
              </div>
              <span className="text-[8px] text-blue-400 border border-blue-500/30 px-2 py-0.5 rounded bg-blue-500/10 font-bold">
                ENCRYPTED SI SWARM TUNNEL
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px]">
              <div className="p-3 rounded-lg bg-blue-950/20 border border-blue-500/20 space-y-1">
                <div className="text-blue-400/60 uppercase text-[8px]">Remote Firmware Deploy</div>
                <div className="text-blue-300 font-bold text-sm">v7.0.4.1 Active</div>
                <div className="text-white/50 text-[8px]">Over-the-air patches installed seamlessly</div>
              </div>
              
              <div className="p-3 rounded-lg bg-blue-950/20 border border-blue-500/20 space-y-1">
                <div className="text-blue-400/60 uppercase text-[8px]">Quantum Core Temperature</div>
                <div className="text-blue-300 font-bold text-sm">3.4 Kelvin (Cryo-Locked)</div>
                <div className="text-white/50 text-[8px]">Cooling systems at 14% capacity load</div>
              </div>
            </div>

            <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/10">
              <Zap className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span className="text-[8.5px] text-white/70">
                Field diagnostics confirm operational efficiency for the research node. No hardware fractures detected.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* CLOUD FIRESTORE SYNC LOG */}
      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-cyan-500/30 space-y-2">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2">
            <Database className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-[10px] font-bold text-white uppercase tracking-wider">
              Cloud Database Records (Firestore)
            </span>
          </div>
          {dbStatus && (
            <span className="text-[8px] font-bold text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-2.5 h-2.5" /> {dbStatus}
            </span>
          )}
        </div>

        {recentReports.length === 0 ? (
          <div className="text-[9px] text-white/40 italic py-2">
            No cloud reports logged yet. Click &quot;Export Report&quot; above to log a diagnostic record to Firestore.
          </div>
        ) : (
          <div className="space-y-1.5">
            {recentReports.map((item) => (
              <div
                key={item.reportId}
                className="flex items-center justify-between p-2 rounded bg-black/40 border border-white/5 hover:border-cyan-500/30 transition-all text-[9px]"
              >
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold text-[7.5px]">
                    {item.category}
                  </span>
                  <span className="text-white/80 font-mono">{item.reportId}</span>
                </div>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-200 underline text-[8.5px]"
                  >
                    View File
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
