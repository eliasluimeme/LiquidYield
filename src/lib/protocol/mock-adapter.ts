// ============================================================
// MOCK PROTOCOL ADAPTER
// Realistic simulated data for MVP UI development
// Swap for SolanaAdapter when protocol is live
// ============================================================

import {
  ProtocolAdapter,
  Market,
  Order,
  OrderFormData,
  OrderStatus,
  YieldEstimate,
  Portfolio,
  ProtocolStats,
  PriceCandle,
  YieldStrategy,
} from "./types";
import { DEFAULT_MARKETS, KAMINO_BASE_APY, PROTOCOL_FEE_BPS } from "@/lib/config/markets";

// ── Simulated order storage ──
let mockOrders: Order[] = [
  {
    id: "order-demo-1",
    marketId: "sol-usdc",
    market: "SOL/USDC",
    side: "buy",
    amount: 10000,
    targetPrice: 120,
    currentPrice: 147.28,
    estimatedOutput: 83.33,
    status: "active",
    yieldStrategy: "meteora",
    estimatedApy: 0.425,
    yieldEarned: 209.58,
    protocolFee: 20.96,
    netYield: 188.62,
    createdAt: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000), // 18 days ago
    expiresAt: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000), // 12 days from now
    updatedAt: new Date(),
    txHash: "5xFr2YkM8vXb3qTLz9Z7a4E8wDp6cVnR1mKjHsN2gB4QeL7dW9fR3tU6xP8yC0kA",
    fillPercentage: 0,
  },
  {
    id: "order-demo-2",
    marketId: "bonk-usdc",
    market: "BONK/USDC",
    side: "buy",
    amount: 2500,
    targetPrice: 0.00002,
    currentPrice: 0.00002847,
    estimatedOutput: 125000000,
    status: "approaching",
    yieldStrategy: "kamino",
    estimatedApy: 0.087,
    yieldEarned: 4.21,
    protocolFee: 0.42,
    netYield: 3.79,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    expiresAt: null, // GTC
    updatedAt: new Date(),
    txHash: "3mNp7YkQ2vXr5sWLz8T9b1E4wGh6dUnS0oKjArC8fD2ReF5gX7hV1tJ4xM6yB9nZ",
    fillPercentage: 0,
  },
  {
    id: "order-demo-3",
    marketId: "jup-usdc",
    market: "JUP/USDC",
    side: "buy",
    amount: 5000,
    targetPrice: 0.95,
    currentPrice: 1.12,
    estimatedOutput: 5263.15,
    status: "filled",
    yieldStrategy: "meteora",
    estimatedApy: 0.368,
    yieldEarned: 70.58,
    protocolFee: 7.06,
    netYield: 63.52,
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    expiresAt: null,
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    txHash: "7pLq4RtK8wXv2mJNv5T3e8H1sGb9cUoP4mKjAsB6fD3QeR8tY1vW5xZ9nC0mD2fG",
    fillPercentage: 1,
  },
  {
    id: "order-demo-4",
    marketId: "sol-usdc",
    market: "SOL/USDC",
    side: "buy",
    amount: 15000,
    targetPrice: 135,
    currentPrice: 147.28,
    estimatedOutput: 111.11,
    status: "settled",
    yieldStrategy: "kamino",
    estimatedApy: 0.087,
    yieldEarned: 107.26,
    protocolFee: 10.73,
    netYield: 96.53,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    expiresAt: null,
    updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    txHash: "2xAk8VmN4qTr6sPLw9Y1b7E5wDh3fVoS1pKjHsC9fD4ReG7hZ3tX6vN8yM0pQ5wL",
    fillPercentage: 1,
  },
];

let orderCounter = 5;

