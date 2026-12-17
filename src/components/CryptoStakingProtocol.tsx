/**
 * @license
 * Copyright (c) 2026 Sedrick Octauious Thrower. All Rights Reserved.
 * Licensed exclusively to Sedrick Octauious Thrower LLC for commercial distribution.
 *
 * AETHERIS Sovereign Ultra Planetary Enterprise OS v4: Sedrick Octauious Thrower // THOR ⚡👑🔱🌈
 * Sovereign Multi-Chain Proof-of-Stake, Liquid Staking Derivatives (LSD), & Validator Node Grid
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Coins,
  ShieldCheck,
  TrendingUp,
  Zap,
  Lock,
  Unlock,
  RefreshCw,
  Layers,
  Award,
  CheckCircle2,
  Cpu,
  BarChart3,
  Flame,
  ArrowUpRight,
  ExternalLink,
  ChevronRight,
  Orbit,
  Wallet,
  Sparkles,
  Info,
  ShieldAlert,
  Server,
  DollarSign
} from "lucide-react";

export interface StakingVault {
  id: string;
  name: string;
  symbol: string;
  derivativeSymbol: string;
  chain: string;
  category: "SOVEREIGN" | "L1_POS" | "STABLE_VAULT" | "BTC_RESTAKING";
  baseApy: number;
  bonusMaxApy: number;
  tvlUsd: number;
  totalStaked: number;
  lockPeriod: string;
  unbondingDays: number;
  validatorType: string;
  slashingRisk: string;
  status: "ACTIVE" | "BOOSTED" | "COMPOUNDING";
  color: string;
  iconBg: string;
  description: string;
}

export interface StakingPosition {
  id: string;
  vaultId: string;
  symbol: string;
  derivativeSymbol: string;
  stakedAmount: number;
  stakedUsdValue: number;
  accruedRewardsToken: number;
  accruedRewardsUsd: number;
  apy: number;
  durationOption: string;
  lockExpiryDate: string;
  autoCompound: boolean;
  status: "STAKED" | "UNBONDING";
}

export interface ValidatorNode {
  id: string;
  name: string;
  chain: string;
  location: string;
  uptime: string;
  commission: string;
  delegatedStake: string;
  delegatorsCount: number;
  quantumEnclave: string;
  slashingEvents: number;
  status: "OPTIMAL" | "VALIDATING" | "SYNCED";
  hardware: string;
}

export interface StakingTx {
  id: string;
  type: "STAKE" | "UNSTAKE" | "CLAIM_REWARDS" | "AUTO_COMPOUND" | "INSTANT_EXIT";
  asset: string;
  amount: string;
  usdValue: string;
  timestamp: string;
  txHash: string;
  status: "CONFIRMED" | "FINALIZED";
}

const INITIAL_VAULTS: StakingVault[] = [
  {
    id: "vault-thor-rune",
    name: "THORChain Asgard Sovereign Node",
    symbol: "RUNE",
    derivativeSymbol: "stRUNE",
    chain: "THORChain Native (Bifrost)",
    category: "SOVEREIGN",
    baseApy: 18.4,
    bonusMaxApy: 24.8,
    tvlUsd: 1420500000,
    totalStaked: 285400000,
    lockPeriod: "Flexible / 90d Lock",
    unbondingDays: 3,
    validatorType: "Asgard TSS 9-of-13 Multi-Sig Enclave",
    slashingRisk: "0.00% (Protected by Allodial Trust $777Q)",
    status: "BOOSTED",
    color: "from-teal-500 to-cyan-500",
    iconBg: "bg-teal-500/20 text-teal-300 border-teal-500/30",
    description: "Direct non-custodial delegation into the THORChain Bifrost validator cluster with continuous block rewards in native RUNE."
  },
  {
    id: "vault-xbc-btc",
    name: "XBC Sovereign Bitcoin PoS Restaking",
    symbol: "XBC",
    derivativeSymbol: "sXBC",
    chain: "Bitcoin Sovereign Layer (Babylon PoS)",
    category: "BTC_RESTAKING",
    baseApy: 7.4,
    bonusMaxApy: 11.2,
    tvlUsd: 5840000000,
    totalStaked: 86135,
    lockPeriod: "14 Days",
    unbondingDays: 7,
    validatorType: "Sovereign Bitcoin Finality Provider (HSM L4)",
    slashingRisk: "0.00% (Non-custodial UTXO Time-Lock)",
    status: "ACTIVE",
    color: "from-amber-500 to-yellow-500",
    iconBg: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    description: "Earn high-yield staking rewards on sovereign Bitcoin assets using cryptographic time-lock scripts without bridging or wrapping."
  },
  {
    id: "vault-eth-l1",
    name: "Ethereum 2.0 Sovereign Consensus Validator",
    symbol: "ETH",
    derivativeSymbol: "stETH",
    chain: "Ethereum Mainnet (PoS)",
    category: "L1_POS",
    baseApy: 5.9,
    bonusMaxApy: 8.6,
    tvlUsd: 12450000000,
    totalStaked: 3890625,
    lockPeriod: "Instant Liquid Exit Available",
    unbondingDays: 4,
    validatorType: "Aetheris Zero-MEV Consensus Enclave",
    slashingRisk: "Zero-Slashing Guarantee (Hardware Protected)",
    status: "ACTIVE",
    color: "from-indigo-500 to-purple-500",
    iconBg: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    description: "Institutional liquid staking with 100% MEV-boost rebate directly credited to delegators with instant stETH liquidity."
  },
  {
    id: "vault-sol-l1",
    name: "Solana High-Performance Sovereign Validator",
    symbol: "SOL",
    derivativeSymbol: "sSOL",
    chain: "Solana L1 (400ms Epochs)",
    category: "L1_POS",
    baseApy: 8.4,
    bonusMaxApy: 12.0,
    tvlUsd: 6890000000,
    totalStaked: 38277000,
    lockPeriod: "1 Epoch (~2.5 Days)",
    unbondingDays: 2,
    validatorType: "Aetheris Solar 0% Commission Leader",
    slashingRisk: "0.00% (Automated Failover Cluster)",
    status: "BOOSTED",
    color: "from-purple-500 to-fuchsia-500",
    iconBg: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    description: "Maximum Solana APY via zero-commission Tier-1 validator infrastructure running on proprietary solar quantum edge nodes."
  },
  {
    id: "vault-ust-gov",
    name: "UST Ultra Sovereign Treasury Yield Vault",
    symbol: "UST",
    derivativeSymbol: "sUST",
    chain: "Sovereign Treasury Network",
    category: "STABLE_VAULT",
    baseApy: 12.8,
    bonusMaxApy: 15.6,
    tvlUsd: 9400000000,
    totalStaked: 9400000000,
    lockPeriod: "Flexible / No Penalty",
    unbondingDays: 0,
    validatorType: "US T-Bill Parity & Sovereign Lending Buffer",
    slashingRisk: "0.00% Full Reserve Guarantee",
    status: "ACTIVE",
    color: "from-emerald-500 to-teal-500",
    iconBg: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    description: "Underwritten by 5.12% short-term US Treasury bills combined with institutional interbank repo yields for steady risk-free yield."
  },
  {
    id: "vault-usdf-bank",
    name: "USDF Consortium Bank-Minted Deposit Vault",
    symbol: "USDF",
    derivativeSymbol: "sUSDF",
    chain: "USDF Interbank Consortium Network",
    category: "STABLE_VAULT",
    baseApy: 9.6,
    bonusMaxApy: 12.4,
    tvlUsd: 8200000000,
    totalStaked: 8200000000,
    lockPeriod: "Flexible / Instant Liquidity",
    unbondingDays: 0,
    validatorType: "FDIC-Insured Bank Consortium Liquidity Rail",
    slashingRisk: "0.00% (100% Demand Deposit Backed)",
    status: "BOOSTED",
    color: "from-cyan-500 to-blue-500",
    iconBg: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    description: "Bank-minted USDF token staking with wholesale federal funds rate optimization and 24/7 RTGS interbank clearing."
  },
  {
    id: "vault-xrp-escrow",
    name: "XRPL Sovereign Escrow & AMM Yield Pool",
    symbol: "XRP",
    derivativeSymbol: "sXRP",
    chain: "XRP Ledger Native",
    category: "SOVEREIGN",
    baseApy: 8.2,
    bonusMaxApy: 11.5,
    tvlUsd: 4250000000,
    totalStaked: 7203389000,
    lockPeriod: "Flexible",
    unbondingDays: 1,
    validatorType: "XRPL Unique Node List (UNL) Sovereign Validator",
    slashingRisk: "0.00% (RippleNet Settlement Escrow)",
    status: "ACTIVE",
    color: "from-sky-500 to-indigo-500",
    iconBg: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    description: "Earn protocol trade fees and institutional cross-border liquidity incentives via XRPL AMM escrow and RLUSD pool arbitrage."
  },
  {
    id: "vault-atom-ibc",
    name: "Cosmos Hub Interchain Security (ICS)",
    symbol: "ATOM",
    derivativeSymbol: "sATOM",
    chain: "Cosmos Hub (IBC Protocol)",
    category: "L1_POS",
    baseApy: 19.5,
    bonusMaxApy: 26.2,
    tvlUsd: 1120000000,
    totalStaked: 140000000,
    lockPeriod: "21 Days / Instant LSD Exit",
    unbondingDays: 21,
    validatorType: "Cosmos Sovereign Guardian Sentinel",
    slashingRisk: "0.00% (Slashing Shield Enclave)",
    status: "BOOSTED",
    color: "from-purple-500 to-pink-500",
    iconBg: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    description: "Secure consumer chains via Cosmos Interchain Security and receive multi-token staking dividends from across the IBC cosmos."
  },
  {
    id: "vault-avax-subnet",
    name: "Avalanche Sovereign Subnet Consensus",
    symbol: "AVAX",
    derivativeSymbol: "sAVAX",
    chain: "Avalanche C-Chain & Sovereign Subnets",
    category: "L1_POS",
    baseApy: 9.1,
    bonusMaxApy: 13.8,
    tvlUsd: 1780000000,
    totalStaked: 63571400,
    lockPeriod: "14 Days",
    unbondingDays: 14,
    validatorType: "Aetheris Subnet Primary Network Validator",
    slashingRisk: "0.00% (Avalanche Consensus Slashing-Free)",
    status: "ACTIVE",
    color: "from-rose-500 to-red-500",
    iconBg: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    description: "Stake AVAX on sovereign enterprise subnets with zero slashing risk inherent to the Avalanche Snowman consensus engine."
  }
];

const INITIAL_VALIDATORS: ValidatorNode[] = [
  {
    id: "VAL-THOR-ALPHA-01",
    name: "THORChain Asgard Sovereign Prime #01",
    chain: "THORChain",
    location: "Stockholm Quantum Vault (GEO-QKD)",
    uptime: "99.9998%",
    commission: "0.00%",
    delegatedStake: "24,500,000 RUNE ($122.5M)",
    delegatorsCount: 14820,
    quantumEnclave: "CRYSTALS-Dilithium Level-4 HSM",
    slashingEvents: 0,
    status: "OPTIMAL",
    hardware: "64-Core AMD EPYC, 256GB ECC, 10Gbps QKD Fiber"
  },
  {
    id: "VAL-XBC-SATOSHI-02",
    name: "XBC Sovereign Babylon Finality Provider",
    chain: "Bitcoin / Babylon PoS",
    location: "Zurich Alpine Bunker #07",
    uptime: "100.000%",
    commission: "0.00%",
    delegatedStake: "18,400 XBC ($1.247B)",
    delegatorsCount: 6240,
    quantumEnclave: "FIPS 140-3 Level 4 Hardware RoT",
    slashingEvents: 0,
    status: "OPTIMAL",
    hardware: "Zero-Knowledge Hardware Accelerator, 128GB RAM"
  },
  {
    id: "VAL-ETH-GENESIS-03",
    name: "Ethereum Sovereign Zero-MEV Cluster",
    chain: "Ethereum 2.0",
    location: "Frankfurt Equinix Enclave",
    uptime: "99.9992%",
    commission: "0.00%",
    delegatedStake: "142,000 ETH ($454.4M)",
    delegatorsCount: 38910,
    quantumEnclave: "Intel SGX + Asgard TSS Multi-Party",
    slashingEvents: 0,
    status: "OPTIMAL",
    hardware: "Dual Intel Xeon Platinum, 512GB RAM, NVMe RAID10"
  },
  {
    id: "VAL-SOL-TURBO-04",
    name: "Solana Aetheris Solar 400ms Leader",
    chain: "Solana L1",
    location: "Tokyo NTT Datacenter",
    uptime: "99.9989%",
    commission: "0.00%",
    delegatedStake: "2,840,000 SOL ($511.2M)",
    delegatorsCount: 51200,
    quantumEnclave: "Nitro TPM Enclave + Dilithium-5",
    slashingEvents: 0,
    status: "OPTIMAL",
    hardware: "Threadripper PRO 5995WX 64c, 512GB DDR4, Dual 25GbE"
  },
  {
    id: "VAL-XRPL-UNL-05",
    name: "XRPL Sovereign UNL Validator",
    chain: "XRP Ledger",
    location: "Singapore Sovereign Colocation",
    uptime: "100.000%",
    commission: "0.00%",
    delegatedStake: "480,000,000 XRP ($288M)",
    delegatorsCount: 22400,
    quantumEnclave: "Hardware Enclave Level-4 HSM",
    slashingEvents: 0,
    status: "OPTIMAL",
    hardware: "32-Core Enterprise Xeon, 128GB ECC RAM, 10Gbps"
  },
  {
    id: "VAL-COSMOS-GUARDIAN-06",
    name: "Cosmos Sovereign Interchain Guardian",
    chain: "Cosmos Hub",
    location: "Reykjavik Geothermal Node",
    uptime: "99.9995%",
    commission: "0.00%",
    delegatedStake: "12,800,000 ATOM ($102.4M)",
    delegatorsCount: 18760,
    quantumEnclave: "YubiHSM2 + Kyber Quantum PQC",
    slashingEvents: 0,
    status: "OPTIMAL",
    hardware: "AMD EPYC 7763 64c, 256GB RAM, 4x NVMe 3.84TB"
  }
];

export default function CryptoStakingProtocol() {
  const [subTab, setSubTab] = useState<"VAULTS" | "STAKE_TERMINAL" | "VALIDATORS" | "CALCULATOR" | "MY_STAKES">("VAULTS");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedVault, setSelectedVault] = useState<StakingVault>(INITIAL_VAULTS[0]);

  // Terminal Staking Form State
  const [stakeMode, setStakeMode] = useState<"STAKE" | "UNSTAKE">("STAKE");
  const [stakeAmount, setStakeAmount] = useState<string>("1000");
  const [lockDuration, setLockDuration] = useState<"FLEXIBLE" | "30_DAYS" | "90_DAYS" | "365_DAYS" | "PERPETUAL">("90_DAYS");
  const [exitOption, setExitOption] = useState<"INSTANT_LIQUID" | "STANDARD_UNBOND">("INSTANT_LIQUID");
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [txToast, setTxToast] = useState<{ message: string; txHash: string; type: "success" | "info" } | null>(null);

  // Global Staking Metrics with live ticker
  const [globalTvl, setGlobalTvl] = useState<number>(48294821950);
  const [liveClaimedRewards, setLiveClaimedRewards] = useState<number>(184209.45);
  const [autoCompoundEnabled, setAutoCompoundEnabled] = useState<boolean>(true);

  // Calculator State
  const [calcAsset, setCalcAsset] = useState<string>("RUNE");
  const [calcAmountUsd, setCalcAmountUsd] = useState<number>(25000);
  const [calcDurationMonths, setCalcDurationMonths] = useState<number>(12);
  const [calcCompoundFreq, setCalcCompoundFreq] = useState<"DAILY" | "REALTIME">("REALTIME");

  // User Positions
  const [myPositions, setMyPositions] = useState<StakingPosition[]>([
    {
      id: "pos-01",
      vaultId: "vault-thor-rune",
      symbol: "RUNE",
      derivativeSymbol: "stRUNE",
      stakedAmount: 15400,
      stakedUsdValue: 77000,
      accruedRewardsToken: 482.35,
      accruedRewardsUsd: 2411.75,
      apy: 21.6,
      durationOption: "90 Days Locked (+3.2% Boost)",
      lockExpiryDate: "2026-11-20",
      autoCompound: true,
      status: "STAKED"
    },
    {
      id: "pos-02",
      vaultId: "vault-xbc-btc",
      symbol: "XBC",
      derivativeSymbol: "sXBC",
      stakedAmount: 2.5,
      stakedUsdValue: 169500,
      accruedRewardsToken: 0.042,
      accruedRewardsUsd: 2847.60,
      apy: 9.8,
      durationOption: "Perpetual Allodial (+2.4% Boost)",
      lockExpiryDate: "Perpetual (No Lock)",
      autoCompound: true,
      status: "STAKED"
    },
    {
      id: "pos-03",
      vaultId: "vault-ust-gov",
      symbol: "UST",
      derivativeSymbol: "sUST",
      stakedAmount: 100000,
      stakedUsdValue: 100000,
      accruedRewardsToken: 2140.0,
      accruedRewardsUsd: 2140.0,
      apy: 12.8,
      durationOption: "Flexible Yield",
      lockExpiryDate: "Instant Exit",
      autoCompound: true,
      status: "STAKED"
    }
  ]);

  // Transaction History
  const [txHistory, setTxHistory] = useState<StakingTx[]>([
    {
      id: "tx-stk-101",
      type: "STAKE",
      asset: "RUNE",
      amount: "15,400 RUNE",
      usdValue: "$77,000",
      timestamp: "10 mins ago",
      txHash: "0x9f8b...41a2 (Asgard TSS)",
      status: "FINALIZED"
    },
    {
      id: "tx-stk-102",
      type: "AUTO_COMPOUND",
      asset: "XBC",
      amount: "0.0084 XBC",
      usdValue: "$569.52",
      timestamp: "28 mins ago",
      txHash: "0x3e1c...7d90 (Babylon Script)",
      status: "FINALIZED"
    },
    {
      id: "tx-stk-103",
      type: "STAKE",
      asset: "UST",
      amount: "100,000 UST",
      usdValue: "$100,000",
      timestamp: "2 hours ago",
      txHash: "0x777a...e023 (Sovereign Vault)",
      status: "FINALIZED"
    }
  ]);

  // Real-time micro yield accrual simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setGlobalTvl((prev) => prev + Math.floor(Math.random() * 45) + 12);
      setLiveClaimedRewards((prev) => prev + 0.045);

      setMyPositions((prevPositions) =>
        prevPositions.map((pos) => {
          const secondYield = (pos.stakedUsdValue * (pos.apy / 100)) / (365 * 86400);
          const newAccruedUsd = pos.accruedRewardsUsd + secondYield;
          const tokenPrice = pos.stakedUsdValue / pos.stakedAmount;
          const newAccruedToken = newAccruedUsd / tokenPrice;
          return {
            ...pos,
            accruedRewardsUsd: newAccruedUsd,
            accruedRewardsToken: newAccruedToken
          };
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Filter vaults
  const filteredVaults = INITIAL_VAULTS.filter((v) => {
    const matchesCategory = categoryFilter === "ALL" || v.category === categoryFilter;
    const matchesSearch =
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.chain.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Calculate Duration APY Multiplier
  const getDurationBonus = (duration: string) => {
    switch (duration) {
      case "30_DAYS":
        return 1.5;
      case "90_DAYS":
        return 3.2;
      case "365_DAYS":
        return 6.4;
      case "PERPETUAL":
        return 10.0;
      default:
        return 0.0;
    }
  };

  const currentApy = Number((selectedVault.baseApy + getDurationBonus(lockDuration)).toFixed(2));

  // Handle Stake Execution
  const handleExecuteStake = () => {
    const amtNum = parseFloat(stakeAmount);
    if (isNaN(amtNum) || amtNum <= 0) {
      setTxToast({
        message: "Invalid stake amount. Enter a positive numerical value.",
        txHash: "ERR_INVALID_PARAM",
        type: "info"
      });
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const estPrice =
        selectedVault.symbol === "XBC"
          ? 67800
          : selectedVault.symbol === "ETH"
          ? 3200
          : selectedVault.symbol === "SOL"
          ? 180
          : selectedVault.symbol === "RUNE"
          ? 5.0
          : selectedVault.symbol === "UST" || selectedVault.symbol === "USDF"
          ? 1.0
          : selectedVault.symbol === "XRP"
          ? 0.6
          : selectedVault.symbol === "ATOM"
          ? 8.0
          : 28.0;

      const usdVal = amtNum * estPrice;
      const fakeHash = "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

      if (stakeMode === "STAKE") {
        const newPos: StakingPosition = {
          id: `pos-${Date.now().toString().slice(-4)}`,
          vaultId: selectedVault.id,
          symbol: selectedVault.symbol,
          derivativeSymbol: selectedVault.derivativeSymbol,
          stakedAmount: amtNum,
          stakedUsdValue: usdVal,
          accruedRewardsToken: 0,
          accruedRewardsUsd: 0,
          apy: currentApy,
          durationOption:
            lockDuration === "FLEXIBLE"
              ? "Flexible (No Lock)"
              : lockDuration === "30_DAYS"
              ? "30 Days (+1.5% APY)"
              : lockDuration === "90_DAYS"
              ? "90 Days (+3.2% APY)"
              : lockDuration === "365_DAYS"
              ? "365 Days (+6.4% APY)"
              : "Perpetual Allodial (+10.0% APY)",
          lockExpiryDate:
            lockDuration === "FLEXIBLE"
              ? "Instant Exit"
              : new Date(Date.now() + 90 * 86400000).toISOString().split("T")[0],
          autoCompound: autoCompoundEnabled,
          status: "STAKED"
        };

        setMyPositions([newPos, ...myPositions]);

        const newTx: StakingTx = {
          id: `tx-stk-${Date.now().toString().slice(-4)}`,
          type: "STAKE",
          asset: selectedVault.symbol,
          amount: `${amtNum.toLocaleString()} ${selectedVault.symbol}`,
          usdValue: `$${usdVal.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
          timestamp: "Just now",
          txHash: `${fakeHash.slice(0, 8)}...${fakeHash.slice(-4)}`,
          status: "FINALIZED"
        };

        setTxHistory([newTx, ...txHistory]);

        setTxToast({
          message: `Successfully Staked ${amtNum.toLocaleString()} ${selectedVault.symbol}. Minted ${amtNum.toLocaleString()} ${selectedVault.derivativeSymbol} (LSD) at ${currentApy}% APY.`,
          txHash: fakeHash,
          type: "success"
        });
      } else {
        // Unstake Mode
        const newTx: StakingTx = {
          id: `tx-unstk-${Date.now().toString().slice(-4)}`,
          type: exitOption === "INSTANT_LIQUID" ? "INSTANT_EXIT" : "UNSTAKE",
          asset: selectedVault.symbol,
          amount: `${amtNum.toLocaleString()} ${selectedVault.symbol}`,
          usdValue: `$${usdVal.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
          timestamp: "Just now",
          txHash: `${fakeHash.slice(0, 8)}...${fakeHash.slice(-4)}`,
          status: "FINALIZED"
        };

        setTxHistory([newTx, ...txHistory]);

        setTxToast({
          message:
            exitOption === "INSTANT_LIQUID"
              ? `Instant Liquid Exit Executed: ${amtNum.toLocaleString()} ${selectedVault.symbol} redeemed via Sovereign Liquidity Pool (0.05% slippage).`
              : `Standard Unbonding Initiated: ${amtNum.toLocaleString()} ${selectedVault.symbol} will unlock in ${selectedVault.unbondingDays} days.`,
          txHash: fakeHash,
          type: "success"
        });
      }
    }, 1400);
  };

  // Handle Claim All Rewards
  const handleClaimAllRewards = () => {
    const totalAccruedUsd = myPositions.reduce((acc, p) => acc + p.accruedRewardsUsd, 0);
    if (totalAccruedUsd <= 0.01) {
      setTxToast({
        message: "No accrued staking rewards available to claim at this moment.",
        txHash: "CLAIM_ZERO",
        type: "info"
      });
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setLiveClaimedRewards((prev) => prev + totalAccruedUsd);

      const fakeHash = "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
      const newTx: StakingTx = {
        id: `tx-claim-${Date.now().toString().slice(-4)}`,
        type: "CLAIM_REWARDS",
        asset: "ALLODIAL_PORTFOLIO",
        amount: "Multi-Asset Rewards",
        usdValue: `$${totalAccruedUsd.toFixed(2)}`,
        timestamp: "Just now",
        txHash: `${fakeHash.slice(0, 8)}...${fakeHash.slice(-4)}`,
        status: "FINALIZED"
      };

      setTxHistory([newTx, ...txHistory]);
      setMyPositions(
        myPositions.map((p) => ({
          ...p,
          accruedRewardsToken: 0,
          accruedRewardsUsd: 0
        }))
      );

      setTxToast({
        message: `Successfully Claimed $${totalAccruedUsd.toFixed(2)} in sovereign staking rewards to your allodial vault!`,
        txHash: fakeHash,
        type: "success"
      });
    }, 1200);
  };

  // Handle Auto-Compound All
  const handleAutoCompoundAll = () => {
    const totalAccruedUsd = myPositions.reduce((acc, p) => acc + p.accruedRewardsUsd, 0);
    if (totalAccruedUsd <= 0.01) {
      setTxToast({
        message: "No pending rewards to compound. Current stake is already optimized.",
        txHash: "COMPOUND_ZERO",
        type: "info"
      });
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const fakeHash = "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

      setMyPositions(
        myPositions.map((p) => {
          const additionalToken = p.accruedRewardsToken;
          return {
            ...p,
            stakedAmount: p.stakedAmount + additionalToken,
            stakedUsdValue: p.stakedUsdValue + p.accruedRewardsUsd,
            accruedRewardsToken: 0,
            accruedRewardsUsd: 0
          };
        })
      );

      const newTx: StakingTx = {
        id: `tx-comp-${Date.now().toString().slice(-4)}`,
        type: "AUTO_COMPOUND",
        asset: "ALLODIAL_PORTFOLIO",
        amount: "Compounded All Yields",
        usdValue: `$${totalAccruedUsd.toFixed(2)}`,
        timestamp: "Just now",
        txHash: `${fakeHash.slice(0, 8)}...${fakeHash.slice(-4)}`,
        status: "FINALIZED"
      };

      setTxHistory([newTx, ...txHistory]);

      setTxToast({
        message: `Re-staked $${totalAccruedUsd.toFixed(2)} directly into active principal. Compound frequency optimized.`,
        txHash: fakeHash,
        type: "success"
      });
    }, 1200);
  };

  // Calculator Projection
  const calcApyForAsset =
    calcAsset === "RUNE"
      ? 21.6
      : calcAsset === "XBC"
      ? 9.8
      : calcAsset === "ETH"
      ? 7.2
      : calcAsset === "SOL"
      ? 10.4
      : calcAsset === "UST"
      ? 13.5
      : 19.5;

  const periodsPerYear = calcCompoundFreq === "REALTIME" ? 365 * 24 : 365;
  const timeInYears = calcDurationMonths / 12;
  const ratePerPeriod = calcApyForAsset / 100 / periodsPerYear;
  const projectedFutureValue = calcAmountUsd * Math.pow(1 + ratePerPeriod, periodsPerYear * timeInYears);
  const totalEarnedYield = projectedFutureValue - calcAmountUsd;

  return (
    <div className="space-y-6 text-white font-sans">
      {/* Toast Notification Banner */}
      <AnimatePresence>
        {txToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`p-4 rounded-xl border flex items-center justify-between shadow-2xl backdrop-blur-xl ${
              txToast.type === "success"
                ? "bg-emerald-950/80 border-emerald-500/40 text-emerald-200"
                : "bg-cyan-950/80 border-cyan-500/40 text-cyan-200"
            }`}
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <div className="text-xs font-bold font-mono uppercase tracking-wider">
                  {txToast.type === "success" ? "Cryptographic Signature Verified" : "Protocol Information"}
                </div>
                <div className="text-xs text-white/90 mt-0.5">{txToast.message}</div>
                {txToast.txHash && txToast.txHash !== "ERR_INVALID_PARAM" && (
                  <div className="text-[10px] font-mono text-emerald-400/80 mt-1">
                    TX Enclave Hash: <span className="underline">{txToast.txHash}</span>
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={() => setTxToast(null)}
              className="text-xs font-mono text-white/50 hover:text-white px-2 py-1 rounded bg-white/5"
            >
              DISMISS
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Header & Telemetry Grid */}
      <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-purple-950/60 via-slate-900/80 to-cyan-950/50 border border-purple-500/30 overflow-hidden shadow-[0_0_35px_rgba(168,85,247,0.15)]">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-gradient-to-br from-amber-500/10 via-purple-500/15 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest bg-amber-500/20 text-amber-300 border border-amber-500/40">
                THOR ⚡👑🔱🌈 AUTHORIZED
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest bg-purple-500/20 text-purple-300 border border-purple-500/40">
                LEVEL-Ω ALLODIAL PROOF-OF-STAKE
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                ZERO-SLASHING INSURANCE
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-amethyst-100 to-cyan-200">
              Sovereign Multi-Chain Crypto Staking & Liquid Derivatives
            </h2>
            <p className="text-xs sm:text-sm text-white/70 max-w-3xl mt-1.5 leading-relaxed">
              Institutional non-custodial staking engine across THORChain native Bifrost, Bitcoin PoS (XBC), Ethereum 2.0, Solana, and Sovereign Treasury Notes. Features instant Liquid Staking Derivatives (LSD), 0% validator commission, and continuous auto-compounding underwritten by the $777Q Allodial Trust.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleClaimAllRewards}
              disabled={isProcessing}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-mono text-xs font-bold tracking-wider uppercase transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-emerald-200 animate-spin" />
              Claim All Yields
            </button>
            <button
              onClick={handleAutoCompoundAll}
              disabled={isProcessing}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-mono text-xs font-bold tracking-wider uppercase transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)] flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 text-purple-200 ${isProcessing ? "animate-spin" : ""}`} />
              Auto-Compound All
            </button>
          </div>
        </div>

        {/* Global Key Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all">
            <div className="flex items-center justify-between text-white/50 text-[10px] font-mono uppercase tracking-widest mb-1">
              <span>Total Value Staked</span>
              <Coins className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-xl sm:text-2xl font-mono font-bold text-cyan-200">
              ${(globalTvl / 1000000000).toFixed(3)}B
            </div>
            <div className="text-[10px] font-mono text-emerald-400 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +$42.8M (24h Net Inflow)
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all">
            <div className="flex items-center justify-between text-white/50 text-[10px] font-mono uppercase tracking-widest mb-1">
              <span>Average Weighted APY</span>
              <Flame className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-xl sm:text-2xl font-mono font-bold text-amber-300">
              14.82%
            </div>
            <div className="text-[10px] font-mono text-amber-400/80 mt-1">
              Up to 26.2% Max Boosted
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all">
            <div className="flex items-center justify-between text-white/50 text-[10px] font-mono uppercase tracking-widest mb-1">
              <span>Validator Nodes</span>
              <Server className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-xl sm:text-2xl font-mono font-bold text-purple-200">
              108 / 108
            </div>
            <div className="text-[10px] font-mono text-emerald-400 mt-1">
              100% Uptime • 0 Slashing
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all">
            <div className="flex items-center justify-between text-white/50 text-[10px] font-mono uppercase tracking-widest mb-1">
              <span>Live Claimed Rewards</span>
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-xl sm:text-2xl font-mono font-bold text-emerald-300">
              ${liveClaimedRewards.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="text-[10px] font-mono text-cyan-400 mt-1">
              Continuous Epoch Settlement
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-2 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-xl">
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 sm:pb-0">
          <button
            onClick={() => setSubTab("VAULTS")}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              subTab === "VAULTS"
                ? "bg-gradient-to-r from-purple-500/30 to-cyan-500/30 text-white border border-purple-400/50 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            Staking Vaults (9)
          </button>
          <button
            onClick={() => setSubTab("STAKE_TERMINAL")}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              subTab === "STAKE_TERMINAL"
                ? "bg-gradient-to-r from-purple-500/30 to-cyan-500/30 text-white border border-purple-400/50 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            Stake Terminal
          </button>
          <button
            onClick={() => setSubTab("MY_STAKES")}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              subTab === "MY_STAKES"
                ? "bg-gradient-to-r from-purple-500/30 to-cyan-500/30 text-white border border-purple-400/50 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            <Wallet className="w-3.5 h-3.5 text-emerald-400" />
            Active Stakes ({myPositions.length})
          </button>
          <button
            onClick={() => setSubTab("VALIDATORS")}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              subTab === "VALIDATORS"
                ? "bg-gradient-to-r from-purple-500/30 to-cyan-500/30 text-white border border-purple-400/50 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
            Validator Enclaves
          </button>
          <button
            onClick={() => setSubTab("CALCULATOR")}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              subTab === "CALCULATOR"
                ? "bg-gradient-to-r from-purple-500/30 to-cyan-500/30 text-white border border-purple-400/50 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-blue-400" />
            Yield Calculator
          </button>
        </div>

        {/* Global Auto-Compound Toggle */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono">
          <span className="text-white/60">Auto-Compound:</span>
          <button
            onClick={() => setAutoCompoundEnabled(!autoCompoundEnabled)}
            className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
              autoCompoundEnabled
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                : "bg-white/10 text-white/40 border border-white/10"
            }`}
          >
            {autoCompoundEnabled ? "ACTIVE (12s Epoch)" : "MANUAL CLAIM"}
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: VAULTS DIRECTORY */}
      {subTab === "VAULTS" && (
        <div className="space-y-6">
          {/* Filters & Search */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              {["ALL", "SOVEREIGN", "L1_POS", "STABLE_VAULT", "BTC_RESTAKING"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    categoryFilter === cat
                      ? "bg-amethyst-500/30 text-amethyst-200 border border-amethyst-400"
                      : "bg-white/5 text-white/50 hover:text-white hover:bg-white/10 border border-white/5"
                  }`}
                >
                  {cat.replace("_", " ")}
                </button>
              ))}
            </div>

            <div className="w-full sm:w-72">
              <input
                type="text"
                placeholder="Search vaults by token or chain..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white placeholder-white/40 focus:outline-none focus:border-amethyst-400 transition-all"
              />
            </div>
          </div>

          {/* Vaults Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredVaults.map((vault) => (
              <div
                key={vault.id}
                className="group relative p-6 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-amethyst-500/50 hover:shadow-[0_0_25px_rgba(168,85,247,0.2)] transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-2xl ${vault.iconBg} border flex items-center justify-center font-mono font-bold text-sm shadow-inner`}>
                        {vault.symbol}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white group-hover:text-amethyst-200 transition-colors">
                          {vault.name}
                        </div>
                        <div className="text-[10px] font-mono text-white/50">
                          {vault.chain}
                        </div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      {vault.status}
                    </span>
                  </div>

                  <p className="text-xs text-white/60 line-clamp-2">
                    {vault.description}
                  </p>

                  {/* APY & Derivative Badge */}
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 grid grid-cols-2 gap-2">
                    <div>
                      <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Base APY</div>
                      <div className="text-lg font-mono font-bold text-emerald-400">
                        {vault.baseApy}%
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Max Boosted</div>
                      <div className="text-lg font-mono font-bold text-amber-300">
                        {vault.bonusMaxApy}%
                      </div>
                    </div>
                  </div>

                  {/* Metadata Specs */}
                  <div className="space-y-2 text-[11px] font-mono text-white/70">
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-white/40">Liquid Derivative:</span>
                      <span className="text-cyan-300 font-bold">{vault.derivativeSymbol} (1:1 Pegged)</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-white/40">Total Staked:</span>
                      <span className="text-white font-bold">${(vault.tvlUsd / 1000000).toLocaleString()}M</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-white/40">Lock Duration:</span>
                      <span className="text-white">{vault.lockPeriod}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-white/40">Slashing Protection:</span>
                      <span className="text-emerald-400 font-bold">100% Guaranteed</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2">
                  <button
                    onClick={() => {
                      setSelectedVault(vault);
                      setStakeMode("STAKE");
                      setSubTab("STAKE_TERMINAL");
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amethyst-500 to-cyan-500 hover:from-amethyst-400 hover:to-cyan-400 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_12px_rgba(168,85,247,0.3)] cursor-pointer text-center"
                  >
                    Stake {vault.symbol}
                  </button>
                  <button
                    onClick={() => {
                      setSelectedVault(vault);
                      setStakeMode("UNSTAKE");
                      setSubTab("STAKE_TERMINAL");
                    }}
                    className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Unstake
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: STAKE / UNSTAKE TERMINAL */}
      {subTab === "STAKE_TERMINAL" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Terminal Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-purple-500/30 backdrop-blur-2xl space-y-6">
            {/* Header / Mode Switcher */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${selectedVault.iconBg} border flex items-center justify-center font-mono font-bold`}>
                  {selectedVault.symbol}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {selectedVault.name}
                  </h3>
                  <div className="text-xs font-mono text-white/50">
                    Chain: {selectedVault.chain}
                  </div>
                </div>
              </div>

              <div className="flex items-center p-1 rounded-xl bg-black/40 border border-white/10">
                <button
                  onClick={() => setStakeMode("STAKE")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    stakeMode === "STAKE"
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-[0_0_10px_rgba(16,185,129,0.4)]"
                      : "text-white/50 hover:text-white"
                  }`}
                >
                  Deposit & Stake
                </button>
                <button
                  onClick={() => setStakeMode("UNSTAKE")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    stakeMode === "UNSTAKE"
                      ? "bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-[0_0_10px_rgba(244,63,94,0.4)]"
                      : "text-white/50 hover:text-white"
                  }`}
                >
                  Unstake / Exit
                </button>
              </div>
            </div>

            {/* Vault Quick Picker */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-white/60 uppercase tracking-wider">
                Select Staking Asset
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {INITIAL_VAULTS.slice(0, 5).map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVault(v)}
                    className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedVault.id === v.id
                        ? "bg-purple-500/20 border-purple-400 text-white shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                        : "bg-white/5 border-white/5 text-white/60 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <div className="text-xs font-mono font-bold">{v.symbol}</div>
                    <div className="text-[10px] text-emerald-400 font-mono">{v.baseApy}%</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Input Amount */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono text-white/60">
                <span>Amount to {stakeMode === "STAKE" ? "Stake" : "Redeem"}</span>
                <span>Available Balance: 50,000.00 {selectedVault.symbol}</span>
              </div>
              <div className="relative">
                <input
                  type="number"
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full pl-4 pr-24 py-3.5 rounded-2xl bg-black/40 border border-white/15 text-lg font-mono font-bold text-white focus:outline-none focus:border-cyan-400 transition-all"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                  <button
                    onClick={() => setStakeAmount("25000")}
                    className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-[10px] font-mono text-white/70 uppercase"
                  >
                    50%
                  </button>
                  <button
                    onClick={() => setStakeAmount("50000")}
                    className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-[10px] font-mono text-white/70 uppercase"
                  >
                    MAX
                  </button>
                  <span className="text-xs font-mono font-bold text-cyan-300 ml-1">
                    {selectedVault.symbol}
                  </span>
                </div>
              </div>
            </div>

            {/* Lock Duration (Only for Stake Mode) */}
            {stakeMode === "STAKE" ? (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono text-white/60">
                  <span>Lock Commitment & APY Boost</span>
                  <span className="text-amber-300 font-bold">Current Effective APY: {currentApy}%</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: "FLEXIBLE", label: "Flexible", boost: "+0.0%" },
                    { id: "30_DAYS", label: "30 Days", boost: "+1.5%" },
                    { id: "90_DAYS", label: "90 Days", boost: "+3.2%" },
                    { id: "365_DAYS", label: "365 Days", boost: "+6.4%" }
                  ].map((dur) => (
                    <button
                      key={dur.id}
                      onClick={() => setLockDuration(dur.id as any)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        lockDuration === dur.id
                          ? "bg-gradient-to-br from-amber-500/20 to-purple-500/20 border-amber-400/60 text-white shadow-[0_0_12px_rgba(245,158,11,0.3)]"
                          : "bg-white/5 border-white/5 text-white/50 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <div className="text-xs font-bold font-mono">{dur.label}</div>
                      <div className="text-[10px] text-amber-300 font-mono mt-0.5">{dur.boost} Boost</div>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Exit Options for Unstake Mode */
              <div className="space-y-2">
                <label className="text-xs font-mono text-white/60 uppercase tracking-wider">
                  Unstake / Redemption Mode
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    onClick={() => setExitOption("INSTANT_LIQUID")}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      exitOption === "INSTANT_LIQUID"
                        ? "bg-cyan-500/15 border-cyan-400 text-white"
                        : "bg-white/5 border-white/5 text-white/60 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold font-mono flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-cyan-400" /> Instant Liquid Exit
                      </span>
                      <span className="text-[9px] font-mono bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 rounded">
                        0.05% Fee
                      </span>
                    </div>
                    <p className="text-[11px] text-white/60">
                      Instantly burns {selectedVault.derivativeSymbol} and receives {selectedVault.symbol} via Sovereign Liquidity Pools.
                    </p>
                  </div>

                  <div
                    onClick={() => setExitOption("STANDARD_UNBOND")}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      exitOption === "STANDARD_UNBOND"
                        ? "bg-purple-500/15 border-purple-400 text-white"
                        : "bg-white/5 border-white/5 text-white/60 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold font-mono flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-purple-400" /> Standard Unbonding
                      </span>
                      <span className="text-[9px] font-mono bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded">
                        0.00% Fee
                      </span>
                    </div>
                    <p className="text-[11px] text-white/60">
                      Standard protocol unbonding period ({selectedVault.unbondingDays} days). No penalty or slippage.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Execution Button */}
            <button
              onClick={handleExecuteStake}
              disabled={isProcessing}
              className={`w-full py-4 rounded-2xl font-mono text-sm font-bold uppercase tracking-wider transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 ${
                stakeMode === "STAKE"
                  ? "bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white shadow-[0_0_25px_rgba(16,185,129,0.3)]"
                  : "bg-gradient-to-r from-rose-600 via-amber-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 text-white shadow-[0_0_25px_rgba(244,63,94,0.3)]"
              }`}
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Generating Sovereign Enclave Proof...
                </>
              ) : stakeMode === "STAKE" ? (
                <>
                  <Lock className="w-4 h-4" />
                  Confirm & Stake {selectedVault.symbol} (Receive {selectedVault.derivativeSymbol})
                </>
              ) : (
                <>
                  <Unlock className="w-4 h-4" />
                  Redeem {selectedVault.symbol} from {selectedVault.derivativeSymbol}
                </>
              )}
            </button>
          </div>

          {/* Right Terminal Details Panel */}
          <div className="lg:col-span-5 space-y-6">
            {/* Liquid Derivative Token Preview */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-xs font-mono text-white/50 uppercase tracking-widest">
                  Liquid Staking Derivative (LSD)
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  DEFI COMPOSABLE
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-400/40 flex items-center justify-center font-mono font-extrabold text-cyan-300 text-base shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                  {selectedVault.derivativeSymbol}
                </div>
                <div>
                  <div className="text-lg font-bold text-white">
                    {selectedVault.derivativeSymbol} Token
                  </div>
                  <div className="text-xs text-white/60">
                    Auto-Accruing Yield Token • 1:1 Backing
                  </div>
                </div>
              </div>

              <p className="text-xs text-white/70 leading-relaxed">
                When staking {selectedVault.symbol}, you immediately receive {selectedVault.derivativeSymbol}. It continues earning {currentApy}% APY while remaining completely usable across Sovereign Liquidity Pools, collateral lending, and Bifrost swaps.
              </p>

              <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-xs font-mono">
                <div className="flex justify-between text-white/60">
                  <span>Exchange Rate:</span>
                  <span className="text-white font-bold">1 {selectedVault.derivativeSymbol} = 1.000 {selectedVault.symbol}</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Yield Accrual:</span>
                  <span className="text-emerald-400 font-bold">Continuous Auto-Index</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Zero-Loss Slashing Protection:</span>
                  <span className="text-cyan-300 font-bold">Allodial Trust $777Q Insured</span>
                </div>
              </div>
            </div>

            {/* Validator Enclave Spec */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-3">
              <div className="text-xs font-mono text-white/50 uppercase tracking-widest flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-purple-400" />
                Sovereign Validator Protocol
              </div>
              <div className="text-sm font-bold text-white">
                {selectedVault.validatorType}
              </div>
              <div className="space-y-1 text-xs font-mono text-white/70">
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-white/40">Validator Commission:</span>
                  <span className="text-emerald-400 font-bold">0.00% (Zero Fee)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-white/40">Slashing History:</span>
                  <span className="text-emerald-400 font-bold">0 Events Recorded</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-white/40">Consensus Key:</span>
                  <span className="text-cyan-300 font-bold">Asgard TSS 9-of-13 MPC</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: ACTIVE STAKES & REWARDS MANAGER */}
      {subTab === "MY_STAKES" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900/60 border border-white/10">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Wallet className="w-5 h-5 text-emerald-400" />
                Active Sovereign Staking Positions ({myPositions.length})
              </h3>
              <p className="text-xs text-white/60 mt-1">
                Real-time yield generation with instant claim or re-stake routing.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleClaimAllRewards}
                disabled={isProcessing}
                className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer"
              >
                Claim All (${myPositions.reduce((a, b) => a + b.accruedRewardsUsd, 0).toFixed(2)})
              </button>
              <button
                onClick={handleAutoCompoundAll}
                disabled={isProcessing}
                className="px-4 py-2 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-300 text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer"
              >
                Re-Stake All
              </button>
            </div>
          </div>

          {/* Positions Table / Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {myPositions.map((pos) => (
              <div
                key={pos.id}
                className="p-6 rounded-2xl bg-slate-900/80 border border-white/10 hover:border-emerald-500/40 transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center font-mono font-bold text-emerald-300 text-xs">
                      {pos.symbol}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{pos.symbol} Staking</div>
                      <div className="text-[10px] font-mono text-cyan-300">{pos.derivativeSymbol} Minted</div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    {pos.status}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-white/40">Principal Staked:</span>
                    <span className="text-white font-bold">{pos.stakedAmount.toLocaleString()} {pos.symbol}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Fiat Value:</span>
                    <span className="text-white/80">${pos.stakedUsdValue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Effective APY:</span>
                    <span className="text-amber-300 font-bold">{pos.apy}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Lock Term:</span>
                    <span className="text-white/70">{pos.durationOption}</span>
                  </div>
                </div>

                {/* Accrued Live Rewards Box */}
                <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-950/40 to-teal-950/40 border border-emerald-500/30">
                  <div className="text-[10px] font-mono text-emerald-400/80 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-emerald-300 animate-spin" /> Accrued Rewards (Ticking)
                  </div>
                  <div className="text-lg font-mono font-extrabold text-emerald-300">
                    +{pos.accruedRewardsToken.toFixed(4)} {pos.symbol}
                  </div>
                  <div className="text-xs font-mono text-white/60">
                    ≈ ${pos.accruedRewardsUsd.toFixed(2)} USD
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => {
                      setSelectedVault(INITIAL_VAULTS.find((v) => v.symbol === pos.symbol) || INITIAL_VAULTS[0]);
                      setStakeMode("UNSTAKE");
                      setSubTab("STAKE_TERMINAL");
                    }}
                    className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-xs font-bold uppercase transition-all cursor-pointer text-center"
                  >
                    Unstake
                  </button>
                  <button
                    onClick={() => {
                      setSelectedVault(INITIAL_VAULTS.find((v) => v.symbol === pos.symbol) || INITIAL_VAULTS[0]);
                      setStakeMode("STAKE");
                      setSubTab("STAKE_TERMINAL");
                    }}
                    className="flex-1 py-2 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-200 font-mono text-xs font-bold uppercase transition-all cursor-pointer text-center"
                  >
                    Top Up
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Staking Ledger History */}
          <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-4">
            <h4 className="text-xs font-mono text-white/50 uppercase tracking-widest flex items-center gap-2">
              <Coins className="w-4 h-4 text-cyan-400" /> Recent Staking Ledger & Enclave Signatures
            </h4>
            <div className="divide-y divide-white/5 font-mono text-xs">
              {txHistory.map((tx) => (
                <div key={tx.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        tx.type === "STAKE"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : tx.type === "AUTO_COMPOUND"
                          ? "bg-purple-500/20 text-purple-300"
                          : tx.type === "CLAIM_REWARDS"
                          ? "bg-amber-500/20 text-amber-300"
                          : "bg-rose-500/20 text-rose-300"
                      }`}
                    >
                      {tx.type}
                    </span>
                    <span className="font-bold text-white">{tx.amount}</span>
                    <span className="text-white/40">({tx.usdValue})</span>
                  </div>
                  <div className="flex items-center gap-4 text-white/50 text-[11px]">
                    <span>{tx.timestamp}</span>
                    <span className="text-cyan-400 font-bold">{tx.txHash}</span>
                    <span className="text-emerald-400 font-bold">{tx.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: VALIDATOR ENCLAVES GRID */}
      {subTab === "VALIDATORS" && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-400" />
                Asgard & Sovereign Validator Enclave Mesh
              </h3>
              <p className="text-xs text-white/60 mt-1">
                Zero-Knowledge, Quantum-Resistant (CRYSTALS-Dilithium) HSM Level-4 nodes executing fault-tolerant consensus.
              </p>
            </div>
            <div className="text-right font-mono text-xs">
              <span className="text-white/50">Mesh Status: </span>
              <span className="text-emerald-400 font-bold">100% BYZANTINE FAULT TOLERANT</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INITIAL_VALIDATORS.map((val) => (
              <div
                key={val.id}
                className="p-6 rounded-2xl bg-slate-900/80 border border-white/10 hover:border-teal-500/40 transition-all space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-xs font-mono text-teal-400 font-bold">{val.id}</div>
                    <div className="text-sm font-bold text-white mt-0.5">{val.name}</div>
                    <div className="text-[10px] font-mono text-white/50">{val.chain}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-teal-500/20 text-teal-300 border border-teal-500/40">
                    {val.status}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-white/40">Uptime:</span>
                    <span className="text-emerald-400 font-bold">{val.uptime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Commission:</span>
                    <span className="text-cyan-300 font-bold">{val.commission} (Zero-Fee)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Delegated Stake:</span>
                    <span className="text-white font-bold">{val.delegatedStake}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Active Delegators:</span>
                    <span className="text-white/70">{val.delegatorsCount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Slashing History:</span>
                    <span className="text-emerald-400 font-bold">0 Events</span>
                  </div>
                </div>

                <div className="space-y-1 text-[11px] font-mono text-white/60">
                  <div>
                    <span className="text-white/40">Location: </span>
                    <span className="text-white/80">{val.location}</span>
                  </div>
                  <div>
                    <span className="text-white/40">Crypto Enclave: </span>
                    <span className="text-purple-300">{val.quantumEnclave}</span>
                  </div>
                  <div>
                    <span className="text-white/40">Hardware: </span>
                    <span className="text-white/70">{val.hardware}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 5: YIELD CALCULATOR & GROWTH PROJECTION */}
      {subTab === "CALCULATOR" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-white/10 space-y-6">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-400" />
              Sovereign Staking Yield & Compounding Simulator
            </h3>
            <p className="text-xs text-white/60 leading-relaxed">
              Model exponential yield growth over time with customizable principal, lock duration bonuses, and continuous micro-compounding.
            </p>

            {/* Asset Select */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-white/60 uppercase tracking-wider">
                Select Staking Asset
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {["RUNE", "XBC", "ETH", "SOL", "UST", "ATOM"].map((sym) => (
                  <button
                    key={sym}
                    onClick={() => setCalcAsset(sym)}
                    className={`py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                      calcAsset === sym
                        ? "bg-blue-500/30 border border-blue-400 text-white"
                        : "bg-white/5 border border-white/5 text-white/50 hover:text-white"
                    }`}
                  >
                    {sym}
                  </button>
                ))}
              </div>
            </div>

            {/* Principal Amount Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono text-white/60">
                <span>Staking Principal (USD)</span>
                <span className="text-white font-bold">${calcAmountUsd.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="1000"
                max="1000000"
                step="1000"
                value={calcAmountUsd}
                onChange={(e) => setCalcAmountUsd(Number(e.target.value))}
                className="w-full accent-blue-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-white/40">
                <span>$1,000</span>
                <span>$250,000</span>
                <span>$500,000</span>
                <span>$1,000,000+</span>
              </div>
            </div>

            {/* Duration Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono text-white/60">
                <span>Staking Timeframe (Months)</span>
                <span className="text-white font-bold">{calcDurationMonths} Months</span>
              </div>
              <input
                type="range"
                min="1"
                max="60"
                value={calcDurationMonths}
                onChange={(e) => setCalcDurationMonths(Number(e.target.value))}
                className="w-full accent-amethyst-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-white/40">
                <span>1 Month</span>
                <span>12 Mo (1 Yr)</span>
                <span>36 Mo (3 Yrs)</span>
                <span>60 Mo (5 Yrs)</span>
              </div>
            </div>

            {/* Compound Frequency */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-white/60 uppercase tracking-wider">
                Compounding Engine Frequency
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setCalcCompoundFreq("REALTIME")}
                  className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                    calcCompoundFreq === "REALTIME"
                      ? "bg-purple-500/20 border-purple-400 text-white"
                      : "bg-white/5 border-white/5 text-white/50"
                  }`}
                >
                  <div className="text-xs font-bold font-mono">Continuous Real-Time</div>
                  <div className="text-[10px] text-emerald-400 font-mono mt-0.5">Maximum Yield</div>
                </button>
                <button
                  onClick={() => setCalcCompoundFreq("DAILY")}
                  className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                    calcCompoundFreq === "DAILY"
                      ? "bg-purple-500/20 border-purple-400 text-white"
                      : "bg-white/5 border-white/5 text-white/50"
                  }`}
                >
                  <div className="text-xs font-bold font-mono">Daily Re-investment</div>
                  <div className="text-[10px] text-white/40 font-mono mt-0.5">Standard Cadence</div>
                </button>
              </div>
            </div>
          </div>

          {/* Calculator Output Projection Card */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-blue-950/40 via-purple-950/40 to-slate-900 border border-blue-500/30 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-xs font-mono text-white/50 uppercase tracking-widest">
                  Projected Returns
                </span>
                <span className="text-xs font-mono font-bold text-amber-300">
                  {calcApyForAsset}% APY ({calcAsset})
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <div className="text-xs font-mono text-white/50 uppercase tracking-wider">
                    Total Estimated Portfolio Value
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-300 mt-1">
                    ${projectedFutureValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-3 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-white/40">Initial Staked Principal:</span>
                    <span className="text-white font-bold">${calcAmountUsd.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Net Staking Rewards Earned:</span>
                    <span className="text-emerald-400 font-bold">+${totalEarnedYield.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Total Return Multiple:</span>
                    <span className="text-cyan-300 font-bold">{(projectedFutureValue / calcAmountUsd).toFixed(2)}x Return</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-[11px] text-white/60 leading-relaxed font-mono">
              <span className="text-amber-300 font-bold">SOVEREIGN GUARANTEE:</span> All projected staking returns are protected against slashing events via the Sedrick Octauious Thrower Sovereign Allodial Irrevocable Trust reserve ($777Q).
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
