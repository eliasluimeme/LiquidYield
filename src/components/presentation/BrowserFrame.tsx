"use client";

import React from "react";
import { clsx } from "clsx";
import { Lock, ArrowClockwise, ArrowsOutSimple } from "@phosphor-icons/react";

interface BrowserFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  url?: string;
  badge?: string;
  theme?: "light" | "dark";
  children: React.ReactNode;
  className?: string;
}

export function BrowserFrame({
  url = "liquid-yield.app",
  badge = "Solana Mainnet",
  theme = "light",
  children,
  className,
  ...rest
}: BrowserFrameProps) {
  const isDark = theme === "dark";

  return (
    <div
      {...rest}
      className={clsx(
        "w-full max-w-[1360px] mx-auto rounded-2xl sm:rounded-[32px] overflow-hidden transition-all duration-300 relative",
        isDark
          ? "bg-[#100E19] border border-white/15 text-white shadow-[0_25px_80px_rgba(0,0,0,0.85),0_0_50px_rgba(124,58,237,0.15)]"
          : "bg-white/95 backdrop-blur-xl border border-black/5 text-zinc-900 shadow-browser-floating",
        className
      )}
    >
      {/* Top Specular Meniscus Highlight for Dark Mode */}
      {isDark && (
        <div className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent z-30" />
      )}

      {/* macOS Chrome Header */}
      <div
        className={clsx(
          "h-11 sm:h-13 px-3 sm:px-7 flex items-center justify-between border-b select-none relative z-20 gap-2",
          isDark
            ? "bg-[#161324] border-white/10"
            : "bg-zinc-50/90 border-black/[0.06]"
        )}
      >
        {/* Left Traffic Light Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-[#FF5F56] border border-black/10 shadow-xs inline-block" />
          <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-[#FFBD2E] border border-black/10 shadow-xs inline-block" />
          <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-[#27C93F] border border-black/10 shadow-xs inline-block" />
        </div>

        {/* Centered URL Address Pill */}
        <div
          className={clsx(
            "px-2.5 sm:px-6 py-1 sm:py-1.5 rounded-full flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-mono tracking-tight shadow-xs max-w-[200px] xs:max-w-none truncate",
            isDark
              ? "bg-black/50 border border-white/15 text-zinc-300"
              : "bg-white border border-black/5 text-zinc-600"
          )}
        >
          <Lock
            size={11}
            weight="bold"
            className={clsx("shrink-0", isDark ? "text-violet-400" : "text-violet-500")}
          />
          <span
            className={clsx(
              "font-bold truncate",
              isDark ? "text-zinc-100" : "text-zinc-800"
            )}
          >
            {url}
          </span>
          <span
            className={clsx(
              "text-[9px] sm:text-[10px] px-1.5 py-0.2 sm:py-0.5 rounded font-sans font-bold shrink-0 hidden xs:inline",
              isDark
                ? "text-emerald-400 bg-emerald-500/20 border border-emerald-500/40"
                : "text-emerald-600 bg-emerald-500/10"
            )}
          >
            SSL
          </span>
        </div>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center gap-2 text-xs text-zinc-400 shrink-0">
          {badge && (
            <span
              className={clsx(
                "text-[10px] font-mono px-2.5 py-0.5 rounded-full",
                isDark
                  ? "bg-white/[0.06] border border-white/10 text-zinc-400"
                  : "bg-black/[0.04] border border-black/5 text-zinc-500"
              )}
            >
              {badge}
            </span>
          )}
          <button
            type="button"
            className={clsx(
              "p-1.5 rounded-lg transition",
              isDark
                ? "text-zinc-400 hover:text-white hover:bg-white/10"
                : "text-zinc-400 hover:text-zinc-600 hover:bg-black/5"
            )}
            aria-label="Refresh"
          >
            <ArrowClockwise size={14} />
          </button>
          <button
            type="button"
            className={clsx(
              "p-1.5 rounded-lg transition",
              isDark
                ? "text-zinc-400 hover:text-white hover:bg-white/10"
                : "text-zinc-400 hover:text-zinc-600 hover:bg-black/5"
            )}
            aria-label="Expand"
          >
            <ArrowsOutSimple size={14} />
          </button>
        </div>
      </div>

      {/* Internal Canvas */}
      <div className="relative p-4 sm:p-8 lg:p-12 z-10">{children}</div>
    </div>
  );
}
