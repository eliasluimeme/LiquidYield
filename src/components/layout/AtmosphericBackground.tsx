"use client";

import React from "react";
import { clsx } from "clsx";

interface AtmosphericBackgroundProps {
  variant?: "sky-clouds" | "mist-clean" | "midnight-glow" | "reflective-water";
  className?: string;
  children?: React.ReactNode;
}

export function AtmosphericBackground({
  variant = "sky-clouds",
  className,
  children,
}: AtmosphericBackgroundProps) {
  if (variant === "midnight-glow") {
    return (
      <div
        className={clsx(
          "relative w-full overflow-hidden bg-[#13101E] text-white",
          className
        )}
      >
        {/* Ambient violet and plum light orbs */}
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.25)_0%,transparent_70%)] blur-[100px]" />
        <div className="pointer-events-none absolute bottom-0 left-1/4 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.18)_0%,transparent_70%)] blur-[120px]" />
        <div className="pointer-events-none absolute top-1/3 right-10 w-[450px] h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.15)_0%,transparent_70%)] blur-[90px]" />
        
        {/* Subtle grid/texture overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:32px_32px] opacity-40" />

        <div className="relative z-10">{children}</div>
      </div>
    );
  }

  if (variant === "reflective-water") {
    return (
      <div
        className={clsx(
          "relative w-full overflow-hidden bg-gradient-to-b from-[#D8E8FA] via-[#EAF2FC] to-white text-zinc-900",
          className
        )}
      >
        {/* Misty atmospheric glow */}
        <div className="pointer-events-none absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-blue-300/30 via-indigo-100/30 to-transparent" />
        <div className="pointer-events-none absolute top-20 inset-x-0 h-64 opacity-30 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.25)_0%,transparent_80%)] blur-2xl" />
        
        <div className="relative z-10">{children}</div>
      </div>
    );
  }

  // "sky-clouds" default matching Reference Image 2
  return (
    <div
      className={clsx(
        "relative w-full overflow-hidden bg-gradient-to-b from-[#7FB1F0] via-[#A8CEF8] via-45% via-[#D8EBFE] via-75% to-[#F1F7FD] text-slate-900",
        className
      )}
    >
      {/* ── Layer 1: Ambient Sky Sunlight Glow ── */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[1400px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.85)_0%,rgba(190,222,254,0.5)_50%,transparent_75%)] blur-2xl" />

      {/* ── Layer 2: Left Billowy Cumulus Cloud Formations ── */}
      <div className="pointer-events-none absolute top-12 -left-20 w-[650px] h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.92)_0%,rgba(235,245,255,0.6)_55%,transparent_75%)] blur-3xl opacity-90" />
      <div className="pointer-events-none absolute top-48 left-1/12 w-[500px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.85)_0%,rgba(220,238,255,0.5)_60%,transparent_80%)] blur-2xl opacity-80" />

      {/* ── Layer 3: Right Billowy Cloud Formations ── */}
      <div className="pointer-events-none absolute top-8 -right-24 w-[700px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.95)_0%,rgba(235,246,255,0.65)_55%,transparent_75%)] blur-3xl opacity-90" />
      <div className="pointer-events-none absolute top-64 right-1/10 w-[450px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.85)_0%,rgba(225,242,255,0.5)_60%,transparent_75%)] blur-2xl opacity-85" />

      {/* ── Layer 4: Distant Mountain Horizon Silhouette at Bottom ── */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-48 opacity-45 overflow-hidden">
        <svg
          className="w-full h-full object-cover"
          viewBox="0 0 1440 240"
          fill="none"
          preserveAspectRatio="none"
        >
          {/* Back Mountain Ridge */}
          <path
            d="M0,180 L120,150 L280,190 L420,130 L560,170 L720,110 L880,165 L1020,120 L1180,175 L1320,140 L1440,160 L1440,240 L0,240 Z"
            fill="url(#mountainGrad1)"
          />
          {/* Front Mountain Ridge */}
          <path
            d="M0,200 L180,170 L340,210 L520,160 L680,195 L840,145 L980,190 L1140,155 L1300,190 L1440,175 L1440,240 L0,240 Z"
            fill="url(#mountainGrad2)"
          />
          <defs>
            <linearGradient id="mountainGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F7BAF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#93BEEF" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="mountainGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2E5584" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#D4E7FC" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* ── Layer 5: Soft White Fog / Mist Transition to Bottom Content ── */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-white via-white/80 to-transparent z-1" />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
