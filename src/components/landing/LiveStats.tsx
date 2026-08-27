"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Trophy, ArrowUpRight, TrendUp } from "@phosphor-icons/react";
import { AtmosphericBackground } from "@/components/layout/AtmosphericBackground";

type TimeRange = "Daily" | "Weekly" | "Monthly" | "Yearly";

interface ChartConfig {
  yLabels: string[];
  xLabels: string[];
  pathD: string;
  areaD: string;
  dotX: number;
  dotY: number;
  peakValue: string;
  growthBadge: string;
}

const TIMEFRAME_DATA: Record<TimeRange, ChartConfig> = {
  Daily: {
    yLabels: ["$60.00", "$50.00", "$40.00", "$30.00", "$20.00", "$10.00"],
    xLabels: [
      "00:00",
      "04:00",
      "08:00",
      "12:00",
      "16:00",
      "20:00",
      "24:00",
    ],
    pathD:
      "M 20 145 C 70 148, 120 125, 180 115 C 240 105, 290 120, 360 85 C 430 50, 490 55, 570 32 C 620 18, 660 14, 690 10",
    areaD:
      "M 20 145 C 70 148, 120 125, 180 115 C 240 105, 290 120, 360 85 C 430 50, 490 55, 570 32 C 620 18, 660 14, 690 10 L 690 190 L 20 190 Z",
    dotX: 570,
    dotY: 32,
    peakValue: "+$64.20/day",
    growthBadge: "Compounding",
  },
  Weekly: {
    yLabels: ["$400", "$320", "$240", "$160", "$80", "$20"],
    xLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    pathD:
      "M 20 155 C 90 140, 160 120, 240 90 C 320 60, 400 70, 480 35 C 560 18, 630 12, 690 8",
    areaD:
      "M 20 155 C 90 140, 160 120, 240 90 C 320 60, 400 70, 480 35 C 560 18, 630 12, 690 8 L 690 190 L 20 190 Z",
    dotX: 560,
    dotY: 18,
    peakValue: "+$449.40/wk",
    growthBadge: "+42.5% DLMM",
  },
  Monthly: {
    yLabels: ["$2,000", "$1,600", "$1,200", "$800", "$400", "$100"],
    xLabels: ["W1", "W2", "W3", "W4", "W5"],
    pathD:
      "M 20 160 C 120 140, 230 105, 340 70 C 450 38, 560 18, 690 6",
    areaD:
      "M 20 160 C 120 140, 230 105, 340 70 C 450 38, 560 18, 690 6 L 690 190 L 20 190 Z",
    dotX: 490,
    dotY: 28,
    peakValue: "+$1,920/mo",
    growthBadge: "Dual Engine",
  },
  Yearly: {
    yLabels: ["$6,000", "$5,000", "$4,000", "$3,000", "$2,000", "$1,000"],
    xLabels: ["M01", "M03", "M06", "M09", "M12"],
    pathD:
      "M 20 170 C 150 150, 280 100, 430 45 C 550 15, 620 8, 690 4",
    areaD:
      "M 20 170 C 150 150, 280 100, 430 45 C 550 15, 620 8, 690 4 L 690 190 L 20 190 Z",
    dotX: 550,
    dotY: 15,
    peakValue: "+$5,432/yr",
    growthBadge: "Compounding",
  },
};

