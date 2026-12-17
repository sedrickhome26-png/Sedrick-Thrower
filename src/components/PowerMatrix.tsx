import { 
  Zap, 
  Cpu, 
  Satellite, 
  ShieldCheck, 
  Wind, 
  Database, 
  ArrowUpRight,
  Activity,
  UserCheck,
  Brain
} from "lucide-react";
import GlassPanel from "./GlassPanel";

export default function PowerMatrix() {
  const stats = [
    { label: "Quark-Kinetic Flow", value: "963", unit: "HP", icon: Zap, color: "text-amber-400", trend: "+2.4%" },
    { label: "Interstellar Range", value: "1,177", unit: "MI", icon: Wind, color: "text-cyan-400", trend: "0.0%" },
    { label: "Zero-Point Charge", value: "INFINITE", unit: "VAL", icon: Cpu, color: "text-purple-400", trend: "MAX" },
    { label: "Blockchain Integrity", value: "SECURE", unit: "SHA", icon: ShieldCheck, color: "text-emerald-400", trend: "100%" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <div key={stat.label}>
          <GlassPanel delay={0.2 + i * 0.1} className="group cursor-pointer hover:bg-white/5 transition-colors">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-start">
                <div className={`p-2 rounded-lg bg-white/5 ${stat.color} group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-4 h-4" />
                </div>
                <div className="flex flex-col items-end">
                  <ArrowUpRight className="w-3 h-3 text-white/20 group-hover:text-white/60 transition-colors" />
                  <span className={`text-[8px] font-mono mt-1 ${stat.trend === "MAX" || stat.trend === "100%" ? "text-emerald-400" : "text-cyan-400"}`}>
                    {stat.trend}
                  </span>
                </div>
              </div>
              <div>
                <div className="text-3xl font-mono font-bold tracking-tighter leading-none flex items-baseline gap-1">
                  {stat.value}
                  <span className="text-[10px] text-white/20 font-normal tracking-normal">{stat.unit}</span>
                </div>
                <div className="text-[9px] uppercase tracking-[0.2em] text-white/40 mt-1 font-medium">
                  {stat.label}
                </div>
              </div>
            </div>
          </GlassPanel>
        </div>
      ))}
    </div>
  );
}
