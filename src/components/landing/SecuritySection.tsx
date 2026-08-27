"use client";

import React from "react";
import {
  ShieldCheck,
  LockKey,
  Lightning,
  ArrowsClockwise,
  Sparkle,
  CheckCircle,
} from "@phosphor-icons/react";

export function SecuritySection() {
  const securityFeatures = [
    {
      icon: LockKey,
      color: "from-violet-500 to-purple-600",
      tag: "PDA ESCROW",
      tagColor: "text-violet-400 border-violet-500/30 bg-violet-950/40",
      title: "Non-Custodial Escrow",
      description:
        "Your collateral resides in dedicated Order Account PDAs on Solana. No central entity holds your funds; only your signature can withdraw or cancel.",
    },
    {
      icon: Lightning,
      color: "from-amber-400 to-orange-500",
      tag: "380MS JITO BUNDLES",
      tagColor: "text-amber-400 border-amber-500/30 bg-amber-950/40",
      title: "Private Jito MEV Shield",
      description:
        "Execution bundles bypass public gossip mempools completely, protecting your limit fills from predatory sandwich bots and front-running.",
    },
    {
      icon: ArrowsClockwise,
      color: "from-emerald-400 to-teal-500",
      tag: "0% LOCKUP FEE",
      tagColor: "text-emerald-400 border-emerald-500/30 bg-emerald-950/40",
      title: "Cancel Anytime (0 Lockup)",
      description:
        "Cancel your resting order with a single click. Receive 100% of your initial collateral plus 100% of the yield accrued up to that exact millisecond.",
    },
    {
      icon: ShieldCheck,
      color: "from-cyan-400 to-blue-500",
      tag: "ATOMIC INVARIANTS",
      tagColor: "text-cyan-400 border-cyan-500/30 bg-cyan-950/40",
      title: "On-Chain Price Verifier",
      description:
        "Smart contracts strictly enforce limit price execution. If market conditions trigger excessive slippage, the transaction atomically reverts.",
    },
  ];

  const trustMetrics = [
    { label: "Architecture", value: "Solana Anchor PDAs", desc: "Non-custodial bytecode" },
    { label: "MEV Defense", value: "Private Jito Bundles", desc: "0% sandwich slippage" },
    { label: "Price Feeds", value: "Pyth Network Oracles", desc: "Sub-second verification" },
    { label: "Accrued Yield", value: "100% Retained", desc: "Delivered to your wallet" },
  ];

  return (
    <section
      id="security"
      className="relative py-16 sm:py-32 bg-[#09090B] text-white overflow-hidden border-t border-white/10"
    >
      {/* Dark Multi-Hue Ambient Backlighting */}
      <div className="pointer-events-none absolute -top-40 left-1/4 w-[600px] h-[600px] bg-violet-600/15 rounded-full blur-[140px] -z-10" />
      <div className="pointer-events-none absolute -bottom-40 right-1/4 w-[550px] h-[550px] bg-emerald-500/10 rounded-full blur-[140px] -z-10" />

      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-20">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5 sm:space-y-4 px-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-950/60 border border-violet-500/30 text-violet-300 text-xs font-mono font-bold tracking-wider uppercase shadow-xs">
            <Sparkle size={13} weight="fill" className="text-violet-400" />
            <span>INSTITUTIONAL GRADE SECURITY</span>
          </div>

          <h2 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
            Built for Total Trust & <br className="hidden sm:inline" />
            <span className="text-hero-gradient">Invariant Protocol Safety.</span>
          </h2>

          <p className="text-xs sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-normal">
            Your assets never leave Solana smart contract escrow. Cryptographic non-custodial
            architecture, private Jito MEV routing, and instant zero-fee withdrawals.
          </p>
        </div>

        {/* 4 Dark Institutional Security Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {securityFeatures.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={i}
                className="relative rounded-3xl bg-zinc-900/90 backdrop-blur-xl p-5 sm:p-7 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:border-violet-500/40 hover:bg-zinc-900 transition-all duration-300 space-y-4 sm:space-y-5 flex flex-col justify-between group overflow-hidden"
              >
                {/* Top Specular Meniscus Highlight */}
                <div className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                {/* Internal Corner Aura */}
                <div className="pointer-events-none absolute -bottom-10 -right-10 w-28 h-28 bg-violet-500/10 rounded-full blur-xl group-hover:bg-violet-500/20 transition-all" />

                <div className="space-y-3.5 sm:space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr ${feat.color} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform shrink-0`}
                    >
                      <Icon size={22} weight="fill" />
                    </div>

                    <span
                      className={`text-[8.5px] sm:text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border truncate ${feat.tagColor}`}
                    >
                      {feat.tag}
                    </span>
                  </div>

                  <div className="space-y-1.5 sm:space-y-2">
                    <h3 className="text-base sm:text-xl font-bold tracking-tight text-white">
                      {feat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                      {feat.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* High-Density Trust Verification Strip */}
        <div className="max-w-6xl mx-auto py-4 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {trustMetrics.map((metric, idx) => (
              <div
                key={idx}
                className="space-y-1 text-center flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl bg-white/[0.02] sm:bg-transparent border border-white/5 sm:border-none"
              >
                <span className="text-[9px] sm:text-[10px] font-mono text-zinc-400 uppercase tracking-wider block font-bold">
                  {metric.label}
                </span>
                <div className="text-xs sm:text-base font-bold font-mono text-white flex items-center justify-center gap-1.5 truncate">
                  <CheckCircle size={15} weight="fill" className="text-emerald-400 shrink-0" />
                  <span className="truncate">{metric.value}</span>
                </div>
                <span className="text-[10px] sm:text-[11px] text-zinc-400 block font-normal text-center">
                  {metric.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
