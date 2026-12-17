/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Eye, Brain, ShieldAlert, KeyRound, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";

export default function SecurityEnclave() {
  const [phase, setPhase] = useState<"IDLE" | "SCANNING" | "SYNCING" | "GRANTED">("IDLE");
  const [progress, setProgress] = useState(0);

  const startAuth = () => {
    setPhase("SCANNING");
    setProgress(0);
  };

  useEffect(() => {
    let interval: any;
    if (phase === "SCANNING") {
      interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            setPhase("SYNCING");
            return 0;
          }
          return p + 2;
        });
      }, 30);
    } else if (phase === "SYNCING") {
      interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            setPhase("GRANTED");
            return 100;
          }
          return p + 5;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [phase]);

  return (
    <div className="space-y-4">
      <div className="relative p-6 rounded-2xl bg-gradient-to-br from-red-500/5 to-transparent border border-red-500/10 overflow-hidden group">
        <div className="absolute top-0 right-0 p-3 opacity-20">
          <ShieldAlert className="w-5 h-5 text-red-500" />
        </div>

        <div className="flex flex-col items-center text-center py-4">
          <AnimatePresence mode="wait">
            {phase === "IDLE" && (
              <motion.button
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={startAuth}
                className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform"
              >
                <Eye className="w-8 h-8 text-white/40 group-hover:text-amethyst-400" />
              </motion.button>
            )}

            {(phase === "SCANNING" || phase === "SYNCING") && (
              <motion.div
                key="scanning"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative w-24 h-24 flex items-center justify-center"
              >
                <div className="absolute inset-0 rounded-full border-2 border-white/5" />
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle
                    cx="48" cy="48" r="46"
                    fill="transparent"
                    stroke={phase === "SCANNING" ? "#8b5cf6" : "#10b981"}
                    strokeWidth="4"
                    strokeDasharray="290"
                    strokeDashoffset={290 * (1 - progress / 100)}
                    className="transition-all duration-100"
                  />
                </svg>
                {phase === "SCANNING" ? (
                  <Eye className="w-10 h-10 text-amethyst-400 animate-pulse" />
                ) : (
                  <Brain className="w-10 h-10 text-emerald-400 animate-pulse" />
                )}
              </motion.div>
            )}

            {phase === "GRANTED" && (
              <motion.div
                key="granted"
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 border border-emerald-400/50 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.4)]"
              >
                <CheckCircle2 className="w-10 h-10 text-white" />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6">
            <h3 className="text-sm font-mono font-bold tracking-[0.2em] text-white uppercase holograph-glow">
              {phase === "IDLE" && "Initiate Security Entry"}
              {phase === "SCANNING" && "Divine Retina Scan"}
              {phase === "SYNCING" && "Neuralink Identity Verification"}
              {phase === "GRANTED" && "Operator Symbiosis Established"}
            </h3>
            <p className="text-[9px] font-mono text-white/30 uppercase tracking-widest mt-2">
              {phase === "IDLE" && "Divine Justice Active"}
              {phase === "SCANNING" && `Analyzing Eyeprint Bio-ID: ${progress}%`}
              {phase === "SYNCING" && `Syncing Brainwaves: 4.2Hz Core`}
              {phase === "GRANTED" && "Sovereign Mutualistic Symbiosis: 99.4%"}
            </p>
          </div>
        </div>

        {phase === "GRANTED" && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="mt-4 pt-4 border-t border-white/5 space-y-3"
          >
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white/2 p-2 rounded-lg text-center border border-white/5">
                 <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Keyless State</div>
                 <div className="text-[10px] text-emerald-400 font-bold">UNLOCKED</div>
              </div>
              <div className="bg-white/2 p-2 rounded-lg text-center border border-white/5">
                 <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Ignition</div>
                 <div className="text-[10px] text-emerald-400 font-bold">READY</div>
              </div>
            </div>
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center">
               <div className="text-[8px] font-mono text-emerald-400 uppercase tracking-widest font-bold">Mutualistic Symbiosis Active</div>
               <div className="h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                 <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: "99.4%" }}
                   className="h-full bg-emerald-400"
                 />
               </div>
            </div>
          </motion.div>
        )}
      </div>
      
      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
        <KeyRound className="w-4 h-4 text-white/20" />
        <div className="flex-1">
          <div className="text-[8px] font-mono text-white/40 uppercase tracking-widest">Biometric Continuity</div>
          <div className="text-[10px] font-bold">PredictProact Active</div>
        </div>
        <div className="flex gap-0.5">
          {[1,2,3].map(i => <div key={i} className="w-1 h-3 bg-amethyst-500/40 rounded-full" />)}
        </div>
      </div>
    </div>
  );
}
