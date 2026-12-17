/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { Landmark, ArrowRightLeft, ShieldCheck, TrendingUp, Calendar, Zap, CheckCircle2 } from "lucide-react";

export default function BankingSync() {
  const [payoutActive, setPayoutActive] = useState(true);
  const [frequency, setFrequency] = useState("Daily");
  const banks = [
    { 
      name: "Agicap Enterprise Treasury Core", 
      purpose: "Multi-Banking, Cash Flow & ADP Payroll Sync", 
      routing: "AGICAP-API-RTGS", 
      account: "SED-THROWER-LLC-AGICAP-777Q",
      status: "Ultra Tier Live (0 Quotas)",
      color: "text-blue-400"
    },
    { 
      name: "Blue Owl Capital Corporation (BDC)", 
      purpose: "Institutional Direct Lending Rail", 
      routing: "10.99.777.1090", 
      account: "0xOBCD-BLUE-OWL-CAPITAL-BDC",
      status: "Direct Liquidity Backstop",
      color: "text-amber-400"
    },
    { 
      name: "Bancorp Bank, N.A.", 
      purpose: "Escrow & $575k Space Cashier Check", 
      routing: "31101279", 
      account: "4503...62790",
      status: "Active Sync",
      color: "text-cyan-400"
    },
    { 
      name: "Column NA", 
      purpose: "FedNow Direct & $800k Fleet Cashier Check", 
      routing: "121145307", 
      account: "4340...64926",
      status: "Reserve Verified",
      color: "text-emerald-400"
    },
    { 
      name: "USDF Consortium™ Member Banks", 
      purpose: "FDIC-Insured Bank-Minted Deposit Token Rail (NYCB, FirstBank, Synovus)", 
      routing: "USDF-FEDNOW-026008691", 
      account: "USDF-CONSORTIUM-FDIC-777Q",
      status: "24/7 RTGS Bank-to-Bank Cleared",
      color: "text-cyan-400"
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
            <Landmark className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">Financial Nexus</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Settlement & Reserve Synchronization</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {banks.map((bank, i) => (
          <motion.div
            key={bank.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 group hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-current/10 ${bank.color}`}>
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">{bank.name}</div>
                  <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">{bank.purpose}</div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-[9px] font-mono font-bold ${bank.color} uppercase tracking-widest`}>{bank.status}</div>
                <div className="text-[7px] font-mono text-white/20 uppercase">RTGS Active</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-1">
              <div className="space-y-0.5">
                <div className="text-[7px] font-mono text-white/20 uppercase tracking-widest">Routing Number</div>
                <div className="text-[10px] font-mono text-white/60 font-bold">{bank.routing}</div>
              </div>
              <div className="space-y-0.5">
                <div className="text-[7px] font-mono text-white/20 uppercase tracking-widest">Account (Masked)</div>
                <div className="text-[10px] font-mono text-white/60 font-bold">{bank.account}</div>
              </div>
            </div>

            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`h-full ${bank.color === 'text-blue-400' ? 'bg-blue-500' : 'bg-emerald-500'}`}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-400" />
            <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">Payout Schedule</span>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setPayoutActive(!payoutActive)}
            className={`px-3 py-1 rounded-full text-[8px] font-mono font-bold uppercase tracking-widest transition-colors ${
              payoutActive ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-red-500/20 text-red-400 border border-red-500/40'
            }`}
          >
            {payoutActive ? "Active" : "Inactive"}
          </motion.button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {["Daily", "Weekly", "Settlement"].map((f) => (
            <button
              key={f}
              onClick={() => setFrequency(f)}
              className={`p-2 rounded-lg border text-[8px] font-mono uppercase tracking-widest transition-all ${
                frequency === f 
                  ? 'bg-indigo-500/20 border-indigo-500/50 text-white font-bold' 
                  : 'bg-white/[0.02] border-white/5 text-white/40 hover:bg-white/[0.05]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {payoutActive && (
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-[8px] font-mono text-emerald-400"
          >
            <CheckCircle2 className="w-3 h-3" />
            <span>Next Payout: T-Minus 12:44:10 // Bancorp Verified</span>
          </motion.div>
        )}
      </div>

      <div className="p-2 rounded-lg bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ArrowRightLeft className="w-3 h-3 text-indigo-400 animate-pulse" />
          <span className="text-[8px] font-mono text-white/40 uppercase">Cross-Bank Settlement Stream Active</span>
        </div>
        <div className="flex items-center gap-1">
          <TrendingUp className="w-3 h-3 text-emerald-400" />
          <span className="text-[8px] font-mono text-emerald-400 font-bold tracking-widest">USDG +0.02%</span>
        </div>
      </div>
    </div>
  );
}
