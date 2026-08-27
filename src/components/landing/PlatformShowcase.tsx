"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  Lightning,
  Flame,
  Vault,
  CheckCircle,
  ShieldCheck,
  Cpu,
} from "@phosphor-icons/react";
import { BrowserFrame } from "@/components/presentation/BrowserFrame";
import { AtmosphericBackground } from "../layout/AtmosphericBackground";

type ArchitectureTab = "routing" | "yield" | "execution";

interface ArchitectureTabMeta {
  id: ArchitectureTab;
  label: string;
  badge: string;
  icon: React.ElementType;
}

const TABS: ArchitectureTabMeta[] = [
  {
    id: "routing",
    label: "01. Non-Custodial PDA",
    badge: "Escrow Safety",
    icon: ShieldCheck,
  },
  {
    id: "yield",
    label: "02. Dynamic Yield Engine",
    badge: "Meteora + Kamino",
    icon: Flame,
  },
  {
    id: "execution",
    label: "03. Sub-Second Jito Execution",
    badge: "MEV Protected",
    icon: Lightning,
  },
];

const PAIRS = [
  { symbol: "SOL / USDC", meteoraApy: 42.5, kaminoApy: 8.7, price: 147.28 },
  { symbol: "JUP / USDC", meteoraApy: 36.8, kaminoApy: 7.4, price: 0.84 },
  { symbol: "BONK / USDC", meteoraApy: 58.2, kaminoApy: 14.2, price: 0.000021 },
];

const PRESETS = [1000, 5000, 10000, 50000];

