"use client";

import { useState, useMemo, useEffect } from "react";
import { useUIStore } from "@/lib/stores/ui-store";
import { useMarket, useYieldEstimate, useCreateOrder, useOrders } from "@/lib/hooks/use-protocol";
import { useLiveTicker } from "@/lib/hooks/use-live-prices";
import { formatPrice, formatUsd } from "@/lib/utils/format";
import type { OrderSide, YieldStrategy } from "@/lib/protocol/types";
import { Wallet } from "@phosphor-icons/react";
import { useWalletInfo } from "@/lib/hooks/useWalletInfo";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";

export function OrderPanel() {
  const selectedMarketId = useUIStore((s) => s.selectedMarketId);
  const setWalletModalOpen = useUIStore((s) => s.setWalletModalOpen);
  const { setVisible: setWalletAdapterModalVisible } = useWalletModal();

  // Real wallet state from @solana/wallet-adapter-react
  const { connected, usdcBalance, solBalance } = useWalletInfo();

  const { data: market } = useMarket(selectedMarketId);
  const liveTicker = useLiveTicker(selectedMarketId);
  const currentPrice = liveTicker?.price ?? market?.price ?? 100;

  const { data: orders } = useOrders();
  const createOrder = useCreateOrder();

  const [side, setSide] = useState<OrderSide>("buy");
  const [amount, setAmount] = useState("10000");
  const [targetPrice, setTargetPrice] = useState("120.00");
  const [strategy, setStrategy] = useState<YieldStrategy>("meteora");
  const [expiryDays, setExpiryDays] = useState<number | null>(null);
  const [successTx, setSuccessTx] = useState<string | null>(null);

  // Sync default target price when market switches
  useEffect(() => {
    if (currentPrice > 0) {
      const discount = currentPrice * 0.9;
      setTargetPrice(discount < 1 ? discount.toFixed(6) : discount.toFixed(2));
    }
  }, [selectedMarketId]);

  const parsedAmount = parseFloat(amount) || 0;
  const parsedPrice = parseFloat(targetPrice) || 0;

  const { data: yieldEstimate } = useYieldEstimate(parsedAmount, strategy);

  const activeApy =
    strategy === "meteora"
      ? (market?.meteoraApy ?? 42.5)
      : (market?.kaminoApy ?? 8.7);

  const dailyYield = (parsedAmount * (activeApy / 100)) / 365;
  const monthlyYield = dailyYield * 30;

  const estimatedOutput = useMemo(() => {
    if (parsedAmount > 0 && parsedPrice > 0) {
      return parsedAmount / parsedPrice;
    }
    return 0;
  }, [parsedAmount, parsedPrice]);

  const maxBalance = side === "buy" ? usdcBalance : (solBalance * currentPrice);

  const handlePercent = (pct: number) => {
    if (!connected) {
      setWalletModalOpen(true);
      return;
    }
    const calculated = (maxBalance * pct).toFixed(2);
    setAmount(calculated);
  };

  const handleDipShortcut = (percentDrop: number) => {
    if (!currentPrice) return;
    const newPrice = (currentPrice * (1 - percentDrop / 100));
    setTargetPrice(newPrice < 1 ? newPrice.toFixed(6) : newPrice.toFixed(2));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!connected) {
      setWalletModalOpen(true);
      return;
    }
    if (!parsedAmount || !parsedPrice) return;

    try {
      const order = await createOrder.mutateAsync({
        marketId: selectedMarketId,
        side,
        amount: parsedAmount,
        targetPrice: parsedPrice,
        strategy,
        expiryDays,
      });
      setSuccessTx(order.txHash);
      setTimeout(() => setSuccessTx(null), 5000);
    } catch {}
  };

  const isValid = connected ? parsedAmount >= 10 && parsedPrice > 0 : true;

  const marketPositions = orders?.filter(
    (o) => o.marketId === selectedMarketId && (o.status === "active" || o.status === "approaching")
  );

  return (
    <div className="flex flex-col h-full bg-[#07080A] text-white select-none border-l border-white/[0.05] text-xs">
      <form onSubmit={handleSubmit} className="flex flex-col h-full">
        {/* ── 1. Buy / Sell Switcher ── */}
        <div className="p-2.5 pb-0 shrink-0">
          <div className="grid grid-cols-2 gap-1 p-0.5 bg-[#101116] rounded-lg">
            <button
              type="button"
              onClick={() => setSide("buy")}
              className={`py-1.5 rounded-md font-mono text-xs font-bold transition-all cursor-pointer ${
                side === "buy"
                  ? "bg-[#10B981] text-black shadow-xs"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              Buy
            </button>
            <button
              type="button"
              onClick={() => setSide("sell")}
              className={`py-1.5 rounded-md font-mono text-xs font-bold transition-all cursor-pointer ${
                side === "sell"
                  ? "bg-[#EF4444] text-white shadow-xs"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              Sell
            </button>
          </div>
        </div>

        {/* ── 2. Inputs Area ── */}
        <div className="flex-1 overflow-y-auto p-2.5 space-y-2.5">
          {/* Amount Box */}
          <div className="bg-[#0E0F14] border border-white/[0.04] rounded-lg p-2.5 space-y-2">
            <div className="flex items-center justify-between font-mono">
              <span className="text-zinc-500 text-[10px]">USDC</span>
              <input
                type="number"
                placeholder="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-transparent font-mono text-xl font-bold text-white text-right placeholder:text-zinc-600 focus:outline-none w-36 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                min="10"
                step="any"
              />
            </div>

            {/* Presets: $10, $100, $500, $1000, MAX */}
            <div className="grid grid-cols-5 gap-1 font-mono text-[10px] pt-0.5 border-t border-white/[0.03]">
              {["10", "100", "500", "1000"].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAmount(val)}
                  className="py-0.5 rounded bg-white/[0.03] hover:bg-white/[0.08] text-zinc-400 hover:text-white transition-all cursor-pointer text-center"
                >
                  ${val}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handlePercent(1)}
                className="py-0.5 rounded bg-white/[0.06] hover:bg-white/[0.12] text-white font-bold transition-all cursor-pointer text-center"
              >
                MAX
              </button>
            </div>

            <div className="text-right text-[10px] font-mono">
              {connected ? (
                <span className="text-zinc-400">
                  ${usdcBalance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} available
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setWalletModalOpen(true)}
                  className="text-violet-400 hover:underline cursor-pointer"
                >
                  Connect wallet for balance
                </button>
              )}
            </div>
          </div>

          {/* Limit Target Price Box */}
          <div className="bg-[#0E0F14] border border-white/[0.04] rounded-lg p-2.5 space-y-2">
            <div className="flex items-center justify-between font-mono">
              <span className="text-zinc-500 text-[10px]">Target Price (USD)</span>
              <input
                type="number"
                placeholder="0.00"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                className="bg-transparent font-mono text-lg font-bold text-white text-right placeholder:text-zinc-600 focus:outline-none w-32 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                step="any"
              />
            </div>

            {/* Quick Dip Chips */}
            <div className="grid grid-cols-4 gap-1 font-mono text-[10px] pt-0.5 border-t border-white/[0.03]">
              {[5, 10, 15, 20].map((dip) => (
                <button
                  key={dip}
                  type="button"
                  onClick={() => handleDipShortcut(dip)}
                  className="py-0.5 rounded bg-violet-500/10 hover:bg-violet-500/20 text-violet-300 font-medium transition-all cursor-pointer text-center"
                >
                  -{dip}%
                </button>
              ))}
            </div>
          </div>

          {/* Clean Segmented Strategy Switcher */}
          <div className="space-y-1 font-mono">
            <div className="flex justify-between text-[10px] text-zinc-500">
              <span>Yield Strategy</span>
              <span className="text-emerald-400 font-bold">+{activeApy}% APY</span>
            </div>
            <div className="grid grid-cols-2 gap-1 p-0.5 bg-[#0E0F14] rounded-lg border border-white/[0.04]">
              <button
                type="button"
                onClick={() => setStrategy("meteora")}
                className={`py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  strategy === "meteora"
                    ? "bg-violet-600/30 border border-violet-500/40 text-violet-300"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                Meteora DLMM (+42.5%)
              </button>
              <button
                type="button"
                onClick={() => setStrategy("kamino")}
                className={`py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  strategy === "kamino"
                    ? "bg-violet-600/30 border border-violet-500/40 text-violet-300"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                Kamino (+8.7%)
              </button>
            </div>
          </div>

          {/* Yield Projection Card */}
          {parsedAmount > 0 && (
            <div className="p-2 rounded-lg bg-[#0A0B0E] border border-white/[0.04] space-y-1 font-mono text-[10px]">
              <div className="flex justify-between text-zinc-400">
                <span>Daily Accrual:</span>
                <span className="text-white font-bold">+${dailyYield.toFixed(2)}/day</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Est. 30-Day Yield:</span>
                <span className="text-emerald-400 font-bold">+${monthlyYield.toFixed(2)} USDC</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Expected Tokens:</span>
                <span className="text-zinc-200 font-bold">
                  {estimatedOutput.toFixed(4)} {market?.baseToken.symbol ?? "SOL"}
                </span>
              </div>
            </div>
          )}

          {/* ── 3. Action Button (Responsive to Wallet State) ── */}
          <div>
            {connected ? (
              <button
                type="submit"
                disabled={!isValid || createOrder.isPending}
                className={`w-full py-2.5 rounded-lg font-mono text-xs font-black uppercase transition-all duration-150 cursor-pointer active:scale-[0.99] disabled:opacity-30 disabled:cursor-not-allowed ${
                  side === "buy"
                    ? "bg-[#10B981] hover:bg-[#059669] text-black shadow-xs"
                    : "bg-[#EF4444] hover:bg-[#DC2626] text-white shadow-xs"
                }`}
              >
                {createOrder.isPending
                  ? "Creating PDA Escrow..."
                  : `BUY ${market?.baseToken.symbol ?? "SOL"} (Earn +${activeApy}% APY)`}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setWalletModalOpen(true)}
                className="w-full py-2.5 rounded-lg font-mono text-xs font-bold uppercase transition-all duration-150 cursor-pointer active:scale-[0.99] bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white shadow-violet-glow flex items-center justify-center gap-1.5"
              >
                <Wallet size={14} weight="bold" />
                <span>Connect Wallet to Trade</span>
              </button>
            )}

            {successTx && (
              <div className="mt-1.5 p-1.5 rounded bg-emerald-950/40 text-emerald-400 text-[10px] font-mono text-center">
                ✓ Order Active · Earning +{activeApy}% APY
              </div>
            )}
          </div>

          {/* ── 4. About Section with Multi-Interval Badges ── */}
          <div className="p-2.5 rounded-lg bg-[#0A0B0E] space-y-2 font-mono text-[10px]">
            <div className="flex items-center justify-between text-zinc-400 font-bold">
              <span>About {market?.baseToken.symbol ?? "SOL"}</span>
              <span className="text-zinc-600">Solana DEX</span>
            </div>

            <div className="grid grid-cols-4 gap-1 text-center font-bold">
              <div className="p-1 rounded bg-[#101116] border border-white/[0.03]">
                <div className="text-[8.5px] text-zinc-500">5M</div>
                <div className="text-emerald-400 text-[9.5px]">+0.32%</div>
              </div>
              <div className="p-1 rounded bg-[#101116] border border-white/[0.03]">
                <div className="text-[8.5px] text-zinc-500">1H</div>
                <div className="text-emerald-400 text-[9.5px]">+1.45%</div>
              </div>
              <div className="p-1 rounded bg-[#101116] border border-white/[0.03]">
                <div className="text-[8.5px] text-zinc-500">6H</div>
                <div className="text-rose-400 text-[9.5px]">-0.68%</div>
              </div>
              <div className="p-1 rounded bg-[#101116] border border-white/[0.03]">
                <div className="text-[8.5px] text-zinc-500">24H</div>
                <div className="text-emerald-400 text-[9.5px]">+2.41%</div>
              </div>
            </div>

            {/* Buy / Sell Volume Progress */}
            <div className="space-y-1 pt-1 border-t border-white/[0.03]">
              <div className="flex justify-between text-zinc-400 text-[9.5px]">
                <span className="text-emerald-400">532 buys ($1.24M)</span>
                <span className="text-rose-400">514 sells ($980K)</span>
              </div>
              <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden flex">
                <div className="h-full bg-emerald-500 w-[56%]" />
                <div className="h-full bg-rose-500 w-[44%]" />
              </div>
            </div>
          </div>

          {/* ── 5. Your Positions ── */}
          <div className="space-y-1 font-mono text-[10px]">
            <div className="flex justify-between text-zinc-500 font-bold">
              <span>Your Positions</span>
              <span>{connected ? marketPositions?.length ?? 0 : 0}</span>
            </div>

            {connected && marketPositions && marketPositions.length > 0 ? (
              <div className="space-y-1">
                {marketPositions.map((pos) => (
                  <div
                    key={pos.id}
                    className="p-1.5 rounded bg-[#0E0F14] flex items-center justify-between text-[10px]"
                  >
                    <span className="text-white font-bold">{formatUsd(pos.amount)} @ ${pos.targetPrice}</span>
                    <span className="text-emerald-400 font-bold">+{formatUsd(pos.netYield)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-zinc-600 text-center py-1">
                {connected ? "no open positions" : "connect wallet to view positions"}
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
