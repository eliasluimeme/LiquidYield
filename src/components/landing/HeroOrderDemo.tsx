"use client";

import { useEffect, useState, useRef } from "react";

/**
 * Animated yield counter that ticks up like a real-time financial display.
 * Used in the Hero interactive order demo.
 */
export function HeroOrderDemo() {
  const [yieldEarned, setYieldEarned] = useState(42.14);
  const [currentPrice, setCurrentPrice] = useState(147.28);
  const prevYieldRef = useRef(yieldEarned);

  useEffect(() => {
    const interval = setInterval(() => {
      setYieldEarned((prev) => {
        prevYieldRef.current = prev;
        // ~8.7% APY on $10,000 = ~$2.38/day = ~$0.0001/sec
        return parseFloat((prev + 0.0027 + Math.random() * 0.0015).toFixed(4));
      });
      setCurrentPrice((prev) => {
        const change = (Math.random() - 0.48) * 0.15;
        return parseFloat((prev + change).toFixed(2));
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const distance = (((currentPrice - 120) / currentPrice) * 100).toFixed(1);
  const protocolFee = (yieldEarned * 0.1).toFixed(2);
  const netYield = (yieldEarned * 0.9).toFixed(2);

  return (
    <div className="relative w-full max-w-sm mx-auto lg:mx-0">
      {/* Outer glow */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-accent/20 via-accent/5 to-transparent opacity-60" />

      {/* Card */}
      <div className="relative rounded-2xl border border-border bg-surface p-5 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex -space-x-1.5">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-purple-600 border-2 border-surface flex items-center justify-center text-[10px] font-bold">
                S
              </div>
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 border-2 border-surface flex items-center justify-center text-[10px] font-bold">
                $
              </div>
            </div>
            <div>
              <div className="text-sm font-semibold">SOL / USDC</div>
              <div className="text-xs text-text-tertiary">Limit Buy</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yield opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-yield" />
            </span>
            <span className="text-xs font-medium text-yield">Yielding</span>
          </div>
        </div>

        {/* Price info */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <div className="text-[10px] uppercase tracking-wider text-text-tertiary">
              Target
            </div>
            <div className="font-data text-lg font-semibold">$120.00</div>
          </div>
          <div className="space-y-1">
            <div className="text-[10px] uppercase tracking-wider text-text-tertiary">
              Current
            </div>
            <div className="font-data text-lg font-semibold text-text-secondary">
              ${currentPrice.toFixed(2)}
            </div>
          </div>
        </div>

        {/* Distance bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-text-tertiary">Distance to target</span>
            <span className="font-data text-warning">-{distance}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-surface-elevated overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent/60 to-accent transition-all duration-1000"
              style={{ width: `${Math.max(5, 100 - parseFloat(distance) * 3.5)}%` }}
            />
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Yield section */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-tertiary">Amount</span>
            <span className="font-data text-sm">10,000 USDC</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-tertiary">Est. APY</span>
            <span className="font-data text-sm text-yield">8.7%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-tertiary">Strategy</span>
            <span className="text-sm text-text-secondary">Kamino Lending</span>
          </div>

          {/* Yield earned - the star of the show */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-text-tertiary">Yield earned</span>
            <span className="font-data text-base font-semibold text-yield transition-all duration-500">
              +${netYield}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-tertiary">Protocol fee (10%)</span>
            <span className="font-data text-xs text-text-tertiary">
              ${protocolFee}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-border">
          <span className="text-[10px] text-text-tertiary">
            18d active
          </span>
          <span className="text-[10px] text-text-tertiary">
            Expires in 12d
          </span>
        </div>
      </div>
    </div>
  );
}