// ── Price simulation helpers ──
function generatePriceHistory(basePrice: number, days: number): PriceCandle[] {
  const candles: PriceCandle[] = [];
  const now = Math.floor(Date.now() / 1000);
  const candleInterval = 3600; // 1 hour candles
  const totalCandles = Math.max(24, days * 24);
  let currentPrice = basePrice * (0.85 + Math.random() * 0.1); // start lower

  for (let i = totalCandles; i >= 0; i--) {
    const time = now - i * candleInterval;
    const volatility = basePrice * 0.015; // 1.5% per candle
    const drift = (basePrice - currentPrice) * 0.002; // mean-revert toward base

    const open = currentPrice;
    const change1 = (Math.random() - 0.48) * volatility + drift;
    const change2 = (Math.random() - 0.48) * volatility + drift;
    const close = open + change1;
    const high = Math.max(open, close) + Math.abs(change2) * 0.5;
    const low = Math.min(open, close) - Math.abs(change2) * 0.5;
    const volume = Math.floor(Math.random() * 500000 + 100000);

    candles.push({
      time,
      open: Math.max(0.000001, open),
      high: Math.max(0.000001, high),
      low: Math.max(0.000001, low),
      close: Math.max(0.000001, close),
      volume,
    });

    currentPrice = close;
  }

  return candles;
}

function simulatePriceChange(basePrice: number): number {
  const change = basePrice * (Math.random() - 0.498) * 0.003;
  return Math.max(0.000001, basePrice + change);
}

import { getPriceFeed, type SupportedTimeframe } from "@/lib/services/price-feed";

// ── Mock Adapter Implementation ──
class MockAdapter implements ProtocolAdapter {
  private markets: Market[] = DEFAULT_MARKETS.map((m) => ({ ...m }));
  private priceInterval: ReturnType<typeof setInterval> | null = null;
  private unsubscribePriceFeed: (() => void) | null = null;

  constructor() {
    if (typeof window !== "undefined") {
      const priceFeed = getPriceFeed();

      // Subscribe to live multi-source price feed updates
      this.unsubscribePriceFeed = priceFeed.subscribeTickers((ticker) => {
        this.markets = this.markets.map((m) => {
          if (m.id === ticker.marketId) {
            return {
              ...m,
              price: ticker.price,
              change24h: ticker.change24h,
              high24h: ticker.high24h,
              low24h: ticker.low24h,
              volume24h: ticker.volume24h,
            };
          }
          return m;
        });

        // Update active orders current prices and live yield
        mockOrders = mockOrders.map((order) => {
          if (order.status !== "active" && order.status !== "approaching") {
            return order;
          }

          if (order.marketId === ticker.marketId) {
            const daysActive = Math.max(0.01, (Date.now() - order.createdAt.getTime()) / 86_400_000);
            const dailyYield = (order.amount * order.estimatedApy) / 365;
            const grossYield = dailyYield * daysActive;
            const fee = grossYield * (PROTOCOL_FEE_BPS / 10000);

            return {
              ...order,
              currentPrice: ticker.price,
              yieldEarned: parseFloat(grossYield.toFixed(2)),
              protocolFee: parseFloat(fee.toFixed(2)),
              netYield: parseFloat((grossYield - fee).toFixed(2)),
              updatedAt: new Date(),
            };
          }
          return order;
        });
      });
    }
  }

  async getMarkets(): Promise<Market[]> {
    return this.markets;
  }

  async getMarket(id: string): Promise<Market | null> {
    return this.markets.find((m) => m.id === id) ?? null;
  }

  async getMarketPrice(id: string): Promise<number> {
    const market = this.markets.find((m) => m.id === id);
    return market?.price ?? 0;
  }

  async getPriceHistory(id: string, days: number): Promise<PriceCandle[]> {
    const priceFeed = getPriceFeed();
    const timeframe: SupportedTimeframe = days <= 1 ? "15m" : days <= 7 ? "1h" : days <= 30 ? "4h" : "1d";
    return priceFeed.fetchHistoricalCandles(id, timeframe, Math.min(500, Math.max(100, days * 24)));
  }

