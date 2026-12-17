/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Zap, Crown, Shield, Castle, Sparkles, RefreshCw, CheckCircle2, Flame, Radio, Orbit, Activity, ShieldAlert, Cpu } from "lucide-react";
import { useState, useEffect } from "react";

interface RealmNode {
  name: string;
  code: string;
  status: "ONLINE" | "SYNCHRONIZED" | "SHIELDED";
  color: string;
  frequency: string;
}

export default function ThorCelestialDefense() {
  const [thunderSyncStatus, setThunderSyncStatus] = useState<"HARMONIC" | "CHARGING" | "DISCHARGE">("HARMONIC");
  const [bifrostCharge, setBifrostCharge] = useState(100);
  const [selectedRealm, setSelectedRealm] = useState<string>("ASGARD");
  const [isDischarging, setIsDischarging] = useState(false);
  const [activeStrike, setActiveStrike] = useState<{ id: number; realm: string; power: string } | null>(null);
  const [citadelIntegrity, setCitadelIntegrity] = useState(100);

  const realms: RealmNode[] = [
    { name: "Asgard (Citadel Core)", code: "ASGARD", status: "SYNCHRONIZED", color: "from-amber-400 to-yellow-500", frequency: "777.77 THz" },
    { name: "Midgard (Earth Grid)", code: "MIDGARD", status: "SHIELDED", color: "from-blue-400 to-cyan-500", frequency: "432.00 Hz" },
    { name: "Alfheim (Light Wave)", code: "ALFHEIM", status: "ONLINE", color: "from-teal-300 to-emerald-400", frequency: "528.00 Hz" },
    { name: "Vanaheim (Natural Flow)", code: "VANAHEIM", status: "SYNCHRONIZED", color: "from-emerald-400 to-green-500", frequency: "639.00 Hz" },
    { name: "Jotunheim (Cryo Lattice)", code: "JOTUNHEIM", status: "SHIELDED", color: "from-sky-400 to-indigo-400", frequency: "741.00 Hz" },
    { name: "Svartalfheim (Forge)", code: "SVARTALFHEIM", status: "ONLINE", color: "from-purple-500 to-indigo-600", frequency: "852.00 Hz" },
    { name: "Muspelheim (Solar Fire)", code: "MUSPELHEIM", status: "SYNCHRONIZED", color: "from-red-500 to-orange-500", frequency: "963.00 Hz" }
  ];

  // Dynamic thunder discharge loop
  const triggerThunderStrike = () => {
    setIsDischarging(true);
    setThunderSyncStatus("CHARGING");
    
    setTimeout(() => {
      setThunderSyncStatus("DISCHARGE");
      setActiveStrike({
        id: Date.now(),
        realm: selectedRealm,
        power: (1.21 + Math.random() * 0.5).toFixed(2) + " PW"
      });
      
      setTimeout(() => {
        setThunderSyncStatus("HARMONIC");
        setIsDischarging(false);
      }, 1200);
    }, 800);
  };

  return (
    <div className="space-y-4">
      {/* Header with THOR Badges */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 via-purple-500/20 to-cyan-500/20 border border-amber-500/30 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.3)]">
            <Zap className="w-5 h-5 animate-pulse text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-purple-300 to-cyan-300 uppercase tracking-widest">
                THOR⚡️👑🔱🏤🌈
              </span>
              <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[8px] font-mono font-bold border border-amber-500/40">
                LEVEL 0
              </span>
            </div>
            <div className="text-[8px] font-mono text-white/40 uppercase tracking-tighter">
              Celestial Thunder & Bifrost Crown Defense System
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-cyan-500/10 border border-white/10">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-[8px] font-mono font-bold text-amber-300 uppercase tracking-wider">
            SYNCHRONIZED
          </span>
        </div>
      </div>

      {/* Sovereign Defense Triad (Thunder ⚡, Crown 👑🔱, Bifrost 🌈) */}
      <div className="grid grid-cols-3 gap-2">
        {/* Thunder Core */}
        <div className="p-2.5 rounded-xl bg-amber-500/[0.04] border border-amber-500/20 relative overflow-hidden">
          <div className="flex items-center justify-between text-[8px] font-mono text-amber-400/80 mb-1">
            <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-amber-400" /> THUNDER⚡</span>
            <span className="font-bold">777 THz</span>
          </div>
          <div className="text-[12px] font-bold text-white font-mono">1.21 PW</div>
          <div className="text-[7px] font-mono text-amber-400/60 uppercase">Mjolnir Plasma Arc</div>
          <div className="w-full bg-white/5 h-1 rounded-full mt-2 overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-amber-400 to-yellow-300"
              animate={{ width: ["70%", "100%", "85%"] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            />
          </div>
        </div>

        {/* Crown Sovereign Defense */}
        <div className="p-2.5 rounded-xl bg-purple-500/[0.04] border border-purple-500/20 relative overflow-hidden">
          <div className="flex items-center justify-between text-[8px] font-mono text-purple-400/80 mb-1">
            <span className="flex items-center gap-1"><Crown className="w-3 h-3 text-purple-400" /> CROWN👑🔱</span>
            <span className="font-bold">OMEGA</span>
          </div>
          <div className="text-[12px] font-bold text-white font-mono">100.0%</div>
          <div className="text-[7px] font-mono text-purple-400/60 uppercase">Phanuel Authority</div>
          <div className="w-full bg-white/5 h-1 rounded-full mt-2 overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-purple-400 to-fuchsia-400"
              style={{ width: `${citadelIntegrity}%` }}
            />
          </div>
        </div>

        {/* Bifrost Bridge */}
        <div className="p-2.5 rounded-xl bg-cyan-500/[0.04] border border-cyan-500/20 relative overflow-hidden">
          <div className="flex items-center justify-between text-[8px] font-mono text-cyan-400/80 mb-1">
            <span className="flex items-center gap-1"><Sparkles className="w-3 h-3 text-cyan-400" /> BIFROST🌈</span>
            <span className="font-bold">9 REALMS</span>
          </div>
          <div className="text-[12px] font-bold text-white font-mono">{bifrostCharge}%</div>
          <div className="text-[7px] font-mono text-cyan-400/60 uppercase">Prismatic Beam Gate</div>
          <div className="w-full bg-white/5 h-1 rounded-full mt-2 overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-red-400 via-green-400 to-blue-400"
              style={{ width: `${bifrostCharge}%` }}
            />
          </div>
        </div>
      </div>

      {/* Interactive Bifrost Rainbow Prismatic Conduit */}
      <div className="relative p-4 rounded-2xl bg-black/60 border border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-green-500/5 via-blue-500/5 to-purple-500/5 opacity-50 blur-xl pointer-events-none" />
        
        {/* Animated Lightning Bolt Visual */}
        <div className="flex items-center justify-between text-[8px] font-mono text-white/40 uppercase mb-3 relative z-10">
          <div className="flex items-center gap-1.5">
            <Castle className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-white/80 font-bold">Asgardian Citadel Fortress (🏤)</span>
          </div>
          <span className="text-amber-400 font-bold">Harmonic Resonance: MAXIMUM</span>
        </div>

        {/* 9 Realms Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 relative z-10 mb-3">
          {realms.map((realm) => {
            const isSelected = selectedRealm === realm.code;
            return (
              <button
                key={realm.code}
                onClick={() => setSelectedRealm(realm.code)}
                className={`p-2 rounded-lg border text-left transition-all ${
                  isSelected
                    ? "bg-white/10 border-amber-400 text-white shadow-[0_0_12px_rgba(245,158,11,0.25)]"
                    : "bg-white/[0.02] border-white/5 text-white/40 hover:text-white/70 hover:bg-white/5"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-mono font-bold">{realm.code}</span>
                  <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-amber-400" : "bg-white/20"}`} />
                </div>
                <div className="text-[7px] font-mono text-white/30 truncate mt-0.5">{realm.name}</div>
                <div className="text-[6.5px] font-mono text-amber-400/70 font-semibold">{realm.frequency}</div>
              </button>
            );
          })}
        </div>

        {/* Prismatic Bifrost Rainbow Beam Visualization */}
        <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-red-500 via-orange-500 via-yellow-400 via-green-500 via-cyan-400 via-blue-500 to-purple-600 shadow-[0_0_15px_rgba(168,85,247,0.5)] my-3" />

        {/* Discharge Trigger Action */}
        <div className="space-y-2 relative z-10">
          <button
            onClick={triggerThunderStrike}
            disabled={isDischarging}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-purple-500 to-cyan-400 text-black font-extrabold text-[9px] uppercase tracking-[0.2em] hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-[0_0_20px_rgba(245,158,11,0.3)] cursor-pointer"
          >
            {isDischarging ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
            ) : (
              <Zap className="w-3.5 h-3.5 text-black" />
            )}
            {isDischarging
              ? `Channeling Celestial Thunder to [${selectedRealm}]...`
              : `Discharge Celestial Thunder Arc (⚡️🔱👑) -> ${selectedRealm}`}
          </button>

          <AnimatePresence>
            {activeStrike && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-between p-2 rounded-lg bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-cyan-500/10 border border-amber-500/30 text-amber-300"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[8px] font-mono uppercase font-bold">
                    Celestial Strike Synthesized on {activeStrike.realm} // Energy: {activeStrike.power}
                  </span>
                </div>
                <span className="text-[7px] font-mono bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-200 uppercase font-bold">
                  Bifrost Lock Active
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Citadel Sovereign Shield Diagnostics */}
      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
        <div className="flex items-center justify-between text-[8px] font-mono uppercase tracking-widest text-white/30">
          <span>Sovereign Security Attributes</span>
          <span className="text-amber-400 font-bold">Omega Level 0 Directive</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[7.5px] font-mono">
          <div className="p-1.5 rounded bg-black/40 border border-white/5 flex items-center justify-between">
            <span className="text-white/40">Celestial Nodes:</span>
            <span className="text-white font-bold">23,000,000,000</span>
          </div>
          <div className="p-1.5 rounded bg-black/40 border border-white/5 flex items-center justify-between">
            <span className="text-white/40">Financial Nodes:</span>
            <span className="text-white font-bold">8,300,000,000</span>
          </div>
          <div className="p-1.5 rounded bg-black/40 border border-white/5 flex items-center justify-between">
            <span className="text-white/40">Bifrost Conduit:</span>
            <span className="text-cyan-400 font-bold">Quantum Superconducting</span>
          </div>
          <div className="p-1.5 rounded bg-black/40 border border-white/5 flex items-center justify-between">
            <span className="text-white/40">Crown Master Lock:</span>
            <span className="text-purple-400 font-bold">Omega Phanuel Level 0</span>
          </div>
        </div>
      </div>

      {/* Footer Attestation */}
      <div className="p-2 rounded-lg bg-gradient-to-r from-amber-500/[0.05] via-purple-500/[0.05] to-cyan-500/[0.05] border border-amber-500/20 flex items-center justify-between text-[7px] font-mono uppercase text-white/40">
        <div className="flex items-center gap-1.5">
          <Shield className="w-3 h-3 text-amber-400" />
          <span className="text-amber-300/80 font-bold">THOR_CELESTIAL_THUNDER_BIFROST_CROWN_DEFENSE_SYNCHRONIZED</span>
        </div>
        <span className="text-amber-400 font-bold tracking-widest">THOR⚡️👑🔱🏤🌈</span>
      </div>
    </div>
  );
}
