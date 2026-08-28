"use client";

import { useEffect, useState, useRef } from "react";
import {
  getPriceFeed,
  type LiveTicker,
  type LiveCandleUpdate,
  type SupportedTimeframe,
} from "@/lib/services/price-feed";

/**
 * Hook to subscribe to real-time price updates for all markets or a specific market
 */
export function useLiveTicker(marketId?: string) {
  const priceFeed = getPriceFeed();
  const [ticker, setTicker] = useState<LiveTicker | undefined>(() =>
    marketId ? priceFeed.getCachedTicker(marketId) : undefined
  );

  useEffect(() => {
    if (marketId) {
      setTicker(priceFeed.getCachedTicker(marketId));
    }

    const unsubscribe = priceFeed.subscribeTickers((updatedTicker) => {
      if (!marketId || updatedTicker.marketId === marketId) {
        setTicker(updatedTicker);
      }
    });

    return () => {
      unsubscribe();
    };
  }, [marketId, priceFeed]);

  return ticker;
}

/**
 * Hook to subscribe to real-time candle updates for a market & timeframe
 */
export function useLiveCandles(
  marketId: string,
  timeframe: SupportedTimeframe,
  onCandleUpdate: (candle: LiveCandleUpdate) => void
) {
  const priceFeed = getPriceFeed();
  const callbackRef = useRef(onCandleUpdate);
  callbackRef.current = onCandleUpdate;

  useEffect(() => {
    const unsubscribe = priceFeed.subscribeCandleStream(
      marketId,
      timeframe,
      (candle) => {
        callbackRef.current(candle);
      }
    );

    return () => {
      unsubscribe();
    };
  }, [marketId, timeframe, priceFeed]);
}
