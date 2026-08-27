"use client";

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  GlobeHemisphereWest,
  HourglassHigh,
  ChartPieSlice,
  ShieldWarning,
  Sparkle,
  Flame,
  Vault,
  Lightning,
  ArrowRight,
} from "@phosphor-icons/react";

export function Problem() {
  const [liveYield, setLiveYield] = useState<number>(352.89);

  // Live micro compounding ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveYield((prev) => +(prev + 0.01).toFixed(2));
    }, 1400);
    return () => clearInterval(timer);
  }, []);

  const comparisonPillars = [
    {
      icon: GlobeHemisphereWest,
      color: "from-violet-500 to-purple-600",
      feature: "Capital Productivity",
      standard: "0% Static Lockup",
      liquidYield: "+42.5% DLMM Yield",
      description:
        "Standard orderbooks freeze your funds for $0.00. Liquid-Yield auto-deploys resting capital into active Meteora DLMM swap bins.",
    },
    {
      icon: HourglassHigh,
      color: "from-rose-500 to-red-600",
      feature: "Dormant Time Value",
      standard: "Weeks of $0 Loss",
      liquidYield: "+$11.64 / Day Pace",
      description:
        "Sideways markets no longer waste your time. Every unfulfilled second compounds continuous yield directly into your account.",
    },
    {
      icon: ChartPieSlice,
      color: "from-cyan-500 to-blue-600",
      feature: "Execution Payout",
      standard: "Tokens Only",
      liquidYield: "Tokens + 100% Yield",
      description:
        "When your target price executes, you receive the purchased tokens PLUS 100% of all accrued profit with zero platform deductions.",
    },
    {
      icon: ShieldWarning,
      color: "from-amber-400 to-orange-500",
      feature: "MEV & Slippage Protection",
      standard: "Public Mempool Risk",
      liquidYield: "380ms Jito Private",
      description:
        "Resting orders execute through private Jito block bundles, bypassing public mempools to guarantee 0% sandwich bot loss.",
    },
  ];

  return (
    <section
      id="opportunity-cost"
      className="relative py-16 sm:py-32 bg-white text-[#0F172A] overflow-hidden"
    >
      {/* Multi-Hue Ambient Lighting */}
      <div className="pointer-events-none absolute top-1/4 right-10 w-[550px] h-[550px] bg-gradient-to-tr from-violet-300/30 via-purple-100/20 to-transparent rounded-full blur-[120px] -z-10" />
      <div className="pointer-events-none absolute bottom-1/4 right-32 w-[450px] h-[450px] bg-gradient-to-bl from-emerald-300/25 via-cyan-100/20 to-transparent rounded-full blur-[110px] -z-10" />

      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Top Split Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-10 sm:pb-16 border-b border-slate-200/80">
          <div className="max-w-2xl space-y-3.5 sm:space-y-4">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-mono font-bold tracking-wider uppercase shadow-xs">
              <Sparkle size={13} weight="fill" className="text-violet-600" />
              <span>THE OPPORTUNITY COST & ADVANTAGE</span>
            </div>

            <h2 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-black tracking-[-0.035em] leading-[1.02] text-[#0F172A]">
              Waiting For The Right Price <br />
              <span className="text-hero-gradient">
                Shouldn&apos;t Cost Your Capital.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-lg text-slate-600 leading-relaxed font-normal">
            Traders lose 8–42% APY every single day leaving resting collateral in
            unfulfilled DEX queues. Liquid-Yield transforms every dollar of
            dormant limit order collateral into an active yield stream.
          </p>
        </div>

        {/* 2-Column Grid: Left Standard vs Liquid-Yield Comparison Matrix + Right Liquid Glass Circuit */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 pt-10 sm:pt-16 items-center">
          {/* ──────────────── LEFT COLUMN: SLEEK COMPARISON TRANSFORMATION PILLARS ──────────────── */}
          <div className="lg:col-span-6 space-y-3">
            {comparisonPillars.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="p-3.5 sm:p-4.5 rounded-2xl border border-slate-100 hover:border-slate-200/80 hover:bg-slate-50/80 transition-all duration-300 flex items-start sm:items-center gap-3.5 sm:gap-4 group"
                >
                  <div
                    className={`flex-shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr ${item.color} text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform mt-0.5 sm:mt-0`}
                  >
                    <Icon size={20} weight="fill" />
                  </div>

                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                      <h3 className="text-sm sm:text-base font-bold tracking-tight text-[#0F172A] truncate">
                        {item.feature}
                      </h3>

                      {/* Visual Metric Transformation Pill */}
                      <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-mono font-bold shrink-0">
                        <span className="px-1.5 sm:px-2 py-0.5 rounded-md bg-rose-50 text-rose-600 line-through border border-rose-200/60">
                          {item.standard}
                        </span>
                        <ArrowRight size={10} className="text-slate-400 shrink-0" />
                        <span className="px-1.5 sm:px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-300 shadow-2xs">
                          {item.liquidYield}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal line-clamp-3 sm:line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ──────────────── RIGHT COLUMN: PERFECTLY ALIGNED LIQUID GLASS CIRCUIT (Fully responsive proportional scaling) ──────────────── */}
          <div className="lg:col-span-6 relative w-full flex items-center justify-center overflow-hidden py-4 sm:py-0">
            <div className="relative w-[560px] h-[340px] flex items-center justify-center select-none scale-[0.62] min-[400px]:scale-[0.74] min-[500px]:scale-[0.88] sm:scale-100 origin-center my-[-45px] min-[400px]:my-[-30px] sm:my-0">
              {/* Background SVG Fluid Conduits (Aligned precisely with capsule ports) */}
              <svg
                viewBox="0 0 560 340"
                className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
                fill="none"
              >
                <defs>
                  {/* Upper Fluid Gradient (Amber / Emerald) */}
                  <linearGradient id="streamUpperPerfect" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.9" />
                    <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0.95" />
                  </linearGradient>

                  {/* Lower Fluid Gradient (Blue / Cyan) */}
                  <linearGradient id="streamLowerPerfect" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.95" />
                  </linearGradient>

                  {/* Vertical Feeder Gradient */}
                  <linearGradient id="feederVerticalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#10B981" stopOpacity="1" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.9" />
                  </linearGradient>

                  {/* Frosted Outer Tube Stroke */}
                  <linearGradient id="pipeCasingPerfect" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0.6" />
                  </linearGradient>
                </defs>

                {/* ── 1. FROSTED CASING RAILS (Passes through capsule centers: Top y=35, Bottom y=305) ── */}
                <path
                  d="M 135 170 C 175 170, 195 35, 280 35 C 365 35, 385 170, 425 170"
                  stroke="url(#pipeCasingPerfect)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  className="filter drop-shadow-xs"
                />
                <path
                  d="M 135 170 C 175 170, 195 305, 280 305 C 365 305, 385 170, 425 170"
                  stroke="url(#pipeCasingPerfect)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  className="filter drop-shadow-xs"
                />

                {/* Vertical Feeder Stream Rails into Center Reactor */}
                <line
                  x1="280"
                  y1="54"
                  x2="280"
                  y2="135"
                  stroke="url(#pipeCasingPerfect)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <line
                  x1="280"
                  y1="205"
                  x2="280"
                  y2="286"
                  stroke="url(#pipeCasingPerfect)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />

                {/* ── 2. ANIMATED PULSING LIQUID STREAMS ── */}
                <motion.path
                  d="M 135 170 C 175 170, 195 35, 280 35 C 365 35, 385 170, 425 170"
                  stroke="url(#streamUpperPerfect)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                <motion.path
                  d="M 135 170 C 175 170, 195 305, 280 305 C 365 305, 385 170, 425 170"
                  stroke="url(#streamLowerPerfect)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
                />

                {/* Animated Vertical Inflow Streams into Center Reactor */}
                <motion.line
                  x1="280"
                  y1="54"
                  x2="280"
                  y2="135"
                  stroke="url(#feederVerticalGrad)"
                  strokeWidth="2.5"
                  strokeDasharray="4 4"
                  initial={{ strokeDashoffset: 0 }}
                  animate={{ strokeDashoffset: -24 }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                />
                <motion.line
                  x1="280"
                  y1="286"
                  x2="280"
                  y2="205"
                  stroke="url(#feederVerticalGrad)"
                  strokeWidth="2.5"
                  strokeDasharray="4 4"
                  initial={{ strokeDashoffset: 0 }}
                  animate={{ strokeDashoffset: -24 }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                />
              </svg>

              {/* ── 1. INBOUND COLLATERAL CAPSULE (LEFT: Right edge at x=135, y=170) ── */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 z-20">
                <div className="liquid-glass liquid-glass-shimmer px-3.5 py-2.5 rounded-2xl flex items-center gap-2.5 border border-white/80 shadow-[0_8px_32px_0_rgba(31,38,135,0.08),inset_0_1px_1px_rgba(255,255,255,0.95)] hover:scale-105 transition-all duration-300">
                  <div className="pointer-events-none absolute top-0 inset-x-3 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />

                  <div className="text-left">
                    <span className="text-[9px] font-mono font-bold text-slate-500 uppercase block leading-none">
                      Deposit
                    </span>
                    <span className="text-xs font-black font-mono text-[#0F172A] block pt-0.5 leading-tight">
                      $10,000 USDC
                    </span>
                  </div>

                  <div className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-violet-600 via-purple-600 to-indigo-500 text-white shadow-md ring-1 ring-white/50 shrink-0">
                    <Sparkle size={13} weight="fill" />
                    <span className="pointer-events-none absolute top-0.5 left-0.5 w-1.5 h-0.5 rounded-full bg-white/70 rotate-[-25deg] blur-[0.3px]" />
                  </div>
                </div>
              </div>

              {/* ── 2. METEORA DLMM CAPSULE (TOP: Center at x=280, y=35) ── */}
              <div className="absolute top-[16px] left-1/2 -translate-x-1/2 z-20">
                <div className="liquid-glass liquid-glass-shimmer px-4 py-2 rounded-full flex items-center gap-2 border border-amber-300/80 shadow-[0_8px_24px_0_rgba(245,158,11,0.12),inset_0_1px_1px_rgba(255,255,255,0.95)] hover:scale-105 transition-all duration-300">
                  <div className="pointer-events-none absolute top-0 inset-x-4 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />

                  <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-2xs">
                    <Flame size={12} weight="fill" />
                  </div>
                  <span className="text-xs font-bold text-amber-950">
                    Meteora DLMM
                  </span>
                  <span className="text-xs font-mono font-black text-emerald-700 bg-emerald-500/15 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                    +42.5% APY
                  </span>
                </div>
              </div>

              {/* ── 3. CENTER ACCRUED YIELD REACTOR (COMPACT OBSIDIAN DARK GLASS) ── */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="w-[180px] sm:w-[190px] px-3.5 py-2.5 rounded-xl bg-[#060810] border-2 border-emerald-500/50 shadow-[0_16px_40px_rgba(0,0,0,0.65),0_0_25px_rgba(16,185,129,0.3)] flex flex-col items-center text-center space-y-0.5 hover:scale-105 transition-all duration-300 relative overflow-hidden">
                  {/* Internal Emerald Specular Atmosphere */}
                  <div className="pointer-events-none absolute -top-6 -right-6 w-20 h-20 bg-emerald-500/20 rounded-full blur-lg" />

                  <span className="text-[8px] sm:text-[9px] font-mono text-emerald-400 font-extrabold uppercase tracking-wider flex items-center gap-1 leading-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-sm" />
                    FREE ACCRUED YIELD
                  </span>
                  <span className="text-base sm:text-lg font-black font-mono text-[#10B981] tracking-tight drop-shadow-[0_2px_10px_rgba(16,185,129,0.5)] leading-none py-0.5">
                    +${liveYield.toFixed(2)} USDC
                  </span>
                  <span className="text-[8px] font-mono text-zinc-300 font-medium block leading-none">
                    +$11.64 / day auto-compound
                  </span>
                </div>
              </div>

              {/* ── 4. KAMINO VAULT CAPSULE (BOTTOM: Center at x=280, y=305) ── */}
              <div className="absolute bottom-[16px] left-1/2 -translate-x-1/2 z-20">
                <div className="liquid-glass liquid-glass-shimmer px-4 py-2 rounded-full flex items-center gap-2 border border-blue-300/80 shadow-[0_8px_24px_0_rgba(59,130,246,0.12),inset_0_1px_1px_rgba(255,255,255,0.95)] hover:scale-105 transition-all duration-300">
                  <div className="pointer-events-none absolute top-0 inset-x-4 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />

                  <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-2xs">
                    <Vault size={12} weight="fill" />
                  </div>
                  <span className="text-xs font-bold text-blue-950">
                    Kamino Vault
                  </span>
                  <span className="text-xs font-mono font-black text-blue-700 bg-blue-500/15 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-blue-500/30">
                    +8.7% APY
                  </span>
                </div>
              </div>

              {/* ── 5. JITO ATOMIC SETTLEMENT CAPSULE (RIGHT: Left edge at x=425, y=170) ── */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20">
                <div className="liquid-glass liquid-glass-shimmer px-3.5 py-2.5 rounded-2xl flex items-center gap-2.5 border border-emerald-300/80 shadow-[0_8px_32px_0_rgba(16,185,129,0.12),inset_0_1px_1px_rgba(255,255,255,0.95)] hover:scale-105 transition-all duration-300">
                  <div className="pointer-events-none absolute top-0 inset-x-3 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />

                  <div className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-emerald-600 via-teal-600 to-emerald-400 text-white shadow-md ring-1 ring-white/50 shrink-0">
                    <Lightning size={13} weight="fill" />
                    <span className="pointer-events-none absolute top-0.5 left-0.5 w-1.5 h-0.5 rounded-full bg-white/70 rotate-[-25deg] blur-[0.3px]" />
                  </div>

                  <div>
                    <span className="text-[9px] font-mono font-bold text-slate-500 uppercase block leading-none">
                      Jito Settle
                    </span>
                    <span className="text-xs font-black font-mono text-emerald-600 block pt-0.5 leading-tight">
                      380ms Atomic
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
