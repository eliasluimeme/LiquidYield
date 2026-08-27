"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Sparkle,
} from "@phosphor-icons/react";
import { RotatedBadge } from "@/components/presentation/RotatedBadge";
import { PhoneMockup } from "@/components/presentation/PhoneMockup";
import { AtmosphericBackground } from "@/components/layout/AtmosphericBackground";

export function MidnightStatement() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0D0B18] text-white">
      <AtmosphericBackground variant="midnight-glow" className="py-16 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-[1400px] flex flex-col items-center">
          {/* Background Colossal Typography */}
          <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none select-none opacity-20 overflow-hidden">
            <span className="text-[13vw] font-extrabold tracking-[-0.05em] leading-none whitespace-nowrap text-lavender-gradient">
              NO MORE IDLE COLLATERAL
            </span>
            <span className="text-[13vw] font-extrabold tracking-[-0.05em] leading-none whitespace-nowrap text-lavender-gradient">
              TRADE SMARTER · EARN ALWAYS
            </span>
            <span className="text-[13vw] font-extrabold tracking-[-0.05em] leading-none whitespace-nowrap text-lavender-gradient">
              SUB-SECOND JITO SETTLEMENT
            </span>
          </div>

          {/* Foreground Content Stack */}
          <div className="relative z-20 flex flex-col items-center text-center max-w-4xl mx-auto space-y-6 sm:space-y-10">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-violet-950/60 border border-violet-500/30 text-violet-300 text-xs font-mono font-bold tracking-widest uppercase shadow-md">
              <Sparkle size={13} weight="fill" className="text-violet-400" />
              <span>THE NEW SOLANA STANDARD</span>
            </div>

            {/* Massive Statement Headline */}
            <div className="space-y-3 sm:space-y-4 max-w-3xl mx-auto px-2">
              <h2 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.035em] leading-[1.05] text-white">
                No More Dead Capital. <br />
                <span className="text-hero-gradient">
                  Every Resting Order Generates Free Profit.
                </span>
              </h2>

              <p className="text-sm sm:text-xl text-zinc-300 max-w-[55ch] mx-auto font-normal leading-relaxed">
                Traditional DEXs hold your collateral static for $0.00. Liquid-Yield deploys it into Meteora DLMM swap bins (<strong className="text-emerald-400 font-bold">+42.5% APY</strong>) and Kamino vaults until execution.
              </p>
            </div>

            {/* Centerpiece Layout with Complete Mobile Trading Terminal & Rotated Badges */}
            <div className="relative w-full max-w-xl mx-auto pt-4 pb-2 flex items-center justify-center overflow-visible">
              {/* Floating Rotated Stamp Badge 1: Bottom Left (Hidden on small mobile to prevent horizontal overflow) */}
              <div className="hidden sm:block absolute -left-4 sm:-left-10 md:-left-12 bottom-12 z-30 transform -rotate-12 hover:rotate-0 transition-transform pointer-events-none sm:pointer-events-auto">
                <RotatedBadge
                  text="• NON CUSTODIAL • SOLANA SPEED • EARN ALWAYS •"
                  shape="circle"
                  icon="lightning"
                  theme="violet"
                />
              </div>

              {/* Floating Rotated Stamp Badge 2: Top Right (Hidden on small mobile to prevent horizontal overflow) */}
              <div className="hidden sm:block absolute -right-4 sm:-right-10 md:-right-12 top-8 z-30 transform rotate-12 hover:rotate-0 transition-transform pointer-events-none sm:pointer-events-auto">
                <RotatedBadge
                  text="• JITO BUNDLES • KAMINO YIELD • METEORA DLMM •"
                  shape="circle"
                  icon="sparkle"
                  theme="dark"
                />
              </div>

              {/* Center Hardware Mockup: Complete Mobile Trading Terminal & Profit Visuals */}
              <div className="relative z-10 transform hover:scale-[1.02] transition-transform duration-500 max-w-full flex justify-center">
                <div className="pointer-events-none absolute inset-0 bg-violet-600/35 blur-3xl -z-10 rounded-full" />
                <PhoneMockup
                  pair="SOL / USDC"
                  price={147.28}
                  targetPrice={120.0}
                  collateral="$10,000 USDC"
                  apy={42.5}
                  yieldEarned={349.32}
                  status="YIELDING"
                />
              </div>
            </div>

            {/* Direct CTA Link to Terminal */}
            <div className="pt-2 w-full max-w-xs sm:max-w-none mx-auto">
              <Link
                href="/terminal"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 px-7 sm:px-8 py-3.5 text-sm sm:text-base font-bold text-white transition-all duration-300 hover:brightness-110 shadow-violet-glow hover:shadow-2xl hover:scale-[1.04] active:scale-[0.96] border border-white/20"
              >
                <span>Enter Trading Terminal</span>
                <ArrowUpRight size={18} weight="bold" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </Link>
            </div>
          </div>
        </div>
      </AtmosphericBackground>
    </section>
  );
}
