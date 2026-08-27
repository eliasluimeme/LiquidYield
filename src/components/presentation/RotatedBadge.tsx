"use client";

import React from "react";
import { clsx } from "clsx";
import { Sparkle, ShieldCheck, Lightning } from "@phosphor-icons/react";

interface RotatedBadgeProps {
  text?: string;
  shape?: "circle" | "oval";
  icon?: "lightning" | "sparkle" | "shield";
  theme?: "light" | "dark" | "violet";
  className?: string;
}

export function RotatedBadge({
  text = "• NON CUSTODIAL • SOLANA SPEED • YIELDING •",
  shape = "circle",
  icon = "lightning",
  theme = "violet",
  className,
}: RotatedBadgeProps) {
  const IconComponent =
    icon === "shield"
      ? ShieldCheck
      : icon === "sparkle"
      ? Sparkle
      : Lightning;

  const colorStyles =
    theme === "dark"
      ? "text-zinc-400 fill-zinc-400 border-white/10 bg-white/5"
      : theme === "light"
      ? "text-zinc-600 fill-zinc-600 border-black/10 bg-white/80"
      : "text-violet-300 fill-violet-300 border-violet-500/30 bg-violet-950/40";

  return (
    <div
      className={clsx(
        "relative flex items-center justify-center select-none",
        shape === "oval" ? "w-40 h-24" : "w-28 sm:w-36 h-28 sm:h-36",
        className
      )}
      aria-hidden="true"
    >
      {/* SVG with Text along Path */}
      <svg
        className="w-full h-full animate-spin-slow"
        viewBox="0 0 120 120"
      >
        <path
          id={`badgePath-${shape}`}
          d={
            shape === "oval"
              ? "M 60,60 m -50,0 a 50,30 0 1,1 100,0 a 50,30 0 1,1 -100,0"
              : "M 60,60 m -45,0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
          }
          fill="none"
        />
        <text className="text-[9px] sm:text-[9.5px] font-mono font-bold uppercase tracking-[0.2em] fill-current">
          <textPath href={`#badgePath-${shape}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      {/* Central Icon Disc */}
      <div
        className={clsx(
          "absolute inset-0 m-auto w-10 sm:w-12 h-10 sm:h-12 rounded-full border flex items-center justify-center shadow-lg transition-transform hover:scale-110",
          colorStyles
        )}
      >
        <IconComponent size={18} weight="fill" className="text-violet-400" />
      </div>
    </div>
  );
}
