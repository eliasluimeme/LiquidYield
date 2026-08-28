"use client";

import { useMarkets } from "@/lib/hooks/use-protocol";
import { useUIStore } from "@/lib/stores/ui-store";
import { useLiveTicker } from "@/lib/hooks/use-live-prices";
import { formatPrice, formatPercent } from "@/lib/utils/format";
import { Flame, Star, MagnifyingGlass } from "@phosphor-icons/react";
import type { MarketCategory, Market } from "@/lib/protocol/types";
import { useState, useEffect, useRef } from "react";

const CATEGORIES: { label: string; cat: MarketCategory; icon?: React.ElementType; color?: string }[] = [
  { label: "Trending", cat: "All", icon: Flame, color: "text-orange-400" },
  { label: "Watchlist", cat: "Major", icon: Star, color: "text-amber-400" },
  { label: "DeFi", cat: "DeFi" },
  { label: "Memes", cat: "Memes" },
  { label: "LSTs", cat: "LSTs" },
];

const FEED_EVENTS = [
  {
    user: "8wDp...4p9q",
    type: "Buy",
    token: "SOL",
    amount: "$10,000",
    yieldStat: "+$42.18 yield",
    time: "1m",
    color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    avatar: "bg-emerald-500",
  },
  {
    user: "3pLa...9mXy",
    type: "Deposit",
    token: "USDC",
    amount: "$50,000",
    yieldStat: "Meteora +42.5%",
    time: "3m",
    color: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    avatar: "bg-blue-500",
  },
  {
    user: "09aF...2kLz",
    type: "Settle",
    token: "JUP",
    amount: "5,263 JUP",
    yieldStat: "380ms Atomic",
    time: "8m",
    color: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    avatar: "bg-cyan-500",
  },
  {
    user: "7kQ2...8nZ1",
    type: "Buy",
    token: "BONK",
    amount: "$2,500",
    yieldStat: "+$3.79 yield",
    time: "14m",
    color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    avatar: "bg-amber-500",
  },
];

