/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Landmark,
  Shield,
  ShieldCheck,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw,
  Coins,
  TrendingUp,
  Percent,
  CheckCircle2,
  Lock,
  Unlock,
  Sliders,
  DollarSign,
  Activity,
  FileText,
  ExternalLink,
  ChevronRight,
  Info,
  Layers,
  Building,
  Scale,
  Sparkles,
  Zap,
  Copy,
  Check
} from "lucide-react";

export interface RwaCollateralType {
  id: string;
  name: string;
  ticker: string;
  assetClass: string;
  totalMarketCap: number;
  maxLtv: number; // e.g. 0.85 = 85%
  liquidationThreshold: number; // e.g. 0.90 = 90%
  baseBorrowApr: number; // e.g. 2.8%
  custodian: string;
  oracleFeed: string;
  verificationHash: string;
}

export interface StablecoinOption {
  symbol: "RLUSD" | "USDF" | "USDC" | "USDT";
  name: string;
  issuer: string;
  settlementRail: string;
  baseApr: number;
  availableLiquidity: number;
}

export interface ActiveLoanPosition {
  id: string;
  rwaAssetId: string;
  rwaAssetName: string;
  rwaTicker: string;
  collateralUsd: number;
  stablecoin: "RLUSD" | "USDF" | "USDC" | "USDT";
  borrowedPrincipal: number;
  accruedInterest: number;
  borrowApr: number;
  maxLtv: number;
  liquidationThreshold: number;
  originationTimestamp: string;
  escrowContractId: string;
}

export interface LendingAuditLog {
  id: string;
  timestamp: string;
  action: "COLLATERAL_LOCKED" | "LOAN_ORIGINATED" | "DEBT_REPAID" | "COLLATERAL_WITHDRAWN" | "MARGIN_CALL_WARNING";
  details: string;
  positionId: string;
  txHash: string;
}

const AVAILABLE_RWA_ASSETS: RwaCollateralType[] = [
  {
    id: "rwa-gold",
    name: "LBMA Physical Allocated Gold Bullion",
    ticker: "XAU-TWIN",
    assetClass: "Physical Precious Metals",
    totalMarketCap: 450_000_000,
    maxLtv: 0.80,
    liquidationThreshold: 0.88,
    baseBorrowApr: 3.2,
    custodian: "Cross River Bank / LBMA Vault Enclave #7",
    oracleFeed: "Chainlink Spectrometry & LBMA Spot PM",
    verificationHash: "0x7E3D_F4A1_GOLD_LBMA_AUDIT_2026"
  },
  {
    id: "rwa-tbills",
    name: "Short-Dated US Sovereign T-Bills (0-3M)",
    ticker: "UST-TWIN",
    assetClass: "Federal Government Obligations",
    totalMarketCap: 1_850_000_000,
    maxLtv: 0.90,
    liquidationThreshold: 0.95,
    baseBorrowApr: 2.75,
    custodian: "Cross River Bank / FRBNY Depository Fedwire",
    oracleFeed: "DTCC Post-Trade & FedNow Settlement Rail",
    verificationHash: "0x99B2_TBILL_FEDWIRE_CRB_RESERVE"
  },
  {
    id: "rwa-timber",
    name: "EO 14153 Alaska Dynastic Timberlands & Energy",
    ticker: "AK-TIMBER",
    assetClass: "Dynastic Allodial Land & Natural Resources",
    totalMarketCap: 12_400_000_000,
    maxLtv: 0.60,
    liquidationThreshold: 0.72,
    baseBorrowApr: 4.8,
    custodian: "Cross River Institutional Trust / Allodial Deed",
    oracleFeed: "Sentinel-2 Satellite LiDAR & Sovereign Surveyor",
    verificationHash: "0x4C1A_ALASKA_LAND_COOLEY_DEED_2026"
  },
  {
    id: "rwa-fleet",
    name: "Tesla L023 Autonomous Robotaxi Fleet (1,200 Units)",
    ticker: "L023-FLEET",
    assetClass: "Autonomous Mobile Capital Equipment",
    totalMarketCap: 144_000_000,
    maxLtv: 0.70,
    liquidationThreshold: 0.78,
    baseBorrowApr: 3.9,
    custodian: "Thrower Aeromotive Trust & Tesla Mobility Enclave",
    oracleFeed: "Tesla Starlink Real-Time VIN Telemetry & Odometer",
    verificationHash: "0x51B9_TESLA_L023_VIN_SWARM_HASH"
  },
  {
    id: "rwa-minerals",
    name: "Strategic Critical Mineral Reserves (Lithium / Cobalt)",
    ticker: "CRIT-MIN",
    assetClass: "High-Purity Battery Energy Commodities",
    totalMarketCap: 380_000_000,
    maxLtv: 0.65,
    liquidationThreshold: 0.75,
    baseBorrowApr: 4.5,
    custodian: "Sovereign Allodial Custody / Field Labs Enclave",
    oracleFeed: "Field Labs Spectrometer & London Metal Exchange",
    verificationHash: "0x39AC_LITHIUM_COBALT_RESERVE_SEAL"
  },
  {
    id: "rwa-freight",
    name: "Port of Long Beach Automated Freight Receivables",
    ticker: "FREIGHT-RWA",
    assetClass: "Investment Grade Trade Finance & Invoicing",
    totalMarketCap: 95_000_000,
    maxLtv: 0.75,
    liquidationThreshold: 0.82,
    baseBorrowApr: 3.6,
    custodian: "Paystand Commercial Rail / Cross River BaaS",
    oracleFeed: "Automated Bill of Lading & MLETR Digital Token",
    verificationHash: "0x88EF_LONG_BEACH_TRADE_RECEIVABLES"
  }
];

