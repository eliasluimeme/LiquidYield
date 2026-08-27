"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import {
  Lightning,
  Sparkle,
  ShieldCheck,
  TrendUp,
  XCircle,
  CheckCircle,
  Coins,
  ArrowsLeftRight,
} from "@phosphor-icons/react";

interface MarketOption {
  symbol: string;
  name: string;
  price: number;
  targetPrice: number;
  distance: string;
  kaminoApy: number;
  meteoraApy: number;
}

const MARKETS: MarketOption[] = [
  {
    symbol: "SOL / USDC",
    name: "Solana",
    price: 147.28,
    targetPrice: 120.0,
    distance: "-18.5%",
    kaminoApy: 8.7,
    meteoraApy: 42.5,
  },
  {
    symbol: "JUP / USDC",
    name: "Jupiter",
    price: 0.94,
    targetPrice: 0.80,
    distance: "-14.8%",
    kaminoApy: 9.2,
    meteoraApy: 56.4,
  },
  {
    symbol: "BONK / USDC",
    name: "Bonk",
    price: 0.000024,
    targetPrice: 0.000019,
    distance: "-20.8%",
    kaminoApy: 12.5,
    meteoraApy: 84.0,
  },
];

const ECOSYSTEM_PARTNERS = [
  { name: "Kamino Finance", role: "Lending Liquidity Vaults", apy: "8.7% APY" },
  { name: "Meteora DLMM", role: "Dynamic Proximity Bins", apy: "42.5% APY" },
  { name: "Jito Labs", role: "Private MEV Bundles", apy: "<400ms Fill" },
  { name: "Jupiter Routing", role: "Optimal Execution Swap Path", apy: "0.0% Slippage" },
  { name: "Pyth Network", role: "Sub-Second Oracle Feeds", apy: "High Frequency" },
];

