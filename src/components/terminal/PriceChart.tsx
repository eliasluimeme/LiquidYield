"use client";

import { useEffect, useRef, useState } from "react";
import { usePriceHistory, useMarket } from "@/lib/hooks/use-protocol";
import { useUIStore, type Timeframe, type ChartType } from "@/lib/stores/ui-store";
import {
  createChart,
  type IChartApi,
  type ISeriesApi,
  ColorType,
  CrosshairMode,
  CandlestickSeries,
  AreaSeries,
} from "lightweight-charts";
import { formatPrice, formatPercent, formatCompactRaw } from "@/lib/utils/format";
import {
  ChartBar,
  ChartLine,
  Copy,
  CheckCircle,
  ArrowSquareOut,
} from "@phosphor-icons/react";

const TIMEFRAMES: { label: string; value: Timeframe; days: number }[] = [
  { label: "15m", value: "15m", days: 2 },
  { label: "1H", value: "1h", days: 7 },
  { label: "4H", value: "4h", days: 14 },
  { label: "1D", value: "1d", days: 30 },
  { label: "1W", value: "1w", days: 90 },
];

export function PriceChart({ marketId }: { marketId: string }) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const areaSeriesRef = useRef<ISeriesApi<"Area"> | null>(null);

  const selectedTimeframe = useUIStore((s) => s.selectedTimeframe);
  const setSelectedTimeframe = useUIStore((s) => s.setSelectedTimeframe);
  const chartType = useUIStore((s) => s.chartType);
  const setChartType = useUIStore((s) => s.setChartType);

  const activeTfObj = TIMEFRAMES.find((t) => t.value === selectedTimeframe) ?? TIMEFRAMES[3];
  const { data: priceHistory, isLoading } = usePriceHistory(marketId, activeTfObj.days);
  const { data: market } = useMarket(marketId);

  const [copied, setCopied] = useState(false);
  const [hoverData, setHoverData] = useState<{
    open: number;
    high: number;
    low: number;
    close: number;
  } | null>(null);

  const copyMint = () => {
    if (!market) return;
    navigator.clipboard.writeText(market.baseToken.mint);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = createChart(chartRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: "#52525B",
        fontFamily: "var(--font-geist-mono), monospace",
        fontSize: 10,
      },
      grid: {
        vertLines: { color: "rgba(255, 255, 255, 0.02)" },
        horzLines: { color: "rgba(255, 255, 255, 0.02)" },
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: {
          color: "rgba(16, 185, 129, 0.25)",
          width: 1,
          style: 3,
          labelBackgroundColor: "#111217",
        },
        horzLine: {
          color: "rgba(16, 185, 129, 0.25)",
          width: 1,
          style: 3,
          labelBackgroundColor: "#111217",
        },
      },
      rightPriceScale: {
        borderColor: "rgba(255, 255, 255, 0.04)",
        scaleMargins: { top: 0.1, bottom: 0.1 },
        autoScale: true,
      },
      timeScale: {
        borderColor: "rgba(255, 255, 255, 0.04)",
        timeVisible: true,
        secondsVisible: false,
      },
      handleScroll: { vertTouchDrag: false },
    });

    chartInstanceRef.current = chart;

    chart.subscribeCrosshairMove((param) => {
      if (!param.time || !param.seriesData) {
        setHoverData(null);
        return;
      }
      const data = param.seriesData.values().next().value as {
        open?: number;
        high?: number;
        low?: number;
        close?: number;
        value?: number;
      };
      if (data) {
        if ("open" in data && data.open !== undefined) {
          setHoverData({
            open: data.open,
            high: data.high ?? data.open,
            low: data.low ?? data.open,
            close: data.close ?? data.open,
          });
        } else if ("value" in data && data.value !== undefined) {
          setHoverData({
            open: data.value,
            high: data.value,
            low: data.value,
            close: data.value,
          });
        }
      }
    });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        chart.applyOptions({ width, height });
      }
    });
    resizeObserver.observe(chartRef.current);

    return () => {
      resizeObserver.disconnect();
      chart.remove();
      chartInstanceRef.current = null;
      candleSeriesRef.current = null;
      areaSeriesRef.current = null;
    };
  }, []);

  useEffect(() => {
    const chart = chartInstanceRef.current;
    if (!chart) return;

    if (candleSeriesRef.current) {
      try {
        chart.removeSeries(candleSeriesRef.current);
      } catch {}
      candleSeriesRef.current = null;
    }
    if (areaSeriesRef.current) {
      try {
        chart.removeSeries(areaSeriesRef.current);
      } catch {}
      areaSeriesRef.current = null;
    }

    if (chartType === "candles") {
      const series = chart.addSeries(CandlestickSeries, {
        upColor: "#10B981",
        downColor: "#EF4444",
        borderUpColor: "#10B981",
        borderDownColor: "#EF4444",
        wickUpColor: "#10B981",
        wickDownColor: "#EF4444",
      });
      candleSeriesRef.current = series;
    } else {
      const series = chart.addSeries(AreaSeries, {
        topColor: "rgba(16, 185, 129, 0.22)",
        bottomColor: "rgba(16, 185, 129, 0.0)",
        lineColor: "#10B981",
        lineWidth: 2,
      });
      areaSeriesRef.current = series;
    }

    if (priceHistory && priceHistory.length > 0) {
      if (chartType === "candles" && candleSeriesRef.current) {
        candleSeriesRef.current.setData(
          priceHistory.map((c) => ({
            time: c.time as import("lightweight-charts").UTCTimestamp,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
          }))
        );
      } else if (chartType === "area" && areaSeriesRef.current) {
        areaSeriesRef.current.setData(
          priceHistory.map((c) => ({
            time: c.time as import("lightweight-charts").UTCTimestamp,
            value: c.close,
          }))
        );
      }
      chart.timeScale().fitContent();
    }
  }, [chartType, priceHistory]);

  useEffect(() => {
    const activeSeries = candleSeriesRef.current || areaSeriesRef.current;
    if (!activeSeries || !market) return;

    const targetPriceLevel = market.price * 0.815;
    const priceLine = activeSeries.createPriceLine({
      price: targetPriceLevel,
      color: "#8B5CF6",
      lineWidth: 1,
      lineStyle: 2,
      axisLabelVisible: true,
      title: "Limit Target (Yielding)",
    });

    return () => {
      try {
        activeSeries.removePriceLine(priceLine);
      } catch {}
    };
  }, [market, chartType]);

  const latestCandle = priceHistory && priceHistory.length > 0 ? priceHistory[priceHistory.length - 1] : null;
  const activeStats = hoverData || latestCandle;
  const pct = market ? formatPercent(market.change24h) : null;

  return (
    <div className="flex-1 flex flex-col h-full bg-[#07080A] text-white relative select-none">
      {/* ── 1. FOMO Exact Market Header Bar (Directly Above Chart) ── */}
      {market && (
        <div className="px-3 sm:px-4 py-2 bg-[#090A0E] border-b border-white/[0.05] flex flex-wrap items-center justify-between gap-y-1.5 gap-x-4 shrink-0 text-xs font-mono">
          {/* Left: Token Identifier + Name + Socials */}
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-full bg-[#181920] border border-white/10 flex items-center justify-center text-[10px] font-black text-white">
              {market.baseToken.symbol.slice(0, 2)}
            </div>

            <div>
              <div className="flex items-center gap-1.5 font-bold text-white text-xs leading-none">
                <span>{market.baseToken.name}</span>
                <span className="text-zinc-500 text-[10px] font-normal font-sans">
                  {market.symbol}
                </span>
                <button
                  type="button"
                  onClick={copyMint}
                  className="text-zinc-600 hover:text-zinc-300 transition-colors ml-0.5"
                  title="Copy Mint"
                >
                  {copied ? (
                    <CheckCircle size={11} className="text-emerald-400" weight="fill" />
                  ) : (
                    <Copy size={11} />
                  )}
                </button>
              </div>
              <div className="text-[9.5px] text-zinc-600 font-mono pt-0.5 leading-none">
                {market.baseToken.mint.slice(0, 6)}...{market.baseToken.mint.slice(-4)}
              </div>
            </div>
          </div>

          {/* Right: FOMO Inline Metrics Strip */}
          <div className="flex items-center gap-3 sm:gap-5 text-[11px] overflow-x-auto scrollbar-none py-0.5">
            {/* Market Cap */}
            <div>
              <span className="text-zinc-500 text-[9.5px] block leading-none">Market Cap</span>
              <span className="text-zinc-200 font-bold leading-none">$68.4B</span>
            </div>

            {/* Price */}
            <div>
              <span className="text-zinc-500 text-[9.5px] block leading-none">Price</span>
              <span className="text-white font-bold leading-none">{formatPrice(market.price)}</span>
            </div>

            {/* 24h Change */}
            <div>
              <span className="text-zinc-500 text-[9.5px] block leading-none">24h Change</span>
              {pct && (
                <span className={`text-[10px] font-bold leading-none ${pct.className}`}>
                  {pct.text}
                </span>
              )}
            </div>

            {/* 24h Volume */}
            <div>
              <span className="text-zinc-500 text-[9.5px] block leading-none">24h Vol</span>
              <span className="text-zinc-200 font-bold leading-none">${formatCompactRaw(market.volume24h)}</span>
            </div>

            {/* Strategy Yield Badges */}
            <div>
              <span className="text-zinc-500 text-[9.5px] block leading-none">Yield APY</span>
              <span className="text-[#10B981] font-bold leading-none">
                +{market.meteoraApy ?? 42.5}% DLMM
              </span>
            </div>

            {/* Active Escrows */}
            <div className="hidden xl:block">
              <span className="text-zinc-500 text-[9.5px] block leading-none">Escrows</span>
              <span className="text-zinc-300 font-bold leading-none">1,247 PDAs</span>
            </div>
          </div>
        </div>
      )}

      {/* ── 2. Timeframe & OHLCV Bar ── */}
      <div className="h-7 px-3 sm:px-4 border-b border-white/[0.04] flex items-center justify-between bg-[#07080A] text-xs shrink-0 gap-2">
        {/* Left: Timeframe Switchers */}
        <div className="flex items-center gap-0.5">
          {TIMEFRAMES.map((tf) => {
            const isActive = selectedTimeframe === tf.value;
            return (
              <button
                key={tf.value}
                type="button"
                onClick={() => setSelectedTimeframe(tf.value)}
                className={`px-1.5 py-0.5 rounded text-[10px] font-mono transition-all cursor-pointer ${
                  isActive
                    ? "bg-white/10 text-white font-bold"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {tf.label}
              </button>
            );
          })}
        </div>

        {/* Center: Live Hover OHLCV */}
        {activeStats && (
          <div className="hidden lg:flex items-center gap-2.5 font-mono text-[9.5px] text-zinc-500">
            <span>O: <strong className="text-zinc-300">{formatPrice(activeStats.open)}</strong></span>
            <span>H: <strong className="text-emerald-400">{formatPrice(activeStats.high)}</strong></span>
            <span>L: <strong className="text-rose-400">{formatPrice(activeStats.low)}</strong></span>
            <span>C: <strong className="text-zinc-200">{formatPrice(activeStats.close)}</strong></span>
          </div>
        )}

        {/* Right: Chart Type Switcher */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setChartType("candles")}
            className={`p-0.5 rounded transition-all cursor-pointer ${
              chartType === "candles" ? "text-white" : "text-zinc-600 hover:text-white"
            }`}
            title="Candles"
          >
            <ChartBar size={12} weight="fill" />
          </button>
          <button
            type="button"
            onClick={() => setChartType("area")}
            className={`p-0.5 rounded transition-all cursor-pointer ${
              chartType === "area" ? "text-white" : "text-zinc-600 hover:text-white"
            }`}
            title="Area"
          >
            <ChartLine size={12} weight="bold" />
          </button>
        </div>
      </div>

      {/* ── 3. Clean Chart Canvas ── */}
      <div className="flex-1 relative min-h-[260px]">
        <div ref={chartRef} className="absolute inset-0" />

        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-20">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Loading candles...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
