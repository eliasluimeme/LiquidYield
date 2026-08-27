import { create } from "zustand";
import type { MarketCategory } from "@/lib/protocol/types";

export type Timeframe = "15m" | "1h" | "4h" | "1d" | "1w";
export type ChartType = "candles" | "area";
export type MobileTab = "chart" | "trade" | "orders" | "markets";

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

  // Wallet Modal UI (connection state is now driven by @solana/wallet-adapter-react)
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

  selectedTimeframe: "1d",
  setSelectedTimeframe: (tf) => set({ selectedTimeframe: tf }),
  chartType: "candles",
  setChartType: (type) => set({ chartType: type }),

  selectedOrderId: null,
  setSelectedOrderId: (id) => set({ selectedOrderId: id }),

  activeMobileTab: "chart",
  setActiveMobileTab: (tab) => set({ activeMobileTab: tab }),
  isMobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),

  marketSearchQuery: "",
  setMarketSearchQuery: (query) => set({ marketSearchQuery: query }),

  // Wallet modal is pure UI state — actual connection managed by wallet-adapter
  isWalletModalOpen: false,
  setWalletModalOpen: (open) => set({ isWalletModalOpen: open }),
}));
