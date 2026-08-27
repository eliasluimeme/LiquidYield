"use client";

import React, { useState, useEffect } from "react";
import { clsx } from "clsx";
import {
  TrendUp,
  ShieldCheck,
  CheckCircle,
  Lightning,
  Flame,
  Vault,
  Sparkle,
} from "@phosphor-icons/react";

export interface PhoneMockupProps {
  step?: 1 | 2 | 3;
  pair?: string;
  price?: number;
  targetPrice?: number;
  collateral?: string;
  apy?: number;
  yieldEarned?: number;
  status?: string;
  stepTitle?: string;
  stepNumber?: string;
  variant?: string;
  className?: string;
}

export function PhoneMockup({
  step = 2,
  pair = "SOL / USDC",
  price = 147.28,
  targetPrice = 120.0,
  collateral = "$10,000 USDC",
  apy = 42.5,
  yieldEarned = 351.1,
  status = "YIELDING",
  className,
}: PhoneMockupProps) {
  // Simulated yield growth ticker
  const [ticker, setTicker] = useState(yieldEarned);

  useEffect(() => {
    if (step === 3 || status === "FILLED") return;
    const interval = setInterval(() => {
      setTicker((prev) => +(prev + 0.01).toFixed(2));
    }, 1400);
    return () => clearInterval(interval);
  }, [step, status]);

  const isFilled = step === 3 || status === "FILLED";
  const isDeposit = step === 1 && status !== "FILLED" && status !== "YIELDING";

  return (
    <div
      className={clsx(
        "relative w-[285px] xs:w-[315px] sm:w-[345px] h-[610px] xs:h-[650px] sm:h-[690px] rounded-[44px] sm:rounded-[50px] p-2.5 sm:p-3 bg-[#0B0D13] border-[3px] sm:border-[4px] border-slate-700/80 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.9),0_0_50px_rgba(124,58,237,0.2)] select-none overflow-hidden flex flex-col justify-between text-white font-sans transition-all duration-500 max-w-[calc(100vw-32px)]",
        className
      )}
    >
      {/* Specular Diagonal Screen Glare */}
      <div className="pointer-events-none absolute inset-0 glass-glare z-30 opacity-40" />

      {/* Screen Inner Bezel Container */}
      <div className="relative w-full h-full rounded-[36px] sm:rounded-[42px] bg-gradient-to-b from-[#141026] via-[#0E0C1C] to-[#080612] p-3 sm:p-4 flex flex-col justify-between overflow-hidden border border-white/10 shadow-inner">
        {/* Dynamic Island */}
        <div className="absolute top-2 sm:top-2.5 left-1/2 -translate-x-1/2 w-28 sm:w-32 h-5 sm:h-6 bg-black rounded-full z-40 flex items-center justify-between px-2 sm:px-2.5 shadow-md border border-white/10">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[8px] sm:text-[9px] font-mono font-bold text-zinc-200">
            {isDeposit ? "PDA ESCROW" : isFilled ? "JITO BUNDLE" : `+${apy}% APY`}
          </span>
          <span className="text-[7px] sm:text-[8px] font-mono text-violet-400 uppercase font-semibold">
            {isDeposit ? "READY" : isFilled ? "SETTLED" : "METEORA"}
          </span>
        </div>

        {/* Top iOS Status Bar */}
        <div className="pt-0.5 px-1 flex items-center justify-between z-20 text-[9px] sm:text-[10px] font-semibold text-zinc-400">
          <span>9:41</span>
          <div className="flex items-center gap-1 text-zinc-400">
            <span className="text-[8px]">●●●</span>
            <span className="font-mono text-[7px] sm:text-[8px] bg-white/10 px-1 py-0.2 rounded font-bold">5G</span>
          </div>
        </div>

        {/* Complete Feature-Packed Mobile Trading Terminal Content */}
        <div className="pt-3 sm:pt-4 flex-1 flex flex-col justify-between z-10 space-y-1.5 sm:space-y-2">
          {/* 1. Header Terminal Brand & Live Pair Selector */}
          <div className="flex items-center justify-between pb-1.5 sm:pb-2 border-b border-white/10">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="relative flex h-5.5 w-5.5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-gradient-to-tr from-violet-600 via-purple-600 to-indigo-500 text-white shadow-md ring-1 ring-white/40 shrink-0">
                <Lightning size={11} weight="fill" />
                <span className="pointer-events-none absolute top-0.5 left-0.5 w-1.5 h-0.5 rounded-full bg-white/70 rotate-[-25deg] blur-[0.3px]" />
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="text-xs sm:text-sm font-black tracking-tight text-white">
                    Liquid<span className="text-violet-400">Yield</span>
                  </span>
                  <span className="px-1 py-0.2 rounded bg-violet-500/20 text-violet-300 text-[7px] font-mono font-bold">
                    SOL
                  </span>
                </div>
                <span className="text-[7.5px] sm:text-[8px] font-mono text-zinc-400 pt-0.5 leading-none">
                  {pair} · Limit Terminal
                </span>
              </div>
            </div>

            <div className="px-1.5 sm:px-2 py-0.5 rounded-lg bg-white/[0.06] border border-white/10 text-right">
              <span className="text-[11px] sm:text-xs font-black font-mono text-white block leading-tight">${price.toFixed(2)}</span>
              <span className="text-[7.5px] sm:text-[8px] font-mono text-emerald-400 font-bold block leading-none">+3.4% 24h</span>
            </div>
          </div>

          {/* 2. Visual Price Action & Limit Target Zone Mini-Graphic */}
          <div className="p-2 sm:p-2.5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1 sm:space-y-1.5 relative overflow-hidden">
            <div className="flex justify-between items-center text-[8.5px] sm:text-[9px] font-mono">
              <span className="text-zinc-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                Target: <strong className="text-violet-300 font-bold">${targetPrice.toFixed(2)} SOL</strong>
              </span>
              <span className="text-emerald-400 font-bold bg-emerald-500/15 px-1.5 py-0.5 rounded text-[8px] sm:text-[9px]">
                -18.5% DIP
              </span>
            </div>

            {/* Mini SVG Trajectory & Yield Zone */}
            <div className="h-8 sm:h-10 w-full relative flex items-center">
              <svg viewBox="0 0 300 40" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="phoneZoneGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Shaded Active Yield Zone */}
                <path d="M 0 15 C 60 10, 120 28, 180 20 C 230 14, 260 30, 300 28 L 300 40 L 0 40 Z" fill="url(#phoneZoneGrad)" />
                {/* Dotted Target Line */}
                <line x1="0" y1="30" x2="300" y2="30" stroke="#8B5CF6" strokeOpacity="0.5" strokeDasharray="3 3" />
                {/* Price Wave Line */}
                <path d="M 0 12 C 60 10, 120 28, 180 20 C 230 14, 260 29, 300 28" fill="none" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />
                {/* Current Active Dot */}
                <circle cx="210" cy="18" r="3.5" fill="#10B981" />
                <circle cx="210" cy="18" r="7" fill="#10B981" opacity="0.3" className="animate-ping" />
              </svg>
              <span className="absolute right-1 top-0.5 text-[7px] sm:text-[8px] font-mono text-emerald-400 font-bold">
                ⚡ Active
              </span>
            </div>

            <div className="flex justify-between items-center text-[8.5px] sm:text-[9px] font-mono pt-0.5 sm:pt-1 border-t border-white/5 text-zinc-400">
              <span>Deposited Collateral:</span>
              <span className="text-white font-bold">{collateral}</span>
            </div>
          </div>

          {/* 3. Dual Strategy Breakdown (Meteora DLMM + Kamino Vault) */}
          <div className="grid grid-cols-2 gap-1.5">
            <div className="p-1.5 sm:p-2 rounded-xl bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-transparent border border-amber-500/30 space-y-0.5">
              <div className="flex items-center gap-1 text-[8.5px] sm:text-[9px] font-bold text-amber-200 truncate">
                <Flame size={11} weight="fill" className="text-orange-400 shrink-0" />
                <span>Meteora DLMM</span>
              </div>
              <span className="text-[11px] sm:text-xs font-black font-mono text-emerald-400 block">+42.5% APY</span>
              <span className="text-[7.5px] sm:text-[8px] text-zinc-400 font-mono block">Swap Fees</span>
            </div>

            <div className="p-1.5 sm:p-2 rounded-xl bg-gradient-to-br from-blue-500/15 via-indigo-500/10 to-transparent border border-blue-500/30 space-y-0.5">
              <div className="flex items-center gap-1 text-[8.5px] sm:text-[9px] font-bold text-blue-200 truncate">
                <Vault size={11} weight="fill" className="text-blue-400 shrink-0" />
                <span>Kamino Vault</span>
              </div>
              <span className="text-[11px] sm:text-xs font-black font-mono text-blue-400 block">+8.7% APY</span>
              <span className="text-[7.5px] sm:text-[8px] text-zinc-400 font-mono block">Lending</span>
            </div>
          </div>

          {/* 4. HERO FREE ACCRUED PROFIT POWER CARD */}
          <div className="p-2.5 sm:p-3 rounded-2xl bg-gradient-to-b from-[#221740] via-[#17122C] to-[#0F0C1E] border-2 border-emerald-500/40 text-center space-y-0.5 sm:space-y-1 relative overflow-hidden shadow-xl">
            <div className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 bg-emerald-500/20 rounded-full blur-xl" />

            <div className="flex justify-between items-center px-1 text-[8px] sm:text-[9px] font-mono">
              <span className="text-zinc-400 uppercase font-bold flex items-center gap-1">
                <Sparkle size={10} weight="fill" className="text-emerald-400" />
                FREE ACCRUED PROFIT
              </span>
              <span className="px-1.5 py-0.2 sm:py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[7px] sm:text-[8px] font-bold">
                100% RETAINED
              </span>
            </div>

            <div className="text-xl xs:text-2xl sm:text-3xl font-black font-mono text-emerald-400 tracking-tight py-0.5">
              +${ticker.toFixed(2)} USDC
            </div>

            <div className="flex justify-between text-[8px] sm:text-[9px] font-mono text-zinc-300 px-1 pt-0.5 sm:pt-1 border-t border-white/10">
              <span className="text-violet-300 font-bold">+$11.64 / day auto</span>
              <span className="text-emerald-400 font-bold">$0 DEX Loss</span>
            </div>
          </div>

          {/* 5. Direct Profit Comparison Callout */}
          <div className="p-1.5 sm:p-2 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between text-[8px] sm:text-[9px] font-mono gap-1">
            <span className="text-zinc-400 truncate">DEX Orders: <span className="line-through text-rose-400">$0</span></span>
            <span className="text-emerald-400 font-extrabold truncate">+${ticker.toFixed(2)} Extra</span>
          </div>

          {/* 6. Execution & Security Trust Bar */}
          <div className="grid grid-cols-2 gap-1.5 text-[8px] sm:text-[9px] font-mono">
            <div className="p-1 sm:p-1.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-1 text-zinc-300 truncate">
              <ShieldCheck size={11} weight="fill" className="text-emerald-400 shrink-0" />
              <span className="truncate">Anchor PDA</span>
            </div>
            <div className="p-1 sm:p-1.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-1 text-zinc-300 truncate">
              <Lightning size={11} weight="fill" className="text-violet-400 shrink-0" />
              <span className="truncate">380ms Jito</span>
            </div>
          </div>

          {/* 7. Terminal Action CTA Button */}
          <div className="pt-0.5">
            <div className="w-full py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 font-mono text-[9.5px] sm:text-[11px] font-bold text-white text-center flex items-center justify-center gap-1.5 shadow-violet-glow shadow-md border border-white/20 truncate">
              <CheckCircle size={13} weight="fill" className="shrink-0" />
              <span className="truncate">Auto-Compounding & Ready</span>
            </div>
          </div>
        </div>

        {/* Screen Bottom Home Indicator Bar */}
        <div className="pt-1.5 sm:pt-2 flex justify-center z-20">
          <div className="w-24 sm:w-28 h-1 bg-zinc-600 rounded-full" />
        </div>
      </div>
    </div>
  );
}
