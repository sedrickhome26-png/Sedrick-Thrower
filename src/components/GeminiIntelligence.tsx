/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Mic, MicOff, BrainCircuit, Sparkles } from "lucide-react";
import { useState } from "react";

export default function GeminiIntelligence() {
  const [isActive, setIsActive] = useState(false);
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("Vocal activation standby.");
  const [isProcessing, setIsProcessing] = useState(false);

  const toggleVoice = async () => {
    if (!isActive) {
      setIsActive(true);
      setResponse("Listening for command...");
    } else {
      setIsActive(false);
      setIsProcessing(true);
      
      // Neural voice processing execution
      try {
        const res = await fetch("/api/gemini-voice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ command: "Execute production flight sequence to primary orbital hub" })
        });
        const data = await res.json();
        setResponse(data.response);
      } catch (e) {
        setResponse("Interference detected.");
      } finally {
        setIsProcessing(false);
      }
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className={`p-2 rounded-lg bg-amethyst-500/20 text-amethyst-300 transition-all ${isActive ? 'scale-110 shadow-[0_0_15px_rgba(139,92,246,0.5)]' : ''}`}>
              <BrainCircuit className="w-5 h-5" />
            </div>
            {isActive && (
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 rounded-lg bg-amethyst-500 -z-10"
              />
            )}
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-amethyst-400 uppercase tracking-widest">Gemini // Viktor AI</div>
            <div className="text-[8px] font-mono text-white/30 uppercase tracking-tighter">Agentforce Autonomous Engine</div>
          </div>
        </div>
        
        <button 
          onClick={toggleVoice}
          disabled={isProcessing}
          className={`p-3 rounded-full transition-all ${isActive ? 'bg-red-500 animate-pulse' : 'bg-white/5 hover:bg-white/10'}`}
        >
          {isActive ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>
      </div>

      <div className="relative p-4 rounded-xl bg-white/[0.03] border border-white/5">
        <div className="absolute top-0 right-0 p-2">
          <Sparkles className="w-3 h-3 text-amethyst-400/50" />
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-[8px] font-mono text-white/20 uppercase tracking-[0.2em]">Live Transcript</div>
          <p className="text-[11px] font-medium leading-relaxed italic text-amethyst-200">
            {isProcessing ? "Synthesizing response..." : `"${response}"`}
          </p>
        </div>
        {isProcessing && (
           <div className="mt-2 flex gap-1 h-3 items-center">
             {[1,2,3,4,5].map(i => (
               <motion.div 
                 key={i}
                 animate={{ height: ["20%", "100%", "20%"] }}
                 transition={{ duration: 0.5, delay: i * 0.1, repeat: Infinity }}
                 className="flex-1 bg-amethyst-500 rounded-full"
               />
             ))}
           </div>
        )}
      </div>
    </div>
  );
}
