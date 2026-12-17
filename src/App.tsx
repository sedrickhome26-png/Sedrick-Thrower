/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  LayoutGrid, 
  Power, 
  Terminal, 
  Shield, 
  Bell, 
  Settings, 
  User, 
  Activity, 
  Brain, 
  Wind,
  Crown,
  ArrowUp,
  ChevronRight,
  Layers,
  Coins,
  Sparkles,
  Navigation
} from "lucide-react";
import GlassPanel from "./components/GlassPanel";
import PowerMatrix from "./components/PowerMatrix";
import ConnectivitySuite from "./components/ConnectivitySuite";
import BlockchainCore from "./components/BlockchainCore";
import SecurityEnclave from "./components/SecurityEnclave";
import ContinuityHub from "./components/ContinuityHub";
import GeminiIntelligence from "./components/GeminiIntelligence";
import LearningCore from "./components/LearningCore";
import DataRails from "./components/DataRails";
import PredictiveMaintenance from "./components/PredictiveMaintenance";
import OfflineCache from "./components/OfflineCache";
import HolographicNav from "./components/HolographicNav";
import FiatExchange from "./components/FiatExchange";
import SparkHyperCube from "./components/SparkHyperCube";
import Network7G from "./components/Network7G";
import SatelliteAssets from "./components/SatelliteAssets";
import PartnerNetwork from "./components/PartnerNetwork";
import Globe3D from "./components/Globe3D";
import TeslaEnergyGrid from "./components/TeslaEnergyGrid";
import NeuralBridgeSync from "./components/NeuralBridgeSync";
import BankingSync from "./components/BankingSync";
import SmartContractNegotiator from "./components/SmartContractNegotiator";
import AgenticCoCreator from "./components/AgenticCoCreator";
import SovereignNodeGrid from "./components/SovereignNodeGrid";
import VehicleMatrix from "./components/VehicleMatrix";
import AuditNexus from "./components/AuditNexus";
import ContinuityEngine from "./components/ContinuityEngine";
import SovereignLicense from "./components/SovereignLicense";
import PowerRedistribution from "./components/PowerRedistribution";
import DominanceAgenda from "./components/DominanceAgenda";
import ClarityActMatrix from "./components/ClarityActMatrix";
import SaveAmericaActMatrix from "./components/SaveAmericaActMatrix";
import AutonomousScaling from "./components/AutonomousScaling";
import XMoneyHub from "./components/XMoneyHub";
import GraphQLDataExplorer from "./components/GraphQLDataExplorer";
import RippleXrpBridge from "./components/RippleXrpBridge";
import UsdtTreasuryBridge from "./components/UsdtTreasuryBridge";
import AiSearchLattice from "./components/AiSearchLattice";
import ThorCelestialDefense from "./components/ThorCelestialDefense";
import TeslaL023v7Matrix from "./components/TeslaL023v7Matrix";
import ManusAgentMatrix from "./components/ManusAgentMatrix";
import SovereignAllianceMatrix from "./components/SovereignAllianceMatrix";
import SovereignConsolidationSummary from "./components/SovereignConsolidationSummary";
import Sovereign16AssetMatrix from "./components/Sovereign16AssetMatrix";
import AmlCftFormatVault from "./components/AmlCftFormatVault";
import AetherisSuperSwarmSI from "./components/AetherisSuperSwarmSI";
import SovereignLiquidityPools from "./components/SovereignLiquidityPools";
import ExecutiveOrder14153Matrix from "./components/ExecutiveOrder14153Matrix";
import AgicapTreasuryEngine from "./components/AgicapTreasuryEngine";
import GrabHoldingsIntegration from "./components/GrabHoldingsIntegration";
import PaystandIntegration from "./components/PaystandIntegration";
import CategoryCreationPress from "./components/CategoryCreationPress";
import AetherisHydroSynBatterySystem from "./components/AetherisHydroSynBatterySystem";
import OdysseyInfographic from "./components/OdysseyInfographic";
import SystemSettingsConfig from "./components/SystemSettingsConfig";
import PitchDeck from "./components/PitchDeck";
import WhitePaper from "./components/WhitePaper";
import TelemetryStream from "./components/TelemetryStream";
import FieldLabsDiagnostics from "./components/FieldLabsDiagnostics";
import HyperliquidGrowthEngine from "./components/HyperliquidGrowthEngine";
import SovereignBankingNetwork from "./components/SovereignBankingNetwork";
import CdjrTeslaMatrix from "./components/CdjrTeslaMatrix";
import AetherisX from "./components/AetherisX";
import ThrowerEnterprises from "./components/ThrowerEnterprises";
import FlemsrStMatrix from "./components/FlemsrStMatrix";
import TeslaL023OmegaAI from "./components/TeslaL023OmegaAI";
import TeslaL023AmethystDesignConcept from "./components/TeslaL023AmethystDesignConcept";
import AetherisEnterpriseOSv4 from "./components/AetherisEnterpriseOSv4";
import RecursiveSelfImprovementMonitor from "./components/RecursiveSelfImprovementMonitor";
import MultiAgentSwarmConsensus from "./components/MultiAgentSwarmConsensus";
import UsdfConsortiumRail from "./components/UsdfConsortiumRail";
import EuFsfStabilizationFacility from "./components/EuFsfStabilizationFacility";
import SkydAerialDefenseGrid from "./components/SkydAerialDefenseGrid";
import OneUiCommandDeck from "./components/OneUiCommandDeck";
import ThorChainBifrostBridge from "./components/ThorChainBifrostBridge";
import SovereignTrustProtocol from "./components/SovereignTrustProtocol";
import CryptoStakingProtocol from "./components/CryptoStakingProtocol";
import TeslaOgRoadsterHeritage from "./components/TeslaOgRoadsterHeritage";
import InterbankSettlementCitadel from "./components/InterbankSettlementCitadel";
import RwaTokenizationDashboard from "./components/RwaTokenizationDashboard";
import LedgerLending from "./components/LedgerLending";
import MilestoneEventTracker from "./components/MilestoneEventTracker";
import LocalFirstDeploymentConsole from "./components/LocalFirstDeploymentConsole";
import { PWAInstallButton } from "./components/PWAInstallButton";
import { OfflineIndicator } from "./components/OfflineIndicator";
import VantaWillowQuantumEnclave from "./components/VantaWillowQuantumEnclave";
import ExecutionSchedulerMonitor from "./components/ExecutionSchedulerMonitor";
import GSmartTopologyDashboard from "./components/GSmartTopologyDashboard";
import AuthControl from "./components/AuthControl";
import LivePublicMarketFeed from "./components/LivePublicMarketFeed";

