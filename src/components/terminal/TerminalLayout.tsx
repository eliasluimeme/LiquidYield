"use client";

import dynamic from "next/dynamic";
import { MarketSidebar } from "@/components/terminal/MarketSidebar";
import { OrderPanel } from "@/components/terminal/OrderPanel";
import { ActiveOrders } from "@/components/terminal/ActiveOrders";
import { TerminalNav } from "@/components/terminal/TerminalNav";
import { BottomTickerBar } from "@/components/terminal/BottomTickerBar";
import { WalletModal } from "@/components/terminal/WalletModal";
import { useUIStore, type MobileTab } from "@/lib/stores/ui-store";
import { useMarket } from "@/lib/hooks/use-protocol";
import {
  ChartLineUp,
  CurrencyDollar,
  ListBullets,
  SquaresFour,
} from "@phosphor-icons/react";

const PriceChart = dynamic(
  () => import("@/components/terminal/PriceChart").then((mod) => mod.PriceChart),
  {
    ssr: false,
    loading: () => (
      <div className="flex-1 flex flex-col h-full bg-[#07080A] text-white items-center justify-center">
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          <span>Initializing chart engine...</span>
        </div>
      </div>
    ),
  }
);

export function TerminalLayout() {
  const selectedMarketId = useUIStore((s) => s.selectedMarketId);
  const isMarketSidebarOpen = useUIStore((s) => s.isMarketSidebarOpen);
  const activeMobileTab = useUIStore((s) => s.activeMobileTab);
  const setActiveMobileTab = useUIStore((s) => s.setActiveMobileTab);
  const { data: market } = useMarket(selectedMarketId);

  return (
    <div className="flex flex-col h-dvh bg-[#07080A] text-white overflow-hidden select-none font-sans">
      {/* ── 1. Top Navigation Bar ── */}
      <TerminalNav market={market ?? undefined} />

      {/* ── 2. Desktop 3-Column Workstation (lg+) ── */}
      <div className="hidden lg:flex flex-1 overflow-hidden min-h-0">
        {/* Left Column: Watchlist & Activity Feed */}
        {isMarketSidebarOpen && (
          <div className="w-56 xl:w-64 border-r border-white/[0.05] overflow-hidden shrink-0 bg-[#07080A] transition-all duration-200">
            <MarketSidebar />
          </div>
        )}

        {/* Center Stage: Chart & Bottom Orders Table */}
        <div className="flex flex-col flex-1 overflow-hidden min-h-0 border-r border-white/[0.05]">
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden bg-[#07080A]">
            <PriceChart marketId={selectedMarketId} />
          </div>

          <div className="h-48 xl:h-56 overflow-hidden shrink-0 bg-[#07080A]">
            <ActiveOrders />
          </div>
        </div>

        {/* Right Column: Order Execution & Market Intel */}
        <div className="w-72 xl:w-80 overflow-y-auto bg-[#07080A] shrink-0">
          <OrderPanel />
        </div>
      </div>

      {/* ── 3. Mobile & Tablet Workstation (< lg) ── */}
      <div className="flex-1 lg:hidden overflow-hidden flex flex-col min-h-0 bg-[#07080A]">
        {activeMobileTab === "chart" && (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <PriceChart marketId={selectedMarketId} />
          </div>
        )}

        {activeMobileTab === "trade" && (
          <div className="flex-1 overflow-y-auto bg-[#07080A]">
            <OrderPanel />
          </div>
        )}

        {activeMobileTab === "orders" && (
          <div className="flex-1 overflow-y-auto bg-[#07080A]">
            <ActiveOrders />
          </div>
        )}

        {activeMobileTab === "markets" && (
          <div className="flex-1 overflow-y-auto bg-[#07080A]">
            <MarketSidebar />
          </div>
        )}

        {/* Mobile Navigation Tab Bar */}
        <div className="h-11 bg-[#090A0D] border-t border-white/[0.06] grid grid-cols-4 shrink-0 z-30">
          <MobileNavButton
            tab="chart"
            label="Chart"
            icon={ChartLineUp}
            active={activeMobileTab === "chart"}
            onClick={() => setActiveMobileTab("chart")}
          />
          <MobileNavButton
            tab="trade"
            label="Trade"
            icon={CurrencyDollar}
            active={activeMobileTab === "trade"}
            onClick={() => setActiveMobileTab("trade")}
          />
          <MobileNavButton
            tab="orders"
            label="Orders"
            icon={ListBullets}
            active={activeMobileTab === "orders"}
            onClick={() => setActiveMobileTab("orders")}
          />
          <MobileNavButton
            tab="markets"
            label="Markets"
            icon={SquaresFour}
            active={activeMobileTab === "markets"}
            onClick={() => setActiveMobileTab("markets")}
          />
        </div>
      </div>

      {/* ── 4. Bottom Global Ticker ── */}
      <BottomTickerBar />

      {/* ── 5. Interactive Solana Wallet Modal ── */}
      <WalletModal />
    </div>
  );
}

function MobileNavButton({
  tab,
  label,
  icon: Icon,
  active,
  onClick,
}: {
  tab: MobileTab;
  label: string;
  icon: React.ElementType;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer ${
        active
          ? "text-violet-400 font-bold bg-white/[0.03] border-t border-violet-400"
          : "text-zinc-500 hover:text-zinc-300 border-t border-transparent"
      }`}
    >
      <Icon size={15} weight={active ? "fill" : "regular"} />
      <span className="text-[9px] font-mono">{label}</span>
    </button>
  );
}