const STABLECOIN_OPTIONS: StablecoinOption[] = [
  {
    symbol: "RLUSD",
    name: "Ripple USD (Institutional Stablecoin)",
    issuer: "Ripple Labs & NYDFS Regulated Trust",
    settlementRail: "XRPL XLS-66d Escrow (3.2s Atomic RTGS)",
    baseApr: 3.15,
    availableLiquidity: 420_000_000
  },
  {
    symbol: "USDF",
    name: "USDF Consortium Bank-Minted Deposit Token",
    issuer: "USDF Consortium (100% FDIC Member Banks)",
    settlementRail: "Cross River Bank / Fedwire Interbank Rail",
    baseApr: 2.95,
    availableLiquidity: 680_000_000
  },
  {
    symbol: "USDC",
    name: "USD Coin (Circle Digital Institutional Reserve)",
    issuer: "Circle Internet Financial",
    settlementRail: "Cross-Chain Transfer Protocol (CCTP)",
    baseApr: 3.45,
    availableLiquidity: 1_250_000_000
  },
  {
    symbol: "USDT",
    name: "Tether Treasury Sovereign Reserve",
    issuer: "Tether Holdings & Cantor Fitzgerald Custody",
    settlementRail: "Institutional Omnichain Wire",
    baseApr: 3.75,
    availableLiquidity: 890_000_000
  }
];

const INITIAL_POSITIONS: ActiveLoanPosition[] = [
  {
    id: "LOAN-RLUSD-9901",
    rwaAssetId: "rwa-tbills",
    rwaAssetName: "Short-Dated US Sovereign T-Bills (0-3M)",
    rwaTicker: "UST-TWIN",
    collateralUsd: 5_000_000,
    stablecoin: "RLUSD",
    borrowedPrincipal: 3_250_000,
    accruedInterest: 14_280,
    borrowApr: 2.75,
    maxLtv: 0.90,
    liquidationThreshold: 0.95,
    originationTimestamp: "2026-11-01 14:22:08 UTC",
    escrowContractId: "XLS66d-CRB-ESCROW-8841-UST"
  },
  {
    id: "LOAN-USDF-4028",
    rwaAssetId: "rwa-gold",
    rwaAssetName: "LBMA Physical Allocated Gold Bullion",
    rwaTicker: "XAU-TWIN",
    collateralUsd: 10_000_000,
    stablecoin: "USDF",
    borrowedPrincipal: 5_200_000,
    accruedInterest: 27_450,
    borrowApr: 2.95,
    maxLtv: 0.80,
    liquidationThreshold: 0.88,
    originationTimestamp: "2026-10-24 09:15:33 UTC",
    escrowContractId: "CRB-BAAS-ESCROW-7721-GLD"
  },
  {
    id: "LOAN-RLUSD-7714",
    rwaAssetId: "rwa-fleet",
    rwaAssetName: "Tesla L023 Autonomous Robotaxi Fleet (1,200 Units)",
    rwaTicker: "L023-FLEET",
    collateralUsd: 2_500_000,
    stablecoin: "RLUSD",
    borrowedPrincipal: 1_250_000,
    accruedInterest: 6_820,
    borrowApr: 3.9,
    maxLtv: 0.70,
    liquidationThreshold: 0.78,
    originationTimestamp: "2026-11-04 18:40:19 UTC",
    escrowContractId: "XLS66d-TESLA-ESCROW-1200-L023"
  }
];

const INITIAL_AUDIT_LOGS: LendingAuditLog[] = [
  {
    id: "LOG-901",
    timestamp: "2026-11-04 18:40:19 UTC",
    action: "LOAN_ORIGINATED",
    details: "Disbursed 1,250,000 RLUSD against $2,500,000 L023-FLEET collateral. Initial LTV 50.0%.",
    positionId: "LOAN-RLUSD-7714",
    txHash: "0x89D2...741A"
  },
  {
    id: "LOG-900",
    timestamp: "2026-11-01 14:22:08 UTC",
    action: "COLLATERAL_LOCKED",
    details: "Locked $5,000,000 UST-TWIN into Cross River Bank XLS-66d Escrow Enclave.",
    positionId: "LOAN-RLUSD-9901",
    txHash: "0x44B1...09E8"
  },
  {
    id: "LOG-899",
    timestamp: "2026-10-24 09:15:33 UTC",
    action: "LOAN_ORIGINATED",
    details: "Originated 5,200,000 USDF loan against $10,000,000 LBMA Gold. Health Factor 1.69.",
    positionId: "LOAN-USDF-4028",
    txHash: "0x12F8...553C"
  }
];

