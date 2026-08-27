"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Lightning,
  ArrowLeft,
  Wallet,
  MagnifyingGlass,
  SidebarSimple,
  CaretDown,
} from "@phosphor-icons/react";
import type { Market } from "@/lib/protocol/types";
import { formatPrice, formatPercent, formatCompactRaw } from "@/lib/utils/format";
import { useUIStore } from "@/lib/stores/ui-store";
import { useMarkets } from "@/lib/hooks/use-protocol";
import { useWalletInfo } from "@/lib/hooks/useWalletInfo";

export function TerminalNav({ market }: { market?: Market }) {
  const { data: markets } = useMarkets();
  const selectedMarketId = useUIStore((s) => s.selectedMarketId);
  const setSelectedMarketId = useUIStore((s) => s.setSelectedMarketId);
  const isMarketSidebarOpen = useUIStore((s) => s.isMarketSidebarOpen);
  const toggleMarketSidebar = useUIStore((s) => s.toggleMarketSidebar);
  const setWalletModalOpen = useUIStore((s) => s.setWalletModalOpen);

  // Real wallet state from @solana/wallet-adapter-react
  const { connected, shortAddress, usdcBalance, walletIcon } = useWalletInfo();

  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchModalRef = useRef<HTMLDivElement>(null);

  // ⌘K / Ctrl+K
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSearchModalOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchModalRef.current && !searchModalRef.current.contains(e.target as Node)) {
        setSearchModalOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredMarkets = markets?.filter((m) =>
    m.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.baseToken.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="h-11 bg-[#07080A] border-b border-white/[0.06] px-3 sm:px-4 flex items-center justify-between text-white shrink-0 z-40 select-none font-sans">
      {/* ── Left: Main Brand Logo & Colors + Sidebar Toggle ── */}
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="flex items-center gap-2 group text-white hover:opacity-90 transition-opacity"
        >
          <ArrowLeft size={12} className="text-zinc-500 group-hover:-translate-x-0.5 transition-transform" />
          
          {/* Main Logo: Purple Liquid Sphere + Specular Glow */}
          <div className="relative flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-tr from-violet-600 via-purple-600 to-indigo-500 text-white shadow-md ring-1.5 ring-white/30 group-hover:scale-105 transition-transform duration-200">
            <Lightning size={12} weight="fill" />
            <span className="pointer-events-none absolute top-0.5 left-0.5 w-1.5 h-0.5 rounded-full bg-white/70 rotate-[-25deg] blur-[0.2px]" />
          </div>

          <span className="text-sm font-black tracking-tight text-white drop-shadow-xs">
            Liquid<span className="text-violet-400">Yield</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={toggleMarketSidebar}
          className={`hidden lg:flex items-center justify-center w-5 h-5 rounded transition-colors cursor-pointer ${
            isMarketSidebarOpen
              ? "text-zinc-300 hover:text-white"
              : "text-zinc-600 hover:text-zinc-300"
          }`}
          title={isMarketSidebarOpen ? "Hide Markets" : "Show Markets"}
        >
          <SidebarSimple size={13} weight="bold" />
        </button>
      </div>

      {/* ── Center: Search Bar with ⌘K ── */}
      <div className="flex-1 max-w-xs sm:max-w-sm mx-4 hidden md:block relative" ref={searchModalRef}>
        <button
          type="button"
          onClick={() => setSearchModalOpen(true)}
          className="w-full h-6.5 bg-[#0F1014] hover:bg-[#14161C] border border-white/[0.05] hover:border-white/10 rounded-full px-2.5 flex items-center justify-between text-xs text-zinc-400 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-1.5 text-zinc-500 text-[11px]">
            <MagnifyingGlass size={11} />
            <span>Search tokens or traders...</span>
          </div>
          <kbd className="text-[9px] font-mono bg-white/[0.04] border border-white/[0.08] px-1 py-0.2 rounded text-zinc-400 font-medium">
            ⌘K
          </kbd>
        </button>

        {/* Quick Search Modal */}
        {searchModalOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 rounded-xl bg-[#0F1014] border border-white/10 shadow-2xl p-2 space-y-1 z-50 animate-fadeIn font-mono">
            <div className="relative">
              <MagnifyingGlass size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Search symbol..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="w-full bg-[#16171E] border border-white/[0.06] rounded-lg pl-7 pr-3 py-1 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-500"
              />
            </div>

            <div className="max-h-56 overflow-y-auto space-y-0.5 pr-1">
              {filteredMarkets?.map((m) => {
                const isSelected = m.id === selectedMarketId;
                const pct = formatPercent(m.change24h);
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      setSelectedMarketId(m.id);
                      setSearchModalOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-white/10 text-white font-bold"
                        : "hover:bg-white/5 text-zinc-400"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-4.5 h-4.5 rounded-full bg-[#1E2028] flex items-center justify-center text-[9px] font-bold text-zinc-300">
                        {m.baseToken.symbol.slice(0, 2)}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white leading-none">{m.symbol}</div>
                        <div className="text-[9.5px] text-zinc-500 pt-0.5 leading-none">
                          {m.baseToken.name} · Vol ${formatCompactRaw(m.volume24h)}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs font-bold">{formatPrice(m.price)}</div>
                      <div className={`text-[9.5px] font-medium ${pct.className}`}>
                        {pct.text}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ── Right: Fully Functional Wallet Button / Cash Display ── */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {connected ? (
          <>
            {/* Connected: Cash Balance Display */}
            <div className="flex flex-col text-right leading-none">
              <span className="font-mono font-bold text-white text-[11px]">
                ${usdcBalance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-zinc-500 font-normal text-[10px]">cash</span>
              </span>
              <span
                onClick={() => setWalletModalOpen(true)}
                className="text-[9.5px] text-violet-400 font-mono font-semibold pt-0.5 hover:underline cursor-pointer"
              >
                Deposit more
              </span>
            </div>

            {/* Connected: Wallet Avatar Pill */}
            <button
              type="button"
              onClick={() => setWalletModalOpen(true)}
              className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#12131A] hover:bg-[#181922] border border-white/[0.08] text-xs text-white transition-all cursor-pointer"
            >
              {walletIcon ? (
                <img src={walletIcon} alt="wallet" className="w-4.5 h-4.5 rounded-full" />
              ) : (
                <div className="w-4.5 h-4.5 rounded-full bg-gradient-to-tr from-violet-600 to-purple-500 flex items-center justify-center text-[9px] font-black text-white">
                  ⚡
                </div>
              )}
              <span className="font-mono text-[11px] text-zinc-200 font-medium hidden sm:inline">
                {shortAddress}
              </span>
              <CaretDown size={9} className="text-zinc-400" />
            </button>
          </>
        ) : (
          /* Disconnected: Prominent Purple Connect Wallet Button */
          <button
            type="button"
            onClick={() => setWalletModalOpen(true)}
            className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 px-3 py-1.5 text-xs font-bold text-white shadow-violet-glow transition-all active:scale-95 cursor-pointer"
          >
            <Wallet size={13} weight="bold" />
            <span>Connect Wallet</span>
          </button>
        )}
      </div>
    </header>
  );
}