  async createOrder(data: OrderFormData): Promise<Order> {
    await delay(600); // Simulate transaction time

    const market = this.markets.find((m) => m.id === data.marketId);
    if (!market) throw new Error("Market not found");

    const estimatedOutput = data.amount / data.targetPrice;
    const id = `order-${orderCounter++}`;
    const strat = data.strategy ?? "meteora";
    const apy = strat === "meteora" ? (market.meteoraApy ? market.meteoraApy / 100 : 0.425) : (market.kaminoApy ? market.kaminoApy / 100 : KAMINO_BASE_APY);

    const order: Order = {
      id,
      marketId: data.marketId,
      market: market.symbol,
      side: data.side,
      amount: data.amount,
      targetPrice: data.targetPrice,
      currentPrice: market.price,
      estimatedOutput,
      status: "active",
      yieldStrategy: strat,
      estimatedApy: apy,
      yieldEarned: 0,
      protocolFee: 0,
      netYield: 0,
      createdAt: new Date(),
      expiresAt: data.expiryDays
        ? new Date(Date.now() + data.expiryDays * 86_400_000)
        : null,
      updatedAt: new Date(),
      txHash: generateMockTxHash(),
      fillPercentage: 0,
    };

    mockOrders = [order, ...mockOrders];
    return order;
  }

  async cancelOrder(orderId: string): Promise<Order> {
    await delay(400); // Simulate transaction time

    const index = mockOrders.findIndex((o) => o.id === orderId);
    if (index === -1) throw new Error("Order not found");

    const updated: Order = {
      ...mockOrders[index],
      status: "cancelled" as OrderStatus,
      updatedAt: new Date(),
    };

    mockOrders = mockOrders.map((o) => (o.id === orderId ? updated : o));
    return updated;
  }

  async getOrders(): Promise<Order[]> {
    await delay(100);
    return mockOrders;
  }

  async getOrder(orderId: string): Promise<Order | null> {
    await delay(50);
    return mockOrders.find((o) => o.id === orderId) ?? null;
  }

  async getYieldEstimate(
    amount: number,
    strategy: YieldStrategy
  ): Promise<YieldEstimate> {
    await delay(50);

    const apy = strategy === "meteora" ? 0.425 : KAMINO_BASE_APY;
    const dailyRate = apy / 365;
    const protocolCut = PROTOCOL_FEE_BPS / 10000; // 10%
    const netApy = apy * (1 - protocolCut);

    return {
      apy,
      strategy: strategy || "meteora",
      strategyName: strategy === "meteora" ? "Meteora Dynamic DLMM" : "Kamino Lending",
      estimatedDailyYield: amount * dailyRate,
      estimatedWeeklyYield: amount * dailyRate * 7,
      estimatedMonthlyYield: amount * dailyRate * 30,
      protocolFeeBps: PROTOCOL_FEE_BPS,
      netApy,
    };
  }

  async getPortfolio(): Promise<Portfolio> {
    await delay(100);

    const activeOrders = mockOrders.filter(
      (o) => o.status === "active" || o.status === "approaching"
    );
    const filledOrders = mockOrders.filter(
      (o) => o.status === "filled" || o.status === "settled"
    );
    const cancelledOrders = mockOrders.filter(
      (o) => o.status === "cancelled"
    );

    const activeValue = activeOrders.reduce((sum, o) => sum + o.amount, 0);
    const totalYield = mockOrders.reduce((sum, o) => sum + o.netYield, 0);

    return {
      totalBalance: activeValue + 25480, // simulated available balance
      activeOrdersValue: activeValue,
      totalYieldEarned: totalYield,
      availableBalance: 25480,
      activeOrdersCount: activeOrders.length,
      filledOrdersCount: filledOrders.length,
      cancelledOrdersCount: cancelledOrders.length,
    };
  }

  async getProtocolStats(): Promise<ProtocolStats> {
    await delay(100);
    return {
      totalVolume: 48_720_000,
      totalYieldGenerated: 412_850,
      activeOrders: 1247,
      totalOrders: 18420,
      avgApy: 0.425,
      tvl: 12_450_000,
    };
  }
}

// ── Helpers ──
function delay(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

function generateMockTxHash(): string {
  const chars =
    "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  let hash = "";
  for (let i = 0; i < 64; i++) {
    hash += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return hash;
}

// ── Singleton export ──
let adapter: MockAdapter | null = null;

export function getMockAdapter(): ProtocolAdapter {
  if (!adapter) {
    adapter = new MockAdapter();
  }
  return adapter;
}
