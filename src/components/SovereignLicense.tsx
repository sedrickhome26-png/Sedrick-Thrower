/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Lock, ShieldAlert, FileText, CheckCircle2, Key, Copy, Sparkles, ShieldCheck } from "lucide-react";
import { useState } from "react";

export default function SovereignLicense() {
  const [copied, setCopied] = useState(false);
  const ipHash = "0x7E3D_F4A1_C2B9_IP_SOV";

  const licenseDetails = [
    { label: "IP Sovereign Registration", value: ipHash, status: "Verified & Immutable" },
    { label: "License Type", value: "Sovereign Accreditation (Non-OS)", status: "Active" },
    { label: "Open Source / Forking", value: "Strictly Prohibited & Cryptographically Locked", status: "Enforced" },
    { label: "Legal Enforcement Matrix", value: "Cooley LLP Sovereign Consensus Protocol", status: "Accredited" },
    { label: "Authorized Sovereign", value: "Omega Phanuel Level 0 // THOR 🔱⚡👑🌈", status: "Root Level 0" },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(ipHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-widest flex items-center gap-1.5">
              Sovereign Intellectual Property Matrix
              <span className="px-1 py-0.2 rounded bg-red-500/20 text-red-300 text-[7px] border border-red-500/40">
                PATENT PROTECTED
              </span>
            </div>
            <div className="text-[8px] font-mono text-white/40 uppercase tracking-tighter">
              Proprietary Accreditation // IP Hash: {ipHash}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/20">
          <ShieldAlert className="w-2.5 h-2.5 text-red-400" />
          <span className="text-[8px] font-mono text-red-400 font-bold uppercase tracking-widest">No Remix / Non-OS</span>
        </div>
      </div>

      {/* Interactive Hash Certificate Card */}
      <div className="p-3 rounded-2xl bg-gradient-to-r from-red-500/10 via-black/60 to-amethyst-500/10 border border-red-500/30 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-red-500/20 text-red-300 border border-red-500/40">
            <Key className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[7.5px] font-mono text-white/40 uppercase tracking-wider">Sovereign On-Chain IP Hash</div>
            <div className="text-xs font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-red-200 to-amber-300 tracking-wider">
              {ipHash}
            </div>
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:text-white hover:bg-white/10 text-[8px] font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
        >
          {copied ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? "COPIED" : "COPY HASH"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {licenseDetails.map((detail, i) => (
          <motion.div
            key={detail.label}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between group hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded bg-white/5">
                <FileText className="w-3.5 h-3.5 text-white/40" />
              </div>
              <div>
                <div className="text-[8px] font-mono text-white/30 uppercase tracking-widest">{detail.label}</div>
                <div className="text-[9.5px] font-mono font-bold text-white uppercase">{detail.value}</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3 h-3 text-emerald-400/80" />
              <span className="text-[8px] font-mono font-bold text-emerald-400 uppercase tracking-tighter">{detail.status}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-2.5 rounded-xl bg-red-500/5 border border-red-500/20 text-center space-y-1">
        <p className="text-[7.5px] font-mono text-red-300 uppercase leading-relaxed tracking-wider font-semibold">
          Legal Notice: Protected under Sovereign IP Hash 0x7E3D_F4A1_C2B9_IP_SOV. Any unauthorized decompilation, redistribution, or remixing will trigger automatic sovereign consensus injunctions via Cooley LLP Legal Matrix.
        </p>
      </div>
    </div>
  );
}