export function PlatformShowcase() {
  const [activeTab, setActiveTab] = useState<ArchitectureTab>("routing");
  const [isPaused, setIsPaused] = useState(false);

  // Selling simulator state (Defaults: $10,000 USDC, Meteora strategy, 30 Days default)
  const [selectedPair, setSelectedPair] = useState(PAIRS[0]);
  const [simCollateral, setSimCollateral] = useState<number>(10000);
  const [strategy, setStrategy] = useState<"meteora" | "kamino">("meteora");
  const [simDays, setSimDays] = useState<number>(30);

  // Auto tab cycler
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveTab((curr) => {
        if (curr === "routing") return "yield";
        if (curr === "yield") return "execution";
        return "routing";
      });
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused]);

  // ROI calculations
  const activeApy = strategy === "meteora" ? selectedPair.meteoraApy : selectedPair.kaminoApy;
  const earnedYield = ((simCollateral * (activeApy / 100)) / 365) * simDays;
  const dailyRate = (simCollateral * (activeApy / 100)) / 365;

  return (
    <section id="platform-showcase" className="relative w-full overflow-hidden bg-[#0F0D17] text-white">
      <AtmosphericBackground variant="midnight-glow" className="py-16 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1360px] space-y-10 sm:space-y-16">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 px-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-mono font-bold tracking-wider uppercase">
              <Cpu size={13} weight="fill" className="text-violet-400" />
              <span>PLATFORM ARCHITECTURE & TERMINAL</span>
            </div>

            <h2 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
              How The Platform Works <br />
              <span className="text-hero-gradient">Inside The Terminal.</span>
            </h2>

            <p className="text-sm sm:text-lg text-zinc-400 max-w-2xl mx-auto font-normal leading-relaxed">
              Behind our high-speed trading interface sits an autonomous execution engine connecting Meteora Dynamic DLMM single-bins, Kamino Lending Reserves, and Jito Private MEV Bundles.
            </p>
          </div>

          {/* Spatial Browser Presentation */}
          <BrowserFrame
            url="liquid-yield.app/terminal"
            theme="dark"
            className="shadow-2xl border border-white/10"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="space-y-6 sm:space-y-8 lg:space-y-10">
              {/* Browser Top Navigation Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-white/10">
                <div className="flex items-center gap-1 sm:gap-2 bg-black/50 p-1 sm:p-1.5 rounded-2xl border border-white/10 overflow-x-auto scrollbar-none max-w-full">
                  {TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setActiveTab(tab.id);
                          setIsPaused(true);
                        }}
                        className={`relative flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 overflow-hidden ${
                          isActive ? "text-white font-bold" : "text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        {/* Shared Clean Pill */}
                        {isActive && (
                          <motion.div
                            layoutId="activeTabPill"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 bg-violet-600 rounded-xl"
                          />
                        )}

                        <span className="relative z-10 flex items-center gap-1.5 sm:gap-2">
                          <Icon size={15} weight={isActive ? "fill" : "regular"} className="shrink-0" />
                          <span>{tab.label}</span>
                        </span>

                        {/* Smooth Progress Bar on Active Tab */}
                        {isActive && !isPaused && (
                          <motion.span
                            key={`prog-${tab.id}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 5.5, ease: "linear" }}
                            style={{ originX: 0 }}
                            className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-white/80 z-20"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Keeper Network: Active (400ms Sub-Second Fill)</span>
                </div>
              </div>

              {/* Main Interactive Stage */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Column: Conceptual Breakdown */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-6 min-h-[300px] sm:min-h-[360px]">
                  <AnimatePresence mode="wait">
                    {activeTab === "routing" && (
                      <motion.div
                        key="routing"
                        initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-3.5 sm:space-y-4"
                      >
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-zinc-300 text-xs font-mono font-bold border border-white/10">
                          <span>PHASE 01: NON-CUSTODIAL ESCROW</span>
                        </div>
                        <h3 className="text-xl sm:text-3xl font-bold text-white tracking-tight">
                          Your Order Account PDA On Solana
                        </h3>
                        <p className="text-xs sm:text-base text-zinc-400 leading-relaxed font-normal">
                          When you submit a limit order (e.g. Buy SOL at $120), the protocol creates an isolated Program Derived Address (PDA). Your funds never touch a centralized server or custodial wallet.
                        </p>
                        <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-zinc-300 font-medium pt-1 sm:pt-2">
                          <li className="flex items-center gap-2 sm:gap-2.5">
                            <CheckCircle size={15} weight="fill" className="text-emerald-400 shrink-0" />
                            <span>Instant cancel anytime with full principal + yield</span>
                          </li>
                          <li className="flex items-center gap-2 sm:gap-2.5">
                            <CheckCircle size={15} weight="fill" className="text-emerald-400 shrink-0" />
                            <span>Audited Solana Anchor smart contracts</span>
                          </li>
                          <li className="flex items-center gap-2 sm:gap-2.5">
                            <CheckCircle size={15} weight="fill" className="text-emerald-400 shrink-0" />
                            <span>Gas cost &lt; $0.001 per PDA initialization</span>
                          </li>
                        </ul>
                      </motion.div>
                    )}

                    {activeTab === "yield" && (
                      <motion.div
                        key="yield"
                        initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-3.5 sm:space-y-4"
                      >
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-zinc-300 text-xs font-mono font-bold border border-white/10">
                          <span>PHASE 02: DUAL-ENGINE YIELD DEPLOYMENT</span>
                        </div>
                        <h3 className="text-xl sm:text-3xl font-bold text-white tracking-tight">
                          Meteora Dynamic DLMM + Kamino Lending
                        </h3>
                        <p className="text-xs sm:text-base text-zinc-400 leading-relaxed font-normal">
                          Resting collateral captures maximum APY in Meteora single-bin liquidity (<strong className="text-white font-bold">+42.5% APY</strong>) and auto-routes into Kamino lending vaults (<strong className="text-white font-bold">+8.7% APY</strong>) until execution.
                        </p>
                        <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-zinc-300 font-medium pt-1 sm:pt-2">
                          <li className="flex items-center gap-2 sm:gap-2.5">
                            <CheckCircle size={15} weight="fill" className="text-emerald-400 shrink-0" />
                            <span>Always earning &gt; 0% APY while waiting for dips</span>
                          </li>
                          <li className="flex items-center gap-2 sm:gap-2.5">
                            <CheckCircle size={15} weight="fill" className="text-emerald-400 shrink-0" />
                            <span>Liquidity buffer guard prevents utilization lockups</span>
                          </li>
                          <li className="flex items-center gap-2 sm:gap-2.5">
                            <CheckCircle size={15} weight="fill" className="text-emerald-400 shrink-0" />
                            <span>100% of accrued yield belongs to the trader</span>
                          </li>
                        </ul>
                      </motion.div>
                    )}

                    {activeTab === "execution" && (
                      <motion.div
                        key="execution"
                        initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-3.5 sm:space-y-4"
                      >
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-zinc-300 text-xs font-mono font-bold border border-white/10">
                          <span>PHASE 03: SUB-SECOND ATOMIC FILL</span>
                        </div>
                        <h3 className="text-xl sm:text-3xl font-bold text-white tracking-tight">
                          MEV-Proof Execution via Private Jito Bundles
                        </h3>
                        <p className="text-xs sm:text-base text-zinc-400 leading-relaxed font-normal">
                          When market price hits $120, off-chain keeper daemons compose an atomic multi-CPI bundle. Collateral is unwound, swapped via Jupiter, and the bought tokens plus yield are settled in user wallets in a single sub-second Solana block.
                        </p>
                        <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-zinc-300 font-medium pt-1 sm:pt-2">
                          <li className="flex items-center gap-2 sm:gap-2.5">
                            <CheckCircle size={15} weight="fill" className="text-emerald-400 shrink-0" />
                            <span>Private mempool submission guarantees 0% sandwich attacks</span>
                          </li>
                          <li className="flex items-center gap-2 sm:gap-2.5">
                            <CheckCircle size={15} weight="fill" className="text-emerald-400 shrink-0" />
                            <span>Jupiter routing across all Solana DEX liquidity</span>
                          </li>
                          <li className="flex items-center gap-2 sm:gap-2.5">
                            <CheckCircle size={15} weight="fill" className="text-emerald-400 shrink-0" />
                            <span>Atomic revert protection: zero funds lost on high slippage</span>
                          </li>
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Direct CTA */}
                  <div className="pt-2">
                    <Link
                      href="/terminal"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-violet-600 hover:bg-violet-500 px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-md"
                    >
                      <Lightning size={16} weight="fill" />
                      <span>Launch Terminal & Start Yielding</span>
                      <ArrowUpRight size={16} weight="bold" />
                    </Link>
                  </div>
                </div>

                {/* Right Column: Ultra-Clean, Liquid Glass Simulator Card */}
                <div className="lg:col-span-7 liquid-glass-dark liquid-glass-shimmer rounded-2xl sm:rounded-3xl p-4 sm:p-7 space-y-5 sm:space-y-6 relative overflow-hidden">
                  {/* Top Specular Meniscus Highlight */}
                  <div className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent z-20" />

                  {/* 1. Header: Market Switcher & Target APY */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 sm:pb-4 border-b border-white/10 relative z-10">
                    <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10 overflow-x-auto scrollbar-none max-w-full">
                      {PAIRS.map((pair) => {
                        const isSelected = selectedPair.symbol === pair.symbol;
                        return (
                          <button
                            key={pair.symbol}
                            onClick={() => setSelectedPair(pair)}
                            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-200 cursor-pointer shrink-0 ${
                              isSelected
                                ? "bg-white/20 text-white font-bold shadow-xs"
                                : "text-zinc-400 hover:text-white"
                            }`}
                          >
                            {pair.symbol}
                          </button>
                        );
                      })}
                    </div>

                    <div className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5 bg-emerald-500/10 px-2.5 sm:px-3 py-1 rounded-full border border-emerald-500/20 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>+{selectedPair.meteoraApy}% APY</span>
                    </div>
                  </div>

                  {/* 2. Controls Grid */}
                  <div className="space-y-4 relative z-10">
                    {/* Collateral Presets */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs font-mono text-zinc-300 font-medium">
                        Collateral: <strong className="text-white font-mono">${simCollateral.toLocaleString()} USDC</strong>
                      </span>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {PRESETS.map((p) => {
                          const isPresetActive = simCollateral === p;
                          return (
                            <button
                              key={p}
                              onClick={() => setSimCollateral(p)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium border transition-all duration-200 cursor-pointer ${
                                isPresetActive
                                  ? "bg-white/20 text-white border-white/30 font-bold"
                                  : "bg-black/30 text-zinc-400 border-white/5 hover:text-white hover:border-white/20"
                              }`}
                            >
                              ${p / 1000}K
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Yield Strategy Options */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs font-mono text-zinc-300 font-medium">Strategy:</span>
                      <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10 flex-wrap sm:flex-nowrap">
                        <button
                          onClick={() => setStrategy("meteora")}
                          className={`px-2.5 sm:px-3 py-1 rounded-lg text-xs font-mono transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                            strategy === "meteora"
                              ? "bg-white/20 text-white font-bold shadow-xs"
                              : "text-zinc-400 hover:text-white"
                          }`}
                        >
                          <Flame size={12} weight="fill" className="text-amber-400 shrink-0" />
                          <span>Meteora (+{selectedPair.meteoraApy}%)</span>
                        </button>
                        <button
                          onClick={() => setStrategy("kamino")}
                          className={`px-2.5 sm:px-3 py-1 rounded-lg text-xs font-mono transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                            strategy === "kamino"
                              ? "bg-white/20 text-white font-bold shadow-xs"
                              : "text-zinc-400 hover:text-white"
                          }`}
                        >
                          <Vault size={12} weight="fill" className="text-blue-400 shrink-0" />
                          <span>Kamino (+{selectedPair.kaminoApy}%)</span>
                        </button>
                      </div>
                    </div>

                    {/* Waiting Duration Slider (Default 30 Days) */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-zinc-300 font-medium">Resting Duration:</span>
                        <span className="text-zinc-100 font-bold">{simDays} Days</span>
                      </div>
                      <input
                        type="range"
                        min="7"
                        max="90"
                        step="1"
                        value={simDays}
                        onChange={(e) => setSimDays(Number(e.target.value))}
                        className="w-full accent-violet-500 cursor-pointer h-1.5 bg-zinc-800 rounded-lg hover:brightness-125 transition-all"
                      />
                    </div>
                  </div>

                  {/* 3. Hero Yield Metric (Clean & Unboxed) */}
                  <div className="pt-3 sm:pt-4 border-t border-white/10 space-y-1.5 sm:space-y-2 relative z-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <span className="text-[10px] sm:text-[11px] font-mono font-bold text-zinc-300 uppercase tracking-wider">
                        {simDays}-Day Accrued Yield
                      </span>
                      <span className="text-[11px] sm:text-xs font-mono text-zinc-400">
                        +${dailyRate.toFixed(2)}/day auto-compound
                      </span>
                    </div>

                    <div className="text-2.5xl xs:text-3xl sm:text-4xl font-black font-mono text-emerald-400 tracking-tight">
                      +${earnedYield.toFixed(2)} USDC
                    </div>

                    <p className="text-[10px] sm:text-[11px] font-mono text-zinc-400 pt-0.5">
                      Standard DEX Limit Order: $0.00 · You retain 100% of accrued yield on fill
                    </p>
                  </div>

                  {/* 4. Bottom Trust Note */}
                  <div className="pt-3 border-t border-white/5 flex flex-col xs:flex-row xs:items-center justify-between gap-1 text-[10px] sm:text-[11px] font-mono text-zinc-400 relative z-10">
                    <span>100% Non-Custodial PDA Escrow</span>
                    <span>380ms Atomic Jito Settlement</span>
                  </div>
                </div>
              </div>
            </div>
          </BrowserFrame>
        </div>
      </AtmosphericBackground>
    </section>
  );
}
