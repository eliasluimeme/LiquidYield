import { create } from "zustand";
import type { MarketCategory } from "@/lib/protocol/types";
import type { SupportedTimeframe } from "@/lib/services/price-feed";

export type Timeframe = SupportedTimeframe;
export type ChartType = "candles" | "area" | "line" | "baseline" | "heikin-ashi";
export type ScaleMode = "linear" | "logarithmic";
export type MobileTab = "chart" | "trade" | "orders" | "markets";

export type IndicatorKey = "volume" | "ema20" | "ema50" | "sma200" | "bollinger" | "rsi";

interface UIState {
  // Selected market
  selectedMarketId: string;
  setSelectedMarketId: (id: string) => void;

  // Selected category filter
  selectedCategory: MarketCategory;
  setSelectedCategory: (cat: MarketCategory) => void;

  // Terminal panel states
  isMarketSidebarOpen: boolean;
  toggleMarketSidebar: () => void;
  setMarketSidebarOpen: (open: boolean) => void;

  // Chart settings
  selectedTimeframe: Timeframe;
  setSelectedTimeframe: (tf: Timeframe) => void;
  chartType: ChartType;
  setChartType: (type: ChartType) => void;
  scaleMode: ScaleMode;
  setScaleMode: (mode: ScaleMode) => void;
  isChartFullscreen: boolean;
  setIsChartFullscreen: (full: boolean) => void;

  // Chart Technical Indicators
  indicators: Record<IndicatorKey, boolean>;
  toggleIndicator: (key: IndicatorKey) => void;
  setIndicator: (key: IndicatorKey, enabled: boolean) => void;

  // Order detail & selection
  selectedOrderId: string | null;
  setSelectedOrderId: (id: string | null) => void;

  // Mobile navigation
  activeMobileTab: MobileTab;
  setActiveMobileTab: (tab: MobileTab) => void;
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;

  // Market search
  marketSearchQuery: string;
  setMarketSearchQuery: (query: string) => void;

  // Wallet Modal UI
  isWalletModalOpen: boolean;
  setWalletModalOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  // Default to SOL/USDC
  selectedMarketId: "sol-usdc",
  setSelectedMarketId: (id) => set({ selectedMarketId: id }),

  selectedCategory: "All",
  setSelectedCategory: (cat) => set({ selectedCategory: cat }),

  isMarketSidebarOpen: true,
  toggleMarketSidebar: () =>
    set((state) => ({ isMarketSidebarOpen: !state.isMarketSidebarOpen })),
  setMarketSidebarOpen: (open) => set({ isMarketSidebarOpen: open }),

  selectedTimeframe: "1h",
  setSelectedTimeframe: (tf) => set({ selectedTimeframe: tf }),
  chartType: "candles",
  setChartType: (type) => set({ chartType: type }),
  scaleMode: "linear",
  setScaleMode: (mode) => set({ scaleMode: mode }),
  isChartFullscreen: false,
  setIsChartFullscreen: (full) => set({ isChartFullscreen: full }),

  // Default active indicators: Volume and EMA 20 active for pro trading aesthetic
  indicators: {
    volume: true,
    ema20: true,
    ema50: false,
    sma200: false,
    bollinger: false,
    rsi: false,
  },
  toggleIndicator: (key) =>
    set((state) => ({
      indicators: {
        ...state.indicators,
        [key]: !state.indicators[key],
      },
    })),
  setIndicator: (key, enabled) =>
    set((state) => ({
      indicators: {
        ...state.indicators,
        [key]: enabled,
      },
    })),

  selectedOrderId: null,
  setSelectedOrderId: (id) => set({ selectedOrderId: id }),

  activeMobileTab: "chart",
  setActiveMobileTab: (tab) => set({ activeMobileTab: tab }),
  isMobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),

  marketSearchQuery: "",
  setMarketSearchQuery: (query) => set({ marketSearchQuery: query }),

  isWalletModalOpen: false,
  setWalletModalOpen: (open) => set({ isWalletModalOpen: open }),
}));
