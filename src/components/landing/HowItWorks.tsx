"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  CurrencyDollar,
  Lightning,
  Sparkle,
  ArrowUpRight,
  ShieldCheck,
  Flame,
  Vault,
  CheckCircle,
  LockKey,
} from "@phosphor-icons/react";

export function HowItWorks() {
  const [liveYield, setLiveYield] = useState<number>(349.32);

  // Micro ticker for Step 2 visual
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveYield((prev) => +(prev + 0.01).toFixed(2));
    }, 1400);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="how-it-works" className="relative py-16 sm:py-32 bg-[#F8FAFD] text-[#0F172A] overflow-hidden">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-18">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5 sm:space-y-4 px-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-violet-800 text-xs font-mono font-bold tracking-wider uppercase shadow-xs">
            <Sparkle size={13} weight="fill" className="text-violet-600" />
            <span>HOW IT WORKS</span>
          </div>

          <h2 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0F172A]">
            Three Atomic Steps. <br />
            <span className="text-hero-gradient">Zero Idle Collateral.</span>
          </h2>

          <p className="text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            Your collateral never sits dead in static escrow. It compounds continuously across Meteora DLMM single-bins and Kamino lending reserves until execution.
          </p>
        </div>

        {/* 3-Card Bento Grid with Balanced Selling Color Accents */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {/* ──────────────── CARD 1: SMART ESCROW DEPOSIT ──────────────── */}
          <div className="group rounded-3xl bg-white p-5 sm:p-7 md:p-8 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative">
            {/* Header Content */}
            <div className="space-y-3 pb-5 sm:pb-6">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-violet-50 text-violet-600 border border-violet-200/60 flex items-center justify-center group-hover:scale-105 transition-transform shadow-2xs">
                  <CurrencyDollar size={20} weight="bold" />
                </div>
                <span className="text-xs font-mono font-bold text-violet-700 bg-violet-50 px-3 py-1 rounded-full border border-violet-200/80">
                  STEP 01
                </span>
              </div>

              <div>
                <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-[#0F172A]">
                  Set Target & Deposit Collateral
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed sm:min-h-[44px]">
                  Select your pair and target price. Collateral is deposited directly into your isolated, non-custodial Solana PDA.
                </p>
              </div>
            </div>

            {/* Visual Box 1: Smart Escrow PDA Blueprint */}
            <div className="min-h-[210px] sm:min-h-[225px] rounded-2xl bg-gradient-to-b from-violet-50/30 via-white to-slate-50/70 p-3.5 sm:p-4.5 border border-slate-200/90 shadow-2xs relative flex flex-col justify-between gap-2.5">
              {/* Row 1: Header */}
              <div className="flex justify-between items-center pb-2 border-b border-slate-200/80 text-xs font-mono">
                <div className="flex items-center gap-1.5 text-slate-900 font-bold">
                  <LockKey size={14} weight="fill" className="text-violet-600 shrink-0" />
                  <span>Solana Order PDA</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[9px] sm:text-[10px] font-bold shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  NON-CUSTODIAL
                </span>
              </div>

              {/* Row 2: Split Stat Metric Boxes */}
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs space-y-0.5">
                  <span className="text-[9px] sm:text-[10px] font-mono text-slate-500 uppercase block font-medium">Principal</span>
                  <span className="text-sm xs:text-base sm:text-lg font-black font-mono text-[#0F172A] block truncate">$10,000 USDC</span>
                  <span className="text-[8px] sm:text-[9px] text-emerald-600 font-mono block font-semibold">0% Lockup</span>
                </div>

                <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs space-y-0.5 text-right">
                  <span className="text-[9px] sm:text-[10px] font-mono text-slate-500 uppercase block font-medium">Target Price</span>
                  <span className="text-sm xs:text-base sm:text-lg font-black font-mono text-violet-700 block truncate">$120.00 SOL</span>
                  <span className="text-[8px] sm:text-[9px] text-slate-500 font-mono block font-medium">-18.5% Dip</span>
                </div>
              </div>

              {/* Row 3: Hero Guarantee Strip */}
              <div className="min-h-[38px] px-2.5 sm:px-3 py-1 rounded-xl bg-violet-50/70 border border-violet-100 flex flex-wrap sm:flex-nowrap items-center justify-between gap-1 text-[10px] sm:text-xs font-mono shadow-2xs">
                <div className="flex items-center gap-1.5 text-violet-900 font-bold">
                  <ShieldCheck size={14} weight="fill" className="text-violet-600 shrink-0" />
                  <span>Anchor Smart Escrow</span>
                </div>
                <span className="text-[9px] sm:text-[10px] text-violet-700 font-medium">Cancel Anytime · $0 Fee</span>
              </div>
            </div>
          </div>

          {/* ──────────────── CARD 2: DUAL YIELD ROUTING (HERO PROFIT CARD) ──────────────── */}
          <div className="group rounded-3xl bg-white p-5 sm:p-7 md:p-8 border-2 border-amber-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative">
            {/* Header Content */}
            <div className="space-y-3 pb-5 sm:pb-6">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-amber-50 text-amber-600 border border-amber-200/70 flex items-center justify-center group-hover:scale-105 transition-transform shadow-2xs">
                  <Flame size={20} weight="fill" className="text-orange-500" />
                </div>
                <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  STEP 02
                </span>
              </div>

              <div>
                <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-[#0F172A]">
                  Earn Meteora & Kamino APY
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed sm:min-h-[44px]">
                  Collateral auto-deploys into dynamic Meteora DLMM swap bins (+42.5% APY) and Kamino lending reserves (+8.7% APY). Zero idle capital.
                </p>
              </div>
            </div>

            {/* Visual Box 2: Dual Yield Router */}
            <div className="min-h-[210px] sm:min-h-[225px] rounded-2xl bg-gradient-to-b from-amber-50/20 via-white to-emerald-50/20 p-3.5 sm:p-4.5 border border-slate-200/90 shadow-2xs relative flex flex-col justify-between gap-2.5">
              {/* Row 1: Header */}
              <div className="flex justify-between items-center pb-2 border-b border-slate-200/80 text-xs font-mono">
                <div className="flex items-center gap-1.5 text-slate-900 font-bold">
                  <Flame size={14} weight="fill" className="text-orange-500 shrink-0" />
                  <span>Dual Yield Engine</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[9px] sm:text-[10px] font-bold shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shrink-0" />
                  AUTO-COMPOUNDING
                </span>
              </div>

              {/* Row 2: Split Stat Metric Boxes */}
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-amber-200/80 shadow-2xs space-y-0.5">
                  <div className="flex items-center gap-1 text-[9px] sm:text-[10px] font-mono font-bold text-amber-900">
                    <Flame size={12} weight="fill" className="text-orange-500 shrink-0" />
                    <span>Meteora DLMM</span>
                  </div>
                  <span className="text-sm xs:text-base sm:text-lg font-black font-mono text-emerald-600 block truncate">+42.5% APY</span>
                  <span className="text-[8px] sm:text-[9px] text-slate-500 font-mono block">Swap Fees</span>
                </div>

                <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-blue-200/80 shadow-2xs space-y-0.5">
                  <div className="flex items-center gap-1 text-[9px] sm:text-[10px] font-mono font-bold text-blue-900">
                    <Vault size={12} weight="fill" className="text-blue-600 shrink-0" />
                    <span>Kamino Vault</span>
                  </div>
                  <span className="text-sm xs:text-base sm:text-lg font-black font-mono text-blue-600 block truncate">+8.7% APY</span>
                  <span className="text-[8px] sm:text-[9px] text-slate-500 font-mono block">Lending</span>
                </div>
              </div>

              {/* Row 3: Hero Profit Counter Strip */}
              <div className="min-h-[38px] px-2.5 sm:px-3 py-1 rounded-xl bg-emerald-50/90 border border-emerald-200 flex flex-wrap sm:flex-nowrap items-center justify-between gap-1 text-[10px] sm:text-xs font-mono shadow-2xs">
                <div className="flex items-center gap-1.5 text-emerald-950 font-bold">
                  <span className="text-xs sm:text-sm font-black text-emerald-600">+${liveYield.toFixed(2)} USDC</span>
                </div>
                <span className="text-[9px] sm:text-[10px] text-emerald-700 font-semibold">+$11.64/day Compound</span>
              </div>
            </div>
          </div>

          {/* ──────────────── CARD 3: ATOMIC JITO MEV SETTLEMENT ──────────────── */}
          <div className="group rounded-3xl bg-white p-5 sm:p-7 md:p-8 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative md:col-span-2 lg:col-span-1">
            {/* Header Content */}
            <div className="space-y-3 pb-5 sm:pb-6">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200/60 flex items-center justify-center group-hover:scale-105 transition-transform shadow-2xs">
                  <CheckCircle size={20} weight="bold" />
                </div>
                <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/80">
                  STEP 03
                </span>
              </div>

              <div>
                <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-[#0F172A]">
                  Atomic Jito MEV Execution
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed sm:min-h-[44px]">
                  When target price triggers, private Jito bundles execute atomic unwinds with 0% sandwich slippage. You keep 100% of earned yield.
                </p>
              </div>
            </div>

            {/* Visual Box 3: Execution Settlement Receipt */}
            <div className="min-h-[210px] sm:min-h-[225px] rounded-2xl bg-gradient-to-b from-emerald-50/30 via-white to-teal-50/30 p-3.5 sm:p-4.5 border border-slate-200/90 shadow-2xs relative flex flex-col justify-between gap-2.5">
              {/* Row 1: Header */}
              <div className="flex justify-between items-center pb-2 border-b border-slate-200/80 text-xs font-mono">
                <div className="flex items-center gap-1.5 text-slate-900 font-bold">
                  <CheckCircle size={14} weight="fill" className="text-emerald-600 shrink-0" />
                  <span className="truncate">Executed at $120.00</span>
                </div>
                <span className="text-[9px] sm:text-[10px] font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-full border border-violet-200/60 shrink-0">
                  380ms SUB-SEC
                </span>
              </div>

              {/* Row 2: Split Stat Metric Boxes */}
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs space-y-0.5">
                  <span className="text-[9px] sm:text-[10px] font-mono text-slate-500 uppercase block font-medium">Bought Tokens</span>
                  <span className="text-sm xs:text-base sm:text-lg font-black font-mono text-[#0F172A] block truncate">83.33 SOL</span>
                  <span className="text-[8px] sm:text-[9px] text-slate-500 font-mono block">Jupiter Route</span>
                </div>

                <div className="p-2 sm:p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80 shadow-2xs space-y-0.5 text-right">
                  <span className="text-[9px] sm:text-[10px] font-mono text-emerald-800 uppercase block font-bold">Yield Retained</span>
                  <span className="text-sm xs:text-base sm:text-lg font-black font-mono text-emerald-600 block truncate">+$349.32</span>
                  <span className="text-[8px] sm:text-[9px] text-emerald-700 font-mono block font-medium">100% Free Profit</span>
                </div>
              </div>

              {/* Row 3: Hero Guarantee Strip */}
              <div className="min-h-[38px] px-2.5 sm:px-3 py-1 rounded-xl bg-emerald-50/70 border border-emerald-100 flex flex-wrap sm:flex-nowrap items-center justify-between gap-1 text-[10px] sm:text-xs font-mono shadow-2xs">
                <div className="flex items-center gap-1.5 text-emerald-950 font-bold">
                  <Lightning size={14} weight="fill" className="text-emerald-600 shrink-0" />
                  <span>Private Jito Bundle</span>
                </div>
                <span className="text-[9px] sm:text-[10px] text-emerald-700 font-bold">0% Sandwich Loss</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Full-Width Pill Banner */}
        <div className="rounded-2xl sm:rounded-full bg-white border border-slate-200/90 shadow-sm p-4 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center md:text-left">
            <div className="hidden sm:flex flex-shrink-0 w-11 h-11 rounded-full bg-gradient-to-tr from-violet-600 to-purple-500 items-center justify-center text-white shadow-xs">
              <Lightning size={22} weight="fill" />
            </div>
            <div>
              <span className="text-sm sm:text-base font-bold text-[#0F172A] block">
                Liquid-Yield redefines limit trading by putting every dollar of dormant collateral to work.
              </span>
              <span className="text-xs sm:text-sm text-slate-500">
                Non-custodial PDA, cancel anytime with full principal and 100% of accumulated yield intact.
              </span>
            </div>
          </div>

          <Link
            href="/terminal"
            className="w-full md:w-auto flex-shrink-0 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 px-6 sm:px-7 py-3 text-sm font-bold text-white transition-all duration-300 hover:brightness-110 shadow-violet-glow hover:shadow-xl hover:scale-[1.04] active:scale-[0.96] border border-white/20"
          >
            <span>Launch Terminal</span>
            <ArrowUpRight size={15} weight="bold" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
