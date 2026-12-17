/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Bot, 
  Terminal, 
  Workflow, 
  Globe2, 
  Cpu, 
  Layers, 
  Play, 
  CheckCircle2, 
  RefreshCw, 
  ShieldCheck, 
  Sparkles, 
  Code2, 
  FileCode2, 
  Compass, 
  ArrowRight,
  FolderGit2
} from "lucide-react";
import { useState } from "react";

interface AgentTask {
  id: string;
  title: string;
  category: "BROWSER" | "CODE_SYNTHESIS" | "DATA_MINING" | "INFRA_ORCHESTRATION";
  status: "COMPLETED" | "RUNNING" | "QUEUED";
  progress: number;
  duration: string;
}

export default function ManusAgentMatrix() {
  const [activeTab, setActiveTab] = useState<"TASKS" | "TERMINAL" | "CAPABILITIES">("TASKS");
  const [promptInput, setPromptInput] = useState("");
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionLog, setExecutionLog] = useState<string[]>([
    "[MANUS-INIT] Autonomous Kernel v4.8 loaded. Authority: Omega Phanuel Level 0.",
    "[ENVIRONMENT] Headless Chromium + Virtual Container Sandbox online.",
    "[TOOL-CHAIN] Python runtime, Node.js worker, Vision-Action loop ready."
  ]);

  const [tasks, setTasks] = useState<AgentTask[]>([
    { id: "M-101", title: "Synthesize Global Macro Liquidity Vectors across XRPL & Tether", category: "DATA_MINING", status: "COMPLETED", progress: 100, duration: "1.4s" },
    { id: "M-102", title: "Automate Tesla L023 Drivetrain Cryo-Flow PID Loop Optimization", category: "CODE_SYNTHESIS", status: "COMPLETED", progress: 100, duration: "2.1s" },
    { id: "M-103", title: "Real-time Verification of Clarity Act Ledger Proof-of-Reserves", category: "INFRA_ORCHESTRATION", status: "RUNNING", progress: 84, duration: "3.7s" },
    { id: "M-104", title: "Multi-Agent Web Search & Citation Graph Synthesis (Serp/Google/Gemini)", category: "BROWSER", status: "QUEUED", progress: 0, duration: "Pending" }
  ]);

  const handleLaunchTask = () => {
    if (!promptInput.trim()) return;
    setIsExecuting(true);
    const newTaskTitle = promptInput;
    setPromptInput("");

    setExecutionLog(prev => [
      ...prev,
      `[MANUS-PLAN] Decomposing objective: "${newTaskTitle}"`,
      `[SANDBOX] Spawning isolated execution container ID: #${Math.floor(1000 + Math.random() * 9000)}`,
      `[ACTION] Agent selecting browser navigation + code execution primitives...`
    ]);

    setTimeout(() => {
      setTasks(prev => [
        {
          id: `M-${Math.floor(105 + Math.random() * 50)}`,
          title: newTaskTitle,
          category: "INFRA_ORCHESTRATION",
          status: "RUNNING",
          progress: 35,
          duration: "Just now"
        },
        ...prev
      ]);
      setExecutionLog(prev => [
        ...prev,
        `[STATUS] Objective "${newTaskTitle}" running in autonomous loop. Zero user intervention required.`
      ]);
      setIsExecuting(false);
    }, 1200);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500/20 via-cyan-500/20 to-amethyst-500/20 border border-emerald-500/30 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            <Bot className="w-5 h-5 animate-pulse text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-cyan-300 to-amethyst-300 uppercase tracking-widest">
                MANUS // AUTONOMOUS AGENT OS
              </span>
              <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 text-[8px] font-mono font-bold border border-emerald-500/40">
                GENERAL-PURPOSE
              </span>
            </div>
            <div className="text-[8px] font-mono text-white/40 uppercase tracking-tighter">
              Full-Stack Autonomous Planning, Browser Sandboxing & Execution Kernel
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30">
          <Sparkles className="w-2.5 h-2.5 text-emerald-400" />
          <span className="text-[8px] font-mono text-emerald-300 font-bold uppercase tracking-wider">
            AGENTIC COGNITION
          </span>
        </div>
      </div>

      {/* Autonomous Dispatch Input */}
      <div className="p-3.5 rounded-2xl bg-black/60 border border-white/10 space-y-2">
        <div className="flex items-center justify-between text-[8px] font-mono text-white/40 uppercase">
          <span className="flex items-center gap-1 text-emerald-400">
            <Terminal className="w-3 h-3" /> Autonomous Objective Dispatch
          </span>
          <span>Zero-Shot Action Loop</span>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={promptInput}
            onChange={(e) => setPromptInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLaunchTask()}
            placeholder="Assign any general-purpose task (e.g. 'Deploy decentralized telemetry aggregator...')"
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono placeholder:text-white/20 focus:outline-none focus:border-emerald-500/50 transition-all"
          />
          <button
            onClick={handleLaunchTask}
            disabled={isExecuting || !promptInput.trim()}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 text-black font-extrabold text-[9px] font-mono uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 disabled:opacity-40 cursor-pointer shadow-[0_0_12px_rgba(16,185,129,0.3)]"
          >
            {isExecuting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-black" />}
            <span>Execute</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.02] border border-white/5">
        {(["TASKS", "TERMINAL", "CAPABILITIES"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`flex-1 py-1.5 rounded-lg text-[8px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === t
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.2)]"
                : "text-white/40 hover:text-white/70"
            }`}
          >
            {t === "TASKS" && "Active Tasks Queue"}
            {t === "TERMINAL" && "Live Kernel Logs"}
            {t === "CAPABILITIES" && "Tool & OS Subsystems"}
          </button>
        ))}
      </div>

      {/* Sub-Tab Content */}
      <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 min-h-[160px]">
        {activeTab === "TASKS" && (
          <div className="space-y-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="p-2.5 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between text-[8px] font-mono"
              >
                <div className="space-y-1 flex-1 pr-3">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">{task.id}</span>
                    <span className="text-white/20">|</span>
                    <span className="px-1.5 py-0.2 rounded bg-white/5 text-white/50 text-[7px] font-semibold">
                      {task.category}
                    </span>
                    <span className="text-white font-medium truncate">{task.title}</span>
                  </div>
                  <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        task.status === "COMPLETED"
                          ? "bg-emerald-400"
                          : task.status === "RUNNING"
                          ? "bg-cyan-400 animate-pulse"
                          : "bg-white/20"
                      }`}
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className={`font-bold ${
                    task.status === "COMPLETED" ? "text-emerald-400" : task.status === "RUNNING" ? "text-cyan-400" : "text-white/30"
                  }`}>
                    {task.status} ({task.progress}%)
                  </div>
                  <div className="text-[7px] text-white/30">{task.duration}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "TERMINAL" && (
          <div className="p-2.5 rounded-xl bg-black/80 font-mono text-[7.5px] text-emerald-300 space-y-1 max-h-[150px] overflow-y-auto">
            {executionLog.map((log, index) => (
              <div key={index} className="flex gap-2">
                <span className="text-white/20 select-none">&gt;</span>
                <span className="text-white/80">{log}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "CAPABILITIES" && (
          <div className="grid grid-cols-2 gap-2 text-[8px] font-mono">
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <Globe2 className="w-3.5 h-3.5" /> Browser Sandbox
              </div>
              <div className="text-[7px] text-white/40 leading-relaxed">
                Full-page DOM tree parsing, multi-tab orchestration, CAPTCHA bypass, and live session state persistence.
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <Code2 className="w-3.5 h-3.5" /> Code & Execution Shell
              </div>
              <div className="text-[7px] text-white/40 leading-relaxed">
                Sandboxed Python, Bash, Node.js, and TypeScript runtime with automated dependency injection and error self-healing.
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="flex items-center gap-1.5 text-amethyst-400 font-bold">
                <Workflow className="w-3.5 h-3.5" /> Multi-Step Planner
              </div>
              <div className="text-[7px] text-white/40 leading-relaxed">
                Recursive goal decomposition with backtracking, self-reflection, and sub-agent task delegation.
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                <ShieldCheck className="w-3.5 h-3.5" /> Sovereign Safety
              </div>
              <div className="text-[7px] text-white/40 leading-relaxed">
                Omega Phanuel Level 0 guardrails, Save America Act boundary shield, and Clarity Act transparent action telemetry.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between text-[7px] font-mono uppercase text-white/30">
        <div className="flex items-center gap-1.5">
          <Cpu className="w-3 h-3 text-emerald-400" />
          <span>Manus Autonomous Execution Engine // Fully Operational</span>
        </div>
        <span className="text-emerald-400 font-bold">SOVEREIGN AGENT</span>
      </div>
    </div>
  );
}
