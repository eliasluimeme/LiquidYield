// ============================================================
// FORMATTING UTILITIES
// Consistent number, price, date formatting across the app
// ============================================================

/**
 * Format a price with appropriate decimal places.
 * Prices < $0.01 show more decimals for micro-cap tokens.
 */
export function formatPrice(price: number): string {
  if (price === 0) return "$0.00";
  if (price < 0.0001) return `$${price.toFixed(8)}`;
  if (price < 0.01) return `$${price.toFixed(6)}`;
  if (price < 1) return `$${price.toFixed(4)}`;
  if (price < 1000) return `$${price.toFixed(2)}`;
  return `$${price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/**
 * Format a raw number as a price without the $ sign.
 */
export function formatPriceRaw(price: number): string {
  if (price === 0) return "0.00";
  if (price < 0.0001) return price.toFixed(8);
  if (price < 0.01) return price.toFixed(6);
  if (price < 1) return price.toFixed(4);
  if (price < 1000) return price.toFixed(2);
  return price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/**
 * Format a percentage change with sign and color class.
 */
export function formatPercent(value: number): { text: string; className: string } {
  const sign = value >= 0 ? "+" : "";
  return {
    text: `${sign}${value.toFixed(2)}%`,
    className: value >= 0 ? "text-positive" : "text-negative",
  };
}

/**
 * Format a percentage as APY display.
 */
export function formatApy(apy: number): string {
  return `${(apy * 100).toFixed(1)}%`;
}

/**
 * Format a USD amount with $ sign and appropriate precision.
 */
export function formatUsd(amount: number): string {
  if (Math.abs(amount) < 0.01) return "$0.00";
  if (Math.abs(amount) < 1) return `$${amount.toFixed(4)}`;
  return `$${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/**
 * Format a token amount with symbol.
 */
export function formatTokenAmount(amount: number, symbol: string, maxDecimals = 4): string {
  if (amount === 0) return `0 ${symbol}`;
  if (Math.abs(amount) < 0.0001) return `<0.0001 ${symbol}`;
  return `${amount.toLocaleString("en-US", { maximumFractionDigits: maxDecimals })} ${symbol}`;
}

/**
 * Format a large number with K/M/B suffix.
 */
export function formatCompact(value: number): string {
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(1)}B`;
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value.toFixed(0)}`;
}

/**
 * Format a compact number without $ sign.
 */
export function formatCompactRaw(value: number): string {
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toFixed(0);
}

/**
 * Format a date relative to now.
 */
export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60_000);
  const diffHours = Math.floor(diffMs / 3_600_000);
  const diffDays = Math.floor(diffMs / 86_400_000);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 30) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/**
 * Format a date as a short string.
 */
export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Format remaining time until expiry.
 */
export function formatTimeRemaining(expiresAt: Date | null): string {
  if (!expiresAt) return "GTC";
  const now = new Date();
  const diffMs = expiresAt.getTime() - now.getTime();
  if (diffMs <= 0) return "Expired";

  const days = Math.floor(diffMs / 86_400_000);
  const hours = Math.floor((diffMs % 86_400_000) / 3_600_000);

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h`;

  const mins = Math.floor((diffMs % 3_600_000) / 60_000);
  return `${mins}m`;
}

/**
 * Truncate a Solana address or tx hash.
 */
export function truncateAddress(address: string, chars = 4): string {
  if (address.length <= chars * 2 + 3) return address;
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

/**
 * Calculate distance to target as a percentage.
 */
export function distanceToTarget(currentPrice: number, targetPrice: number, side: "buy" | "sell"): number {
  if (side === "buy") {
    // For buy orders, target is below current
    return ((currentPrice - targetPrice) / currentPrice) * 100;
  }
  // For sell orders, target is above current
  return ((targetPrice - currentPrice) / currentPrice) * 100;
}
