"use client";

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Lightning,
  Sparkle,
  ShieldCheck,
  TrendUp,
  Vault,
  CheckCircle,
  XCircle,
  Flame,
  ArrowRight,
} from "@phosphor-icons/react";

interface PairConfig {
  symbol: string;
  name: string;
  currentPrice: number;
  targetPrice: number;
  distance: string;
  meteoraApy: number; // Placed first!
  kaminoApy: number;
}

const PAIRS: PairConfig[] = [
  {
    symbol: "SOL / USDC",
    name: "Solana",
    currentPrice: 147.28,
    targetPrice: 120.0,
    distance: "-18.5%",
    meteoraApy: 42.5,
    kaminoApy: 8.7,
  },
  {
    symbol: "JUP / USDC",
    name: "Jupiter",
    currentPrice: 0.94,
    targetPrice: 0.80,
    distance: "-14.8%",
    meteoraApy: 56.4,
    kaminoApy: 9.2,
  },
  {
    symbol: "BONK / USDC",
    name: "Bonk",
    currentPrice: 0.000024,
    targetPrice: 0.000019,
    distance: "-20.8%",
    meteoraApy: 84.0,
    kaminoApy: 12.5,
  },
];

const COLLATERAL_PRESETS = [1000, 5000, 10000, 25000, 50000];

