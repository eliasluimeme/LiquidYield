"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useMarket, useOrders } from "@/lib/hooks/use-protocol";
import { useLiveTicker, useLiveCandles } from "@/lib/hooks/use-live-prices";
import {
  getPriceFeed,
  calculateEMA,
  calculateSMA,
  calculateBollingerBands,
  calculateHeikinAshi,
  type LiveCandleUpdate,
} from "@/lib/services/price-feed";
import {
  useUIStore,
  type Timeframe,
  type ChartType,
  type IndicatorKey,
} from "@/lib/stores/ui-store";
import {
  createChart,
  type IChartApi,
  type ISeriesApi,
  type UTCTimestamp,
  type IPriceLine,
  ColorType,
  CrosshairMode,
  PriceScaleMode,
  CandlestickSeries,
  AreaSeries,
  LineSeries,
  BaselineSeries,
  HistogramSeries,
} from "lightweight-charts";
import { formatPrice, formatPercent, formatCompactRaw } from "@/lib/utils/format";
import {
  ChartBar,
  ChartLine,
  ArrowsOut,
  ArrowsIn,
  Copy,
  CheckCircle,
  Camera,
  ArrowsCounterClockwise,
  SlidersHorizontal,
  Waveform,
  Check,
  TrendUp,
  Eye,
  EyeSlash,
} from "@phosphor-icons/react";
import type { PriceCandle } from "@/lib/protocol/types";

const TIMEFRAMES: { label: string; value: Timeframe }[] = [
  { label: "1m", value: "1m" },
  { label: "5m", value: "5m" },
  { label: "15m", value: "15m" },
  { label: "1H", value: "1h" },
  { label: "4H", value: "4h" },
  { label: "1D", value: "1d" },
  { label: "1W", value: "1w" },
];

const CHART_TYPES: { label: string; value: ChartType; icon: React.ElementType }[] = [
  { label: "Candles", value: "candles", icon: ChartBar },
  { label: "Heikin Ashi", value: "heikin-ashi", icon: ChartBar },
  { label: "Area", value: "area", icon: TrendUp },
  { label: "Line", value: "line", icon: ChartLine },
  { label: "Baseline", value: "baseline", icon: Waveform },
];

