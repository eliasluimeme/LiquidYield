"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Sparkle,
  TrendUp,
  ArrowsLeftRight,
  ShieldCheck,
  Lightning,
} from "@phosphor-icons/react";
import { BrowserFrame } from "@/components/presentation/BrowserFrame";

export function TerminalPreview() {
  return (
    <section id="terminal-preview" className="relative py-16 sm:py-24 bg-[#09090B] text-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-violet-300 text-xs font-mono font-bold tracking-wider uppercase">
            <Sparkle size={13} weight="fill" className="text-violet-400" />
            <span>TERMINAL UNVEIL</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
            The Waiting <span className="text-hero-gradient">Ends Here.</span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-400 max-w-xl mx-auto">
            Experience institutional-grade limit order execution combined with automated yield routing on Solana.
          </p>
        </div>

        {/* Floating Dark Browser Frame with High-Density Terminal Preview */}
        <BrowserFrame url="liquid-yield.app/terminal" theme="dark">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch font-sans">
            {/* Left Column: Market Quick Selector */}
            <div className="lg:col-span-3 rounded-2xl bg-zinc-900/90 border border-white/10 p-5 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
                  Select Market
                </span>

                <div className="space-y-1.5">
                  <div className="p-3 rounded-xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-sm font-bold text-white">SOL / USDC</span>
                    </div>
                    <span className="text-xs font-mono text-violet-300 font-bold">8.7% APY</span>
                  </div>

                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between opacity-70">
                    <span className="text-sm font-medium text-zinc-300">JUP / USDC</span>
                    <span className="text-xs font-mono text-zinc-400">7.4% APY</span>
                  </div>

                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between opacity-70">
                    <span className="text-sm font-medium text-zinc-300">BONK / USDC</span>
                    <span className="text-xs font-mono text-zinc-400">14.2% APY</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-zinc-400">
                <div className="flex justify-between">
                  <span>24h Protocol Vol:</span>
                  <span className="text-white font-mono">$42,850,210</span>
                </div>
                <div className="flex justify-between">
                  <span>Routing Engine:</span>
                  <span className="text-violet-400 font-mono">Jupiter + Jito</span>
                </div>
              </div>
            </div>

            {/* Middle Column: Interactive Chart Visualization Preview */}
            <div className="lg:col-span-5 rounded-2xl bg-zinc-900/90 border border-white/10 p-5 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-white">SOL / USDC</span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-bold">
                      +4.18%
                    </span>
                  </div>
                  <span className="text-2xl font-extrabold font-mono text-white">$147.28</span>
                </div>

                <div className="text-right">
                  <span className="text-xs text-zinc-400 block font-mono">LIMIT TARGET</span>
                  <span className="text-lg font-bold font-mono text-violet-400">$120.00</span>
                </div>
              </div>

              {/* Graphic Chart Simulation */}
              <div className="relative h-44 w-full bg-black/40 rounded-xl p-3 flex flex-col justify-end overflow-hidden border border-white/5">
                {/* Dashed Target Price Line */}
                <div className="absolute top-1/4 inset-x-0 border-b border-dashed border-violet-500/60 flex items-center justify-between px-2 text-[10px] font-mono text-violet-300">
                  <span>Target: $120.00</span>
                  <span className="bg-violet-600/30 px-1 rounded">Buy Execution Bin</span>
                </div>

                {/* SVG Candlestick / Price Curve */}
                <svg className="w-full h-28" viewBox="0 0 400 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,80 Q50,70 100,55 T200,65 T300,30 T400,20 L400,100 L0,100 Z"
                    fill="url(#chartGrad)"
                  />
                  <path
                    d="M0,80 Q50,70 100,55 T200,65 T300,30 T400,20"
                    fill="none"
                    stroke="#A78BFA"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>

              {/* Active Yield Bar */}
              <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-emerald-300 font-medium">Kamino Yield Engine Active</span>
                </div>
                <span className="font-mono text-emerald-400 font-bold">+$42.18 USDC Accrued</span>
              </div>
            </div>

            {/* Right Column: Order Placement Simulator */}
            <div className="lg:col-span-4 rounded-2xl bg-zinc-900/90 border border-white/10 p-5 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-black/40 border border-white/5 text-xs font-bold text-center">
                  <span className="py-1.5 rounded-lg bg-violet-600 text-white shadow-xs">
                    BUY LIMIT
                  </span>
                  <span className="py-1.5 rounded-lg text-zinc-400 hover:text-white transition">
                    SELL LIMIT
                  </span>
                </div>

                <div className="space-y-2 text-xs font-mono">
                  <div className="p-3 rounded-xl bg-black/30 border border-white/5 flex justify-between items-center">
                    <span className="text-zinc-400">Amount (USDC)</span>
                    <span className="text-white font-bold text-sm">$10,000.00</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black/30 border border-white/5 flex justify-between items-center">
                    <span className="text-zinc-400">Target (SOL)</span>
                    <span className="text-violet-300 font-bold text-sm">$120.00</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-violet-950/40 border border-violet-500/30 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Est. APY:</span>
                    <span className="text-violet-300 font-mono font-bold">8.70% (Kamino)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Est. 14-Day Yield:</span>
                    <span className="text-emerald-400 font-mono font-bold">+$33.42 USDC</span>
                  </div>
                </div>
              </div>

              <Link
                href="/terminal"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-mono font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-2 shadow-violet-glow hover:brightness-110 active:scale-[0.98] transition-all"
              >
                <span>Launch Full Terminal</span>
                <ArrowUpRight size={16} weight="bold" />
              </Link>
            </div>
          </div>
        </BrowserFrame>
      </div>
    </section>
  );
}