function MarketItem({
  market,
  isSelected,
  onSelect,
}: {
  market: Market;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const liveTicker = useLiveTicker(market.id);
  const currentPrice = liveTicker?.price ?? market.price;
  const currentChange24h = liveTicker?.change24h ?? market.change24h;
  const pct = formatPercent(currentChange24h);

  const prevPriceRef = useRef(currentPrice);
  const [flash, setFlash] = useState<"up" | "down" | null>(null);

  useEffect(() => {
    if (currentPrice > prevPriceRef.current) {
      setFlash("up");
      const t = setTimeout(() => setFlash(null), 600);
      return () => clearTimeout(t);
    } else if (currentPrice < prevPriceRef.current) {
      setFlash("down");
      const t = setTimeout(() => setFlash(null), 600);
      return () => clearTimeout(t);
    }
    prevPriceRef.current = currentPrice;
  }, [currentPrice]);

  return (
    <button
      onClick={onSelect}
      className={`w-full flex items-center justify-between px-2.5 py-2 text-left transition-all cursor-pointer ${
        isSelected
          ? "bg-[#111319] border-l-2 border-[#10B981] text-white"
          : "hover:bg-[#0C0D11] border-l-2 border-transparent text-zinc-300"
      }`}
    >
      {/* Left: Avatar + Token Info */}
      <div className="flex items-center gap-2 min-w-0">
        <div className="w-5.5 h-5.5 rounded-full bg-[#16171E] border border-white/[0.08] flex items-center justify-center text-[9px] font-black text-zinc-200 shrink-0">
          {market.baseToken.symbol.slice(0, 2)}
        </div>

        <div className="min-w-0 leading-tight">
          <div className="text-xs font-bold text-white tracking-tight truncate">
            {market.baseToken.name}
          </div>
          <div className="text-[9.5px] font-mono text-zinc-500">{market.symbol}</div>
        </div>
      </div>

      {/* Right: Price + % Change + APY */}
      <div className="text-right shrink-0 font-mono leading-tight">
        <div
          className={`text-xs font-bold transition-colors ${
            flash === "up"
              ? "text-emerald-400"
              : flash === "down"
              ? "text-rose-400"
              : "text-white"
          }`}
        >
          {formatPrice(currentPrice)}
        </div>
        <div className="flex items-center justify-end gap-1 pt-0.5">
          <span className={`text-[9.5px] font-bold ${pct.className}`}>{pct.text}</span>
          <span className="text-[8.5px] font-bold text-[#10B981]">
            +{market.meteoraApy ?? 42.5}%
          </span>
        </div>
      </div>
    </button>
  );
}

export function MarketSidebar() {
  const { data: markets } = useMarkets();
  const selectedMarketId = useUIStore((s) => s.selectedMarketId);
  const setSelectedMarketId = useUIStore((s) => s.setSelectedMarketId);
  const searchQuery = useUIStore((s) => s.marketSearchQuery);
  const setSearchQuery = useUIStore((s) => s.setMarketSearchQuery);
  const selectedCategory = useUIStore((s) => s.selectedCategory);
  const setSelectedCategory = useUIStore((s) => s.setSelectedCategory);

  const filtered = markets?.filter((m) => {
    const matchesSearch = m.symbol.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || m.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col h-full bg-[#07080A] text-white border-r border-white/[0.05] select-none text-xs">
      {/* ── TOP: FOMO Watchlist & Trending Card ── */}
      <div className="flex flex-col h-[58%] border-b border-white/[0.05] overflow-hidden">
        {/* Top Category Tabs */}
        <div className="px-2.5 pt-1.5 pb-1 border-b border-white/[0.04] space-y-1.5">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
            {CATEGORIES.map((item) => {
              const isActive = selectedCategory === item.cat;
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={() => setSelectedCategory(item.cat)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono transition-all cursor-pointer flex items-center gap-1 shrink-0 ${
                    isActive
                      ? "bg-white/[0.08] text-white font-bold"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {Icon && <Icon size={11} weight="fill" className={item.color} />}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Filter Input */}
          <div className="relative">
            <MagnifyingGlass
              size={11}
              className="absolute left-2 top-1/2 -translate-y-1/2 text-zinc-500"
            />
            <input
              type="text"
              placeholder="Search pairs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0E0F14] border border-white/[0.04] rounded pl-6 pr-2 py-0.5 text-[10px] text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/20 font-mono"
            />
          </div>
        </div>

        {/* Token List */}
        <div className="flex-1 overflow-y-auto divide-y divide-white/[0.03]">
          {filtered?.map((market) => (
            <MarketItem
              key={market.id}
              market={market}
              isSelected={market.id === selectedMarketId}
              onSelect={() => setSelectedMarketId(market.id)}
            />
          ))}
        </div>
      </div>

      {/* ── BOTTOM: FOMO Live Activity Stream ── */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="px-2.5 py-1 border-b border-white/[0.04] flex items-center justify-between text-[10px] font-mono text-zinc-500 bg-[#090A0E] shrink-0">
          <div className="flex items-center gap-1 font-bold text-zinc-300">
            <span className="w-1 h-1 rounded-full bg-[#10B981] animate-ping" />
            <span>Feed</span>
          </div>
          <span className="text-[9px] text-zinc-600">Live Escrows</span>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-white/[0.02] p-1 space-y-0.5">
          {FEED_EVENTS.map((event, idx) => (
            <div
              key={idx}
              className="p-1.5 rounded bg-[#0A0B0E] space-y-0.5 text-[10px] font-mono hover:bg-[#0F1015] transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-zinc-400">
                  <span className={`w-1.5 h-1.5 rounded-full ${event.avatar}`} />
                  <span className="font-semibold text-zinc-300">{event.user}</span>
                  <span className={`px-1 py-0.1 rounded text-[8.5px] font-bold border ${event.color}`}>
                    {event.type}
                  </span>
                </div>
                <span className="text-zinc-600 text-[9px]">{event.time}</span>
              </div>
              <div className="flex items-center justify-between pl-2.5 text-zinc-400">
                <span className="text-white font-medium">
                  {event.amount} {event.token}
                </span>
                <span className="text-[#10B981] font-semibold">{event.yieldStat}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