export function PriceChart({ marketId }: { marketId: string }) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<IChartApi | null>(null);

  // Series refs
  const priceSeriesRef = useRef<ISeriesApi<"Candlestick" | "Area" | "Line" | "Baseline"> | null>(null);
  const currentChartTypeRef = useRef<ChartType | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<"Histogram"> | null>(null);
  const ema20SeriesRef = useRef<ISeriesApi<"Line"> | null>(null);
  const ema50SeriesRef = useRef<ISeriesApi<"Line"> | null>(null);
  const sma200SeriesRef = useRef<ISeriesApi<"Line"> | null>(null);
  const bbUpperSeriesRef = useRef<ISeriesApi<"Line"> | null>(null);
  const bbMiddleSeriesRef = useRef<ISeriesApi<"Line"> | null>(null);
  const bbLowerSeriesRef = useRef<ISeriesApi<"Line"> | null>(null);
  const priceLinesRef = useRef<IPriceLine[]>([]);

  // Store state
  const selectedTimeframe = useUIStore((s) => s.selectedTimeframe);
  const setSelectedTimeframe = useUIStore((s) => s.setSelectedTimeframe);
  const chartType = useUIStore((s) => s.chartType);
  const setChartType = useUIStore((s) => s.setChartType);
  const scaleMode = useUIStore((s) => s.scaleMode);
  const setScaleMode = useUIStore((s) => s.setScaleMode);
  const indicators = useUIStore((s) => s.indicators);
  const toggleIndicator = useUIStore((s) => s.toggleIndicator);
  const isChartFullscreen = useUIStore((s) => s.isChartFullscreen);
  const setIsChartFullscreen = useUIStore((s) => s.setIsChartFullscreen);

  // Data hooks
  const { data: market } = useMarket(marketId);
  const { data: orders } = useOrders();
  const liveTicker = useLiveTicker(marketId);

  // Local state
  const [candles, setCandles] = useState<PriceCandle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [showIndicatorsMenu, setShowIndicatorsMenu] = useState(false);
  const [showChartTypeMenu, setShowChartTypeMenu] = useState(false);
  const [priceFlash, setPriceFlash] = useState<"up" | "down" | null>(null);
  const [hoverData, setHoverData] = useState<{
    time: number;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
  } | null>(null);

  const prevPriceRef = useRef<number | null>(null);

  // Trigger brief green/red tick flash on live price change
  useEffect(() => {
    if (liveTicker && prevPriceRef.current !== null) {
      if (liveTicker.price > prevPriceRef.current) {
        setPriceFlash("up");
        const t = setTimeout(() => setPriceFlash(null), 800);
        return () => clearTimeout(t);
      } else if (liveTicker.price < prevPriceRef.current) {
        setPriceFlash("down");
        const t = setTimeout(() => setPriceFlash(null), 800);
        return () => clearTimeout(t);
      }
    }
    if (liveTicker) {
      prevPriceRef.current = liveTicker.price;
    }
  }, [liveTicker]);

  // Load historical candles on market or timeframe switch
  useEffect(() => {
    let isCancelled = false;

    const priceFeed = getPriceFeed();
    priceFeed
      .fetchHistoricalCandles(marketId, selectedTimeframe, 350)
      .then((data) => {
        if (!isCancelled) {
          setCandles(data);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [marketId, selectedTimeframe]);

  // Real-time WebSocket candle updates
  const handleLiveCandleUpdate = useCallback(
    (update: LiveCandleUpdate) => {
      setCandles((prev) => {
        if (!prev || prev.length === 0) return prev;
        const last = prev[prev.length - 1];

        if (last.time === update.time) {
          const updatedLast: PriceCandle = {
            time: update.time,
            open: update.open,
            high: Math.max(last.high, update.high),
            low: Math.min(last.low, update.low),
            close: update.close,
            volume: update.volume,
          };
          const next = [...prev.slice(0, -1), updatedLast];

          // Real-time update on lightweight charts series
          if (priceSeriesRef.current && chartInstanceRef.current) {
            try {
              if (chartType === "candles" || chartType === "heikin-ashi") {
                priceSeriesRef.current.update({
                  time: update.time as UTCTimestamp,
                  open: updatedLast.open,
                  high: updatedLast.high,
                  low: updatedLast.low,
                  close: updatedLast.close,
                });
              } else {
                priceSeriesRef.current.update({
                  time: update.time as UTCTimestamp,
                  value: updatedLast.close,
                });
              }
            } catch {}
          }

          if (volumeSeriesRef.current && indicators.volume && chartInstanceRef.current) {
            try {
              volumeSeriesRef.current.update({
                time: update.time as UTCTimestamp,
                value: updatedLast.volume,
                color:
                  updatedLast.close >= updatedLast.open
                    ? "rgba(16, 185, 129, 0.35)"
                    : "rgba(239, 68, 68, 0.35)",
              });
            } catch {}
          }

          return next;
        } else if (update.time > last.time) {
          const newCandle: PriceCandle = {
            time: update.time,
            open: update.open,
            high: update.high,
            low: update.low,
            close: update.close,
            volume: update.volume,
          };
          const next = [...prev, newCandle];

          if (priceSeriesRef.current && chartInstanceRef.current) {
            try {
              if (chartType === "candles" || chartType === "heikin-ashi") {
                priceSeriesRef.current.update({
                  time: update.time as UTCTimestamp,
                  open: newCandle.open,
                  high: newCandle.high,
                  low: newCandle.low,
                  close: newCandle.close,
                });
              } else {
                priceSeriesRef.current.update({
                  time: update.time as UTCTimestamp,
                  value: newCandle.close,
                });
              }
            } catch {}
          }

          return next;
        }
        return prev;
      });
    },
    [chartType, indicators.volume]
  );

  useLiveCandles(marketId, selectedTimeframe, handleLiveCandleUpdate);

  // Copy token mint address
  const copyMint = () => {
    if (!market) return;
    navigator.clipboard.writeText(market.baseToken.mint);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // ── 1. Create Chart Canvas ONCE on Mount ──
  useEffect(() => {
    if (!chartRef.current) return;

    const chart = createChart(chartRef.current, {
      autoSize: true,
      layout: {
        background: { type: ColorType.Solid, color: "#07080A" },
        textColor: "#71717A",
        fontFamily: "var(--font-geist-mono), monospace",
        fontSize: 10,
      },
      grid: {
        vertLines: { color: "rgba(255, 255, 255, 0.025)" },
        horzLines: { color: "rgba(255, 255, 255, 0.025)" },
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: {
          color: "rgba(16, 185, 129, 0.35)",
          width: 1,
          style: 3,
          labelBackgroundColor: "#181920",
        },
        horzLine: {
          color: "rgba(16, 185, 129, 0.35)",
          width: 1,
          style: 3,
          labelBackgroundColor: "#181920",
        },
      },
      rightPriceScale: {
        borderColor: "rgba(255, 255, 255, 0.06)",
        scaleMargins: { top: 0.08, bottom: 0.08 },
        autoScale: true,
      },
      timeScale: {
        borderColor: "rgba(255, 255, 255, 0.06)",
        timeVisible: true,
        secondsVisible: false,
      },
      handleScroll: { vertTouchDrag: false },
    });

    chartInstanceRef.current = chart;

    // Crosshair hover telemetry
    chart.subscribeCrosshairMove((param) => {
      if (!chartInstanceRef.current || !param.time || !param.seriesData) {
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
        const timeNum = typeof param.time === "number" ? param.time : Number(param.time);
        if ("open" in data && data.open !== undefined) {
          setHoverData({
            time: timeNum,
            open: data.open,
            high: data.high ?? data.open,
            low: data.low ?? data.open,
            close: data.close ?? data.open,
            volume: 0,
          });
        } else if ("value" in data && data.value !== undefined) {
          setHoverData({
            time: timeNum,
            open: data.value,
            high: data.value,
            low: data.value,
            close: data.value,
            volume: 0,
          });
        }
      }
    });

    return () => {
      const chartInstance = chartInstanceRef.current;
      chartInstanceRef.current = null;
      priceSeriesRef.current = null;
      currentChartTypeRef.current = null;
      volumeSeriesRef.current = null;
      ema20SeriesRef.current = null;
      ema50SeriesRef.current = null;
      sma200SeriesRef.current = null;
      bbUpperSeriesRef.current = null;
      bbMiddleSeriesRef.current = null;
      bbLowerSeriesRef.current = null;
      priceLinesRef.current = [];

      if (chartInstance) {
        setTimeout(() => {
          try {
            chartInstance.remove();
          } catch {}
        }, 0);
      }
    };
  }, []);

  // ── 2. Update Scale Options without Chart Re-creation ──
  useEffect(() => {
    const chart = chartInstanceRef.current;
    if (!chart) return;
    try {
      chart.priceScale("right").applyOptions({
        mode: scaleMode === "logarithmic" ? PriceScaleMode.Logarithmic : PriceScaleMode.Normal,
        scaleMargins: { top: 0.08, bottom: indicators.volume ? 0.22 : 0.08 },
      });
    } catch {}
  }, [scaleMode, indicators.volume]);

  // ── 3. Update TimeScale options when timeframe changes ──
  useEffect(() => {
    const chart = chartInstanceRef.current;
    if (!chart) return;
    try {
      chart.timeScale().applyOptions({
        secondsVisible: selectedTimeframe === "1m",
      });
    } catch {}
  }, [selectedTimeframe]);

  // ── 4. Render Primary Price Series & Indicators ──
  useEffect(() => {
    const chart = chartInstanceRef.current;
    if (!chart || candles.length === 0) return;

    const displayCandles = chartType === "heikin-ashi" ? calculateHeikinAshi(candles) : candles;

    // Check if chartType changed -> remove and re-create price series
    if (currentChartTypeRef.current !== chartType || !priceSeriesRef.current) {
      if (priceSeriesRef.current) {
        try {
          chart.removeSeries(priceSeriesRef.current);
        } catch {}
        priceSeriesRef.current = null;
      }

      if (chartType === "candles" || chartType === "heikin-ashi") {
        const series = chart.addSeries(CandlestickSeries, {
          upColor: "#10B981",
          downColor: "#EF4444",
          borderUpColor: "#10B981",
          borderDownColor: "#EF4444",
          wickUpColor: "#10B981",
          wickDownColor: "#EF4444",
        });
        priceSeriesRef.current = series;
      } else if (chartType === "area") {
        const series = chart.addSeries(AreaSeries, {
          topColor: "rgba(16, 185, 129, 0.28)",
          bottomColor: "rgba(16, 185, 129, 0.0)",
          lineColor: "#10B981",
          lineWidth: 2,
        });
        priceSeriesRef.current = series;
      } else if (chartType === "line") {
        const series = chart.addSeries(LineSeries, {
          color: "#06B6D4",
          lineWidth: 2,
        });
        priceSeriesRef.current = series;
      } else if (chartType === "baseline") {
        const series = chart.addSeries(BaselineSeries, {
          baseValue: { type: "price", price: displayCandles[0]?.close ?? 0 },
          topLineColor: "#10B981",
          bottomLineColor: "#EF4444",
          topFillColor1: "rgba(16, 185, 129, 0.2)",
          topFillColor2: "rgba(16, 185, 129, 0.0)",
          bottomFillColor1: "rgba(239, 68, 68, 0.0)",
          bottomFillColor2: "rgba(239, 68, 68, 0.2)",
          lineWidth: 2,
        });
        priceSeriesRef.current = series;
      }
      currentChartTypeRef.current = chartType;
    }

    // Set Price Series Data
    if (priceSeriesRef.current) {
      try {
        if (chartType === "candles" || chartType === "heikin-ashi") {
          priceSeriesRef.current.setData(
            displayCandles.map((c) => ({
              time: c.time as UTCTimestamp,
              open: c.open,
              high: c.high,
              low: c.low,
              close: c.close,
            }))
          );
        } else {
          priceSeriesRef.current.setData(
            displayCandles.map((c) => ({
              time: c.time as UTCTimestamp,
              value: c.close,
            }))
          );
        }
      } catch {}
    }

    // ── Volume Histogram Overlay ──
    if (indicators.volume) {
      if (!volumeSeriesRef.current) {
        const volSeries = chart.addSeries(HistogramSeries, {
          color: "rgba(16, 185, 129, 0.3)",
          priceFormat: { type: "volume" },
          priceScaleId: "volume",
        });
        chart.priceScale("volume").applyOptions({
          scaleMargins: { top: 0.82, bottom: 0 },
        });
        volumeSeriesRef.current = volSeries;
      }
      try {
        volumeSeriesRef.current.setData(
          candles.map((c) => ({
            time: c.time as UTCTimestamp,
            value: c.volume,
            color:
              c.close >= c.open
                ? "rgba(16, 185, 129, 0.35)"
                : "rgba(239, 68, 68, 0.35)",
          }))
        );
      } catch {}
    } else if (volumeSeriesRef.current) {
      try {
        chart.removeSeries(volumeSeriesRef.current);
      } catch {}
      volumeSeriesRef.current = null;
    }

    // ── EMA 20 ──
    if (indicators.ema20) {
      const ema20Data = calculateEMA(candles, 20);
      if (!ema20SeriesRef.current) {
        ema20SeriesRef.current = chart.addSeries(LineSeries, {
          color: "#38BDF8",
          lineWidth: 2,
          title: "EMA 20",
          priceLineVisible: false,
          crosshairMarkerVisible: false,
        });
      }
      try {
        ema20SeriesRef.current.setData(
          ema20Data.map((d) => ({
            time: d.time as UTCTimestamp,
            value: d.value,
          }))
        );
      } catch {}
    } else if (ema20SeriesRef.current) {
      try {
        chart.removeSeries(ema20SeriesRef.current);
      } catch {}
      ema20SeriesRef.current = null;
    }

    // ── EMA 50 ──
    if (indicators.ema50) {
      const ema50Data = calculateEMA(candles, 50);
      if (!ema50SeriesRef.current) {
        ema50SeriesRef.current = chart.addSeries(LineSeries, {
          color: "#F59E0B",
          lineWidth: 2,
          title: "EMA 50",
          priceLineVisible: false,
          crosshairMarkerVisible: false,
        });
      }
      try {
        ema50SeriesRef.current.setData(
          ema50Data.map((d) => ({
            time: d.time as UTCTimestamp,
            value: d.value,
          }))
        );
      } catch {}
    } else if (ema50SeriesRef.current) {
      try {
        chart.removeSeries(ema50SeriesRef.current);
      } catch {}
      ema50SeriesRef.current = null;
    }

    // ── SMA 200 ──
    if (indicators.sma200) {
      const sma200Data = calculateSMA(candles, 200);
      if (!sma200SeriesRef.current) {
        sma200SeriesRef.current = chart.addSeries(LineSeries, {
          color: "#A855F7",
          lineWidth: 2,
          title: "SMA 200",
          priceLineVisible: false,
          crosshairMarkerVisible: false,
        });
      }
      try {
        sma200SeriesRef.current.setData(
          sma200Data.map((d) => ({
            time: d.time as UTCTimestamp,
            value: d.value,
          }))
        );
      } catch {}
    } else if (sma200SeriesRef.current) {
      try {
        chart.removeSeries(sma200SeriesRef.current);
      } catch {}
      sma200SeriesRef.current = null;
    }

    // ── Bollinger Bands (20, 2) ──
    if (indicators.bollinger) {
      const bb = calculateBollingerBands(candles, 20, 2);
      if (!bbUpperSeriesRef.current) {
        bbUpperSeriesRef.current = chart.addSeries(LineSeries, {
          color: "#EC4899",
          lineWidth: 1,
          lineStyle: 2,
          priceLineVisible: false,
        });
        bbMiddleSeriesRef.current = chart.addSeries(LineSeries, {
          color: "#6366F1",
          lineWidth: 1,
          priceLineVisible: false,
        });
        bbLowerSeriesRef.current = chart.addSeries(LineSeries, {
          color: "#EC4899",
          lineWidth: 1,
          lineStyle: 2,
          priceLineVisible: false,
        });
      }
      try {
        bbUpperSeriesRef.current.setData(
          bb.upper.map((d) => ({ time: d.time as UTCTimestamp, value: d.value }))
        );
        bbMiddleSeriesRef.current!.setData(
          bb.middle.map((d) => ({ time: d.time as UTCTimestamp, value: d.value }))
        );
        bbLowerSeriesRef.current!.setData(
          bb.lower.map((d) => ({ time: d.time as UTCTimestamp, value: d.value }))
        );
      } catch {}
    } else if (bbUpperSeriesRef.current) {
      try {
        chart.removeSeries(bbUpperSeriesRef.current);
        if (bbMiddleSeriesRef.current) chart.removeSeries(bbMiddleSeriesRef.current);
        if (bbLowerSeriesRef.current) chart.removeSeries(bbLowerSeriesRef.current);
      } catch {}
      bbUpperSeriesRef.current = null;
      bbMiddleSeriesRef.current = null;
      bbLowerSeriesRef.current = null;
    }

    try {
      chart.timeScale().fitContent();
    } catch {}
  }, [candles, chartType, indicators]);

  // ── 5. Render Interactive Limit Order Price Lines ──
  useEffect(() => {
    const series = priceSeriesRef.current;
    if (!series || !market || !chartInstanceRef.current) return;

    // Clear previous price lines
    priceLinesRef.current.forEach((line) => {
      try {
        series.removePriceLine(line);
      } catch {}
    });
    priceLinesRef.current = [];

    const newLines: IPriceLine[] = [];

    // Find active orders for this market
    const marketOrders = orders?.filter(
      (o) => o.marketId === marketId && (o.status === "active" || o.status === "approaching")
    );

    if (marketOrders && marketOrders.length > 0) {
      marketOrders.forEach((o) => {
        try {
          const line = series.createPriceLine({
            price: o.targetPrice,
            color: "#8B5CF6",
            lineWidth: 1,
            lineStyle: 2,
            axisLabelVisible: true,
            title: `Limit: $${o.targetPrice} (${(o.estimatedApy * 100).toFixed(1)}% Yield)`,
          });
          newLines.push(line);
        } catch {}
      });
    } else {
      // Default demo limit target line
      try {
        const defaultTarget = market.price * 0.85;
        const line = series.createPriceLine({
          price: defaultTarget,
          color: "#8B5CF6",
          lineWidth: 1,
          lineStyle: 2,
          axisLabelVisible: true,
          title: `Limit Target (${market.meteoraApy ?? 42.5}% DLMM Yield)`,
        });
        newLines.push(line);
      } catch {}
    }

    priceLinesRef.current = newLines;

    return () => {
      newLines.forEach((line) => {
        try {
          series.removePriceLine(line);
        } catch {}
      });
    };
  }, [market, orders, marketId, chartType]);

  // Reset zoom / fit content handler
  const handleFitContent = () => {
    if (chartInstanceRef.current) {
      try {
        chartInstanceRef.current.timeScale().fitContent();
      } catch {}
    }
  };

  // Snapshot chart capture
  const handleSnapshot = () => {
    if (!chartRef.current) return;
    const canvas = chartRef.current.querySelector("canvas");
    if (canvas) {
      const imgURL = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = imgURL;
      a.download = `${market?.symbol.replace("/", "_") || "chart"}_${selectedTimeframe}.png`;
      a.click();
    }
  };

  // Real-time active price stats
  const activePrice = liveTicker?.price ?? market?.price ?? 0;
  const activeChange24h = liveTicker?.change24h ?? market?.change24h ?? 0;
  const activeHigh24h = liveTicker?.high24h ?? market?.high24h ?? 0;
  const activeLow24h = liveTicker?.low24h ?? market?.low24h ?? 0;
  const activeVol24h = liveTicker?.volume24h ?? market?.volume24h ?? 0;

  const pct = formatPercent(activeChange24h);
  const latestCandle = candles.length > 0 ? candles[candles.length - 1] : null;
  const activeHoverStats = hoverData || latestCandle;

  return (
    <div
      ref={chartContainerRef}
      className={`flex-1 flex flex-col h-full bg-[#07080A] text-white relative select-none ${
        isChartFullscreen
          ? "fixed inset-0 z-50 bg-[#07080A] w-screen h-screen"
          : "min-h-0"
      }`}
    >
      {/* ── 1. FOMO Exact Market Header Bar (Live Multi-Source Telemetry) ── */}
      {market && (
        <div className="px-3 sm:px-4 py-2 bg-[#090A0E] border-b border-white/[0.05] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 shrink-0 text-xs font-mono">
          {/* Left: Token Identifier + Name + Copy Mint */}
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-full bg-[#181920] border border-white/10 flex items-center justify-center text-[10px] font-black text-white shadow-inner">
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
                  title="Copy Mint Address"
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

          {/* Right: FOMO Inline Metrics Strip with Live Tick Pulse */}
          <div className="flex items-center gap-3 sm:gap-4.5 text-[11px] overflow-x-auto scrollbar-none py-0.5">
            {/* Live Price with dynamic tick flash */}
            <div
              className={`px-1.5 py-0.5 rounded transition-all duration-300 ${
                priceFlash === "up"
                  ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40"
                  : priceFlash === "down"
                  ? "bg-rose-500/20 text-rose-300 ring-1 ring-rose-500/40"
                  : "bg-transparent"
              }`}
            >
              <span className="text-zinc-500 text-[9.5px] block leading-none">Price</span>
              <span className="text-white font-bold leading-none">{formatPrice(activePrice)}</span>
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

            {/* 24h High */}
            <div className="hidden sm:block">
              <span className="text-zinc-500 text-[9.5px] block leading-none">24h High</span>
              <span className="text-zinc-300 font-bold leading-none">
                {formatPrice(activeHigh24h)}
              </span>
            </div>

            {/* 24h Low */}
            <div className="hidden sm:block">
              <span className="text-zinc-500 text-[9.5px] block leading-none">24h Low</span>
              <span className="text-zinc-300 font-bold leading-none">
                {formatPrice(activeLow24h)}
              </span>
            </div>

            {/* 24h Volume */}
            <div>
              <span className="text-zinc-500 text-[9.5px] block leading-none">24h Vol</span>
              <span className="text-zinc-200 font-bold leading-none">
                ${formatCompactRaw(activeVol24h)}
              </span>
            </div>

            {/* Strategy APY */}
            <div>
              <span className="text-zinc-500 text-[9.5px] block leading-none">Yield APY</span>
              <span className="text-[#10B981] font-bold leading-none">
                +{market.meteoraApy ?? 42.5}% DLMM
              </span>
            </div>

            {/* Live Feed Status Pill */}
            <div className="hidden md:flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9.5px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>LIVE WS</span>
            </div>
          </div>
        </div>
      )}

      {/* ── 2. Professional Trading Toolbar (Timeframes, Indicators, Tools) ── */}
      <div className="h-8 px-3 sm:px-4 border-b border-white/[0.04] flex items-center justify-between bg-[#07080A] text-xs shrink-0 gap-2 relative z-20">
        {/* Left: Timeframe Switchers & Chart Type */}
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-0.5 bg-white/[0.02] p-0.5 rounded border border-white/[0.03]">
            {TIMEFRAMES.map((tf) => {
              const isActive = selectedTimeframe === tf.value;
              return (
                <button
                  key={tf.value}
                  type="button"
                  onClick={() => setSelectedTimeframe(tf.value)}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono transition-all cursor-pointer ${
                    isActive
                      ? "bg-white/10 text-white font-bold shadow-sm"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {tf.label}
                </button>
              );
            })}
          </div>

          <div className="h-3 w-[1px] bg-white/[0.06] mx-0.5" />

          {/* Chart Type Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowChartTypeMenu(!showChartTypeMenu);
                setShowIndicatorsMenu(false);
              }}
              className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.04] text-[10px] text-zinc-300 transition-colors"
              title="Chart Style"
            >
              <ChartBar size={11} weight="fill" className="text-zinc-400" />
              <span className="capitalize hidden sm:inline">{chartType}</span>
            </button>

            {showChartTypeMenu && (
              <div className="absolute left-0 top-full mt-1 w-36 bg-[#0E0F14] border border-white/10 rounded-lg shadow-2xl py-1 z-50 text-[11px] font-mono divide-y divide-white/[0.04]">
                {CHART_TYPES.map((t) => {
                  const Icon = t.icon;
                  const isActive = chartType === t.value;
                  return (
                    <button
                      key={t.value}
                      onClick={() => {
                        setChartType(t.value);
                        setShowChartTypeMenu(false);
                      }}
                      className={`w-full px-2.5 py-1.5 flex items-center justify-between hover:bg-white/[0.06] transition-colors ${
                        isActive ? "text-emerald-400 font-bold bg-emerald-500/10" : "text-zinc-400"
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <Icon size={12} weight={isActive ? "fill" : "regular"} />
                        <span>{t.label}</span>
                      </div>
                      {isActive && <Check size={11} />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Indicators Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowIndicatorsMenu(!showIndicatorsMenu);
                setShowChartTypeMenu(false);
              }}
              className={`flex items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] transition-colors ${
                Object.values(indicators).some(Boolean)
                  ? "bg-violet-500/10 border-violet-500/30 text-violet-300"
                  : "bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.04] text-zinc-400"
              }`}
              title="Technical Indicators"
            >
              <SlidersHorizontal size={11} weight="bold" />
              <span className="hidden sm:inline">Indicators</span>
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            </button>

            {showIndicatorsMenu && (
              <div className="absolute left-0 top-full mt-1 w-44 bg-[#0E0F14] border border-white/10 rounded-lg shadow-2xl py-1 z-50 text-[11px] font-mono divide-y divide-white/[0.04]">
                <div className="px-2.5 py-1 text-[9.5px] text-zinc-500 uppercase tracking-wider font-sans">
                  Overlays & Oscillators
                </div>
                {[
                  { key: "volume" as IndicatorKey, label: "Volume Bars", color: "text-emerald-400" },
                  { key: "ema20" as IndicatorKey, label: "EMA 20", color: "text-sky-400" },
                  { key: "ema50" as IndicatorKey, label: "EMA 50", color: "text-amber-400" },
                  { key: "sma200" as IndicatorKey, label: "SMA 200", color: "text-purple-400" },
                  { key: "bollinger" as IndicatorKey, label: "Bollinger Bands", color: "text-pink-400" },
                ].map((item) => {
                  const isEnabled = indicators[item.key];
                  return (
                    <button
                      key={item.key}
                      onClick={() => toggleIndicator(item.key)}
                      className={`w-full px-2.5 py-1.5 flex items-center justify-between hover:bg-white/[0.06] transition-colors ${
                        isEnabled ? "text-white" : "text-zinc-500"
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${item.color} bg-current`} />
                        <span>{item.label}</span>
                      </div>
                      {isEnabled ? (
                        <Eye size={12} className="text-emerald-400" weight="fill" />
                      ) : (
                        <EyeSlash size={12} className="text-zinc-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Center: Live Hover OHLCV Stats Strip */}
        {activeHoverStats && (
          <div className="hidden lg:flex items-center gap-3 font-mono text-[9.5px] text-zinc-500">
            <span>
              O: <strong className="text-zinc-300 font-normal">{formatPrice(activeHoverStats.open)}</strong>
            </span>
            <span>
              H: <strong className="text-emerald-400 font-normal">{formatPrice(activeHoverStats.high)}</strong>
            </span>
            <span>
              L: <strong className="text-rose-400 font-normal">{formatPrice(activeHoverStats.low)}</strong>
            </span>
            <span>
              C: <strong className="text-zinc-200 font-normal">{formatPrice(activeHoverStats.close)}</strong>
            </span>
            {typeof activeHoverStats.volume === "number" && activeHoverStats.volume > 0 && (
              <span>
                Vol: <strong className="text-zinc-400 font-normal">${formatCompactRaw(activeHoverStats.volume)}</strong>
              </span>
            )}
          </div>
        )}

        {/* Right: Workstation Controls (Fit, Log/Lin, Camera, Fullscreen) */}
        <div className="flex items-center gap-1 text-zinc-400">
          {/* Scale Mode Switcher */}
          <button
            type="button"
            onClick={() => setScaleMode(scaleMode === "linear" ? "logarithmic" : "linear")}
            className={`px-1.5 py-0.5 rounded text-[9.5px] font-mono transition-colors cursor-pointer border ${
              scaleMode === "logarithmic"
                ? "bg-violet-500/20 border-violet-500/30 text-violet-300"
                : "border-transparent hover:bg-white/5 text-zinc-500 hover:text-white"
            }`}
            title="Toggle Logarithmic / Linear Scale"
          >
            {scaleMode === "logarithmic" ? "LOG" : "LIN"}
          </button>

          {/* Reset Zoom */}
          <button
            type="button"
            onClick={handleFitContent}
            className="p-1 rounded hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
            title="Reset Zoom / Fit Content"
          >
            <ArrowsCounterClockwise size={12} weight="bold" />
          </button>

          {/* Snapshot Screenshot */}
          <button
            type="button"
            onClick={handleSnapshot}
            className="p-1 rounded hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
            title="Download Chart Snapshot"
          >
            <Camera size={12} weight="bold" />
          </button>

          {/* Fullscreen Toggle */}
          <button
            type="button"
            onClick={() => setIsChartFullscreen(!isChartFullscreen)}
            className={`p-1 rounded transition-colors cursor-pointer ${
              isChartFullscreen
                ? "bg-violet-500/20 text-violet-300"
                : "hover:bg-white/5 hover:text-white"
            }`}
            title={isChartFullscreen ? "Exit Fullscreen" : "Fullscreen Workstation"}
          >
            {isChartFullscreen ? (
              <ArrowsIn size={12} weight="bold" />
            ) : (
              <ArrowsOut size={12} weight="bold" />
            )}
          </button>
        </div>
      </div>

      {/* ── 3. High Performance Chart Canvas Container ── */}
      <div className="flex-1 relative min-h-[280px]">
        <div ref={chartRef} className="absolute inset-0" />

        {/* Loading Spinner Overlay */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#07080A]/60 backdrop-blur-[2px] z-20">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111217] border border-white/10 text-xs font-mono text-zinc-400 shadow-xl">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Streaming {selectedTimeframe} candles...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
