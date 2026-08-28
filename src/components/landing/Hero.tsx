"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Sparkle,
  ShieldCheck,
  Lightning,
} from "@phosphor-icons/react";
import { TrustedMarquee } from "@/components/landing/TrustedMarquee";
import { PixelCanvas } from "@/components/ui/pixel-perfect-hero";
import { AtmosphericBackground } from "@/components/layout/AtmosphericBackground";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden pt-0 pb-0">
      <AtmosphericBackground
        variant="sky-clouds"
        className="w-full min-h-[92vh] sm:min-h-[96vh] pt-28 sm:pt-40 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-between relative"
      >
        {/* Subtle Canvas Pixel Engine Wave Layer */}
        <div className="absolute inset-0 pointer-events-none opacity-25 mix-blend-multiply overflow-hidden -z-0">
          <PixelCanvas
            colors={["#8B5CF6", "#A855F7", "#C084FC", "#38BDF8", "#818CF8"]}
            gap={8}
            speed={22}
          />
        </div>

        {/* Main Center Display Typography & Action Stack */}
        <div className="my-auto mx-auto max-w-5xl text-center space-y-6 sm:space-y-9 relative z-20 pt-4 sm:pt-10">
          {/* Eyebrow Protocol Tag with Liquid Glass Sheen */}
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full liquid-glass text-violet-950 text-[10px] sm:text-xs font-mono font-bold tracking-wider sm:tracking-widest uppercase shadow-xs max-w-full">
            <Sparkle size={13} weight="fill" className="text-violet-600 shrink-0" />
            <span className="truncate">SOLANA SMART LIMIT ORDER PROTOCOL</span>
          </div>

          {/* Oversized High-Contrast Display Headline (Fluid responsive clamp) */}
          <h1 className="text-4xl xs:text-5xl sm:text-7xl lg:text-[92px] font-black tracking-[-0.04em] leading-[0.96] sm:leading-[0.94] text-[#0F172A] px-1">
            Your Limit Orders <br />
            <span className="text-hero-gradient">Should Not Sit Idle.</span>
          </h1>

          {/* High-Contrast Readable Supporting Subtext */}
          <p className="text-sm xs:text-base sm:text-xl text-slate-700 leading-relaxed max-w-[54ch] mx-auto font-medium px-2 sm:px-0">
            Liquid-Yield automatically deploys resting limit order collateral into{" "}
            <strong className="text-[#0F172A] font-bold">
              Meteora DLMM single-bins
            </strong>{" "}
            and{" "}
            <strong className="text-[#0F172A] font-bold">
              Kamino lending reserves
            </strong>
            . Earn up to 42.5% APY on idle capital until your target price executes.
          </p>

          {/* Action CTAs: Luminous Violet Pill + Liquid Glass Pill */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2 w-full max-w-md sm:max-w-none mx-auto">
            <Link
              href="/terminal"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#A855F7] px-7 sm:px-9 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-white transition-all duration-200 hover:brightness-110 shadow-lg shadow-violet-500/30 hover:scale-[1.02] active:scale-[0.98] border border-white/20"
            >
              <Lightning size={18} weight="fill" />
              <span>Launch Terminal</span>
              <ArrowUpRight size={16} weight="bold" />
            </Link>

            <a
              href="https://x.com/LiquidYield"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full liquid-glass text-[#0F172A] px-7 sm:px-9 py-3.5 sm:py-4 text-sm sm:text-base font-bold transition-all duration-300 hover:bg-white/90 hover:shadow-xl hover:scale-[1.03] active:scale-[0.96] overflow-hidden"
            >
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-slate-900 flex items-center justify-center text-white group-hover:bg-black group-hover:scale-110 transition-all duration-300 shadow-2xs shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </div>
              <span className="group-hover:text-violet-950 transition-colors">Follow on X</span>
              <ArrowUpRight size={15} weight="bold" className="text-slate-400 group-hover:text-violet-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0" />
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-6 text-xs sm:text-sm font-semibold text-[#475569] pt-2 px-2">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={16} className="text-emerald-600 shrink-0" weight="fill" />
              Non-Custodial Escrow
            </span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="flex items-center gap-1.5">
              <Lightning size={16} className="text-violet-600 shrink-0" weight="fill" />
              Sub-Second Jito MEV
            </span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              100% Yield Retained
            </span>
          </div>
        </div>

        {/* Animated Left-Scrolling Vector Logo Marquee: Trusted by Industry Leaders */}
        <TrustedMarquee />
      </AtmosphericBackground>
    </section>
  );
}