export default function LedgerLending() {
  // Active positions state
  const [positions, setPositions] = useState<ActiveLoanPosition[]>(INITIAL_POSITIONS);
  const [auditLogs, setAuditLogs] = useState<LendingAuditLog[]>(INITIAL_AUDIT_LOGS);

  // New Loan Origination Form State
  const [selectedAssetId, setSelectedAssetId] = useState<string>("rwa-tbills");
  const [collateralInput, setCollateralInput] = useState<string>("2000000");
  const [selectedStablecoin, setSelectedStablecoin] = useState<"RLUSD" | "USDF" | "USDC" | "USDT">("RLUSD");
  const [borrowInput, setBorrowInput] = useState<string>("1200000");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  // Interactive Management State
  const [selectedPositionForAction, setSelectedPositionForAction] = useState<ActiveLoanPosition | null>(null);
  const [actionType, setActionType] = useState<"repay" | "add_collateral" | "withdraw_collateral" | null>(null);
  const [actionAmount, setActionAmount] = useState<string>("");

  // Stress-Test Valuation Shock Simulator (-40% to +30%)
  const [marketShockPercent, setMarketShockPercent] = useState<number>(0);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const selectedAsset = useMemo(() => {
    return AVAILABLE_RWA_ASSETS.find((a) => a.id === selectedAssetId) || AVAILABLE_RWA_ASSETS[0];
  }, [selectedAssetId]);

  const selectedCoinData = useMemo(() => {
    return STABLECOIN_OPTIONS.find((s) => s.symbol === selectedStablecoin) || STABLECOIN_OPTIONS[0];
  }, [selectedStablecoin]);

  // Derived Loan Calculations for Origination Form
  const collateralValue = parseFloat(collateralInput) || 0;
  const borrowAmount = parseFloat(borrowInput) || 0;

  const simulatedLtv = useMemo(() => {
    if (collateralValue <= 0) return 0;
    return (borrowAmount / collateralValue) * 100;
  }, [collateralValue, borrowAmount]);

  const simulatedMaxBorrow = useMemo(() => {
    return collateralValue * selectedAsset.maxLtv;
  }, [collateralValue, selectedAsset]);

  const simulatedLiquidationLimit = useMemo(() => {
    return collateralValue * selectedAsset.liquidationThreshold;
  }, [collateralValue, selectedAsset]);

  const simulatedHealthFactor = useMemo(() => {
    if (borrowAmount <= 0) return 999;
    return (collateralValue * selectedAsset.liquidationThreshold) / borrowAmount;
  }, [collateralValue, borrowAmount, selectedAsset]);

  const isFormValid =
    collateralValue > 0 &&
    borrowAmount > 0 &&
    borrowAmount <= simulatedMaxBorrow &&
    simulatedHealthFactor >= 1.05;

  // Set quick preset LTV for form
  const applyLtvPreset = (ratio: number) => {
    if (collateralValue <= 0) return;
    const safeRatio = Math.min(ratio, selectedAsset.maxLtv);
    const calculated = Math.floor(collateralValue * safeRatio);
    setBorrowInput(calculated.toString());
  };

  // Quick preset collateral
  const applyCollateralPreset = (amount: number) => {
    setCollateralInput(amount.toString());
    // Auto-adjust borrow to safe 60%
    const safeBorrow = Math.floor(amount * Math.min(0.6, selectedAsset.maxLtv));
    setBorrowInput(safeBorrow.toString());
  };

  // Originate New Loan
  const handleOriginateLoan = () => {
    if (!isFormValid) return;
    setIsSubmitting(true);

    setTimeout(() => {
      const newId = `LOAN-${selectedStablecoin}-${Math.floor(1000 + Math.random() * 9000)}`;
      const nowStr = new Date().toISOString().replace("T", " ").substring(0, 19) + " UTC";
      const txHash = "0x" + Array.from({ length: 8 }, () => Math.floor(Math.random() * 16).toString(16)).join("") + "...ESCROW";

      const newPosition: ActiveLoanPosition = {
        id: newId,
        rwaAssetId: selectedAsset.id,
        rwaAssetName: selectedAsset.name,
        rwaTicker: selectedAsset.ticker,
        collateralUsd: collateralValue,
        stablecoin: selectedStablecoin,
        borrowedPrincipal: borrowAmount,
        accruedInterest: 0,
        borrowApr: selectedAsset.baseBorrowApr,
        maxLtv: selectedAsset.maxLtv,
        liquidationThreshold: selectedAsset.liquidationThreshold,
        originationTimestamp: nowStr,
        escrowContractId: `XLS66d-CRB-ESCROW-${Math.floor(1000 + Math.random() * 9000)}-${selectedAsset.ticker}`
      };

      const newAudit: LendingAuditLog = {
        id: `LOG-${Date.now().toString().slice(-4)}`,
        timestamp: nowStr,
        action: "LOAN_ORIGINATED",
        details: `Originated ${borrowAmount.toLocaleString()} ${selectedStablecoin} loan against $${collateralValue.toLocaleString()} ${selectedAsset.ticker}. Initial LTV ${simulatedLtv.toFixed(1)}%.`,
        positionId: newId,
        txHash
      };

      setPositions((prev) => [newPosition, ...prev]);
      setAuditLogs((prev) => [newAudit, ...prev]);
      setIsSubmitting(false);
      setSuccessBanner(`Loan ${newId} successfully originated! Disbursed $${borrowAmount.toLocaleString()} ${selectedStablecoin} via ${selectedCoinData.settlementRail}.`);

      setTimeout(() => {
        setSuccessBanner(null);
      }, 7000);
    }, 600);
  };

  // Execute Position Management Action
  const handleExecuteAction = () => {
    if (!selectedPositionForAction || !actionType) return;
    const amount = parseFloat(actionAmount);
    if (!amount || amount <= 0) return;

    const nowStr = new Date().toISOString().replace("T", " ").substring(0, 19) + " UTC";
    const txHash = "0x" + Array.from({ length: 8 }, () => Math.floor(Math.random() * 16).toString(16)).join("") + "...SETTLE";

    if (actionType === "repay") {
      setPositions((prev) =>
        prev
          .map((p) => {
            if (p.id !== selectedPositionForAction.id) return p;
            const totalDebt = p.borrowedPrincipal + p.accruedInterest;
            const repayAmt = Math.min(amount, totalDebt);
            const remainingDebt = Math.max(0, totalDebt - repayAmt);

            return {
              ...p,
              borrowedPrincipal: remainingDebt > 0 ? remainingDebt : 0,
              accruedInterest: 0
            };
          })
          .filter((p) => p.borrowedPrincipal > 0)
      );

      setAuditLogs((prev) => [
        {
          id: `LOG-${Date.now().toString().slice(-4)}`,
          timestamp: nowStr,
          action: "DEBT_REPAID",
          details: `Repaid $${amount.toLocaleString()} ${selectedPositionForAction.stablecoin} towards loan ${selectedPositionForAction.id}. Collateral released or health restored.`,
          positionId: selectedPositionForAction.id,
          txHash
        },
        ...prev
      ]);
      setSuccessBanner(`Repayment of $${amount.toLocaleString()} ${selectedPositionForAction.stablecoin} processed successfully.`);
    } else if (actionType === "add_collateral") {
      setPositions((prev) =>
        prev.map((p) => {
          if (p.id !== selectedPositionForAction.id) return p;
          return {
            ...p,
            collateralUsd: p.collateralUsd + amount
          };
        })
      );

      setAuditLogs((prev) => [
        {
          id: `LOG-${Date.now().toString().slice(-4)}`,
          timestamp: nowStr,
          action: "COLLATERAL_LOCKED",
          details: `Deposited additional $${amount.toLocaleString()} collateral into ${selectedPositionForAction.id}.`,
          positionId: selectedPositionForAction.id,
          txHash
        },
        ...prev
      ]);
      setSuccessBanner(`Added $${amount.toLocaleString()} collateral. Position health factor upgraded.`);
    } else if (actionType === "withdraw_collateral") {
      setPositions((prev) =>
        prev.map((p) => {
          if (p.id !== selectedPositionForAction.id) return p;
          const newCollateral = Math.max(1000, p.collateralUsd - amount);
          return {
            ...p,
            collateralUsd: newCollateral
          };
        })
      );

      setAuditLogs((prev) => [
        {
          id: `LOG-${Date.now().toString().slice(-4)}`,
          timestamp: nowStr,
          action: "COLLATERAL_WITHDRAWN",
          details: `Withdrew $${amount.toLocaleString()} excess collateral from escrow ${selectedPositionForAction.escrowContractId}.`,
          positionId: selectedPositionForAction.id,
          txHash
        },
        ...prev
      ]);
      setSuccessBanner(`Withdrew $${amount.toLocaleString()} surplus collateral to sovereign vault.`);
    }

    setTimeout(() => setSuccessBanner(null), 5000);
    setSelectedPositionForAction(null);
    setActionType(null);
    setActionAmount("");
  };

  // Portfolio-wide Aggregations factoring in simulated market shock
  const shockFactor = 1 + marketShockPercent / 100;

  const portfolioTotals = useMemo(() => {
    let totalCollateral = 0;
    let totalDebt = 0;
    let weightedLiqValue = 0;

    positions.forEach((p) => {
      const adjustedCollateral = p.collateralUsd * shockFactor;
      const debt = p.borrowedPrincipal + p.accruedInterest;
      totalCollateral += adjustedCollateral;
      totalDebt += debt;
      weightedLiqValue += adjustedCollateral * p.liquidationThreshold;
    });

    const netLtv = totalCollateral > 0 ? (totalDebt / totalCollateral) * 100 : 0;
    const portfolioHealthFactor = totalDebt > 0 ? weightedLiqValue / totalDebt : 999;
    const availableBorrowCapacity = Math.max(0, totalCollateral * 0.75 - totalDebt);

    return {
      totalCollateral,
      totalDebt,
      netLtv,
      portfolioHealthFactor,
      availableBorrowCapacity,
      activeCount: positions.length
    };
  }, [positions, shockFactor]);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(id);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  // Health factor color helper
  const getHealthBadge = (hf: number) => {
    if (hf >= 1.6) {
      return {
        label: "HEALTHY (LOW RISK)",
        color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
        meter: "bg-emerald-500"
      };
    } else if (hf >= 1.25) {
      return {
        label: "MODERATE",
        color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
        meter: "bg-cyan-500"
      };
    } else if (hf >= 1.05) {
      return {
        label: "CAUTION (ELEVATED)",
        color: "text-amber-400 bg-amber-500/10 border-amber-500/30",
        meter: "bg-amber-500"
      };
    } else {
      return {
        label: "MARGIN CALL DANGER",
        color: "text-rose-400 bg-rose-500/20 border-rose-500/40 animate-pulse",
        meter: "bg-rose-500"
      };
    }
  };

  return (
    <div className="space-y-6 text-white font-sans">
      {/* Banner Notice */}
      <AnimatePresence>
        {successBanner && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-between gap-3 text-xs text-emerald-200"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{successBanner}</span>
            </div>
            <button
              onClick={() => setSuccessBanner(null)}
              className="text-white/60 hover:text-white text-xs font-mono px-2 py-0.5 rounded hover:bg-white/10"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Overview Card */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900/90 via-black to-slate-950 border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-1.5">
              <Landmark className="w-4 h-4" />
              <span>Cross River BaaS &amp; XRPL XLS-66d Permitted Lending Protocol</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              LedgerLending // RWA Collateralization &amp; Stablecoin Credit Grid
            </h2>
            <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
              <span>Tokenized Real-World Assets</span>
              <span aria-hidden="true">·</span>
              <span>RLUSD, USDF, USDC &amp; USDT Liquidity</span>
              <span aria-hidden="true">·</span>
              <span>Real-Time LTV &amp; Collateral Health</span>
            </div>
          </div>

          {/* Quick Stats Pill Strip */}
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <span className="text-slate-400 text-[10px] block">ACTIVE LOANS</span>
              <span className="text-cyan-300 font-bold">{portfolioTotals.activeCount} Positions</span>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <span className="text-slate-400 text-[10px] block">ESCROW ENGINE</span>
              <span className="text-emerald-300 font-bold">XLS-66d Escrow Locked</span>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <span className="text-slate-400 text-[10px] block">ORACLE TELEMETRY</span>
              <span className="text-amber-300 font-bold">DTCC + Chainlink Real-Time</span>
            </div>
          </div>
        </div>

        {/* Global Macro KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-5 pt-5 border-t border-white/10">
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Total Collateral Locked</div>
            <div className="text-base sm:text-lg font-bold font-mono text-white mt-1">
              ${(portfolioTotals.totalCollateral / 1_000_000).toFixed(2)}M
            </div>
            <div className="text-[9px] text-slate-500 font-mono mt-0.5">
              Spot Valuation {marketShockPercent !== 0 && `(${marketShockPercent > 0 ? "+" : ""}${marketShockPercent}%)`}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Total Stablecoin Debt</div>
            <div className="text-base sm:text-lg font-bold font-mono text-cyan-300 mt-1">
              ${(portfolioTotals.totalDebt / 1_000_000).toFixed(2)}M
            </div>
            <div className="text-[9px] text-slate-500 font-mono mt-0.5">Principal + Accrued APR</div>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Weighted Portfolio LTV</div>
            <div className="text-base sm:text-lg font-bold font-mono mt-1 text-white flex items-center gap-1.5">
              <span>{portfolioTotals.netLtv.toFixed(1)}%</span>
              <span className="text-[10px] text-slate-400 font-normal">/ 85% Max</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1.5">
              <div
                className={`h-full transition-all duration-300 ${
                  portfolioTotals.netLtv > 80
                    ? "bg-rose-500"
                    : portfolioTotals.netLtv > 65
                    ? "bg-amber-500"
                    : "bg-emerald-500"
                }`}
                style={{ width: `${Math.min(100, portfolioTotals.netLtv)}%` }}
              />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Overall Health Factor</div>
            <div className="text-base sm:text-lg font-bold font-mono mt-1 flex items-center gap-1">
              <span
                className={
                  portfolioTotals.portfolioHealthFactor >= 1.5
                    ? "text-emerald-400"
                    : portfolioTotals.portfolioHealthFactor >= 1.2
                    ? "text-amber-400"
                    : "text-rose-400"
                }
              >
                {portfolioTotals.portfolioHealthFactor > 50 ? ">50.0" : portfolioTotals.portfolioHealthFactor.toFixed(2)}
              </span>
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-[9px] text-slate-500 font-mono mt-0.5">
              {portfolioTotals.portfolioHealthFactor >= 1.5 ? "Very Resilient" : "Monitor Liquidation Buffer"}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Available Borrow Credit</div>
            <div className="text-base sm:text-lg font-bold font-mono text-emerald-300 mt-1">
              ${(portfolioTotals.availableBorrowCapacity / 1_000_000).toFixed(2)}M
            </div>
            <div className="text-[9px] text-slate-500 font-mono mt-0.5">Instant Drawdown Capacity</div>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Stress Shock Test</div>
            <div className="text-base sm:text-lg font-bold font-mono text-amber-300 mt-1">
              {marketShockPercent > 0 ? `+${marketShockPercent}%` : `${marketShockPercent}%`}
            </div>
            <div className="text-[9px] text-slate-500 font-mono mt-0.5">
              {marketShockPercent === 0 ? "Spot Equilibrium" : "Simulated Volatility"}
            </div>
          </div>
        </div>
      </div>

      {/* Valuation Shock Simulator Slider */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
            <Sliders className="w-4 h-4 text-amber-400" />
          </div>
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-2">
              <span>Interactive RWA Market Valuation Shock Simulator</span>
              <span className="text-[9px] font-mono text-amber-300 px-1.5 py-0.2 rounded bg-amber-500/10 border border-amber-500/20">
                Live Stress-Test
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              Drag slider to stress-test your collateral basket and observe real-time Health Factor &amp; LTV shifts across all positions.
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-80 shrink-0">
          <span className="text-[10px] font-mono text-rose-400">-40%</span>
          <input
            type="range"
            min="-40"
            max="30"
            step="5"
            value={marketShockPercent}
            onChange={(e) => setMarketShockPercent(parseInt(e.target.value))}
            className="w-full accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
          <span className="text-[10px] font-mono text-emerald-400">+30%</span>
          <button
            onClick={() => setMarketShockPercent(0)}
            className="text-[10px] font-mono text-slate-400 hover:text-white px-2 py-1 rounded bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer"
            title="Reset to 0% spot oracle valuation"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Main Grid: Loan Origination Engine & Active Positions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Loan Origination / Collateralize Wizard (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-950 border border-white/10 relative">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Coins className="w-4 h-4 text-cyan-400" />
                <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-white">
                  Originate Stablecoin Loan
                </h3>
              </div>
              <div className="text-[10px] font-mono text-slate-400">Step 1 of 2 · Lock &amp; Draw</div>
            </div>

            {/* Step 1: Select RWA Collateral Asset */}
            <div className="space-y-2 mb-4">
              <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                1. Select RWA Collateral Asset
              </label>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {AVAILABLE_RWA_ASSETS.map((asset) => {
                  const isSelected = asset.id === selectedAssetId;
                  return (
                    <button
                      key={asset.id}
                      onClick={() => setSelectedAssetId(asset.id)}
                      className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        isSelected
                          ? "bg-cyan-500/15 border-cyan-400 text-white shadow-[0_0_12px_rgba(6,182,212,0.25)]"
                          : "bg-white/[0.02] border-white/5 text-slate-300 hover:bg-white/[0.05] hover:border-white/10"
                      }`}
                    >
                      <div className="truncate">
                        <div className="text-xs font-bold truncate flex items-center gap-1.5">
                          <span>{asset.name}</span>
                          <span className="text-[9px] font-mono text-cyan-300 opacity-80">({asset.ticker})</span>
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate">
                          {asset.assetClass} · Max LTV {(asset.maxLtv * 100).toFixed(0)}% · Liq {(asset.liquidationThreshold * 100).toFixed(0)}%
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-[11px] font-mono font-bold text-emerald-400">{asset.baseBorrowApr}% APR</div>
                        <div className="text-[9px] font-mono text-slate-500">Fixed Rate</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Collateral Amount Input */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  2. Collateral Value to Lock ($ USD)
                </label>
                <span className="text-[10px] font-mono text-slate-400">
                  Custody: Cross River BaaS Escrow
                </span>
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-sm">$</span>
                <input
                  type="number"
                  min="10000"
                  step="50000"
                  value={collateralInput}
                  onChange={(e) => setCollateralInput(e.target.value)}
                  className="w-full pl-7 pr-3 py-2 rounded-xl bg-black/60 border border-white/10 text-white font-mono text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  placeholder="e.g. 1000000"
                />
              </div>

              {/* Quick Presets */}
              <div className="flex items-center gap-1.5">
                {[500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => applyCollateralPreset(amt)}
                    className="flex-1 py-1 rounded-lg text-[9px] font-mono bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all cursor-pointer"
                  >
                    ${amt >= 1_000_000 ? `${amt / 1_000_000}M` : `${amt / 1000}k`}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Select Borrow Stablecoin */}
            <div className="space-y-2 mb-4">
              <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                3. Choose Stablecoin to Borrow
              </label>
              <div className="grid grid-cols-2 gap-2">
                {STABLECOIN_OPTIONS.map((coin) => {
                  const isSelected = selectedStablecoin === coin.symbol;
                  return (
                    <button
                      key={coin.symbol}
                      onClick={() => setSelectedStablecoin(coin.symbol)}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? "bg-emerald-500/15 border-emerald-400 text-white shadow-[0_0_10px_rgba(16,185,129,0.25)]"
                          : "bg-white/[0.02] border-white/5 text-slate-300 hover:bg-white/[0.05]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold font-mono text-xs text-white">{coin.symbol}</span>
                        <span className="text-[10px] font-mono text-emerald-400">{coin.baseApr}% APR</span>
                      </div>
                      <div className="text-[9px] text-slate-400 truncate mt-0.5">{coin.name}</div>
                      <div className="text-[8px] text-slate-500 font-mono mt-1 truncate">
                        Avail: ${(coin.availableLiquidity / 1_000_000).toFixed(0)}M
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Borrow Amount & Target LTV Presets */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  4. Borrow Amount ({selectedStablecoin})
                </label>
                <span className="text-[10px] font-mono text-cyan-300">
                  Max: ${simulatedMaxBorrow.toLocaleString()}
                </span>
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-sm">$</span>
                <input
                  type="number"
                  min="1000"
                  step="25000"
                  max={simulatedMaxBorrow}
                  value={borrowInput}
                  onChange={(e) => setBorrowInput(e.target.value)}
                  className="w-full pl-7 pr-3 py-2 rounded-xl bg-black/60 border border-white/10 text-white font-mono text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  placeholder="e.g. 500000"
                />
              </div>

              {/* LTV Presets Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => applyLtvPreset(0.35)}
                  className="flex-1 py-1 rounded-lg text-[9px] font-mono bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-300 transition-all cursor-pointer"
                >
                  35% (Ultra Safe)
                </button>
                <button
                  onClick={() => applyLtvPreset(0.50)}
                  className="flex-1 py-1 rounded-lg text-[9px] font-mono bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 text-cyan-300 transition-all cursor-pointer"
                >
                  50% (Standard)
                </button>
                <button
                  onClick={() => applyLtvPreset(0.65)}
                  className="flex-1 py-1 rounded-lg text-[9px] font-mono bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-amber-300 transition-all cursor-pointer"
                >
                  65% (Growth)
                </button>
                <button
                  onClick={() => applyLtvPreset(selectedAsset.maxLtv)}
                  className="flex-1 py-1 rounded-lg text-[9px] font-mono bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 transition-all cursor-pointer"
                >
                  Max ({(selectedAsset.maxLtv * 100).toFixed(0)}%)
                </button>
              </div>
            </div>

            {/* Live Projected Health & LTV Gauge */}
            <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2.5 mb-5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Projected LTV:</span>
                <span
                  className={`font-bold ${
                    simulatedLtv > selectedAsset.maxLtv * 100
                      ? "text-rose-400"
                      : simulatedLtv > 70
                      ? "text-amber-400"
                      : "text-emerald-400"
                  }`}
                >
                  {simulatedLtv.toFixed(1)}% / {(selectedAsset.maxLtv * 100).toFixed(0)}% Allowed
                </span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    simulatedLtv > selectedAsset.maxLtv * 100
                      ? "bg-rose-500"
                      : simulatedLtv > 70
                      ? "bg-amber-500"
                      : "bg-emerald-500"
                  }`}
                  style={{ width: `${Math.min(100, (simulatedLtv / (selectedAsset.maxLtv * 100)) * 100)}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5 text-[11px] font-mono">
                <div>
                  <span className="text-slate-500 block text-[9px]">HEALTH FACTOR</span>
                  <span
                    className={`font-bold text-xs ${
                      simulatedHealthFactor >= 1.5
                        ? "text-emerald-400"
                        : simulatedHealthFactor >= 1.2
                        ? "text-amber-400"
                        : "text-rose-400"
                    }`}
                  >
                    {simulatedHealthFactor > 50 ? ">50.0" : simulatedHealthFactor.toFixed(2)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-slate-500 block text-[9px]">LIQUIDATION BUFFER</span>
                  <span className="text-cyan-300 font-bold text-xs">
                    {collateralValue > 0 && borrowAmount > 0
                      ? `-${Math.max(0, (1 - borrowAmount / simulatedLiquidationLimit) * 100).toFixed(1)}% drop`
                      : "N/A"}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400 font-mono">
                <span>Annual Borrow APR: {selectedAsset.baseBorrowApr}%</span>
                <span>Est. 30d Cost: ${((borrowAmount * (selectedAsset.baseBorrowApr / 100)) / 12).toFixed(2)}</span>
              </div>
            </div>

            {/* Validation Notice */}
            {!isFormValid && (
              <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>
                  {borrowAmount > simulatedMaxBorrow
                    ? `Borrow exceeds max allowable LTV limit ($${simulatedMaxBorrow.toLocaleString()}).`
                    : "Please enter valid collateral and borrow amounts to proceed."}
                </span>
              </div>
            )}

            {/* Action Button */}
            <button
              onClick={handleOriginateLoan}
              disabled={!isFormValid || isSubmitting}
              className={`w-full py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isFormValid && !isSubmitting
                  ? "bg-gradient-to-r from-cyan-500 via-emerald-500 to-teal-500 text-black hover:opacity-95 shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                  : "bg-white/5 text-slate-500 border border-white/5 cursor-not-allowed"
              }`}
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Locking Escrow &amp; Disbursing...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Lock Collateral &amp; Originate Loan</span>
                </>
              )}
            </button>
          </div>

          {/* Escrow & Compliance Verification Footer */}
          <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-2 text-[11px] text-slate-400">
            <div className="flex items-center gap-2 text-white font-mono text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>Custodial Escrow Standards</span>
            </div>
            <p className="text-[10px] leading-relaxed">
              Collateralized assets are held under Cross River Bank institutional BaaS custody and committed to XRPL XLS-66d Escrow contracts. Oracles poll DTCC and Chainlink proof-of-reserve streams every 15 seconds.
            </p>
            <div className="font-mono text-[9px] text-slate-500 break-all pt-1 border-t border-white/5">
              ORACLE CONTRACT: 0x7E3D_F4A1_GOLD_LBMA_AUDIT_2026 // LEVEL-OMEGA VERIFIED
            </div>
          </div>
        </div>

        {/* Right Column: Active Loan Positions Ledger & Management (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-950 border border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-white">
                  Active Collateralized Loan Ledger
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <span>{positions.length} Positions Active</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-400">0 Liquidations</span>
              </div>
            </div>

            {/* Position Cards List */}
            <div className="space-y-3">
              {positions.length === 0 ? (
                <div className="p-8 text-center border border-dashed border-white/10 rounded-xl text-slate-500 text-xs font-mono">
                  No active loan positions open. Use the origination panel on the left to lock collateral and draw stablecoin liquidity.
                </div>
              ) : (
                positions.map((pos) => {
                  // Apply stress shock to current collateral
                  const liveCollateral = pos.collateralUsd * shockFactor;
                  const totalDebt = pos.borrowedPrincipal + pos.accruedInterest;
                  const currentLtv = (totalDebt / liveCollateral) * 100;
                  const healthFactor = (liveCollateral * pos.liquidationThreshold) / totalDebt;
                  const badge = getHealthBadge(healthFactor);
                  const isActionOpen = selectedPositionForAction?.id === pos.id;

                  return (
                    <div
                      key={pos.id}
                      className={`p-4 rounded-xl border transition-all ${
                        healthFactor < 1.05
                          ? "bg-rose-950/20 border-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.2)]"
                          : "bg-white/[0.02] border-white/10 hover:border-white/20"
                      }`}
                    >
                      {/* Top Row: Title, ID & Health Badge */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-white">{pos.rwaAssetName}</span>
                            <span className="text-[10px] font-mono text-cyan-300 px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                              {pos.rwaTicker}
                            </span>
                          </div>
                          <div className="text-[10px] font-mono text-slate-500 mt-0.5 flex items-center gap-2">
                            <span>{pos.id}</span>
                            <span aria-hidden="true">·</span>
                            <span>{pos.originationTimestamp}</span>
                          </div>
                        </div>

                        {/* Health Factor Badge */}
                        <div className="flex items-center gap-2">
                          <div className={`px-2.5 py-1 rounded-lg border text-[10px] font-mono font-bold flex items-center gap-1.5 ${badge.color}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${badge.meter}`} />
                            <span>HF {healthFactor.toFixed(2)}</span>
                            <span className="hidden sm:inline">· {badge.label}</span>
                          </div>
                        </div>
                      </div>

                      {/* Middle Stats Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-lg bg-black/40 border border-white/5 text-xs font-mono mb-3">
                        <div>
                          <span className="text-[9px] text-slate-400 block uppercase">Locked Collateral</span>
                          <span className="font-bold text-white">${liveCollateral.toLocaleString()}</span>
                          {marketShockPercent !== 0 && (
                            <span className="text-[8px] text-amber-400 block">
                              Base: ${pos.collateralUsd.toLocaleString()}
                            </span>
                          )}
                        </div>

                        <div>
                          <span className="text-[9px] text-slate-400 block uppercase">Debt Balance</span>
                          <span className="font-bold text-cyan-300">
                            ${totalDebt.toLocaleString()} {pos.stablecoin}
                          </span>
                          <span className="text-[8px] text-slate-500 block">APR {pos.borrowApr}%</span>
                        </div>

                        <div>
                          <span className="text-[9px] text-slate-400 block uppercase">Current LTV</span>
                          <span
                            className={`font-bold ${
                              currentLtv > pos.maxLtv * 100
                                ? "text-rose-400"
                                : currentLtv > 70
                                ? "text-amber-400"
                                : "text-emerald-400"
                            }`}
                          >
                            {currentLtv.toFixed(1)}%
                          </span>
                          <span className="text-[8px] text-slate-500 block">Max {(pos.maxLtv * 100).toFixed(0)}%</span>
                        </div>

                        <div>
                          <span className="text-[9px] text-slate-400 block uppercase">Liquidation Limit</span>
                          <span className="font-bold text-rose-300">
                            ${(liveCollateral * pos.liquidationThreshold).toLocaleString()}
                          </span>
                          <span className="text-[8px] text-slate-500 block">
                            At {(pos.liquidationThreshold * 100).toFixed(0)}% LTV
                          </span>
                        </div>
                      </div>

                      {/* LTV & Liquidation Meter Bar */}
                      <div className="space-y-1 mb-3">
                        <div className="flex justify-between text-[10px] font-mono text-slate-400">
                          <span>0% LTV</span>
                          <span className="text-amber-300">Max Borrow: {(pos.maxLtv * 100).toFixed(0)}%</span>
                          <span className="text-rose-400">Liquidation: {(pos.liquidationThreshold * 100).toFixed(0)}%</span>
                        </div>
                        <div className="relative w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                          {/* Liquidation threshold marker */}
                          <div
                            className="absolute top-0 bottom-0 w-0.5 bg-rose-500 z-10"
                            style={{ left: `${pos.liquidationThreshold * 100}%` }}
                          />
                          {/* Max Borrow marker */}
                          <div
                            className="absolute top-0 bottom-0 w-0.5 bg-amber-400 z-10"
                            style={{ left: `${pos.maxLtv * 100}%` }}
                          />
                          <div
                            className={`h-full transition-all duration-300 ${
                              currentLtv >= pos.liquidationThreshold * 100
                                ? "bg-rose-500"
                                : currentLtv >= pos.maxLtv * 100
                                ? "bg-amber-500"
                                : "bg-emerald-500"
                            }`}
                            style={{ width: `${Math.min(100, currentLtv)}%` }}
                          />
                        </div>
                      </div>

                      {/* Escrow Contract Tag & Action Triggers */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-white/5">
                        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400 truncate">
                          <Lock className="w-3 h-3 text-cyan-400 shrink-0" />
                          <span className="truncate">{pos.escrowContractId}</span>
                          <button
                            onClick={() => copyToClipboard(pos.escrowContractId, pos.id)}
                            className="text-slate-500 hover:text-white"
                            title="Copy Contract Hash"
                          >
                            {copiedHash === pos.id ? (
                              <Check className="w-3 h-3 text-emerald-400" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        </div>

                        {/* Interactive Position Action Buttons */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => {
                              setSelectedPositionForAction(pos);
                              setActionType("repay");
                              setActionAmount(totalDebt.toString());
                            }}
                            className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 transition-all cursor-pointer flex items-center gap-1"
                          >
                            <ArrowDownLeft className="w-3 h-3" />
                            <span>Repay</span>
                          </button>

                          <button
                            onClick={() => {
                              setSelectedPositionForAction(pos);
                              setActionType("add_collateral");
                              setActionAmount("500000");
                            }}
                            className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/20 transition-all cursor-pointer flex items-center gap-1"
                          >
                            <Lock className="w-3 h-3" />
                            <span>Add Collateral</span>
                          </button>

                          <button
                            onClick={() => {
                              setSelectedPositionForAction(pos);
                              setActionType("withdraw_collateral");
                              // Max safe withdraw = Collateral - (Debt / MaxLTV)
                              const minRequiredCollateral = totalDebt / pos.maxLtv;
                              const maxSafeWithdraw = Math.max(0, Math.floor(liveCollateral - minRequiredCollateral));
                              setActionAmount(maxSafeWithdraw.toString());
                            }}
                            className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 transition-all cursor-pointer flex items-center gap-1"
                          >
                            <Unlock className="w-3 h-3" />
                            <span>Withdraw</span>
                          </button>
                        </div>
                      </div>

                      {/* Inline Action Drawer for Selected Position */}
                      <AnimatePresence>
                        {isActionOpen && actionType && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-3 pt-3 border-t border-white/10 overflow-hidden"
                          >
                            <div className="p-3 rounded-xl bg-black/60 border border-cyan-500/30 space-y-3">
                              <div className="flex items-center justify-between text-xs font-mono font-bold text-white">
                                <span className="flex items-center gap-1.5">
                                  {actionType === "repay" && <ArrowDownLeft className="w-4 h-4 text-emerald-400" />}
                                  {actionType === "add_collateral" && <Lock className="w-4 h-4 text-cyan-400" />}
                                  {actionType === "withdraw_collateral" && <Unlock className="w-4 h-4 text-amber-400" />}
                                  <span className="uppercase">
                                    {actionType === "repay"
                                      ? `Repay ${pos.stablecoin} Debt`
                                      : actionType === "add_collateral"
                                      ? "Deposit Additional Collateral"
                                      : "Withdraw Excess Collateral"}
                                  </span>
                                </span>
                                <button
                                  onClick={() => {
                                    setSelectedPositionForAction(null);
                                    setActionType(null);
                                  }}
                                  className="text-slate-400 hover:text-white text-xs"
                                >
                                  ✕ Cancel
                                </button>
                              </div>

                              <div className="flex items-center gap-2">
                                <div className="relative flex-1">
                                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-xs">
                                    $
                                  </span>
                                  <input
                                    type="number"
                                    min="100"
                                    value={actionAmount}
                                    onChange={(e) => setActionAmount(e.target.value)}
                                    className="w-full pl-6 pr-3 py-1.5 rounded-lg bg-black border border-white/20 text-white font-mono text-xs focus:outline-none focus:border-cyan-400"
                                    placeholder="Enter amount..."
                                  />
                                </div>
                                <button
                                  onClick={handleExecuteAction}
                                  className="px-4 py-1.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider bg-cyan-500 text-black hover:bg-cyan-400 transition-all cursor-pointer"
                                >
                                  Execute
                                </button>
                              </div>

                              {/* Quick Presets for Action */}
                              <div className="flex items-center gap-1 text-[9px] font-mono">
                                <span className="text-slate-400 mr-1">Presets:</span>
                                {actionType === "repay" ? (
                                  <>
                                    <button
                                      onClick={() => setActionAmount((totalDebt * 0.25).toFixed(0))}
                                      className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-slate-300"
                                    >
                                      25%
                                    </button>
                                    <button
                                      onClick={() => setActionAmount((totalDebt * 0.5).toFixed(0))}
                                      className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-slate-300"
                                    >
                                      50%
                                    </button>
                                    <button
                                      onClick={() => setActionAmount((totalDebt * 0.75).toFixed(0))}
                                      className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-slate-300"
                                    >
                                      75%
                                    </button>
                                    <button
                                      onClick={() => setActionAmount(totalDebt.toString())}
                                      className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold"
                                    >
                                      Full Repay (100%)
                                    </button>
                                  </>
                                ) : (
                                  <>
                                    {[100_000, 250_000, 500_000, 1_000_000].map((amt) => (
                                      <button
                                        key={amt}
                                        onClick={() => setActionAmount(amt.toString())}
                                        className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-slate-300"
                                      >
                                        ${amt >= 1_000_000 ? `${amt / 1_000_000}M` : `${amt / 1000}k`}
                                      </button>
                                    ))}
                                  </>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Audit & Transaction History Ledger */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-white">
                <FileText className="w-3.5 h-3.5 text-cyan-400" />
                <span>Ledger Event Attestation Stream</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400">Cryptographically Sealed</span>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-2.5 rounded-lg bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono"
                >
                  <div className="space-y-0.5 truncate">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                          log.action === "LOAN_ORIGINATED"
                            ? "bg-cyan-500/15 text-cyan-300"
                            : log.action === "DEBT_REPAID"
                            ? "bg-emerald-500/15 text-emerald-300"
                            : "bg-purple-500/15 text-purple-300"
                        }`}
                      >
                        {log.action}
                      </span>
                      <span className="text-white text-xs truncate">{log.details}</span>
                    </div>
                    <div className="text-[9px] text-slate-500 flex items-center gap-2">
                      <span>{log.timestamp}</span>
                      <span aria-hidden="true">·</span>
                      <span>Position: {log.positionId}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[9px] text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                      {log.txHash}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