export default function App() {
  const [activeTab, setActiveTab] = useState<"core" | "deploy" | "milestone1123" | "gsmart" | "scheduler" | "willow" | "rwa" | "ledgerlending" | "citadel" | "trust" | "staking" | "roadster" | "oneui" | "eufsF" | "skyd" | "thorchain" | "recursivesi" | "swarmconsensus" | "enterpriseos" | "amethyst" | "omegaai" | "hydrosyn" | "swarm" | "liquidity" | "usdf" | "agicap" | "cdjrtesla" | "aetherisx" | "enterprises" | "flemsr" | "grab" | "paystand" | "banking" | "press" | "fieldlabs" | "hyperliquid" | "eo14153" | "assets777q" | "matrix16" | "compliance" | "alliance" | "manus" | "odyssey" | "settings">("deploy");
  const [aiAlert, setAiAlert] = useState("LIVE PRODUCTION MODE // ZERO DAY 2026 ACTIVE // ALL SIMULATION MODES PURGED // THOR ⚡👑🔱🌈 AUTHORIZED");
  const [isBooting, setIsBooting] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isUnicornMode, setIsUnicornMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsBooting(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const fetchAlert = async () => {
      try {
        const res = await fetch("/api/ai-analytics");
        const data = await res.json();
        setAiAlert(data.alert);
      } catch (e) {
        setAiAlert("Deep space relay error. Manual override enabled.");
      }
    };
    fetchAlert();
    const interval = setInterval(fetchAlert, 30000); // Update every 30s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`min-h-screen bg-black text-white font-sans selection:bg-amethyst-500/30 overflow-y-auto flex flex-col ${isUnicornMode ? 'unicorn-mode' : ''}`}>
      <AnimatePresence>
        {isBooting && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center gap-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amethyst-600 to-amethyst-900 flex items-center justify-center p-4 border border-white/10"
            >
              <Shield className="w-full h-full text-white drop-shadow-[0_0_15px_rgba(139,92,246,0.8)]" />
            </motion.div>
            <div className="flex flex-col items-center gap-1">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: 200 }}
                className="h-1 bg-white/5 rounded-full overflow-hidden"
              >
                <div className="h-full bg-amethyst-500 animate-[loading_2s_ease-in-out_infinite]" />
              </motion.div>
              <div className="text-[10px] font-mono text-amethyst-400 tracking-[0.4em] uppercase mt-2">
                Tesla AETHERIS L023 v7 // AUTHORITY: Omega Phanuel Level 0 [10:10:10]
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-amethyst-600/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-600/5 blur-[120px] rounded-full" />
      </div>

      {/* Top Navigation Bar */}
      <nav className="sticky top-0 h-16 px-4 sm:px-6 glass border-b border-white/5 flex items-center justify-between z-50">
        <div className="flex items-center gap-3 sm:gap-6">
          <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => setActiveTab("core")}>
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br from-amethyst-500 via-cyan-500 to-amber-500 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.4)] ${isUnicornMode ? 'animate-spin' : ''}`}>
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className={`text-[10px] font-mono tracking-[0.2em] font-bold leading-none ${isUnicornMode ? 'unicorn-text text-[12px]' : 'text-amethyst-300'}`}>Tesla AETHERIS L023 v7</div>
              <div className="text-[7px] sm:text-[8px] font-mono tracking-widest text-white/40 uppercase truncate max-w-[180px] sm:max-w-none">Authorized Authority: Omega Phanuel Level 0 // THOR 🔱⚡👑🌈</div>
            </div>
          </div>
          
          {/* Navigation Tabs (Desktop) */}
          <div className="hidden xl:flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/5">
            <button
              onClick={() => setActiveTab("core")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "core"
                  ? "bg-amethyst-500/20 text-amethyst-200 border border-amethyst-500/40 shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                  : "text-white/40 hover:text-white/80 hover:bg-white/5"
              }`}
            >
              L023 Sovereign
            </button>
            <button
              onClick={() => setActiveTab("deploy")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "deploy"
                  ? "bg-gradient-to-r from-emerald-500/30 via-cyan-500/30 to-teal-500/30 text-emerald-200 border border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                  : "text-emerald-300 hover:text-white hover:bg-emerald-500/10"
              }`}
            >
              Offline-First Deploy
            </button>
            <button
              onClick={() => setActiveTab("scheduler")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "scheduler"
                  ? "bg-gradient-to-r from-cyan-500/30 via-emerald-500/30 to-blue-500/30 text-cyan-200 border border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                  : "text-cyan-300 hover:text-white hover:bg-cyan-500/10"
              }`}
            >
              ⏱️ Scheduler (4096 Nodes)
            </button>
            <button
              onClick={() => setActiveTab("gsmart")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "gsmart"
                  ? "bg-gradient-to-r from-indigo-500/30 via-cyan-500/30 to-purple-500/30 text-indigo-200 border border-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.4)]"
                  : "text-indigo-300 hover:text-white hover:bg-indigo-500/10"
              }`}
            >
              🌐 GSmart Topology
            </button>
            <button
              onClick={() => setActiveTab("willow")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "willow"
                  ? "bg-gradient-to-r from-violet-500/30 via-fuchsia-500/30 to-cyan-500/30 text-cyan-200 border border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                  : "text-violet-300 hover:text-white hover:bg-violet-500/10"
              }`}
            >
              ⚛️ Willow &amp; Vanta
            </button>
            <button
              onClick={() => setActiveTab("rwa")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "rwa"
                  ? "bg-gradient-to-r from-emerald-500/30 via-teal-500/30 to-blue-500/30 text-emerald-200 border border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                  : "text-emerald-300 hover:text-white hover:bg-emerald-500/10"
              }`}
            >
              🏢 RWA &amp; Digital Twins
            </button>
            <button
              onClick={() => setActiveTab("ledgerlending")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "ledgerlending"
                  ? "bg-gradient-to-r from-cyan-500/30 via-emerald-500/30 to-teal-500/30 text-cyan-200 border border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                  : "text-cyan-300 hover:text-white hover:bg-cyan-500/10"
              }`}
            >
              🏦 Ledger Lending (LTV)
            </button>
            <button
              onClick={() => setActiveTab("milestone1123")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "milestone1123"
                  ? "bg-gradient-to-r from-amber-500/30 via-yellow-500/30 to-orange-500/30 text-amber-200 border border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.4)]"
                  : "text-amber-300 hover:text-white hover:bg-amber-500/10"
              }`}
            >
              📅 Event 11/23/26
            </button>
            <button
              onClick={() => setActiveTab("citadel")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "citadel"
                  ? "bg-gradient-to-r from-blue-500/30 via-indigo-500/30 to-cyan-500/30 text-cyan-200 border border-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.4)]"
                  : "text-blue-300 hover:text-white hover:bg-blue-500/10"
              }`}
            >
              🏛️ Settlement Citadel
            </button>
            <button
              onClick={() => setActiveTab("trust")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "trust"
                  ? "bg-gradient-to-r from-amber-500/30 via-purple-500/30 to-cyan-500/30 text-amber-200 border border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.4)]"
                  : "text-amber-300 hover:text-white hover:bg-amber-500/10"
              }`}
            >
              👑 Sovereign Trust
            </button>
            <button
              onClick={() => setActiveTab("staking")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "staking"
                  ? "bg-gradient-to-r from-emerald-500/30 via-teal-500/30 to-cyan-500/30 text-emerald-200 border border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                  : "text-emerald-300 hover:text-white hover:bg-emerald-500/10"
              }`}
            >
              ⚡ Crypto Staking
            </button>
            <button
              onClick={() => setActiveTab("roadster")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "roadster"
                  ? "bg-gradient-to-r from-rose-500/30 via-red-500/30 to-amber-500/30 text-rose-200 border border-rose-400 shadow-[0_0_12px_rgba(244,63,94,0.4)]"
                  : "text-rose-300 hover:text-white hover:bg-rose-500/10"
              }`}
            >
              🏎️ OG Roadster
            </button>
            <button
              onClick={() => setActiveTab("oneui")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "oneui"
                  ? "bg-gradient-to-r from-cyan-500/30 via-purple-500/30 to-blue-500/30 text-white border border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                  : "text-cyan-300 hover:text-white hover:bg-cyan-500/10"
              }`}
            >
              📱 One UI
            </button>
            <button
              onClick={() => setActiveTab("eufsF")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "eufsF"
                  ? "bg-blue-500/25 text-blue-200 border border-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.4)]"
                  : "text-blue-300/80 hover:text-blue-200 hover:bg-blue-500/10"
              }`}
            >
              🇪🇺 EU FSF
            </button>
            <button
              onClick={() => setActiveTab("skyd")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "skyd"
                  ? "bg-teal-500/25 text-teal-200 border border-teal-400 shadow-[0_0_12px_rgba(20,184,166,0.4)]"
                  : "text-teal-300/80 hover:text-teal-200 hover:bg-teal-500/10"
              }`}
            >
              🛸 SKYD
            </button>
            <button
              onClick={() => setActiveTab("thorchain")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "thorchain"
                  ? "bg-gradient-to-r from-teal-500/30 via-cyan-500/30 to-amber-500/30 text-white border border-teal-400 shadow-[0_0_12px_rgba(20,184,166,0.4)]"
                  : "text-teal-300/80 hover:text-teal-200 hover:bg-teal-500/10"
              }`}
            >
              ⚡ THORChain
            </button>
            <button
              onClick={() => setActiveTab("recursivesi")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "recursivesi"
                  ? "bg-cyan-500/25 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                  : "text-cyan-300/80 hover:text-cyan-200 hover:bg-cyan-500/10"
              }`}
            >
              🔄 Recursive SI
            </button>
            <button
              onClick={() => setActiveTab("swarmconsensus")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "swarmconsensus"
                  ? "bg-amber-500/25 text-amber-200 border border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.4)]"
                  : "text-amber-300/80 hover:text-amber-200 hover:bg-amber-500/10"
              }`}
            >
              🌐 Swarm Consensus
            </button>
            <button
              onClick={() => setActiveTab("enterpriseos")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "enterpriseos"
                  ? "bg-gradient-to-r from-purple-500/30 to-cyan-500/30 text-white border border-purple-500/50 shadow-[0_0_12px_rgba(168,85,247,0.4)]"
                  : "text-purple-300/80 hover:text-purple-200 hover:bg-purple-500/10"
              }`}
            >
              🌐 Enterprise OS v4
            </button>
            <button
              onClick={() => setActiveTab("amethyst")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "amethyst"
                  ? "bg-purple-600/30 text-purple-200 border border-purple-500/50 shadow-[0_0_12px_rgba(168,85,247,0.4)]"
                  : "text-purple-300/80 hover:text-purple-200 hover:bg-purple-500/10"
              }`}
            >
              💎 2030 Amethyst Concept
            </button>
            <button
              onClick={() => setActiveTab("omegaai")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "omegaai"
                  ? "bg-gradient-to-r from-amethyst-500/30 to-cyan-500/30 text-white border border-amethyst-500/50 shadow-[0_0_12px_rgba(168,85,247,0.4)]"
                  : "text-cyan-400/80 hover:text-cyan-200 hover:bg-cyan-500/10"
              }`}
            >
              🧠 Omega Supra AI & Nav
            </button>
            <button
              onClick={() => setActiveTab("assets777q")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "assets777q"
                  ? "bg-amber-500/25 text-amber-200 border border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.4)]"
                  : "text-amber-400/60 hover:text-amber-200 hover:bg-amber-500/10"
              }`}
            >
              $777Q Corpus
            </button>
            <button
              onClick={() => setActiveTab("matrix16")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "matrix16"
                  ? "bg-cyan-500/25 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                  : "text-cyan-400/60 hover:text-cyan-200 hover:bg-cyan-500/10"
              }`}
            >
              16-Asset Matrix
            </button>
            <button
              onClick={() => setActiveTab("compliance")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "compliance"
                  ? "bg-emerald-500/25 text-emerald-200 border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                  : "text-emerald-400/60 hover:text-emerald-200 hover:bg-emerald-500/10"
              }`}
            >
              AML / CFT & Formats
            </button>
            <button
              onClick={() => setActiveTab("alliance")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "alliance"
                  ? "bg-amber-500/20 text-amber-200 border border-amber-500/40 shadow-[0_0_10px_rgba(245,158,11,0.3)]"
                  : "text-white/40 hover:text-white/80 hover:bg-white/5"
              }`}
            >
              Sovereign Alliance
            </button>
            <button
              onClick={() => setActiveTab("manus")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "manus"
                  ? "bg-emerald-500/20 text-emerald-200 border border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                  : "text-white/40 hover:text-white/80 hover:bg-white/5"
              }`}
            >
              Manus OS
            </button>
            <button
              onClick={() => setActiveTab("odyssey")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "odyssey"
                  ? "bg-purple-500/20 text-purple-200 border border-purple-500/40 shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                  : "text-white/40 hover:text-white/80 hover:bg-white/5"
              }`}
            >
              The Odyssey
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "settings"
                  ? "bg-cyan-500/20 text-cyan-200 border border-cyan-500/40 shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                  : "text-white/40 hover:text-white/80 hover:bg-white/5"
              }`}
            >
              System Config
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[8px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>LIVE PRODUCTION MODE // ZERO DAY 2026 ACTIVE // NO SIMULATION</span>
          </div>

          <div className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white/5 border border-white/5">
            <Activity className="w-3 h-3 text-cyan-400 animate-pulse" />
            <span className="text-[9px] sm:text-[10px] font-mono tracking-tighter">72 BPM</span>
            <div className="w-px h-3 bg-white/10 mx-0.5 sm:mx-1" />
            <Brain className="w-3 h-3 text-purple-400" />
            <span className="text-[9px] sm:text-[10px] font-mono tracking-tighter">12% LOAD</span>
          </div>
          
          <button 
            onClick={() => setIsUnicornMode(!isUnicornMode)}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              isUnicornMode ? "bg-pink-500/20 border-pink-500/50 shadow-[0_0_15px_rgba(255,105,180,0.5)]" : "hover:bg-white/5 border-transparent"
            }`}
            title="Toggle Unicorn Mode"
          >
            <span className={isUnicornMode ? "animate-pulse inline-block" : "grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all"}>🦄</span>
          </button>

          <button 
            onClick={() => setActiveTab("settings")}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              activeTab === "settings" ? "bg-cyan-500/20 border-cyan-500/40 text-cyan-300" : "hover:bg-white/5 text-white/60 hover:text-white border-transparent"
            }`}
            title="System Settings"
          >
            <Bell className="w-4 h-4" />
          </button>
          <PWAInstallButton compact />
          <AuthControl />
        </div>
      </nav>

      {/* Mobile Horizontal Tab Bar & Quick Jump Strip */}
      <div className="sticky top-16 z-40 bg-black/80 backdrop-blur-xl border-b border-white/5 px-3 sm:px-6 py-2 flex flex-col gap-2">
        {/* Module Category Filter Navigation */}
        <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar border-b border-white/5 pb-1">
          <div className="flex items-center gap-1.5 text-[8px] font-mono text-white/50 uppercase">
            <span className="text-cyan-400 font-bold shrink-0">Quick Filter:</span>
            <button onClick={() => setActiveTab("core")} className={`px-2 py-0.5 rounded cursor-pointer ${activeTab === 'core' ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30' : 'hover:bg-white/5'}`}>Core</button>
            <button onClick={() => setActiveTab("deploy")} className={`px-2 py-0.5 rounded cursor-pointer ${activeTab === 'deploy' ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30' : 'hover:bg-white/5'}`}>Offline Deploy</button>
            <button onClick={() => setActiveTab("gsmart")} className={`px-2 py-0.5 rounded cursor-pointer ${activeTab === 'gsmart' ? 'bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30' : 'hover:bg-white/5'}`}>GSmart Topology</button>
            <button onClick={() => setActiveTab("scheduler")} className={`px-2 py-0.5 rounded cursor-pointer ${activeTab === 'scheduler' ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30' : 'hover:bg-white/5'}`}>Scheduler</button>
            <button onClick={() => setActiveTab("willow")} className={`px-2 py-0.5 rounded cursor-pointer ${activeTab === 'willow' ? 'bg-violet-500/20 text-violet-300 font-bold border border-violet-500/30' : 'hover:bg-white/5'}`}>Willow &amp; Vanta</button>
            <button onClick={() => setActiveTab("rwa")} className={`px-2 py-0.5 rounded cursor-pointer ${activeTab === 'rwa' ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30' : 'hover:bg-white/5'}`}>RWA Twins</button>
            <button onClick={() => setActiveTab("ledgerlending")} className={`px-2 py-0.5 rounded cursor-pointer ${activeTab === 'ledgerlending' ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30' : 'hover:bg-white/5'}`}>Ledger Lending</button>
            <button onClick={() => setActiveTab("milestone1123")} className={`px-2 py-0.5 rounded cursor-pointer ${activeTab === 'milestone1123' ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30' : 'hover:bg-white/5'}`}>Event 11/23/26</button>
            <button onClick={() => setActiveTab("citadel")} className={`px-2 py-0.5 rounded cursor-pointer ${activeTab === 'citadel' ? 'bg-blue-500/20 text-blue-300 font-bold border border-blue-500/30' : 'hover:bg-white/5'}`}>Citadel</button>
            <button onClick={() => setActiveTab("staking")} className={`px-2 py-0.5 rounded cursor-pointer ${activeTab === 'staking' ? 'bg-teal-500/20 text-teal-300 font-bold border border-teal-500/30' : 'hover:bg-white/5'}`}>Staking</button>
            <button onClick={() => setActiveTab("banking")} className={`px-2 py-0.5 rounded cursor-pointer ${activeTab === 'banking' ? 'bg-fuchsia-500/20 text-fuchsia-300 font-bold border border-fuchsia-500/30' : 'hover:bg-white/5'}`}>Banks</button>
            <button onClick={() => setActiveTab("settings")} className={`px-2 py-0.5 rounded cursor-pointer ${activeTab === 'settings' ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30' : 'hover:bg-white/5'}`}>Settings</button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          <button
            onClick={() => setActiveTab("core")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "core"
                ? "bg-amethyst-500/20 text-amethyst-200 border border-amethyst-500/40 shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                : "text-white/40 hover:text-white/80 hover:bg-white/5 bg-white/[0.02] border border-white/5"
            }`}
          >
            ⚡ L023 Sovereign
          </button>
          <button
            onClick={() => setActiveTab("deploy")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "deploy"
                ? "bg-gradient-to-r from-emerald-500/30 via-cyan-500/30 to-teal-500/30 text-emerald-200 border border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                : "text-emerald-300 hover:text-white hover:bg-emerald-500/10 bg-emerald-500/5 border border-emerald-500/20"
            }`}
          >
            Offline-First Deploy (PWA)
          </button>
          <button
            onClick={() => setActiveTab("gsmart")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "gsmart"
                ? "bg-gradient-to-r from-indigo-500/30 via-cyan-500/30 to-purple-500/30 text-indigo-200 border border-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.4)]"
                : "text-indigo-300 hover:text-white hover:bg-indigo-500/10 bg-indigo-500/5 border border-indigo-500/20"
            }`}
          >
            🌐 GSmart Topology (FastAPI)
          </button>
          <button
            onClick={() => setActiveTab("scheduler")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "scheduler"
                ? "bg-gradient-to-r from-cyan-500/30 via-emerald-500/30 to-blue-500/30 text-cyan-200 border border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                : "text-cyan-300 hover:text-white hover:bg-cyan-500/10 bg-cyan-500/5 border border-cyan-500/20"
            }`}
          >
            ⏱️ Scheduler (4096 Nodes)
          </button>
          <button
            onClick={() => setActiveTab("willow")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "willow"
                ? "bg-gradient-to-r from-violet-500/30 via-fuchsia-500/30 to-cyan-500/30 text-white border border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                : "text-violet-300 hover:text-white hover:bg-violet-500/10 bg-violet-500/5 border border-violet-500/20"
            }`}
          >
            ⚛️ Google Willow &amp; Vanta
          </button>
          <button
            onClick={() => setActiveTab("rwa")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "rwa"
                ? "bg-gradient-to-r from-emerald-500/30 via-teal-500/30 to-blue-500/30 text-emerald-200 border border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                : "text-emerald-300 hover:text-white hover:bg-emerald-500/10 bg-emerald-500/5 border border-emerald-500/20"
            }`}
          >
            🏢 RWA &amp; Digital Twins (Cross River Bank)
          </button>
          <button
            onClick={() => setActiveTab("ledgerlending")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "ledgerlending"
                ? "bg-gradient-to-r from-cyan-500/30 via-emerald-500/30 to-teal-500/30 text-cyan-200 border border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                : "text-cyan-300 hover:text-white hover:bg-cyan-500/10 bg-cyan-500/5 border border-cyan-500/20"
            }`}
          >
            🏦 Ledger Lending (LTV &amp; Collateral Health)
          </button>
          <button
            onClick={() => setActiveTab("milestone1123")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "milestone1123"
                ? "bg-gradient-to-r from-amber-500/30 via-yellow-500/30 to-orange-500/30 text-amber-200 border border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.4)]"
                : "text-amber-300 hover:text-white hover:bg-amber-500/10 bg-amber-500/5 border border-amber-500/20"
            }`}
          >
            📅 Event Planner (11/23/26)
          </button>
          <button
            onClick={() => setActiveTab("citadel")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "citadel"
                ? "bg-gradient-to-r from-blue-500/30 via-indigo-500/30 to-cyan-500/30 text-white border border-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.4)]"
                : "text-blue-300 hover:text-white hover:bg-blue-500/10 bg-blue-500/5 border border-blue-500/20"
            }`}
          >
            🏛️ Settlement Citadel (XRPL &amp; SWIFT)
          </button>
          <button
            onClick={() => setActiveTab("recursivesi")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "recursivesi"
                ? "bg-cyan-500/25 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                : "text-cyan-300 hover:text-white hover:bg-cyan-500/10 bg-cyan-500/5 border border-cyan-500/20"
            }`}
          >
            🔄 Recursive SI Monitor
          </button>
          <button
            onClick={() => setActiveTab("swarmconsensus")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "swarmconsensus"
                ? "bg-amber-500/25 text-amber-200 border border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.4)]"
                : "text-amber-300 hover:text-white hover:bg-amber-500/10 bg-amber-500/5 border border-amber-500/20"
            }`}
          >
            🌐 Swarm Consensus (23B/8.3B/144k)
          </button>
          <button
            onClick={() => setActiveTab("enterpriseos")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "enterpriseos"
                ? "bg-gradient-to-r from-purple-500/30 to-cyan-500/30 text-white border border-purple-500/50 shadow-[0_0_12px_rgba(168,85,247,0.4)]"
                : "text-purple-300 hover:text-white hover:bg-purple-500/10 bg-purple-500/5 border border-purple-500/20"
            }`}
          >
            🌐 Enterprise OS v4
          </button>
          <button
            onClick={() => setActiveTab("amethyst")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "amethyst"
                ? "bg-purple-600/30 text-purple-200 border border-purple-500/50 shadow-[0_0_12px_rgba(168,85,247,0.4)]"
                : "text-purple-300 hover:text-white hover:bg-purple-500/10 bg-purple-500/5 border border-purple-500/20"
            }`}
          >
            💎 2030 Amethyst Concept
          </button>
          <button
            onClick={() => setActiveTab("omegaai")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "omegaai"
                ? "bg-gradient-to-r from-amethyst-500/30 to-cyan-500/30 text-white border border-amethyst-500/50 shadow-[0_0_12px_rgba(168,85,247,0.4)]"
                : "text-cyan-300 hover:text-white hover:bg-cyan-500/10 bg-cyan-500/5 border border-cyan-500/20"
            }`}
          >
            🧠 Omega Supra AI & Nav (1177 MI)
          </button>
          <button
            onClick={() => setActiveTab("hydrosyn")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "hydrosyn"
                ? "bg-gradient-to-r from-emerald-500/30 via-cyan-500/30 to-purple-500/30 text-white border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                : "text-emerald-300 hover:text-white hover:bg-emerald-500/10 bg-emerald-500/5 border border-emerald-500/20"
            }`}
          >
            🔋 HydroSyn77 Battery (1177 MI)
          </button>
          <button
            onClick={() => setActiveTab("swarm")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "swarm"
                ? "bg-cyan-500/25 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                : "text-cyan-400/80 hover:text-cyan-200 hover:bg-cyan-500/10 bg-cyan-500/5 border border-cyan-500/20"
            }`}
          >
            🤖 SI Agent Swarm (Level 0)
          </button>
          <button
            onClick={() => setActiveTab("liquidity")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "liquidity"
                ? "bg-emerald-500/25 text-emerald-200 border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                : "text-emerald-400/80 hover:text-emerald-200 hover:bg-emerald-500/10 bg-emerald-500/5 border border-emerald-500/20"
            }`}
          >
            💧 Liquidity Pools
          </button>
          <button
            onClick={() => setActiveTab("trust")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "trust"
                ? "bg-gradient-to-r from-amber-500/30 via-purple-500/30 to-cyan-500/30 text-amber-200 border border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.4)]"
                : "text-amber-300 hover:text-white hover:bg-amber-500/10 bg-amber-500/5 border border-amber-500/20"
            }`}
          >
            👑 Sovereign Allodial Trust ($777Q)
          </button>
          <button
            onClick={() => setActiveTab("staking")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "staking"
                ? "bg-gradient-to-r from-emerald-500/30 via-teal-500/30 to-cyan-500/30 text-emerald-200 border border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                : "text-emerald-300 hover:text-white hover:bg-emerald-500/10 bg-emerald-500/5 border border-emerald-500/20"
            }`}
          >
            ⚡ Crypto Staking & LSD ($48.2B)
          </button>
          <button
            onClick={() => setActiveTab("roadster")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "roadster"
                ? "bg-gradient-to-r from-rose-500/30 via-red-500/30 to-amber-500/30 text-rose-200 border border-rose-400 shadow-[0_0_12px_rgba(244,63,94,0.4)]"
                : "text-rose-300 hover:text-white hover:bg-rose-500/10 bg-rose-500/5 border border-rose-500/20"
            }`}
          >
            🏎️ Tesla OG Roadster (2008 & Starman)
          </button>
          <button
            onClick={() => setActiveTab("usdf")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "usdf"
                ? "bg-cyan-500/25 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                : "text-cyan-400/80 hover:text-cyan-200 hover:bg-cyan-500/10 bg-cyan-500/5 border border-cyan-500/20"
            }`}
          >
            🏛️ USDF Consortium Rail
          </button>
          <button
            onClick={() => setActiveTab("oneui")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "oneui"
                ? "bg-gradient-to-r from-cyan-500/30 to-purple-500/30 text-white border border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                : "text-cyan-300 hover:text-white hover:bg-cyan-500/10 bg-cyan-500/5 border border-cyan-500/20"
            }`}
          >
            📱 One UI Deck
          </button>
          <button
            onClick={() => setActiveTab("eufsF")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "eufsF"
                ? "bg-blue-500/25 text-blue-200 border border-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.4)]"
                : "text-blue-300 hover:text-white hover:bg-blue-500/10 bg-blue-500/5 border border-blue-500/20"
            }`}
          >
            🇪🇺 EU FSF Facility (€780B)
          </button>
          <button
            onClick={() => setActiveTab("skyd")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "skyd"
                ? "bg-teal-500/25 text-teal-200 border border-teal-400 shadow-[0_0_12px_rgba(20,184,166,0.4)]"
                : "text-teal-300 hover:text-white hover:bg-teal-500/10 bg-teal-500/5 border border-teal-500/20"
            }`}
          >
            🛸 SKYD Aerial Grid (4,208)
          </button>
          <button
            onClick={() => setActiveTab("thorchain")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "thorchain"
                ? "bg-gradient-to-r from-teal-500/30 via-cyan-500/30 to-amber-500/30 text-white border border-teal-400 shadow-[0_0_12px_rgba(20,184,166,0.4)]"
                : "text-teal-300 hover:text-white hover:bg-teal-500/10 bg-teal-500/5 border border-teal-500/20"
            }`}
          >
            ⚡ THORChain Bifrost (XBC & UST)
          </button>
          <button
            onClick={() => setActiveTab("agicap")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "agicap"
                ? "bg-gradient-to-r from-blue-500/30 via-indigo-500/30 to-emerald-500/30 text-white border border-blue-500/50 shadow-[0_0_12px_rgba(59,130,246,0.4)]"
                : "text-blue-300 hover:text-white hover:bg-blue-500/10 bg-blue-500/5 border border-blue-500/20"
            }`}
          >
            💳 Agicap Treasury
          </button>
          <button
            onClick={() => setActiveTab("cdjrtesla")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "cdjrtesla"
                ? "bg-red-500/30 text-red-200 border border-red-500/50 shadow-[0_0_12px_rgba(239,68,68,0.4)]"
                : "text-red-400/80 hover:text-red-200 hover:bg-red-500/10 bg-red-500/5 border border-red-500/20"
            }`}
          >
            🏎️ CDJR / Tesla Matrix
          </button>
          <button
            onClick={() => setActiveTab("aetherisx")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "aetherisx"
                ? "bg-slate-700/50 text-white border border-slate-400/50 shadow-[0_0_12px_rgba(255,255,255,0.4)]"
                : "text-slate-300/80 hover:text-white hover:bg-slate-600/30 bg-slate-800/50 border border-slate-600/30"
            }`}
          >
            🚀 AetherisX / Space
          </button>
          <button
            onClick={() => setActiveTab("enterprises")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "enterprises"
                ? "bg-indigo-500/30 text-indigo-200 border border-indigo-500/50 shadow-[0_0_12px_rgba(99,102,241,0.4)]"
                : "text-indigo-400/80 hover:text-indigo-200 hover:bg-indigo-500/10 bg-indigo-500/5 border border-indigo-500/20"
            }`}
          >
            🏛️ Corporate & 501(c)(3)
          </button>
          <button
            onClick={() => setActiveTab("flemsr")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "flemsr"
                ? "bg-fuchsia-500/30 text-fuchsia-200 border border-fuchsia-500/50 shadow-[0_0_12px_rgba(217,70,239,0.4)]"
                : "text-fuchsia-400/80 hover:text-fuchsia-200 hover:bg-fuchsia-500/10 bg-fuchsia-500/5 border border-fuchsia-500/20"
            }`}
          >
            🏦 FLEMSR & ST Network
          </button>
          <button
            onClick={() => setActiveTab("grab")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "grab"
                ? "bg-green-500/30 text-green-200 border border-green-500/50 shadow-[0_0_12px_rgba(34,197,94,0.4)]"
                : "text-green-400/80 hover:text-green-200 hover:bg-green-500/10 bg-green-500/5 border border-green-500/20"
            }`}
          >
            🟢 Grab Holdings
          </button>
          <button
            onClick={() => setActiveTab("paystand")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "paystand"
                ? "bg-indigo-500/30 text-indigo-200 border border-indigo-500/50 shadow-[0_0_12px_rgba(99,102,241,0.4)]"
                : "text-indigo-400/80 hover:text-indigo-200 hover:bg-indigo-500/10 bg-indigo-500/5 border border-indigo-500/20"
            }`}
          >
            🔵 Paystand B2B
          </button>
          <button
            onClick={() => setActiveTab("banking")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "banking"
                ? "bg-fuchsia-500/30 text-fuchsia-200 border border-fuchsia-500/50 shadow-[0_0_12px_rgba(217,70,239,0.4)]"
                : "text-fuchsia-400/80 hover:text-fuchsia-200 hover:bg-fuchsia-500/10 bg-fuchsia-500/5 border border-fuchsia-500/20"
            }`}
          >
            🏦 Banking Syndicate
          </button>
          <button
            onClick={() => setActiveTab("press")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "press"
                ? "bg-amber-500/30 text-amber-200 border border-amber-500/50 shadow-[0_0_12px_rgba(251,191,36,0.4)]"
                : "text-amber-400/80 hover:text-amber-200 hover:bg-amber-500/10 bg-amber-500/5 border border-amber-500/20"
            }`}
          >
            👑 Press & Recognition
          </button>
          <button
            onClick={() => setActiveTab("fieldlabs")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "fieldlabs"
                ? "bg-cyan-500/30 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                : "text-cyan-400/80 hover:text-cyan-200 hover:bg-cyan-500/10 bg-cyan-500/5 border border-cyan-500/20"
            }`}
          >
            🔬 Field Labs
          </button>
          <button
            onClick={() => setActiveTab("hyperliquid")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "hyperliquid"
                ? "bg-emerald-500/30 text-emerald-200 border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                : "text-emerald-400/80 hover:text-emerald-200 hover:bg-emerald-500/10 bg-emerald-500/5 border border-emerald-500/20"
            }`}
          >
            📈 Hyperliquid & Payroll
          </button>
          <button
            onClick={() => setActiveTab("eo14153")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "eo14153"
                ? "bg-gradient-to-r from-red-500/30 to-blue-500/30 text-white border border-red-500/50 shadow-[0_0_12px_rgba(239,68,68,0.4)]"
                : "text-red-300 hover:text-white hover:bg-red-500/10 bg-red-500/5 border border-red-500/20"
            }`}
          >
            🏛️ EO #14153 (Alaska Energy)
          </button>
          <button
            onClick={() => setActiveTab("assets777q")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "assets777q"
                ? "bg-amber-500/25 text-amber-200 border border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.4)]"
                : "text-amber-400/80 hover:text-amber-200 hover:bg-amber-500/10 bg-amber-500/5 border border-amber-500/20"
            }`}
          >
            👑 $777Q Assets
          </button>
          <button
            onClick={() => setActiveTab("matrix16")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "matrix16"
                ? "bg-cyan-500/25 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                : "text-cyan-400/80 hover:text-cyan-200 hover:bg-cyan-500/10 bg-cyan-500/5 border border-cyan-500/20"
            }`}
          >
            🌐 16-Asset Matrix
          </button>
          <button
            onClick={() => setActiveTab("compliance")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "compliance"
                ? "bg-emerald-500/25 text-emerald-200 border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                : "text-emerald-400/80 hover:text-emerald-200 hover:bg-emerald-500/10 bg-emerald-500/5 border border-emerald-500/20"
            }`}
          >
            🛡️ AML / CFT / Formats
          </button>
          <button
            onClick={() => setActiveTab("alliance")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "alliance"
                ? "bg-amber-500/20 text-amber-200 border border-amber-500/40 shadow-[0_0_10px_rgba(245,158,11,0.3)]"
                : "text-white/40 hover:text-white/80 hover:bg-white/5 bg-white/[0.02] border border-white/5"
            }`}
          >
            🤝 Sovereign Alliance
          </button>
          <button
            onClick={() => setActiveTab("manus")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "manus"
                ? "bg-emerald-500/20 text-emerald-200 border border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                : "text-white/40 hover:text-white/80 hover:bg-white/5 bg-white/[0.02] border border-white/5"
            }`}
          >
            🤖 Manus OS
          </button>
          <button
            onClick={() => setActiveTab("odyssey")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "odyssey"
                ? "bg-purple-500/20 text-purple-200 border border-purple-500/40 shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                : "text-white/40 hover:text-white/80 hover:bg-white/5 bg-white/[0.02] border border-white/5"
            }`}
          >
            📜 The Odyssey
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "settings"
                ? "bg-cyan-500/20 text-cyan-200 border border-cyan-500/40 shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                : "text-white/40 hover:text-white/80 hover:bg-white/5 bg-white/[0.02] border border-white/5"
            }`}
          >
            ⚙️ System Config
          </button>
        </div>

        {/* Vertical Mobile Quick Jump Anchor Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar text-[8px] font-mono text-white/40 uppercase">
          <span className="shrink-0 text-amethyst-300/80 font-bold">Jump:</span>
          <button onClick={() => scrollToSection("section-hero")} className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0">🚗 L023 Core</button>
          <button onClick={() => { setActiveTab("deploy"); scrollToSection("section-deploy"); }} className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 whitespace-nowrap shrink-0 font-bold border border-emerald-500/30">Offline Deploy</button>
          <button onClick={() => { setActiveTab("gsmart"); scrollToSection("section-gsmart"); }} className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 hover:bg-indigo-500/25 whitespace-nowrap shrink-0 font-bold border border-indigo-500/30">🌐 GSmart Topology</button>
          <button onClick={() => { setActiveTab("scheduler"); scrollToSection("section-scheduler"); }} className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25 whitespace-nowrap shrink-0 font-bold border border-cyan-500/30">⏱️ Scheduler</button>
          <button onClick={() => { setActiveTab("willow"); scrollToSection("section-willow"); }} className="px-2 py-0.5 rounded bg-violet-500/15 text-cyan-300 hover:bg-violet-500/25 whitespace-nowrap shrink-0 font-bold border border-cyan-500/30">⚛️ Willow &amp; Vanta</button>
          <button onClick={() => { setActiveTab("rwa"); scrollToSection("section-rwa"); }} className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 whitespace-nowrap shrink-0 font-bold border border-emerald-500/30">🏢 RWA &amp; Digital Twins</button>
          <button onClick={() => { setActiveTab("ledgerlending"); scrollToSection("section-ledgerlending"); }} className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25 whitespace-nowrap shrink-0 font-bold border border-cyan-500/30">🏦 Ledger Lending</button>
          <button onClick={() => { setActiveTab("milestone1123"); scrollToSection("section-milestone1123"); }} className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 hover:bg-amber-500/25 whitespace-nowrap shrink-0 font-bold border border-amber-500/30">📅 Event 11/23/26</button>
          <button onClick={() => { setActiveTab("citadel"); scrollToSection("section-citadel"); }} className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 hover:bg-blue-500/25 whitespace-nowrap shrink-0 font-bold border border-blue-500/30">🏛️ Settlement Citadel</button>
          <button onClick={() => scrollToSection("section-battery")} className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 whitespace-nowrap shrink-0 font-bold">🔋 HydroSyn77</button>
          <button onClick={() => scrollToSection("section-swarm")} className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 whitespace-nowrap shrink-0 font-bold">🤖 SI Swarm</button>
          <button onClick={() => scrollToSection("section-liquidity-pools")} className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 whitespace-nowrap shrink-0 font-bold">💧 Liquidity Pools</button>
          <button onClick={() => scrollToSection("section-usdf")} className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 whitespace-nowrap shrink-0 font-bold">🏛️ USDF Consortium</button>
          <button onClick={() => scrollToSection("section-agicap")} className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 hover:bg-blue-500/20 whitespace-nowrap shrink-0 font-bold">💳 Agicap</button>
          <button onClick={() => scrollToSection("section-cdjrtesla")} className="px-2 py-0.5 rounded bg-red-500/10 text-red-300 hover:bg-red-500/20 whitespace-nowrap shrink-0 font-bold">🏎️ CDJR/Tesla</button>
          <button onClick={() => scrollToSection("section-aetherisx")} className="px-2 py-0.5 rounded bg-slate-700/30 text-white hover:bg-slate-600/50 whitespace-nowrap shrink-0 font-bold">🚀 AetherisX</button>
          <button onClick={() => scrollToSection("section-enterprises")} className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20 whitespace-nowrap shrink-0 font-bold">🏛️ S-Corp/501c3</button>
          <button onClick={() => scrollToSection("section-flemsr")} className="px-2 py-0.5 rounded bg-fuchsia-500/10 text-fuchsia-300 hover:bg-fuchsia-500/20 whitespace-nowrap shrink-0 font-bold">🏦 FLEMSR/ST</button>
          <button onClick={() => scrollToSection("section-grab")} className="px-2 py-0.5 rounded bg-green-500/10 text-green-300 hover:bg-green-500/20 whitespace-nowrap shrink-0 font-bold">🟢 Grab</button>
          <button onClick={() => scrollToSection("section-paystand")} className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20 whitespace-nowrap shrink-0 font-bold">🔵 Paystand</button>
          <button onClick={() => scrollToSection("section-banking")} className="px-2 py-0.5 rounded bg-fuchsia-500/10 text-fuchsia-300 hover:bg-fuchsia-500/20 whitespace-nowrap shrink-0 font-bold">🏦 Banks & Crypto</button>
          <button onClick={() => scrollToSection("section-press")} className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 whitespace-nowrap shrink-0 font-bold">👑 Press</button>
          <button onClick={() => scrollToSection("section-fieldlabs")} className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 whitespace-nowrap shrink-0 font-bold">🔬 Field Labs</button>
          <button onClick={() => scrollToSection("section-hyperliquid")} className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 whitespace-nowrap shrink-0 font-bold">📈 Hyperliquid</button>
          <button onClick={() => scrollToSection("section-eo14153")} className="px-2 py-0.5 rounded bg-red-500/10 text-red-300 hover:bg-red-500/20 whitespace-nowrap shrink-0 font-bold">🏛️ EO 14153</button>
          <button onClick={() => scrollToSection("section-777q")} className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 whitespace-nowrap shrink-0 font-bold">💰 $777Q Corpus</button>
          <button onClick={() => scrollToSection("section-16assets")} className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 whitespace-nowrap shrink-0 font-bold">🌐 16 Assets</button>
          <button onClick={() => scrollToSection("section-amlcft")} className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 whitespace-nowrap shrink-0 font-bold">🛡️ AML / CFT</button>
          <button onClick={() => scrollToSection("section-graphql")} className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 hover:bg-blue-500/20 whitespace-nowrap shrink-0 font-bold">📊 GraphQL SQL</button>
          <button onClick={() => scrollToSection("section-alliance")} className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0">🤝 Alliance</button>
          <button onClick={() => scrollToSection("section-security")} className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0">🛡️ Defense</button>
          <button onClick={() => scrollToSection("section-energy")} className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0">⚡ Energy Grid</button>
          <button onClick={() => scrollToSection("section-liquidity")} className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0">💵 XMONEY / USDT</button>
          <button onClick={() => scrollToSection("section-telemetry")} className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0">📡 Telemetry</button>
        </div>
      </div>

      {/* Live Public Market REST API Feed */}
      <div className="px-4 sm:px-6 pt-3 max-w-[1920px] mx-auto w-full">
        <LivePublicMarketFeed />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 grid grid-cols-12 gap-4 sm:gap-6 overflow-visible max-w-[1920px] mx-auto w-full">
        
        {/* Center Column: Core Visual & Propulsion (Appears 1st on Mobile Screens) */}
        <div id="section-hero" className="order-1 lg:order-2 col-span-12 lg:col-span-6 flex flex-col gap-4 sm:gap-6 overflow-y-visible pr-0 lg:pr-1">
          <GlassPanel className="h-[380px] sm:h-[450px] !p-0 overflow-hidden group border-none bg-transparent relative shrink-0" delay={0.1}>
            <div className="absolute inset-0 flex items-center justify-center">
               <img 
                src="/src/assets/images/tesla_l023_amethyst_concept_1781526776103.jpg" 
                alt="Tesla L023 Concept"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[10s] ease-linear"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
              
              {/* HUD Elements Over Visual */}
              <div className="absolute top-6 sm:top-12 left-6 sm:left-12 right-6 sm:right-12 flex justify-between pointer-events-none">
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className="flex flex-col gap-1"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-6 bg-cyan-400" />
                    <div>
                      <div className="text-2xl sm:text-3xl font-mono font-bold leading-none text-white">1,477</div>
                      <div className="text-[8px] sm:text-[9px] font-mono text-cyan-400 uppercase tracking-widest font-semibold">L023 Active Range / MI</div>
                    </div>
                  </div>
                </motion.div>
                <motion.div 
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.4 }}
                  className="text-right flex flex-col gap-1"
                >
                  <div className="flex items-center gap-2 justify-end">
                    <div>
                      <div className="text-2xl sm:text-3xl font-mono font-bold text-amethyst-300 leading-none">1,230</div>
                      <div className="text-[8px] sm:text-[9px] font-mono text-amethyst-400 uppercase tracking-widest font-semibold">HP / QUAD QUARK FLOW</div>
                    </div>
                    <div className="w-1 h-6 bg-amethyst-500" />
                  </div>
                </motion.div>
              </div>

              <div className="absolute bottom-6 sm:bottom-12 left-4 sm:left-12 right-4 sm:right-12 flex flex-col items-center">
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="text-center"
                >
                  <div className="text-[9px] sm:text-[10px] font-mono text-amethyst-300/90 uppercase tracking-[0.3em] sm:tracking-[0.5em] mb-2 sm:mb-3">
                    Authority: Omega Phanuel Level 0 // THOR 🔱⚡👑🌈
                  </div>
                  <h1 className={`text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter leading-tight mb-1 ${isUnicornMode ? 'unicorn-text drop-shadow-[0_0_20px_rgba(255,105,180,0.6)]' : 'holograph-glow text-transparent bg-clip-text bg-gradient-to-r from-white via-amethyst-200 to-cyan-300'}`}>
                    {activeTab === 'core' && 'TESLA AETHERIS L023 v7'}
                    {activeTab === 'deploy' && 'LOCAL-FIRST DECENTRALIZED OS // OFFLINE-FIRST PWA DEPLOYMENT'}
                    {activeTab === 'gsmart' && 'CONTAINER TOPOLOGY & GSMART YIELD SWEEPER // FASTAPI & DOCKER MESH'}
                    {activeTab === 'scheduler' && 'EXECUTION SCHEDULER & TIME-WINDOW MONITOR // 4,096 NODE MESH'}
                    {activeTab === 'willow' && 'GOOGLE WILLOW QUANTUM AI & VANTA AUTOMATED COMPLIANCE // 105 QUBIT QEC'}
                    {activeTab === 'rwa' && 'RWA TOKENIZATION DASHBOARD & DIGITAL TWIN ISSUANCE // CROSS RIVER BANK BAAS'}
                    {activeTab === 'ledgerlending' && 'LEDGER LENDING // RWA COLLATERALIZATION, STABLECOIN CREDIT & HEALTH FACTOR'}
                    {activeTab === 'milestone1123' && 'ASCENSION DAY & CORONATION // NOVEMBER 23, 2026 EVENT PLANNER'}
                    {activeTab === 'citadel' && 'INTERBANK SETTLEMENT CITADEL // XRPL, RLUSD, SWIFT, DTCC & BIS AGORÁ'}
                    {activeTab === 'trust' && 'SEDRICK OCTAUIOUS THROWER SOVEREIGN ALLODIAL TRUST // $777Q ZERO-TRUST ENCLAVE'}
                    {activeTab === 'staking' && 'SOVEREIGN CRYPTO STAKING & LIQUID DERIVATIVES (LSD) // ASGARD VALIDATOR ENCLAVES ($48.2B TVL)'}
                    {activeTab === 'roadster' && 'THE ORIGINAL TESLA ROADSTER (2008–2012) // STARMAN HELIOS ORBIT & SOVEREIGN RESTOMOD'}
                    {activeTab === 'recursivesi' && 'RECURSIVE SELF-IMPROVEMENT // AGI CORE PARAMETER OPTIMIZATIONS'}
                    {activeTab === 'swarmconsensus' && 'MULTI-AGENT SWARM CONSENSUS // 23B CELESTIAL • 8.3B TERRESTRIAL • 144k WITNESSES'}
                    {activeTab === 'enterpriseos' && 'AETHERIS SOVEREIGN ULTRA PLANETARY ENTERPRISE OS v4'}
                    {activeTab === 'amethyst' && '2030 TESLA L023 // AMETHYST CRYSTALLINE DESIGN CONCEPT'}
                    {activeTab === 'omegaai' && 'AETHERIS OMEGA SUPRA INTELLIGENCE // AUTONOMOUS SOLAR NAVIGATION (1,177 MI)'}
                    {activeTab === 'hydrosyn' && 'AETHERIS HYDROSYN77 INTERLOCK BATTERY (1,177 MI • 2,300 HP)'}
                    {activeTab === 'swarm' && 'AETHERIS SUPER/SOVEREIGN INTELLIGENT SWARM (LEVEL 0)'}
                    {activeTab === 'liquidity' && 'MULTI-CHAIN SOVEREIGN LIQUIDITY POOLS'}
                    {activeTab === 'usdf' && 'USDF CONSORTIUM™ BANK-MINTED DEPOSIT TOKEN & RTGS RAIL'}
                    {activeTab === 'oneui' && 'ONE UI SOVEREIGN COMMAND DECK // MULTI-AGENT MISSION OS'}
                    {activeTab === 'eufsF' && 'EUROPEAN FINANCIAL STABILITY FACILITY (EU FSF) // €780B STABILIZATION MATRIX'}
                    {activeTab === 'skyd' && 'SKYD AUTONOMOUS AERIAL DEFENSE GRID // 4,208 INTERCEPTOR FLEET'}
                    {activeTab === 'thorchain' && 'THORCHAIN BIFROST PROTOCOL // XBC & UST NATIVE CROSS-CHAIN LIQUIDITY'}
                    {activeTab === 'agicap' && 'AGICAP ENTERPRISE TREASURY & CASH MANAGEMENT // ULTRA TIER'}
                    {activeTab === 'cdjrtesla' && 'CDJR / TESLA L023 & STMICROELECTRONICS AUTOMOTIVE MATRIX'}
                    {activeTab === 'aetherisx' && 'AETHERISX // THROWER AEROMOTIVE, STARLINK QKD & X SUPER-APP'}
                    {activeTab === 'enterprises' && 'THROWER INNOVATIVE SOLUTIONS GROUP & TABERNACLE OF DELIVERANCE'}
                    {activeTab === 'flemsr' && 'FLEMSR FINANCIAL, ST SOLUTIONS & ROYAL PRIESTHOOD NETWORK'}
                    {activeTab === 'grab' && 'GRAB HOLDINGS // AUTONOMOUS FLEET & SUPER-APP INTEGRATION'}
                    {activeTab === 'paystand' && 'PAYSTAND BLOCKCHAIN // ZERO-FEE B2B COMMERCIAL RAIL'}
                    {activeTab === 'banking' && 'SOVEREIGN BANKING SYNDICATE // WORLD BANK, REGIONAL & ICP/XRP SYNTHETICS'}
                    {activeTab === 'press' && 'GLOBAL RECOGNITION & THETAVERSE CATEGORY CREATION 👑'}
                    {activeTab === 'fieldlabs' && 'FIELD LABS DIAGNOSTICS // MOBILE RESEARCH & TELEMETRY'}
                    {activeTab === 'hyperliquid' && 'MAG 7 & HYPERLIQUID L1 // SOVEREIGN PAYROLL EXECUTION'}
                    {activeTab === 'eo14153' && 'EXECUTIVE ORDER #14153 // UNLEASHING ALASKA RESOURCE POTENTIAL'}
                    {activeTab === 'assets777q' && '$777 QUINTILLION SOVEREIGN CORPUS'}
                    {activeTab === 'matrix16' && '16-ASSET SOVEREIGN MULTI-CURRENCY & COMMODITY MATRIX'}
                    {activeTab === 'compliance' && 'AML / CFT COMPLIANCE & MULTI-FORMAT INTEROPERABILITY'}
                    {activeTab === 'alliance' && 'GLOBAL SOVEREIGN ALLIANCE MATRIX // IAM PROTOCOL ACTIVATION // THOR ⚡👑🔱🌈'}
                    {activeTab === 'manus' && 'MANUS // GENERAL-PURPOSE AUTONOMOUS AGENT OPERATING SYSTEM'}
                    {activeTab === 'odyssey' && 'THE ODYSSEY INFOGRAPHIC // SOVEREIGN HISTORICAL NODE'}
                    {activeTab === 'settings' && 'System Config'}
                  </h1>
                  <div className="text-[8px] sm:text-[9px] font-mono text-cyan-400/80 uppercase tracking-[0.2em] sm:tracking-[0.3em] mt-1">
                    SOVEREIGN QUANTUM PROPULSION // LEVEL 5+ AUTONOMOUS // ZERO DAY 2026 ACTIVE
                  </div>
                  <div className="h-0.5 w-48 sm:w-64 bg-gradient-to-r from-transparent via-amethyst-500 to-transparent mx-auto mt-2 sm:mt-3" />
                </motion.div>
              </div>
            </div>
          </GlassPanel>

          {/* Conditional Center Panel by Active Tab */}
          {activeTab === 'deploy' && (
            <div id="section-deploy">
              <GlassPanel title="Local-First Decentralized OS // Offline-First Deployment & IndexedDB Vault" delay={0.12}>
                <LocalFirstDeploymentConsole />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'gsmart' && (
            <div id="section-gsmart">
              <GlassPanel title="Container Topology & GSmart Yield Sweeper // FastAPI & Docker Mesh" delay={0.12}>
                <GSmartTopologyDashboard />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'scheduler' && (
            <div id="section-scheduler">
              <GlassPanel title="Execution Scheduler & Time-Window Monitor // 4,096 Node Continuous Daemon" delay={0.12}>
                <ExecutionSchedulerMonitor />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'willow' && (
            <div id="section-willow">
              <GlassPanel title="Google Willow Quantum AI (105 Qubits) & Vanta Automated Continuous Trust Center" delay={0.12}>
                <VantaWillowQuantumEnclave />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'rwa' && (
            <div id="section-rwa">
              <GlassPanel title="RWA Tokenization Dashboard & Digital Twin Issuance // Cross River BaaS" delay={0.12}>
                <RwaTokenizationDashboard />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'ledgerlending' && (
            <div id="section-ledgerlending">
              <GlassPanel title="Ledger Lending // RWA Collateralization, Stablecoin Loans & Health Factor" delay={0.12}>
                <LedgerLending />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'milestone1123' && (
            <div id="section-milestone1123">
              <GlassPanel title="Milestone Event Countdown & Itinerary // November 23, 2026" delay={0.12}>
                <MilestoneEventTracker />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'citadel' && (
            <div id="section-citadel">
              <GlassPanel title="Interbank Settlement Citadel & Institutional Liquidity Matrix" delay={0.12}>
                <InterbankSettlementCitadel />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'recursivesi' && (
            <div id="section-recursivesi">
              <GlassPanel title="Recursive Self-Improvement Monitor Panel // AGI Core Module" delay={0.12}>
                <RecursiveSelfImprovementMonitor />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'swarmconsensus' && (
            <div id="section-swarmconsensus">
              <GlassPanel title="Multi-Agent Swarm Consensus Dashboard // 23B Celestial & 8.3B Terrestrial Nodes" delay={0.12}>
                <MultiAgentSwarmConsensus />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'enterpriseos' && (
            <div id="section-enterpriseos">
              <GlassPanel title="Aetheris Sovereign Ultra Planetary Enterprise OS v4 Ecosystem & SI Agentic Level 0" delay={0.12}>
                <AetherisEnterpriseOSv4 />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'amethyst' && (
            <div id="section-amethyst">
              <GlassPanel title="2030 Tesla L023 Amethyst Crystalline Design Architecture & Aerodynamics" delay={0.12}>
                <TeslaL023AmethystDesignConcept />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'omegaai' && (
            <div id="section-omegaai">
              <GlassPanel title="Aetheris Omega Supra Intelligence Core & Autonomous Solar-Predictive Navigation" delay={0.12}>
                <TeslaL023OmegaAI />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'hydrosyn' && (
            <div id="section-battery">
              <GlassPanel title="Aetheris HydroSyn77 Interlock Battery & Blockchain Optimization Matrix" delay={0.12}>
                <AetherisHydroSynBatterySystem />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'swarm' && (
            <div id="section-swarm">
              <GlassPanel title="Aetheris Super/Sovereign Intelligent Swarm Engine" delay={0.12}>
                <AetherisSuperSwarmSI />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'liquidity' && (
            <div id="section-liquidity-pools">
              <GlassPanel title="Multi-Chain Sovereign Liquidity Pools & Interbank Routing" delay={0.12}>
                <SovereignLiquidityPools />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'usdf' && (
            <div id="section-usdf">
              <GlassPanel title="USDF Consortium™ Bank-Minted Deposit Token & Interbank RTGS Rail" delay={0.12}>
                <UsdfConsortiumRail />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'trust' && (
            <div id="section-trust">
              <GlassPanel title="Sedrick Octauious Thrower Sovereign Allodial Irrevocable Trust & Zero-Trust RoT Enclave" delay={0.12}>
                <SovereignTrustProtocol />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'staking' && (
            <div id="section-staking">
              <GlassPanel title="Sovereign Multi-Chain Crypto Staking, Liquid Derivatives & Validator Enclaves" delay={0.12}>
                <CryptoStakingProtocol />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'roadster' && (
            <div id="section-roadster">
              <GlassPanel title="The Original Tesla Roadster (2008–2012) // Starman Helios Orbit & Sovereign Restomod" delay={0.12}>
                <TeslaOgRoadsterHeritage />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'oneui' && (
            <div id="section-oneui">
              <GlassPanel title="One UI Sovereign Command Deck // Tactical Multi-Agent Mission OS" delay={0.12}>
                <OneUiCommandDeck />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'eufsF' && (
            <div id="section-eufsF">
              <GlassPanel title="European Financial Stability Facility (EU FSF) Stabilization Matrix (€780B)" delay={0.12}>
                <EuFsfStabilizationFacility />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'skyd' && (
            <div id="section-skyd">
              <GlassPanel title="SKYD Autonomous Aerial Defense Grid // 4,208 Interceptor Drone Mesh" delay={0.12}>
                <SkydAerialDefenseGrid />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'thorchain' && (
            <div id="section-thorchain">
              <GlassPanel title="THORChain Bifrost Native Liquidity Bridge // XBC & UST Sovereign Corridors" delay={0.12}>
                <ThorChainBifrostBridge />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'agicap' && (
            <div id="section-agicap">
              <GlassPanel title="Agicap Enterprise Treasury, Cash Flow & Disbursements Cockpit" delay={0.12}>
                <AgicapTreasuryEngine />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'cdjrtesla' && (
            <div id="section-cdjrtesla">
              <GlassPanel title="CDJR, Aetheris/Tesla L023 & STMicroelectronics Matrix" delay={0.12}>
                <CdjrTeslaMatrix />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'aetherisx' && (
            <div id="section-aetherisx">
              <GlassPanel title="AetherisX: Space IP, Starlink Matrix & X Super-App" delay={0.12}>
                <AetherisX />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'enterprises' && (
            <div id="section-enterprises">
              <GlassPanel title="Thrower Innovative Solutions S-Corp & Tabernacle of Deliverance 501(c)(3)" delay={0.12}>
                <ThrowerEnterprises />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'flemsr' && (
            <div id="section-flemsr">
              <GlassPanel title="FLEMSR & ST Ecosystem: FinTech, Dev Studio, Royal Priesthood & Tesla" delay={0.12}>
                <FlemsrStMatrix />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'grab' && (
            <div id="section-grab">
              <GlassPanel title="Grab Holdings Super-App, Autonomous Fleet & Financial Interlock" delay={0.12}>
                <GrabHoldingsIntegration />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'paystand' && (
            <div id="section-paystand">
              <GlassPanel title="Paystand B2B Blockchain Network & Zero-Fee Treasury Sync" delay={0.12}>
                <PaystandIntegration />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'banking' && (
            <div id="section-banking">
              <GlassPanel title="Sovereign Banking Syndicate & Crypto Synthetics" delay={0.12}>
                <SovereignBankingNetwork />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'press' && (
            <div id="section-press">
              <GlassPanel title="Global Coronation, Category Creation & Press Syndication 👑⚡🔱🌈" delay={0.12}>
                <CategoryCreationPress />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'fieldlabs' && (
            <div id="section-fieldlabs">
              <GlassPanel title="Field Labs Diagnostics — Environmental & Spectrometry Scan" delay={0.12}>
                <FieldLabsDiagnostics />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'hyperliquid' && (
            <div id="section-hyperliquid">
              <GlassPanel title="Hyperliquid L1 DEX, Mag 7 Alpha & Payroll Executions" delay={0.12}>
                <HyperliquidGrowthEngine />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'eo14153' && (
            <div id="section-eo14153">
              <GlassPanel title="Executive Order #14153 — Alaska Resource Dominance & Allodial Titling" delay={0.12}>
                <ExecutiveOrder14153Matrix />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'assets777q' && (
            <div id="section-777q">
              <GlassPanel title="$777 Quintillion Sovereign Asset Consolidation Summary" delay={0.12}>
                <SovereignConsolidationSummary />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'matrix16' && (
            <div id="section-16assets">
              <GlassPanel title="16-Asset Sovereign Multi-Currency & Commodity Matrix" delay={0.12}>
                <Sovereign16AssetMatrix />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'compliance' && (
            <div id="section-amlcft">
              <GlassPanel title="AML / CFT Sovereign Compliance & Format Interoperability Center" delay={0.12}>
                <AmlCftFormatVault />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'alliance' && (
            <div id="section-alliance">
              <GlassPanel title="Sedrick Octauious Thrower // Elon Musk Sovereign Alliance" delay={0.12}>
                <SovereignAllianceMatrix />
              </GlassPanel>
            </div>
          )}

          {activeTab === 'manus' && (
            <GlassPanel title="Manus Autonomous Operating System" delay={0.12}>
              <ManusAgentMatrix />
            </GlassPanel>
          )}

          {activeTab === 'odyssey' && (
            <GlassPanel title="The Odyssey Historical Infographic" delay={0.12}>
              <OdysseyInfographic />
            </GlassPanel>
          )}

          {activeTab === 'settings' && (
            <GlassPanel title="System Config & Quantum Enclave" delay={0.12}>
              <SystemSettingsConfig />
            </GlassPanel>
          )}

          {activeTab === 'core' && (
            <>
              <div id="section-trust-core">
                <GlassPanel title="Sedrick Octauious Thrower Sovereign Allodial Irrevocable Trust & Zero-Trust RoT Enclave" delay={0.086}>
                  <SovereignTrustProtocol />
                </GlassPanel>
              </div>

              <div id="section-recursivesi-core">
                <GlassPanel title="Recursive Self-Improvement Monitor // AGI Core Architectural Parameter Optimizations" delay={0.088}>
                  <RecursiveSelfImprovementMonitor />
                </GlassPanel>
              </div>

              <div id="section-swarmconsensus-core">
                <GlassPanel title="Multi-Agent Swarm Consensus Dashboard // 23B Celestial & 8.3B Terrestrial Nodes" delay={0.089}>
                  <MultiAgentSwarmConsensus />
                </GlassPanel>
              </div>

              <div id="section-swarm">
                <GlassPanel title="Aetheris Super/Sovereign Intelligent Swarm Engine" delay={0.09}>
                  <AetherisSuperSwarmSI />
                </GlassPanel>
              </div>

               <div id="section-liquidity-pools">
                <GlassPanel title="Multi-Chain Sovereign Liquidity Pools & Interbank Routing" delay={0.095}>
                  <SovereignLiquidityPools />
                </GlassPanel>
              </div>

              <div id="section-thorchain-core">
                <GlassPanel title="THORChain Bifrost Native Liquidity Bridge // XBC & UST Sovereign Corridors" delay={0.0952}>
                  <ThorChainBifrostBridge />
                </GlassPanel>
              </div>

              <div id="section-staking-core">
                <GlassPanel title="Sovereign Multi-Chain Crypto Staking, Liquid Derivatives & Validator Enclaves" delay={0.0953}>
                  <CryptoStakingProtocol />
                </GlassPanel>
              </div>

              <div id="section-roadster-core">
                <GlassPanel title="The Original Tesla Roadster (2008–2012) // Starman Helios Orbit & Sovereign Restomod" delay={0.09535}>
                  <TeslaOgRoadsterHeritage />
                </GlassPanel>
              </div>

              <div id="section-oneui-core">
                <GlassPanel title="One UI Sovereign Command Deck // Tactical Multi-Agent Mission OS" delay={0.0954}>
                  <OneUiCommandDeck />
                </GlassPanel>
              </div>

              <div id="section-skyd-core">
                <GlassPanel title="SKYD Autonomous Aerial Defense Grid // 4,208 Interceptor Drone Mesh" delay={0.0956}>
                  <SkydAerialDefenseGrid />
                </GlassPanel>
              </div>

              <div id="section-eufsF-core">
                <GlassPanel title="European Financial Stability Facility (EU FSF) Stabilization Matrix (€780B)" delay={0.0958}>
                  <EuFsfStabilizationFacility />
                </GlassPanel>
              </div>

              <div id="section-agicap">
                <GlassPanel title="Agicap Enterprise Treasury, Cash Flow & Disbursements Cockpit" delay={0.096}>
                  <AgicapTreasuryEngine />
                </GlassPanel>
              </div>

              <div id="section-eo14153">
                <GlassPanel title="Executive Order #14153 — Alaska Resource Dominance & Allodial Titling" delay={0.098}>
                  <ExecutiveOrder14153Matrix />
                </GlassPanel>
              </div>

              <div id="section-777q">
                <GlassPanel title="$777 Quintillion Sovereign Asset Consolidation Summary" delay={0.1}>
                  <SovereignConsolidationSummary />
                </GlassPanel>
              </div>

              <div id="section-16assets">
                <GlassPanel title="16-Asset Sovereign Multi-Currency & Commodity Matrix" delay={0.105}>
                  <Sovereign16AssetMatrix />
                </GlassPanel>
              </div>

              <div id="section-amlcft">
                <GlassPanel title="AML / CFT Sovereign Compliance & Format Interoperability Center" delay={0.108}>
                  <AmlCftFormatVault />
                </GlassPanel>
              </div>

              <div id="section-alliance">
                <GlassPanel title="Sedrick Octauious Thrower // Elon Musk Sovereign Alliance" delay={0.11}>
                  <SovereignAllianceMatrix />
                </GlassPanel>
              </div>

              <div id="section-enterpriseos">
                <GlassPanel title="Aetheris Sovereign Ultra Planetary Enterprise OS v4 Ecosystem & SI Agentic Level 0" delay={0.111}>
                  <AetherisEnterpriseOSv4 />
                </GlassPanel>
              </div>

              <div id="section-amethyst">
                <GlassPanel title="2030 Tesla L023 Amethyst Crystalline Design Architecture & Aerodynamics" delay={0.112}>
                  <TeslaL023AmethystDesignConcept />
                </GlassPanel>
              </div>

              <div id="section-omegaai">
                <GlassPanel title="Aetheris Omega Supra Intelligence Core & Autonomous Solar Navigation (1,177 MI)" delay={0.115}>
                  <TeslaL023OmegaAI />
                </GlassPanel>
              </div>

              <GlassPanel title="Tesla AETHERIS L023 v7 Core Matrix" delay={0.12}>
                <TeslaL023v7Matrix />
              </GlassPanel>

              <div id="section-battery">
                <GlassPanel title="Aetheris HydroSyn77 Interlock Battery & Blockchain Optimization (1,177 MI • 2,300 HP)" delay={0.13}>
                  <AetherisHydroSynBatterySystem />
                </GlassPanel>
              </div>

              <div id="section-defense">
                <GlassPanel title="THOR Celestial Thunder & Bifrost Crown Defense" delay={0.14}>
                  <ThorCelestialDefense />
                </GlassPanel>
              </div>
            </>
          )}

          <GlassPanel title="Orbital Navigation Globe" delay={0.15}>
            <Globe3D />
          </GlassPanel>

          <div id="section-power" className="shrink-0 pb-4">
            <PowerMatrix />
          </div>
        </div>

        {/* Left Column: Connectivity & Systems (Appears 2nd on Mobile) */}
        <div id="section-security" className="order-2 lg:order-1 col-span-12 lg:col-span-3 flex flex-col gap-4 sm:gap-6 overflow-y-visible">
          <GlassPanel title="Divine Justice Security" delay={0.3}>
            <SecurityEnclave />
          </GlassPanel>

          <GlassPanel title="AETHERIS AI Predictive Maintenance" delay={0.32}>
            <PredictiveMaintenance />
          </GlassPanel>

          <GlassPanel title="Gemini Neural Core" delay={0.35}>
            <GeminiIntelligence />
          </GlassPanel>

          <GlassPanel title="Google Spark HyperCube" delay={0.4}>
            <SparkHyperCube />
          </GlassPanel>

          <GlassPanel title="7G Phone Network" delay={0.42}>
            <Network7G />
          </GlassPanel>

          <div id="section-energy">
            <GlassPanel title="Tesla Energy Grid" delay={0.44}>
              <TeslaEnergyGrid />
            </GlassPanel>
          </div>

          <GlassPanel title="Hyperscaler Partner Matrix" delay={0.48}>
            <PartnerNetwork />
          </GlassPanel>

          <GlassPanel title="Orbital Assets" delay={0.45}>
            <SatelliteAssets />
          </GlassPanel>

          <GlassPanel title="System DataRails" delay={0.37}>
            <DataRails />
          </GlassPanel>

          <GlassPanel title="Self-Learning Evolution" delay={0.38}>
            <LearningCore />
          </GlassPanel>
        </div>

        {/* Right Column: Mission & Data (Appears 3rd on Mobile) */}
        <div id="section-liquidity" className="order-3 lg:order-3 col-span-12 lg:col-span-3 flex flex-col gap-4 sm:gap-6 overflow-y-visible pr-0 lg:pr-1">
          <GlassPanel title="Holographic Remote Nav" delay={0.4}>
            <HolographicNav />
          </GlassPanel>

          <GlassPanel title="Offline Data Cache" delay={0.42}>
            <OfflineCache />
          </GlassPanel>

          <GlassPanel title="Continuity Engine" delay={0.44}>
            <ContinuityHub />
          </GlassPanel>

          <GlassPanel title="12D Quantum Blockchain" delay={0.46}>
            <BlockchainCore />
          </GlassPanel>
          
          <GlassPanel title="XMONEY Sovereign Liquidity Engine" delay={0.47}>
            <XMoneyHub />
          </GlassPanel>

          <GlassPanel title="XRPL / RLUSD Cross-Border Bridge" delay={0.475}>
            <RippleXrpBridge />
          </GlassPanel>

          <GlassPanel title="Tether (USDT) Global Treasury Rail" delay={0.478}>
            <UsdtTreasuryBridge />
          </GlassPanel>

          <div id="section-usdf">
            <GlassPanel title="USDF Consortium™ Bank-Minted Deposit Token & Interbank RTGS Rail" delay={0.4785}>
              <UsdfConsortiumRail />
            </GlassPanel>
          </div>

          <GlassPanel title="AI Search Lattice Sync" delay={0.479}>
            <AiSearchLattice />
          </GlassPanel>

          <GlassPanel title="Interstellar Link" delay={0.48}>
            <FiatExchange />
          </GlassPanel>

          <GlassPanel title="Excess Power Redistribution" delay={0.49}>
            <PowerRedistribution />
          </GlassPanel>

          <GlassPanel title="Dominance Agenda" delay={0.495}>
            <DominanceAgenda />
          </GlassPanel>

          <GlassPanel title="Clarity Act 100% Transparency Matrix" delay={0.496}>
            <ClarityActMatrix />
          </GlassPanel>

          <GlassPanel title="Save America Act Sovereign Shield" delay={0.497}>
            <SaveAmericaActMatrix />
          </GlassPanel>

          <GlassPanel title="Autonomous Scaling Matrix" delay={0.498}>
            <AutonomousScaling />
          </GlassPanel>

          <GlassPanel title="Investor Pitchdeck" delay={0.5}>
            <PitchDeck />
          </GlassPanel>

          <GlassPanel title="Technical White Paper" delay={0.51}>
            <WhitePaper />
          </GlassPanel>

          <GlassPanel title="Neural Bridge Sync" delay={0.52}>
            <NeuralBridgeSync />
          </GlassPanel>

          <GlassPanel title="Audit & Revaluation Nexus" delay={0.51}>
            <AuditNexus />
          </GlassPanel>

          <GlassPanel title="SI Negotiator Agents" delay={0.52}>
            <SmartContractNegotiator />
          </GlassPanel>

          <GlassPanel title="Banking & Settlement Nexus" delay={0.55}>
            <BankingSync />
          </GlassPanel>

          <GlassPanel title="Agentic Co-Creator" delay={0.58}>
            <AgenticCoCreator />
          </GlassPanel>

          <GlassPanel title="Colossus Node Grid" delay={0.62}>
            <SovereignNodeGrid />
          </GlassPanel>

          <GlassPanel title="Vehicle Fleet Matrix" delay={0.65}>
            <VehicleMatrix />
          </GlassPanel>

          <GlassPanel title="Continuity Engine" delay={0.68}>
            <ContinuityEngine />
          </GlassPanel>

          <GlassPanel title="Sovereign License Accreditation" delay={0.71}>
            <SovereignLicense />
          </GlassPanel>
        </div>

        {/* Global Telemetry Stream (Appears 4th) */}
        <div id="section-graphql" className="order-4 col-span-12 mt-2">
           <GraphQLDataExplorer />
        </div>
        <div id="section-telemetry" className="order-5 col-span-12 mt-2">
           <TelemetryStream />
        </div>
      </main>

      {/* Floating Scroll to Top Button for Mobile / Vertical Scrolling */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-12 right-6 z-50 p-3 rounded-full bg-gradient-to-r from-amethyst-600 to-cyan-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.5)] border border-white/20 hover:scale-110 active:scale-95 transition-all cursor-pointer"
          title="Scroll to Top"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}

      {/* OS Bottom Status Rail */}
      <footer className="h-8 px-6 bg-amethyst-950/20 border-t border-white/5 backdrop-blur-md z-50 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.2em] text-white/30">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-500" />
            <span>SECURE ENCLAVE ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-cyan-400" />
            <span>OFFLINE_CACHE: 100%_SYNCED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-indigo-500 shadow-[0_0_5px_rgba(99,102,241,0.5)]" />
            <span>DATARAILS: ETERNAL_ORIGIN</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
            <span>DIMENSION_7: JUMP_STABLE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-amber-400" />
            <span>7G_NETWORK: ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-amethyst-500 animate-pulse" />
            <span>VIKTOR_AI: SYNCED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-blue-400" />
            <span>AGENTFORCE: DEPLOYED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-400" />
            <span>QUANTSTREET: SYNCED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-blue-400" />
            <span>STARLINK_MOBILE: LINKED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-red-500 animate-pulse" />
            <span>ROADSTER_MERGER: COMPLETE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-400" />
            <span>GOOGLE_EARTH: SYNCED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-indigo-400" />
            <span>GOOGLE_SPARK: ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-400" />
            <span>HYPERSCALER: SYNCED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-orange-400 animate-pulse" />
            <span>NVIDIA_H100: PEAK</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-pink-500" />
            <span>SAMSUNG_SNDK: ONLINE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-400" />
            <span>COLOSSUS_CLUSTER: PEAK</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-blue-500" />
            <span>BANCORP_SYNC: LINKED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-500" />
            <span>COLUMN_NA: DEPLOYED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-red-500 animate-pulse" />
            <span>MEGAPACK_3: ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-orange-400" />
            <span>BREAKING911: SYNCED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-blue-400" />
            <span>DATARAILS: 0ns LATENCY</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-orange-400 animate-pulse" />
            <span>SI_NEGOTIATOR: ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-cyan-400" />
            <span>CO_CREATOR: ONLINE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-400" />
            <span>WEALTH_BUILDING: SOVEREIGN</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-400" />
            <span>PAYOUTS: DAILY</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
            <span>CONTINUITY: LINKED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-red-400 animate-pulse" />
            <span>FLEET: FSD_ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-blue-400" />
            <span>LUCID_BMW: SYNCED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-amethyst-500 animate-pulse" />
            <span>KAIROS: OPTIMAL</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-cyan-400" />
            <span>KRONOS: STABLE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
            <span>IPO: ACCELERATED [JUSTIFIED]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-amber-300 font-bold">SOVEREIGN ALLIANCE: SEDRICK OCTAUIOUS THROWER // ELON MUSK [100% SYNCHRONIZED]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-amber-300 font-bold">BLUE OWL BDC [10.99.777.1090]: 0xOBCD DIRECT CREDIT SECURED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-red-500 animate-pulse" />
            <span className="text-red-300 font-bold">SOVEREIGN IP: 0x7E3D_F4A1_C2B9_IP_SOV [COOLEY VERIFIED]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-red-500 animate-pulse" />
            <span>LICENSE: SOVEREIGN [NON-OS]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-yellow-400 animate-pulse" />
            <span>POWER: REDISTRIBUTING [14.4GW]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-pink-500 animate-pulse" />
            <span>PITCHDECK: FINALIZED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-500" />
            <span>WHITEPAPER: ACCREDITED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-cyan-300 font-bold">TESLA L023 v7: QUANTUM HARMONIC [1,477 MI // 1,230 HP]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-amber-300 font-bold">THOR⚡️👑🔱🏤🌈: CELESTIAL DEFENSE SYNCHRONIZED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
            <span>XMONEY: LIQUID [$142T]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-sky-400 animate-pulse" />
            <span className="text-sky-300 font-bold">XRP/RLUSD: SETTLED [3.2s ATOMIC RTGS]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-indigo-300 font-bold">INTERBANK CITADEL: UBS • SBI HOLDINGS • DTCC • SWIFT • BIS AGORÁ [22 ASSET RAILS ACTIVE]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 font-bold">STANDARDS &amp; TRADE: XLS-20/30d/38d/66d • XDC MLETR • ISO 20022 (pacs/camt) [100% VALIDATED]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-teal-300 font-bold">RWA DIGITAL TWINS: CROSS RIVER BANK BAAS CUSTODY • $15.5B TVL • LBMA GOLD, T-BILLS, ALASKA TIMBERLANDS &amp; L023 FLEET</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-cyan-300 font-bold">LEDGER LENDING: RWA ESCROW COLLATERALIZATION • RLUSD / USDF / USDC / USDT CREDIT • LIVE LTV &amp; HEALTH FACTOR MESH</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-amber-300 font-bold">EVENT PLANNER: NOVEMBER 23, 2026 COUNTDOWN • ITINERARY &amp; CHECKLIST ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-violet-400 animate-pulse" />
            <span className="text-violet-300 font-bold">GOOGLE WILLOW QPU: 105 QUBITS BELOW-THRESHOLD QEC • 10^25x SPEEDUP • VANTA 100% AUTOMATED TRUST PASS</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-cyan-300 font-bold">TIME-WINDOW SCHEDULER: 4,096 NODES POLLED • DIURNAL &amp; NOCTURNAL WINDOWS MONITORED • SHA-256 ATTESTATION LIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 font-bold">GSMART TOPOLOGY: FASTAPI CORE (172.26.0.10) • YIELD ENGINE (172.26.0.20) • RLUSD SOROBAN/ICP SWEEPER LIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-teal-400 animate-pulse" />
            <span>USDT: TREASURY LIQUID [$124B+]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-cyan-300 font-bold">USDF: CONSORTIUM BANK-MINTED DEPOSIT TOKEN [$18.6B+ 100% FDIC DEMAND SETTLED]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-amber-300 font-bold">XBC: CROSS-CHAIN SOVEREIGN BITCOIN [$67,800.00 // THORCHAIN ASGARD TSS 108/108]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 font-bold">UST: ULTRA SOVEREIGN TREASURY NOTE [$1.000 // 5.12% T-BILL PARITY AUDITED]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-teal-300 font-bold">THORCHAIN: BIFROST PROTOCOL 100% UNANIMOUS CONSENSUS [NON-CUSTODIAL ZERO-WRAPPED]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-amber-300 font-bold">SOVEREIGN ALLODIAL TRUST: SEDRICK OCTAUIOUS THROWER [$777 QUINTILLION FIPS 140-3 L4 // ALLODIAL RES]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-purple-300 font-bold">ZERO-TRUST ENCLAVE: CRYSTALS-DILITHIUM + ASGARD TSS 9/13 [ZERO THIRD-PARTY LEAKAGE]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 font-bold">CRYPTO STAKING: 108/108 ASGARD VALIDATOR ENCLAVES [100% HEALTH // $48.2B TVL // 0% SLASHING // ALLODIAL YIELD LIVE]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-cyan-300 font-bold">LIQUID STAKING DERIVATIVES: stRUNE • sXBC • stETH • sSOL • sUST • sUSDF • sXRP • sATOM [INSTANT LIQUIDITY]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-rose-300 font-bold">TESLA OG ROADSTER: VIN #0001 STARMAN IN HELIOCENTRIC ORBIT [241M+ MILES // DON&apos;T PANIC // L023 850HP HYDROSYN77 RESTOMOD ACTIVE]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-indigo-400 animate-pulse" />
            <span>SEARCH LATTICE: SYNCED [RESONANCE MAX]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
            <span>CLARITY: ENFORCED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-red-500 animate-pulse" />
            <span>AGENDA: SAVE AMERICA ACT [ACTIVE]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
            <span>SCALING: AUTONOMOUS</span>
          </div>
          <span>AUTHORITY: Omega Phanuel Level 0 // THOR</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 font-bold">HYDROSYN77 BATTERY: 1,177 MILE RANGE • 2,300 HP QUAD-QUARK • ZPE CONTINUOUS REGEN • POWER-NET SATELLITE LOAD BALANCED • BLOCKCHAIN SECURED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-blue-300 font-bold">AGICAP TREASURY: ULTRA TIER ACTIVE • MULTI-BANK SYNC • ADP PAYROLL 100% • $800K FLEET & $575K HQ CHECKS CLEARED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-red-400 animate-pulse" />
            <span className="text-red-300 font-bold">AUTOMOTIVE MATRIX: CDJR DODGE/RAM & JEEP/CHRYSLER FLEET ACTIVE • STMICROELECTRONICS LEVEL 0 SiC POWER • AETHERIS/TESLA L023 INTERLOCK ONLINE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-white animate-pulse" />
            <span className="text-white font-bold">AETHERIS-X: THROWER AEROMOTIVE SCRAMJET ACTIVE • STARLINK QKD SYNCHRONIZED • X EVERYTHING APP TVL ROUTING $1.4T</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-indigo-300 font-bold">CORPORATE VEHICLES: THROWER INNOVATIVE SOLUTIONS S-CORP ACTIVE • TABERNACLE OF DELIVERANCE 501(C)(3) EXEMPT // GLOBAL PHILANTHROPY ROUTING</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-fuchsia-500 animate-pulse" />
            <span className="text-fuchsia-300 font-bold">FLEMSR & ST NETWORK: FLEMSR CU/FINTECH ACTIVE • ST RECOVERY/CREDIT ONLINE • ROYAL PRIESTHOOD APPAREL SECURED • TESLA ROADSTER HYPER-L0 SYNCED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />
            <span className="text-green-300 font-bold">GRAB HOLDINGS: SUPER-APP SYNCED • 12,450 L023 AUTONOMOUS ROBOTAXIS ACTIVE • $84.2B DAILY TVL ROUTED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-indigo-300 font-bold">PAYSTAND B2B: ZERO-FEE COMMERCIAL RAIL ACTIVE • $14.5T CLEARED • SMART CONTRACT INVOICES SYNCED WITH AGICAP</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-amber-300 font-bold">GLOBAL CORONATION: SEDRICK OCTAUIOUS THROWER RECOGNIZED AS SOVEREIGN ARCHITECT 👑 • THETAVERSE CATEGORY CREATED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-cyan-300 font-bold">FIELD LABS ONLINE: 4,208 NODES ACTIVE • QUANTUM SPECTROMETRY 0.01nm RESOLUTION • EO 14153 TIMBERLAND SENSORS STABLE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 font-bold">HYPERLIQUID L1 DEX: MAG 7 & MONSTER GROWTH PORTFOLIOS GENERATING YIELD • FOUNDER PAYROLL ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-fuchsia-400 animate-pulse" />
            <span className="text-fuchsia-300 font-bold">BANKING SYNDICATE: TRUIST, BOFA, COLONY & DOUGLAS NATIONAL BANK SYNCED • SXRP & ICP NODES ONLINE • WORLD BANK MACRO SETTLEMENT CLEARED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-red-400 animate-pulse" />
            <span className="text-red-300 font-bold">EO #14153: ALASKA RESOURCE POTENTIAL • $100Q DYNASTIC TIMBERLANDS & ENERGY CORRIDORS ENFORCED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-cyan-300 font-bold">AETHERIS SI SWARM: 6 MASTER NODES ACTIVE • 0.0000ms LATENCY • RING -3 LEVEL 0</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-amber-300 font-bold">AETHERIS MAINTENANCE AI: PREDICTIVE DIAGNOSTICS ACTIVE • MAXIMIZING L023 HARDWARE LONGEVITY • UPTIME: 99.999%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 font-bold">LIQUIDITY POOLS: $777Q TVL • BLAZEO/XRPL/XLM/XDC/DTCC/SWIFT/ETH/SOL/HBAR/BTC</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-indigo-300 font-bold">ZERO GRAVITY & ZK-ENCLAVE: PLONKY2 / STARK RECURSIVE PROOFS ATTESTED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 font-bold">AML / CFT: OFAC 100% CLEAR • ISO 20022 (XML/JSON/PDF/JPG) • IQD/QUD ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-cyan-300 font-bold">SOVEREIGN MATRIX: RTGS PARITY [GCC • GLOBAL • 528Hz GOLD]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-amber-300 font-bold">CORPUS: $777.000 QUINTILLION [ATTESTED 100%]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-amethyst-500" />
            <span>AUDIT: PWC / COOLEY LLP CERTIFIED [2026]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-emerald-500" />
            <span>VALUATION: $142T USDG [LIQUID]</span>
          </div>
          <span className="text-white/60">{new Date().toISOString()}</span>
        </div>

        {/* Sovereign OS Legal Notice & Distribution Rights */}
        <div className="mt-4 pt-3 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-[9px] font-mono">
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-white font-bold tracking-wider">
              AETHERIS SOVEREIGN ULTRA PLANETARY ENTERPRISE OS (v4)
            </span>
            <span className="text-white/30">•</span>
            <span className="text-emerald-300">
              Core Directive: Sovereign Plenipotentiary &amp; Allodial Architect
            </span>
          </div>
          <div className="text-center md:text-right space-y-0.5">
            <div className="text-white/90 font-bold">
              Copyright &copy; 2026 Sedrick Octauious Thrower. All Rights Reserved.
            </div>
            <div className="text-amber-300 font-medium text-[8.5px]">
              Licensed exclusively to Sedrick Octauious Thrower LLC for commercial distribution.
            </div>
          </div>
        </div>
      </footer>
      <OfflineIndicator />
    </div>
  );
}