export function HeroBenefitStage() {
  const [selectedMarket, setSelectedMarket] = useState<MarketOption>(MARKETS[0]);
  const [collateral, setCollateral] = useState<number>(10000);
  const [liveYield, setLiveYield] = useState<number>(42.84);

  // Live real-time yield micro-incrementation
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveYield((prev) => +(prev + 0.01).toFixed(2));
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  // Calculate comparative yields
  const daysWaiting = 30;
  const liquidYieldApy = selectedMarket.kaminoApy;
  const earnedYield = ((collateral * (liquidYieldApy / 100)) / 365) * daysWaiting;

  // Scroll parallax effects for high-end cinematic feel
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 100, damping: 20 });
  const stageY = useTransform(smoothY, [0, 600], [0, 30]);
  const stageScale = useTransform(smoothY, [0, 600], [1, 0.98]);

  return (
    <motion.div
      style={{ y: stageY, scale: stageScale }}
      className="relative w-full max-w-5xl mx-auto px-2 sm:px-4 pt-6 sm:pt-8 pb-8 sm:pb-12 z-20 select-none"
    >
      {/* ── Ambient Radial Atmosphere Glows behind the stage ── */}
      <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[750px] h-[350px] bg-gradient-to-r from-violet-500/20 via-purple-500/25 to-blue-500/20 rounded-full blur-3xl -z-10 animate-pulse" />

      {/* ── Floating Satellite Benefit Badge 1: Top Left ── */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden lg:flex absolute -top-5 -left-8 z-30 items-center gap-2 px-4 py-2 rounded-2xl liquid-glass text-[#0F172A] text-xs font-bold shadow-lg border border-white/80"
      >
        <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
          <ShieldCheck size={15} weight="fill" />
        </div>
        <span>Non-Custodial · Cancel Anytime with 100% Yield</span>
      </motion.div>

      {/* ── Floating Satellite Benefit Badge 2: Top Right ── */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden lg:flex absolute -top-5 -right-8 z-30 items-center gap-2 px-4 py-2 rounded-2xl liquid-glass text-[#0F172A] text-xs font-bold shadow-lg border border-white/80"
      >
        <div className="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center text-violet-600">
          <Lightning size={15} weight="fill" />
        </div>
        <span>400ms Jito MEV Private Bundle Execution</span>
      </motion.div>

      {/* ── Floating Satellite Benefit Badge 3: Bottom Right ── */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="hidden lg:flex absolute -bottom-3 -right-4 z-30 items-center gap-2 px-3.5 py-1.5 rounded-2xl liquid-glass text-[#0F172A] text-xs font-bold shadow-lg border border-white/80"
      >
        <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
          <Sparkle size={13} weight="fill" />
        </div>
        <span>Meteora DLMM Turbo: +42.5% APY</span>
      </motion.div>

      {/* ── Main Interactive Benefit Stage Canvas (Liquid Glass Shell) ── */}
      <div className="relative rounded-[36px] bg-gradient-to-b from-[#181528]/95 via-[#120F20]/95 to-[#0D0B18]/95 border border-white/15 p-5 sm:p-7 text-white shadow-2xl backdrop-blur-2xl overflow-hidden">
        {/* Specular Diagonal Sheen across the dashboard */}
        <div className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />

        {/* ── Header: Live Market Selector & Yield Status ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono font-bold text-violet-300 uppercase tracking-wider">
              SELECT SIMULATED LIMIT ORDER:
            </span>
            <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/5">
              {MARKETS.map((m) => (
                <button
                  key={m.symbol}
                  onClick={() => setSelectedMarket(m)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all duration-200 cursor-pointer ${
                    selectedMarket.symbol === m.symbol
                      ? "bg-violet-600 text-white shadow-violet-glow scale-[1.02]"
                      : "text-zinc-400 hover:text-white hover:bg-white/5 active:scale-95"
                  }`}
                >
                  {m.symbol}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-mono font-bold text-emerald-400">
              YIELD ENGINE ACCRUING LIVE
            </span>
          </div>
        </div>

        {/* ── Comparison Stage: The Problem vs The Liquid-Yield Advantage ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-6 items-stretch">
          {/* Left Column: Traditional Limit Order (Dead Capital) */}
          <div className="relative rounded-2xl bg-zinc-950/70 border border-rose-500/20 p-5 sm:p-6 flex flex-col justify-between space-y-5 group hover:border-rose-500/40 transition-colors">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                  <XCircle size={15} weight="fill" />
                  <span>TRADITIONAL DEX LIMIT ORDER</span>
                </span>
                <span className="text-[10px] font-mono text-zinc-500 bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/20">
                  DEAD ESCROW
                </span>
              </div>

              <div className="pt-2 space-y-1">
                <span className="text-xs font-mono text-zinc-400 block">Resting Collateral</span>
                <span className="text-2xl sm:text-3xl font-black font-mono text-zinc-300">
                  ${collateral.toLocaleString()} USDC
                </span>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed">
                Collateral sits completely frozen in static smart contracts while waiting for the dip.
              </p>
            </div>

            {/* Traditional Results Box */}
            <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-zinc-500">Lending APY:</span>
                <span className="font-bold text-rose-400">0.0% APY</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-zinc-500">30-Day Accrued Yield:</span>
                <span className="font-extrabold text-rose-400">$0.00 (Lost Money)</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono pt-1 border-t border-white/5">
                <span className="text-zinc-500">MEV Protection:</span>
                <span className="text-zinc-400">Public Mempool (Sandwich Risk)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Liquid-Yield Smart Order (Active Compounding Stream) */}
          <div className="relative rounded-2xl bg-gradient-to-br from-violet-950/40 via-zinc-900/90 to-zinc-900 border border-violet-500/50 p-5 sm:p-6 flex flex-col justify-between space-y-5 shadow-violet-glow relative overflow-hidden group hover:border-violet-400 transition-all">
            {/* Ambient Corner Beam */}
            <div className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 bg-violet-500/20 rounded-full blur-2xl group-hover:bg-violet-500/30 transition-all" />

            <div className="space-y-3 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-violet-300 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle size={15} weight="fill" className="text-emerald-400" />
                  <span>LIQUID-YIELD SMART ORDER</span>
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/15 px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-bold animate-pulse">
                  +14% ACTIVE APY
                </span>
              </div>

              <div className="pt-2 flex items-baseline justify-between">
                <div>
                  <span className="text-xs font-mono text-zinc-400 block">Resting Collateral</span>
                  <span className="text-2xl sm:text-3xl font-black font-mono text-white">
                    ${collateral.toLocaleString()} USDC
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono text-emerald-400 font-bold block">
                    LIVE ACCRUING YIELD
                  </span>
                  <span className="text-2xl sm:text-3xl font-black font-mono text-emerald-400 tabular-nums">
                    +${liveYield.toFixed(2)}
                  </span>
                </div>
              </div>

              <p className="text-xs text-violet-200/90 leading-relaxed font-normal">
                Collateral automatically generates yield in Kamino reserves and Meteora dynamic DLMM single-bins until execution.
              </p>
            </div>

            {/* Liquid-Yield Results Box */}
            <div className="p-3.5 rounded-xl bg-violet-950/60 border border-violet-500/30 space-y-2 relative z-10">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-zinc-300">Base Kamino Lending APY:</span>
                <span className="font-bold text-violet-300">+{selectedMarket.kaminoApy}% APY</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-zinc-300">Est. 30-Day Free Yield:</span>
                <span className="font-extrabold text-emerald-400">+${earnedYield.toFixed(2)} USDC</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono pt-1 border-t border-white/10">
                <span className="text-zinc-300">Settlement Shield:</span>
                <span className="text-emerald-300 font-semibold flex items-center gap-1">
                  <Lightning size={12} weight="fill" />
                  Private Jito Bundle (0% Slippage)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Interactive Collateral Slider Control (Instant Live Visual Proof) ── */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="w-full sm:w-2/3 space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-zinc-400">Drag to test your collateral size:</span>
              <span className="text-violet-300 font-bold">${collateral.toLocaleString()} USDC</span>
            </div>
            <input
              type="range"
              min="1000"
              max="50000"
              step="1000"
              value={collateral}
              onChange={(e) => setCollateral(Number(e.target.value))}
              className="w-full accent-violet-500 cursor-pointer h-2 bg-zinc-800 rounded-lg hover:brightness-125 transition-all"
            />
            <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
              <span>$1,000</span>
              <span>$25,000</span>
              <span>$50,000</span>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <div className="text-right">
              <span className="text-[10px] font-mono text-zinc-400 block uppercase">
                Potential 30-Day Return:
              </span>
              <span className="text-lg sm:text-xl font-extrabold font-mono text-emerald-400">
                +${earnedYield.toFixed(2)} USDC
              </span>
            </div>
          </div>
        </div>

        {/* ── Integrated Ecosystem Marquee ── */}
        <div className="mt-6 pt-4 border-t border-white/10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]">
          <div className="flex w-max gap-8 animate-marquee">
            <div className="flex gap-8 items-center">
              {ECOSYSTEM_PARTNERS.map((p, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-mono text-zinc-400 bg-white/5 px-3 py-1 rounded-full border border-white/5 whitespace-nowrap">
                  <span className="font-bold text-white">{p.name}</span>
                  <span className="text-violet-400 font-semibold">{p.apy}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-8 items-center" aria-hidden="true">
              {ECOSYSTEM_PARTNERS.map((p, idx) => (
                <div key={`dup-${idx}`} className="flex items-center gap-2 text-xs font-mono text-zinc-400 bg-white/5 px-3 py-1 rounded-full border border-white/5 whitespace-nowrap">
                  <span className="font-bold text-white">{p.name}</span>
                  <span className="text-violet-400 font-semibold">{p.apy}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