export function LiveStats() {
  const [timeRange, setTimeRange] = useState<TimeRange>("Daily");
  const activeConfig = TIMEFRAME_DATA[timeRange];

  return (
    <section id="protocol-stats" className="relative w-full overflow-hidden">
      <AtmosphericBackground variant="reflective-water" className="py-16 sm:py-28 px-4 sm:px-6 lg:px-8 relative">
        {/* Chromatic Backlight Orbs */}
        <div className="pointer-events-none absolute top-1/4 -left-20 w-[500px] h-[500px] bg-gradient-to-tr from-violet-400/30 to-indigo-300/25 rounded-full blur-[100px]" />
        <div className="pointer-events-none absolute top-1/3 right-0 w-[550px] h-[550px] bg-gradient-to-bl from-cyan-400/25 via-emerald-300/20 to-transparent rounded-full blur-[110px]" />
        <div className="pointer-events-none absolute bottom-10 left-1/3 w-[600px] h-[300px] bg-gradient-to-r from-purple-400/20 via-pink-300/15 to-blue-400/20 rounded-full blur-[100px]" />

        <div className="mx-auto max-w-[1320px] flex flex-col items-center text-center space-y-10 sm:space-y-16 relative z-10">
          {/* Section Header */}
          <div className="space-y-3 sm:space-y-3.5 max-w-2xl mx-auto px-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-violet-800 text-xs font-mono font-bold tracking-wider uppercase shadow-xs">
              <Trophy size={13} weight="fill" className="text-violet-600" />
              <span>YIELD MODELING & PERFORMANCE</span>
            </div>
            <h2 className="text-3xl xs:text-4xl sm:text-5xl font-black tracking-tight text-[#0F172A]">
              Engineered for Max APY. <br />
              <span className="text-hero-gradient">Zero Idle Collateral.</span>
            </h2>
            <p className="text-xs sm:text-base text-slate-600 font-normal max-w-xl mx-auto">
              Simulated compounding yield generation across Meteora DLMM swap bins and Kamino lending reserves before atomic execution.
            </p>
          </div>

          {/* ──────────────── MODULAR BENTO GRID (Light Transparent Glassmorphism Cards) ──────────────── */}
          <div className="w-full max-w-[1240px] space-y-4 sm:space-y-5 text-left">
            {/* ── ROW 1: 3 COMPACT METRIC TILES ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
              {/* Tile 1: Projected Max APY */}
              <div className="relative rounded-2xl sm:rounded-[24px] bg-white/40 backdrop-blur-2xl backdrop-saturate-150 border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.07),inset_0_1px_1px_rgba(255,255,255,0.9)] p-5 sm:p-7 flex flex-col justify-between space-y-3 sm:space-y-4 overflow-hidden group hover:bg-white/50 hover:shadow-[0_16px_40px_0_rgba(31,38,135,0.12)] hover:-translate-y-0.5 transition-all duration-300">
                <div className="pointer-events-none absolute top-0 inset-x-4 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />

                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm font-semibold text-slate-700">Projected Peak APY</span>
                  <span className="px-2 sm:px-2.5 py-0.5 rounded-full bg-emerald-500/15 backdrop-blur-sm border border-emerald-500/25 text-emerald-800 text-[10px] sm:text-xs font-mono font-bold shadow-2xs">
                    +42.5% DLMM
                  </span>
                </div>
                <div className="text-2.5xl sm:text-4xl font-extrabold font-mono text-emerald-600 tracking-tight">
                  +42.5% APY
                </div>
              </div>

              {/* Tile 2: Target Collateral Capacity */}
              <div className="relative rounded-2xl sm:rounded-[24px] bg-white/40 backdrop-blur-2xl backdrop-saturate-150 border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.07),inset_0_1px_1px_rgba(255,255,255,0.9)] p-5 sm:p-7 flex flex-col justify-between space-y-3 sm:space-y-4 overflow-hidden group hover:bg-white/50 hover:shadow-[0_16px_40px_0_rgba(31,38,135,0.12)] hover:-translate-y-0.5 transition-all duration-300">
                <div className="pointer-events-none absolute top-0 inset-x-4 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />

                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm font-semibold text-slate-700">Supported Capacity</span>
                  <span className="px-2 sm:px-2.5 py-0.5 rounded-full bg-violet-100 border border-violet-300 text-violet-800 text-[10px] sm:text-xs font-mono font-bold shadow-2xs">
                    PHASE 1 POOL
                  </span>
                </div>
                <div className="text-2.5xl sm:text-4xl font-extrabold font-mono text-[#0F172A] tracking-tight">
                  $50,000,000
                </div>
              </div>

              {/* Tile 3: Execution SLA */}
              <div className="relative rounded-2xl sm:rounded-[24px] bg-white/40 backdrop-blur-2xl backdrop-saturate-150 border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.07),inset_0_1px_1px_rgba(255,255,255,0.9)] p-5 sm:p-7 flex flex-col justify-between space-y-3 sm:space-y-4 overflow-hidden group hover:bg-white/50 hover:shadow-[0_16px_40px_0_rgba(31,38,135,0.12)] hover:-translate-y-0.5 transition-all duration-300 sm:col-span-2 md:col-span-1">
                <div className="pointer-events-none absolute top-0 inset-x-4 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />

                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm font-semibold text-slate-700">Target Latency</span>
                  <span className="px-2 sm:px-2.5 py-0.5 rounded-full bg-blue-100 border border-blue-300 text-blue-800 text-[10px] sm:text-xs font-mono font-bold shadow-2xs">
                    0% SANDWICH
                  </span>
                </div>
                <div className="text-2.5xl sm:text-4xl font-extrabold font-mono text-[#0F172A] tracking-tight">
                  380ms Latency
                </div>
              </div>
            </div>

            {/* ── ROW 2: ASYMMETRICAL MODULAR BENTO ROW ── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
              {/* ──────────────── LEFT TALL PANEL: Simulated $10K Performance ──────────────── */}
              <div className="lg:col-span-3 relative rounded-2xl sm:rounded-[24px] bg-white/40 backdrop-blur-2xl backdrop-saturate-150 border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.07),inset_0_1px_1px_rgba(255,255,255,0.9)] p-5 sm:p-7 flex flex-col justify-between space-y-5 sm:space-y-6 overflow-hidden">
                <div className="pointer-events-none absolute top-0 inset-x-4 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />

                {/* Top Section */}
                <div className="space-y-3 sm:space-y-4">
                  <span className="text-xs sm:text-sm font-semibold text-slate-700 block">
                    Simulated $10K Return
                  </span>
                  <div className="text-2.5xl sm:text-4xl font-extrabold font-mono text-emerald-600 tracking-tight">
                    +$3,493.20
                  </div>
                  <Link
                    href="/terminal"
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-violet-600/90 hover:bg-violet-600 backdrop-blur-sm text-white text-xs sm:text-sm font-semibold transition-all shadow-violet-glow hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>Launch Terminal</span>
                    <ArrowUpRight size={15} weight="bold" />
                  </Link>
                </div>

                {/* Bottom Sub-Metrics */}
                <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-slate-200/50">
                  <div className="space-y-0.5 sm:space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-600 font-medium">Daily Pace</span>
                      <span className="text-emerald-700 font-mono font-bold">Auto</span>
                    </div>
                    <span className="text-lg sm:text-xl font-bold font-mono text-[#0F172A] block">
                      +$11.64 / day
                    </span>
                  </div>

                  <div className="space-y-0.5 sm:space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-600 font-medium">Rent Optimization</span>
                      <span className="text-slate-800 font-mono font-bold">&lt; $0.001</span>
                    </div>
                    <span className="text-lg sm:text-xl font-bold font-mono text-[#0F172A] block">
                      Zero Fees Lost
                    </span>
                  </div>
                </div>
              </div>

              {/* ──────────────── CENTER WIDE CARD: Projected Yield Curve ──────────────── */}
              <div className="lg:col-span-6 relative rounded-2xl sm:rounded-[24px] bg-white/40 backdrop-blur-2xl backdrop-saturate-150 border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.07),inset_0_1px_1px_rgba(255,255,255,0.9)] p-4 sm:p-7 flex flex-col justify-between space-y-4 overflow-hidden">
                <div className="pointer-events-none absolute top-0 inset-x-4 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />

                {/* Header with Title, Model Badge & Timeframe Filters */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <h3 className="text-sm sm:text-lg font-bold text-[#0F172A]">
                        Projected Yield Overview
                      </h3>
                      <span className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 text-[9px] sm:text-[10px] font-mono font-bold">
                        <TrendUp size={11} weight="bold" />
                        {activeConfig.growthBadge}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 text-xs text-slate-600">
                    {(["Daily", "Weekly", "Monthly", "Yearly"] as TimeRange[]).map((range) => (
                      <button
                        key={range}
                        onClick={() => setTimeRange(range)}
                        className={`transition-colors cursor-pointer text-xs ${
                          timeRange === range
                            ? "text-[#0F172A] font-extrabold"
                            : "hover:text-[#0F172A] font-medium text-slate-500"
                        }`}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chart Area with Left Y-Axis Labels + Compounding Spline Curve */}
                <div className="relative flex items-stretch h-44 sm:h-52 w-full pt-2">
                  {/* Y-Axis Labels */}
                  <div className="flex flex-col justify-between text-[10px] sm:text-[11px] font-mono text-slate-500 pr-2 sm:pr-3 select-none pb-5 shrink-0">
                    {activeConfig.yLabels.map((lbl, idx) => (
                      <span key={idx}>{lbl}</span>
                    ))}
                  </div>

                  {/* SVG Chart Graphic */}
                  <div className="relative flex-1 h-full min-w-0">
                    <svg
                      viewBox="0 0 700 200"
                      className="w-full h-full overflow-visible"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient id="promisingWaveGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
                          <stop offset="60%" stopColor="#10B981" stopOpacity="0.08" />
                          <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Subtle Horizontal Grid Lines */}
                      {[15, 48, 82, 116, 150, 184].map((y, idx) => (
                        <line
                          key={idx}
                          x1="20"
                          y1={y}
                          x2="690"
                          y2={y}
                          stroke="#94A3B8"
                          strokeOpacity="0.18"
                          strokeDasharray="3 3"
                        />
                      ))}

                      {/* Luminous Gradient Area Fill */}
                      <motion.path
                        key={`area-${timeRange}`}
                        d={activeConfig.areaD}
                        fill="url(#promisingWaveGradient)"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                      />

                      {/* Glowing Ambient Halo Line */}
                      <motion.path
                        key={`halo-${timeRange}`}
                        d={activeConfig.pathD}
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="7"
                        strokeOpacity="0.22"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />

                      {/* Crisp Primary Upward Curve */}
                      <motion.path
                        key={`path-${timeRange}`}
                        d={activeConfig.pathD}
                        fill="none"
                        stroke="#059669"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />

                      {/* Active Pulsing Node Locked on the Curve Peak */}
                      <circle
                        cx={activeConfig.dotX}
                        cy={activeConfig.dotY}
                        r="4"
                        fill="#FFFFFF"
                        stroke="#059669"
                        strokeWidth="2.5"
                        className="shadow-md"
                      />
                      <circle
                        cx={activeConfig.dotX}
                        cy={activeConfig.dotY}
                        r="10"
                        fill="#10B981"
                        opacity="0.3"
                        className="animate-pulse"
                      />
                    </svg>

                    {/* Floating Peak Telemetry Pill */}
                    <div
                      className="absolute px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-slate-900/90 backdrop-blur-md border border-white/20 text-white text-[9px] sm:text-[10px] font-mono font-bold shadow-lg flex items-center gap-1 sm:gap-1.5 pointer-events-none z-20 whitespace-nowrap"
                      style={{
                        left: `${Math.min(85, Math.max(15, (activeConfig.dotX / 700) * 100))}%`,
                        top: `${(activeConfig.dotY / 200) * 100}%`,
                        transform: "translate(-50%, -140%)",
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span>{activeConfig.peakValue}</span>
                    </div>

                    {/* X-Axis Timestamps */}
                    <div className="absolute bottom-0 inset-x-0 flex justify-between text-[9px] sm:text-[10px] font-mono text-slate-500 select-none">
                      {activeConfig.xLabels.map((time, idx) => (
                        <span key={idx}>{time}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ──────────────── RIGHT TALL PANEL: Strategy Weighting & Routing Breakdown ──────────────── */}
              <div className="lg:col-span-3 relative rounded-2xl sm:rounded-[24px] bg-white/40 backdrop-blur-2xl backdrop-saturate-150 border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.07),inset_0_1px_1px_rgba(255,255,255,0.9)] p-5 sm:p-7 flex flex-col justify-between space-y-4 overflow-hidden">
                <div className="pointer-events-none absolute top-0 inset-x-4 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />

                <span className="text-xs font-mono text-slate-500 uppercase font-bold block">
                  Strategy Architecture
                </span>

                <div className="space-y-3.5 sm:space-y-4 flex-1 justify-center flex flex-col">
                  {/* Category 1: Meteora */}
                  <div className="space-y-1 sm:space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="font-bold text-[#0F172A]">Meteora DLMM</span>
                      <span className="font-extrabold text-emerald-700">+42.5% APY</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200/60 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full w-[85%]" />
                    </div>
                  </div>

                  {/* Category 2: Kamino */}
                  <div className="space-y-1 sm:space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="font-bold text-[#0F172A]">Kamino Vault</span>
                      <span className="font-extrabold text-blue-700">+8.7% APY</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200/60 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full w-[65%]" />
                    </div>
                  </div>

                  {/* Category 3: Jito MEV */}
                  <div className="space-y-1 sm:space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="font-bold text-[#0F172A]">Private Jito MEV</span>
                      <span className="font-extrabold text-violet-700">380ms Fill</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200/60 rounded-full overflow-hidden">
                      <div className="h-full bg-violet-500 rounded-full w-[95%]" />
                    </div>
                  </div>

                  {/* Category 4: Anchor Security */}
                  <div className="space-y-1 sm:space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="font-bold text-[#0F172A]">Anchor Smart PDA</span>
                      <span className="font-extrabold text-emerald-700">100% Solvency</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200/60 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full w-[100%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AtmosphericBackground>
    </section>
  );
}
