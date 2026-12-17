import { motion } from "motion/react";
import { 
  Layers, 
  Radar, 
  Box, 
  Waypoints,
  ChevronRight
} from "lucide-react";
import GlassPanel from "./GlassPanel";

export default function MissionControl() {
  return (
    <div className="h-full flex flex-col gap-5">
      <div className="relative flex-1 rounded-2xl bg-white/[0.02] overflow-hidden group border border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=2072')] bg-cover bg-center grayscale opacity-10 group-hover:opacity-20 transition-all duration-[10s] group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        
        {/* Dynamic Scan Area */}
        <div className="absolute inset-0 pointer-events-none border-[1px] border-amethyst-500/10 m-4 rounded-xl overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-[1px] bg-amethyst-500/20 animate-[scanline_4s_linear_infinite]" />
        </div>

        <div className="absolute top-4 left-4 p-2 bg-black/60 backdrop-blur-md rounded-lg border border-white/10 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
          <span className="text-[8px] font-mono tracking-[0.2em] text-white/80 uppercase font-bold">Orbital Feed // L023-OS</span>
        </div>

        <div className="absolute bottom-6 left-6 right-6 space-y-3">
          <div className="flex justify-between items-end">
            <div>
              <div className="text-[9px] font-mono text-amethyst-400 tracking-[0.2em] uppercase font-bold">Target Vector</div>
              <div className="text-sm font-semibold tracking-tight text-white mb-1">Mars Orbital Gateway 4</div>
            </div>
            <div className="text-right">
              <div className="text-[9px] font-mono text-white/30 tracking-[0.2em] uppercase">ETA Synchronization</div>
              <div className="text-sm font-mono text-cyan-400 font-bold">04:12:33</div>
            </div>
          </div>
          <div className="h-[3px] bg-white/5 rounded-full overflow-hidden border border-white/5">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "65%" }}
              transition={{ duration: 3, delay: 1, ease: "circOut" }}
              className="h-full bg-gradient-to-r from-amethyst-600 via-amethyst-400 to-cyan-400 shadow-[0_0_15px_rgba(139,92,246,0.5)]" 
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button className="flex items-center justify-between px-4 py-3 rounded-xl bg-amethyst-600 hover:bg-amethyst-500 text-white transition-all font-mono text-[9px] uppercase tracking-[0.2em] font-bold shadow-lg shadow-amethyst-900/20 group active:scale-95">
          <span>Swarm Deploy</span>
          <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </button>
        <button className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white transition-all font-mono text-[9px] uppercase tracking-[0.2em] font-bold group active:scale-95">
          <span>Relay Link</span>
          <Radar className="w-3 h-3 group-hover:rotate-12 transition-transform" />
        </button>
      </div>
    </div>
  );
}
