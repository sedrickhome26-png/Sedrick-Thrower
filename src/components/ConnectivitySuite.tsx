import { motion } from "motion/react";
import { 
  Wifi, 
  Orbit, 
  Globe, 
  Cpu, 
  Scan,
  Radio,
  Share2
} from "lucide-react";
import GlassPanel from "./GlassPanel";

export default function ConnectivitySuite() {
  const statusItems = [
    { label: "STARLINK MESH", status: "Nominal", latency: "14ms", icon: Radio, signal: 92 },
    { label: "NEURALINK LINK", status: "Synced", latency: "2ms", icon: Cpu, signal: 100 },
    { label: "SPACEX ORBITAL", status: "Connected", latency: "45ms", icon: Orbit, signal: 65 },
    { label: "SOVEREIGN NODES", status: "369,963 Active", latency: "0.1ns", icon: Share2, signal: 100 },
    { label: "POWER-NET GRID", status: "Balanced", latency: "8ms", icon: Globe, signal: 88 },
  ];

  return (
    <div className="space-y-3">
      {statusItems.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 + i * 0.1 }}
          className="relative overflow-hidden group"
        >
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-amethyst-500/40 hover:bg-amethyst-500/5 transition-all cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="p-2 rounded-lg bg-amethyst-500/10 text-amethyst-400 group-hover:bg-amethyst-500 group-hover:text-white transition-all">
                  <item.icon className="w-4 h-4" />
                </div>
                <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full border-2 border-black bg-emerald-500" />
              </div>
              <div>
                <div className="text-[9px] font-mono tracking-wider text-white/40 uppercase leading-none mb-1">{item.label}</div>
                <div className="text-xs font-bold flex items-center gap-2">
                  {item.status}
                  <span className="text-[10px] text-white/20 font-normal">/ {item.signal}%</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[8px] font-mono text-white/20 uppercase tracking-tighter leading-none mb-1">Ping</div>
              <div className="text-[10px] text-cyan-400 font-mono font-medium">{item.latency}</div>
            </div>
          </div>
          {/* Signal Bar */}
          <div className="absolute bottom-0 left-0 h-[1px] bg-amethyst-500/30 group-hover:bg-amethyst-500 transition-all" style={{ width: `${item.signal}%` }} />
        </motion.div>
      ))}
    </div>
  );
}