export function HeroLiveYieldCard() {
  const [selectedPair, setSelectedPair] = useState<PairConfig>(PAIRS[0]);
  const [collateral, setCollateral] = useState<number>(10000);
  // Meteora DLMM Turbo placed first by default!
  const [strategy, setStrategy] = useState<"meteora" | "kamino">("meteora");
  const [liveYield, setLiveYield] = useState<number>(43.65);

  // Live yield micro-ticker incrementing automatically in real time
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveYield((prev) => +(prev + 0.01).toFixed(2));
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  // Financial calculations
  const activeApy = strategy === "meteora" ? selectedPair.meteoraApy : selectedPair.kaminoApy;
  const monthlyYield = (collateral * (activeApy / 100) * 30) / 365;
  const dailyYield = (collateral * (activeApy / 100)) / 365;
  const yearlyYield = collateral * (activeApy / 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full max-w-4xl mx-auto pt-6 sm:pt-8 relative z-20"
    >
      {/* ── Main High-Conversion Liquid Glass Card ── */}
      <div className="relative rounded-[32px] liquid-glass p-5 sm:p-8 shadow-2xl border border-white/90 overflow-hidden backdrop-blur-2xl transition-all duration-300">
        {/* Top Meniscus Glint */}
        <div className="pointer-events-none absolute top-0 inset-x-8 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent opacity-95" />

        {/* ── Top Bar: Simulated Market & High APY Badge ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-5 border-b border-slate-200/80">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-wider">
              SIMULATED MARKET:
            </span>
            <div className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-2xl border border-slate-200">
              {PAIRS.map((pair) => (
                <button
                  key={pair.symbol}
                  onClick={() => setSelectedPair(pair)}
                  className={`px-3 py-1 rounded-xl text-xs font-mono font-bold transition-all duration-200 cursor-pointer ${
                    selectedPair.symbol === pair.symbol
                      ? "bg-white text-violet-900 shadow-sm scale-[1.02] border border-white"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {pair.symbol}
                </button>
              ))}
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-emerald-500/10 border border-amber-500/30 text-amber-900 text-xs font-mono font-bold shadow-2xs">
            <Flame size={14} weight="fill" className="text-orange-500 animate-bounce" />
            <span>BEST PROTOCOL APY: <strong className="text-emerald-700 font-black">+{selectedPair.meteoraApy}% APY</strong></span>
          </div>
        </div>

        {/* ── Section 1: Deposit Size & Strategy Selector (Meteora First!) ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-5 pb-5 items-center">
          {/* Left: Collateral Deposit Sizing */}
          <div className="md:col-span-7 space-y-2">
            <div className="flex justify-between items-baseline text-xs font-mono">
              <span className="text-slate-600 font-bold">Select Order Size:</span>
              <span className="text-violet-700 font-black text-sm">${collateral.toLocaleString()} USDC</span>
            </div>
            <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
              {COLLATERAL_PRESETS.map((preset) => (
                <button
                  key={preset}
                  onClick={() => setCollateral(preset)}
                  className={`py-1.5 px-1.5 rounded-xl text-xs font-mono font-bold border transition-all duration-200 cursor-pointer ${
                    collateral === preset
                      ? "bg-violet-600 text-white border-violet-600 shadow-violet-glow scale-[1.02]"
                      : "bg-white/80 text-slate-700 border-slate-200 hover:border-violet-300 hover:bg-white"
                  }`}
                >
                  ${(preset / 1000).toFixed(preset % 1000 === 0 ? 0 : 1)}K
                </button>
              ))}
            </div>
          </div>

          {/* Right: Strategy Engine (Meteora Placed First!) */}
          <div className="md:col-span-5 space-y-2">
            <span className="text-xs font-mono font-bold text-slate-600 block">
              Automated Yield Engine:
            </span>
            <div className="grid grid-cols-2 gap-2 bg-slate-100/90 p-1 rounded-2xl border border-slate-200">
              {/* Option 1: Meteora DLMM (Primary / Highest APY) */}
              <button
                onClick={() => setStrategy("meteora")}
                className={`py-2 px-2 rounded-xl text-xs font-mono font-bold transition-all duration-200 cursor-pointer flex flex-col items-center justify-center relative ${
                  strategy === "meteora"
                    ? "bg-gradient-to-b from-white to-amber-50 text-amber-950 shadow-sm border border-amber-300"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <div className="flex items-center gap-1">
                  <Flame size={12} weight="fill" className="text-orange-500" />
                  <span>Meteora DLMM</span>
                </div>
                <span className="text-[11px] text-emerald-600 font-black">+{selectedPair.meteoraApy}% APY</span>
              </button>

              {/* Option 2: Kamino Lending (Secondary / Stable) */}
              <button
                onClick={() => setStrategy("kamino")}
                className={`py-2 px-2 rounded-xl text-xs font-mono font-bold transition-all duration-200 cursor-pointer flex flex-col items-center justify-center ${
                  strategy === "kamino"
                    ? "bg-white text-blue-950 shadow-sm border border-blue-200"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <div className="flex items-center gap-1">
                  <Vault size={12} weight="fill" className="text-blue-600" />
                  <span>Kamino Vault</span>
                </div>
                <span className="text-[11px] text-blue-600 font-extrabold">+{selectedPair.kaminoApy}% APY</span>
              </button>
            </div>
          </div>
        </div>

        {/* ── Section 2: Real Financial ROI Comparison (The Direct Selling Hook) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 pb-4 items-stretch">
          {/* Traditional DEX Limit Order (The Dead Money Problem) */}
          <div className="rounded-2xl bg-rose-50/60 border border-rose-200/80 p-4 sm:p-5 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-rose-800 uppercase flex items-center gap-1.5">
                <XCircle size={15} weight="fill" className="text-rose-500" />
                <span>TRADITIONAL LIMIT ORDER</span>
              </span>
              <span className="text-[10px] font-mono text-rose-700 bg-rose-100/90 px-2 py-0.5 rounded-full font-bold">
                0% APY DEAD CAPITAL
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-xs font-mono text-slate-500 block">Earnings while waiting for dip:</span>
              <div className="text-2xl sm:text-3xl font-black font-mono text-slate-400">
                $0.00 USDC
              </div>
              <p className="text-[11px] text-rose-800 font-medium leading-relaxed">
                Your ${collateral.toLocaleString()} sits frozen with zero interest earned, losing <strong className="text-rose-600 font-bold">-${monthlyYield.toFixed(2)}/mo</strong> in lost opportunity cost.
              </p>
            </div>
          </div>

          {/* Liquid-Yield Smart Order (The High-Income Solution) */}
          <div className="rounded-2xl bg-gradient-to-br from-violet-50/90 via-white to-purple-50/90 border-2 border-violet-400/90 p-4 sm:p-5 flex flex-col justify-between space-y-3 shadow-md relative overflow-hidden">
            {/* Luminous Ambient Glow */}
            <div className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 bg-violet-400/20 rounded-full blur-xl" />

            <div className="flex items-center justify-between relative z-10">
              <span className="text-xs font-mono font-bold text-violet-950 uppercase flex items-center gap-1.5">
                <CheckCircle size={15} weight="fill" className="text-emerald-500" />
                <span>LIQUID-YIELD AUTOMATED RETURN</span>
              </span>
              <span className="text-[10px] font-mono text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full font-extrabold shadow-2xs animate-pulse">
                +{activeApy}% ACTIVE APY
              </span>
            </div>

            <div className="space-y-1 relative z-10">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-mono text-slate-600 font-bold block">
                  Free Cash Paid While Waiting:
                </span>
                <span className="text-[11px] font-mono text-emerald-700 font-extrabold">
                  +${dailyYield.toFixed(2)}/day
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-600 flex items-baseline gap-2">
                <span>+${monthlyYield.toFixed(2)} USDC / mo</span>
                <span className="text-xs font-mono text-slate-400 font-normal">
                  (+${yearlyYield.toFixed(0)}/yr)
                </span>
              </div>
              <p className="text-[11px] text-violet-950 font-medium leading-relaxed">
                Paid in free USDC. Claim 100% of accumulated yield upon order fill or anytime you cancel.
              </p>
            </div>
          </div>
        </div>

        {/* ── Section 3: 3 Direct Value Guarantees ── */}
        <div className="mt-4 pt-4 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
          <div className="flex items-start gap-2.5 p-2 rounded-xl bg-white/70">
            <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700 mt-0.5 flex-shrink-0">
              <ShieldCheck size={16} weight="fill" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#0F172A] block">100% Non-Custodial</span>
              <span className="text-[11px] text-slate-600 block leading-tight">
                Cancel instantly at any second. Never lock up your private funds.
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-2 rounded-xl bg-white/70">
            <div className="p-1.5 rounded-lg bg-violet-100 text-violet-700 mt-0.5 flex-shrink-0">
              <Lightning size={16} weight="fill" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#0F172A] block">Sub-Second Jito Settlement</span>
              <span className="text-[11px] text-slate-600 block leading-tight">
                Private MEV bundles guarantee zero frontrunning & 0% sandwich slippage.
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-2 rounded-xl bg-white/70">
            <div className="p-1.5 rounded-lg bg-amber-100 text-amber-700 mt-0.5 flex-shrink-0">
              <TrendUp size={16} weight="fill" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#0F172A] block">Real-Time Daily Earnings</span>
              <span className="text-[11px] text-slate-600 block leading-tight">
                Live ticker: <strong className="text-emerald-700 font-mono font-bold">+${liveYield.toFixed(2)} USDC</strong> accrued.
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
