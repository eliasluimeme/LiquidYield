// ============================================================
// LIQUID-YIELD PROTOCOL TYPES
// Core domain types shared across mock and real adapters
// ============================================================

export interface Token {
  symbol: string;
  name: string;
  mint: string;
  decimals: number;
  icon: string; // path to token icon
  coingeckoId?: string;
}

export type MarketCategory = "All" | "Major" | "DeFi" | "Memes" | "LSTs";

export interface Market {
  id: string;
  symbol: string; // e.g. "SOL/USDC"
  baseToken: Token;
  quoteToken: Token;
  price: number;
  change24h: number;
  volume24h: number;
  high24h: number;
  low24h: number;
  category?: MarketCategory;
  meteoraApy?: number;
  kaminoApy?: number;
}

export type OrderSide = "buy" | "sell";

export type OrderStatus =
  | "pending"
  | "active"
  | "approaching"
  | "executing"
  | "partially_filled"
  | "filled"
  | "settled"
  | "cancelled"
  | "expired"
  | "failed";

export type YieldStrategy = "kamino" | "meteora" | "none";

export interface Order {
  id: string;
  marketId: string;
  market: string; // e.g. "SOL/USDC"
  side: OrderSide;
  amount: number; // in quote token (e.g. USDC)
  targetPrice: number;
  currentPrice: number;
  estimatedOutput: number; // in base token
  status: OrderStatus;
  yieldStrategy: YieldStrategy;
  estimatedApy: number; // annualized, e.g. 0.087 = 8.7%
  yieldEarned: number; // in quote token
  protocolFee: number; // 10% of yield
  netYield: number; // yieldEarned - protocolFee
  createdAt: Date;
  expiresAt: Date | null; // null = GTC
  updatedAt: Date;
  txHash: string;
  fillPercentage: number; // 0-1
}

export interface YieldEstimate {
  apy: number;
  strategy: string;
  strategyName: string;
  estimatedDailyYield: number;
  estimatedWeeklyYield: number;
  estimatedMonthlyYield: number;
  protocolFeeBps: number; // 1000 = 10%
  netApy: number; // after protocol fee
}

export interface OrderFormData {
  marketId: string;
  side: OrderSide;
  amount: number;
  targetPrice: number;
  strategy?: YieldStrategy;
  expiryDays: number | null; // null = GTC
}

export interface Portfolio {
  totalBalance: number;
  activeOrdersValue: number;
  totalYieldEarned: number;
  availableBalance: number;
  activeOrdersCount: number;
  filledOrdersCount: number;
  cancelledOrdersCount: number;
}

export interface ProtocolStats {
  totalVolume: number;
  totalYieldGenerated: number;
  activeOrders: number;
  totalOrders: number;
  avgApy: number;
  tvl: number;
}

export interface PriceCandle {
  time: number; // unix seconds
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

// ── Protocol Adapter Interface ──
// This is the contract that both MockAdapter and SolanaAdapter implement
export interface ProtocolAdapter {
  // Markets
  getMarkets(): Promise<Market[]>;
  getMarket(id: string): Promise<Market | null>;
  getMarketPrice(id: string): Promise<number>;
  getPriceHistory(id: string, days: number): Promise<PriceCandle[]>;

  // Orders
  createOrder(data: OrderFormData): Promise<Order>;
  cancelOrder(orderId: string): Promise<Order>;
  getOrders(): Promise<Order[]>;
  getOrder(orderId: string): Promise<Order | null>;

  // Yield
  getYieldEstimate(
    amount: number,
    strategy: YieldStrategy
  ): Promise<YieldEstimate>;

  // Portfolio
  getPortfolio(): Promise<Portfolio>;

  // Protocol
  getProtocolStats(): Promise<ProtocolStats>;
}
