"use client";

import { useMarkets } from "@/lib/hooks/use-protocol";
import { useLiveTicker } from "@/lib/hooks/use-live-prices";
import { formatPrice, formatPercent } from "@/lib/utils/format";
import { useUIStore } from "@/lib/stores/ui-store";
import type { Market } from "@/lib/protocol/types";

function TickerItem({
  market,
  isSelected,
  onSelect,
}: {
  market: Market;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const liveTicker = useLiveTicker(market.id);
  const price = liveTicker?.price ?? market.price;
  const change24h = liveTicker?.change24h ?? market.change24h;
  const pct = formatPercent(change24h);

  return (
    <button
      onClick={onSelect}
      className={`flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
        isSelected ? "text-white font-bold" : "text-zinc-400 hover:text-white"
      }`}
    >
      <span className="text-zinc-500">{market.symbol.split("/")[0]}</span>
      <span className="text-zinc-200 font-semibold">{formatPrice(price)}</span>
      <span className={`text-[9px] font-medium ${pct.className}`}>{pct.text}</span>
    </button>
  );
}

export function BottomTickerBar() {
  const { data: markets } = useMarkets();
  const selectedMarketId = useUIStore((s) => s.selectedMarketId);
  const setSelectedMarketId = useUIStore((s) => s.setSelectedMarketId);

  return (
    <div className="h-6 bg-[#07080A] border-t border-white/[0.04] px-3 flex items-center justify-between text-[10px] font-mono text-zinc-500 shrink-0 select-none overflow-hidden z-30">
      {/* Left: Token Ticker Stream */}
      <div className="flex items-center gap-3.5 overflow-x-auto scrollbar-none py-0.5">
        {markets?.map((m) => (
          <TickerItem
            key={m.id}
            market={m}
            isSelected={m.id === selectedMarketId}
            onSelect={() => setSelectedMarketId(m.id)}
          />
        ))}
      </div>

      {/* Right: Clean Network Status */}
      <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-white/[0.04] shrink-0 text-[9.5px]">
        <span className="text-emerald-400 font-semibold flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
          Live Binance & DexScreener
        </span>
        <span className="text-zinc-600">·</span>
        <span className="text-zinc-400">3,420 TPS</span>
        <span className="text-zinc-600">·</span>
        <span className="text-zinc-400">Jito Active</span>
      </div>
    </div>
  );
}
