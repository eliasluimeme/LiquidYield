"use client";

import Link from "next/link";
import { ArrowUpRight, Lightning, ShieldCheck } from "@phosphor-icons/react";
import { LiquidDropLogo } from "@/components/brand/LiquidDropLogo";

export function CTABlock() {
  return (
    <section className="relative py-16 sm:py-32 bg-[#09090B] text-white overflow-hidden">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.2)_0%,transparent_70%)] blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl sm:rounded-[36px] bg-gradient-to-b from-[#171424] to-[#100D1C] border border-violet-500/20 p-6 sm:p-12 lg:p-16 text-center space-y-6 sm:space-y-8 shadow-2xl max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-violet-300 text-xs font-mono font-bold tracking-wider uppercase">
            <span>GET STARTED TODAY</span>
          </div>

          <h2 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-2xl mx-auto">
            Stop Leaving Yield on the Table. <br />
            <span className="text-hero-gradient">Start Trading Smarter.</span>
          </h2>

          <p className="text-sm sm:text-xl text-zinc-300 max-w-xl mx-auto font-normal leading-relaxed">
            Connect your Solana wallet and open your first yielding limit order in less than 30 seconds.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-xs sm:max-w-none mx-auto">
            <Link
              href="/terminal"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 px-8 sm:px-9 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-white transition-all duration-200 hover:brightness-110 shadow-violet-glow hover:scale-[1.02] active:scale-[0.98]"
            >
              <Lightning size={18} weight="fill" />
              <span>Launch Terminal</span>
              <ArrowUpRight size={16} weight="bold" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-[#060608] text-zinc-400 py-12 sm:py-24 border-t border-white/5 overflow-hidden select-none">
      {/* Giant Low-Opacity Background Watermark Typography */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 flex justify-center overflow-hidden opacity-[0.03] select-none">
        <span className="text-[18vw] font-extrabold font-sans tracking-[-0.05em] leading-none whitespace-nowrap text-white">
          LIQUID YIELD
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 sm:gap-12">
          {/* Brand Info */}
          <div className="sm:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <LiquidDropLogo size={32} />
              <span className="text-xl font-bold tracking-tight text-white">
                Liquid<span className="text-violet-400">Yield</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-sm font-normal">
              The high-performance smart limit order protocol on Solana. Transforming resting capital into yield-generating powerhouses.
            </p>
            {/* <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Solana Mainnet Engine</span>
            </div> */}

            {/* Social Links */}
            <div className="pt-2 flex items-center gap-2.5">
              <a
                href="https://x.com/LiquidYield"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow LiquidYield on X"
                className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 hover:border-violet-500/40 text-zinc-300 hover:text-white transition-all duration-200 text-xs font-medium"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="w-3.5 h-3.5 fill-current text-zinc-400 group-hover:text-white transition-colors"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span>Follow on X</span>
                <ArrowUpRight size={12} weight="bold" className="text-zinc-500 group-hover:text-violet-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
              </a>
            </div>
          </div>

          {/* Navigation Links Column 1 */}
          <div className="space-y-3 text-xs sm:text-sm">
            <span className="font-bold text-white uppercase tracking-wider block font-mono text-[11px]">
              Protocol
            </span>
            <ul className="space-y-2">
              <li>
                <Link href="/terminal" className="hover:text-violet-300 hover:translate-x-1 transition-all duration-200 inline-block">
                  Trading Terminal
                </Link>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-violet-300 hover:translate-x-1 transition-all duration-200 inline-block">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#opportunity-cost" className="hover:text-violet-300 hover:translate-x-1 transition-all duration-200 inline-block">
                  Yield Economics
                </a>
              </li>
              <li>
                <a href="#protocol-stats" className="hover:text-violet-300 hover:translate-x-1 transition-all duration-200 inline-block">
                  Live Telemetry
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Ecosystem Partners */}
          <div className="space-y-3 text-xs sm:text-sm">
            <span className="font-bold text-white uppercase tracking-wider block font-mono text-[11px]">
              Integrations
            </span>
            <ul className="space-y-2">
              <li>
                <span className="text-zinc-400 hover:text-emerald-400 hover:translate-x-1 transition-all duration-200 inline-block cursor-default">
                  Kamino Finance
                </span>
              </li>
              <li>
                <span className="text-zinc-400 hover:text-emerald-400 hover:translate-x-1 transition-all duration-200 inline-block cursor-default">
                  Meteora DLMM
                </span>
              </li>
              <li>
                <span className="text-zinc-400 hover:text-emerald-400 hover:translate-x-1 transition-all duration-200 inline-block cursor-default">
                  Jito MEV Bundles
                </span>
              </li>
              <li>
                <span className="text-zinc-400 hover:text-emerald-400 hover:translate-x-1 transition-all duration-200 inline-block cursor-default">
                  Jupiter Routing
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Security & Docs */}
          <div className="space-y-3 text-xs sm:text-sm">
            <span className="font-bold text-white uppercase tracking-wider block font-mono text-[11px]">
              Developers & Legal
            </span>
            <ul className="space-y-2">
              <li>
                <span className="text-zinc-400 hover:text-violet-300 hover:translate-x-1 cursor-pointer transition-all duration-200 inline-block">
                  Anchor Program
                </span>
              </li>
              <li>
                <span className="text-zinc-400 hover:text-violet-300 hover:translate-x-1 cursor-pointer transition-all duration-200 inline-block">
                  Security Audits
                </span>
              </li>
              <li>
                <span className="text-zinc-400 hover:text-violet-300 hover:translate-x-1 cursor-pointer transition-all duration-200 inline-block">
                  Open Source Repo
                </span>
              </li>
              <li>
                <span className="text-zinc-400 hover:text-violet-300 hover:translate-x-1 cursor-pointer transition-all duration-200 inline-block">
                  Privacy & Terms
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-6 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 text-center sm:text-left">
          <p>© 2026 Liquid-Yield Protocol. Non-custodial DeFi on Solana.</p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
            <span className="flex items-center gap-1">
              <ShieldCheck size={14} className="text-emerald-400" />
              <span>Anchor Smart Vault Verified</span>
            </span>
            <span className="hidden sm:inline">•</span>
            <span>Built on Solana</span>
            <span className="hidden sm:inline">•</span>
            <a
              href="https://x.com/LiquidYield"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-300 transition-colors flex items-center gap-1.5 text-zinc-400"
              aria-label="LiquidYield on X"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="w-3 h-3 fill-current">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>@LiquidYield</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
