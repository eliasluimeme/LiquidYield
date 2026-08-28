"use client";

import { useState, useEffect } from "react";
import { useOrders, useCancelOrder } from "@/lib/hooks/use-protocol";
import { useUIStore } from "@/lib/stores/ui-store";
import { useWalletInfo } from "@/lib/hooks/useWalletInfo";
import {
  formatPrice,
  formatUsd,
  formatTimeRemaining,
  distanceToTarget,
} from "@/lib/utils/format";
import type { Order, OrderStatus } from "@/lib/protocol/types";
import { X, CheckCircle, CaretDown, Wallet } from "@phosphor-icons/react";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";

type ActiveOrderTab = "active" | "swaps" | "analytics";

export function ActiveOrders() {
  const { data: orders, isLoading } = useOrders();
  const setWalletModalOpen = useUIStore((s) => s.setWalletModalOpen);
  const { setVisible: setWalletAdapterModalVisible } = useWalletModal();
  const { connected: isWalletConnected } = useWalletInfo();

  const [activeTab, setActiveTab] = useState<ActiveOrderTab>("active");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [cancelModalOrder, setCancelModalOrder] = useState<Order | null>(null);

  const [microTick, setMicroTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMicroTick((prev) => +(prev + 0.01).toFixed(2));
    }, 1400);
    return () => clearInterval(timer);
  }, []);

  const activeOrders = isWalletConnected
    ? orders?.filter(
        (o) =>
          o.status === "active" ||
          o.status === "approaching" ||
          o.status === "partially_filled"
      )
    : [];

  const historyOrders = isWalletConnected
    ? orders?.filter(
        (o) =>
          o.status === "filled" ||
          o.status === "settled" ||
          o.status === "cancelled" ||
          o.status === "expired"
      )
    : [];

  const totalActiveCollateral =
    activeOrders?.reduce((sum, o) => sum + o.amount, 0) ?? 0;
  const totalAccruedYield =
    (activeOrders?.reduce((sum, o) => sum + o.netYield, 0) ?? 0) + microTick;

  return (
    <div className="h-full flex flex-col bg-[#07080A] text-white select-none border-t border-white/[0.05] text-xs font-mono">
      {/* ── Top Header Strip: Tabs & Global Stats ── */}
      <div className="h-7 px-3 border-b border-white/[0.04] flex items-center justify-between bg-[#090A0E] shrink-0 gap-2">
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => setActiveTab("active")}
            className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
              activeTab === "active"
                ? "bg-white/10 text-white"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <span>Holders & Orders</span>
            <span className="text-emerald-400">({activeOrders?.length ?? 0})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("swaps")}
            className={`px-2 py-0.5 rounded text-[10px] font-medium transition-all cursor-pointer flex items-center gap-1 ${
              activeTab === "swaps"
                ? "bg-white/10 text-white font-bold"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <span>Swaps & Fills</span>
            <span className="text-zinc-600">({historyOrders?.length ?? 0})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("analytics")}
            className={`hidden sm:flex px-2 py-0.5 rounded text-[10px] font-medium transition-all cursor-pointer items-center gap-1 ${
              activeTab === "analytics"
                ? "bg-white/10 text-white font-bold"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <span>Solvency</span>
          </button>
        </div>

        {/* Global Summary */}
        <div className="flex items-center gap-3 text-[10px]">
          <span className="hidden sm:inline text-zinc-500">
            Escrow: <strong className="text-zinc-300">${totalActiveCollateral.toLocaleString()}</strong>
          </span>
          <span className="text-emerald-400 font-bold">
            Total Yield: +${totalAccruedYield.toFixed(2)} USDC
          </span>
        </div>
      </div>

      {/* ── Table Columns Header ── */}
      <div className="flex items-center gap-2 px-3 py-1 text-[9px] uppercase tracking-wider text-zinc-500 border-b border-white/[0.03] bg-[#07080A] shrink-0">
        <span className="w-24">Trader / PDA</span>
        <span className="w-12">Side</span>
        <span className="w-20 text-right">Target</span>
        <span className="w-24 text-right">Collateral</span>
        <span className="w-20 text-right hidden sm:block">Distance</span>
        <span className="w-20 text-center">Strategy</span>
        <span className="w-20 text-center">Status</span>
        <span className="w-24 text-right">Net Yield</span>
        <span className="w-20 text-right hidden lg:block">Expires</span>
        <span className="w-8 text-right">Action</span>
      </div>

      {/* ── Table Rows / Disconnected State ── */}
      <div className="flex-1 overflow-y-auto divide-y divide-white/[0.02]">
        {!isWalletConnected ? (
          <div className="flex flex-col items-center justify-center h-28 gap-2 text-center p-4">
            <p className="text-[11px] text-zinc-400">Connect your Solana wallet to view your active yield-bearing limit orders.</p>
            <button
              type="button"
              onClick={() => setWalletModalOpen(true)}
              className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 px-3 py-1.5 text-xs font-bold text-white shadow-violet-glow cursor-pointer transition-all active:scale-95"
            >
              <Wallet size={13} weight="bold" />
              <span>Connect Wallet</span>
            </button>
          </div>
        ) : (
          <>
            {isLoading && (
              <div className="flex items-center justify-center h-24 text-zinc-600 text-xs">
                Syncing order PDAs...
              </div>
            )}

            {/* Active Orders */}
            {activeTab === "active" && !isLoading && (
              <>
                {activeOrders && activeOrders.length > 0 ? (
                  activeOrders.map((order) => (
                    <OrderRow
                      key={order.id}
                      order={order}
                      expanded={expandedId === order.id}
                      onToggle={() =>
                        setExpandedId(expandedId === order.id ? null : order.id)
                      }
                      onCancel={() => setCancelModalOrder(order)}
                    />
                  ))
                ) : (
                  <div className="flex items-center justify-center h-24 text-zinc-600 text-xs">
                    No active limit orders
                  </div>
                )}
              </>
            )}

            {/* Swaps & Fills */}
            {activeTab === "swaps" && !isLoading && (
              <>
                {historyOrders && historyOrders.length > 0 ? (
                  historyOrders.map((order) => (
                    <OrderRow
                      key={order.id}
                      order={order}
                      expanded={expandedId === order.id}
                      onToggle={() =>
                        setExpandedId(expandedId === order.id ? null : order.id)
                      }
                    />
                  ))
                ) : (
                  <div className="flex items-center justify-center h-24 text-zinc-600 text-xs">
                    No history available
                  </div>
                )}
              </>
            )}

            {/* Solvency */}
            {activeTab === "analytics" && !isLoading && (
              <div className="p-3 grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono">
                <div className="p-2.5 rounded bg-[#0A0B0E] border border-white/[0.03]">
                  <span className="text-[9.5px] text-zinc-500 uppercase">Meteora DLMM</span>
                  <div className="text-sm font-bold text-emerald-400">+42.5% APY</div>
                </div>
                <div className="p-2.5 rounded bg-[#0A0B0E] border border-white/[0.03]">
                  <span className="text-[9.5px] text-zinc-500 uppercase">Kamino Vaults</span>
                  <div className="text-sm font-bold text-blue-400">+8.7% APY</div>
                </div>
                <div className="p-2.5 rounded bg-[#0A0B0E] border border-white/[0.03]">
                  <span className="text-[9.5px] text-zinc-500 uppercase">Jito Sub-Second</span>
                  <div className="text-sm font-bold text-white">380ms Atomic</div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Cancel & Claim Confirmation Modal ── */}
      {cancelModalOrder && (
        <CancelClaimModal
          order={cancelModalOrder}
          onClose={() => setCancelModalOrder(null)}
        />
      )}
    </div>
  );
}

function OrderRow({
  order,
  expanded,
  onToggle,
  onCancel,
}: {
  order: Order;
  expanded: boolean;
  onToggle: () => void;
  onCancel?: () => void;
}) {
  const dist = distanceToTarget(order.currentPrice, order.targetPrice, order.side);
  const isMeteora = order.yieldStrategy === "meteora";
  const isActive = order.status === "active" || order.status === "approaching";

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        onClick={onToggle}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(); } }}
        className={`w-full flex items-center gap-2 px-3 py-1.5 text-left transition-all cursor-pointer ${
          expanded ? "bg-[#0F1015]" : "hover:bg-[#0B0C10]"
        }`}
      >
        <span className="w-24 text-xs font-bold text-white truncate flex items-center gap-1">
          <CaretDown
            size={9}
            className={`text-zinc-600 transition-transform ${expanded ? "rotate-180 text-emerald-400" : ""}`}
          />
          <span>{order.market}</span>
        </span>

        <span
          className={`w-12 text-[10px] font-bold uppercase ${
            order.side === "buy" ? "text-emerald-400" : "text-rose-400"
          }`}
        >
          {order.side}
        </span>

        <span className="w-20 text-right text-xs text-zinc-300">
          {formatPrice(order.targetPrice)}
        </span>

        <span className="w-24 text-right text-xs text-white font-semibold">
          {formatUsd(order.amount)}
        </span>

        <span className="w-20 text-right text-xs text-amber-400 hidden sm:block">
          -{dist.toFixed(1)}%
        </span>

        <span className="w-20 text-center text-[10px] text-zinc-400">
          {isMeteora ? "DLMM (42%)" : "Vault (8%)"}
        </span>

        <span className="w-20 flex justify-center">
          <StatusBadge status={order.status} />
        </span>

        <span className="w-24 text-right text-xs font-bold text-emerald-400">
          +{formatUsd(order.netYield)}
        </span>

        <span className="w-20 text-right text-[10px] text-zinc-600 hidden lg:block">
          {formatTimeRemaining(order.expiresAt)}
        </span>

        <span className="w-8 flex justify-end">
          {isActive && onCancel && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onCancel();
              }}
              className="text-zinc-600 hover:text-rose-400 transition-all cursor-pointer p-0.5"
              title="Cancel & Claim"
            >
              <X size={11} weight="bold" />
            </button>
          )}
        </span>
      </div>

      {/* Expanded Row */}
      {expanded && (
        <div className="px-3 py-2 bg-[#0C0D12] border-y border-white/[0.04] space-y-1.5 text-[10px]">
          <div className="flex flex-wrap gap-4 text-zinc-400">
            <span>PDA: <strong className="text-white font-mono">{order.txHash.slice(0, 12)}...</strong></span>
            <span>Strategy: <strong className="text-emerald-400">{isMeteora ? "Meteora Dynamic DLMM" : "Kamino Vault"}</strong></span>
            <span>Yield Earned: <strong className="text-white">+{formatUsd(order.yieldEarned)} USDC</strong></span>
          </div>

          {isActive && onCancel && (
            <div className="pt-1 border-t border-white/[0.03] flex justify-end">
              <button
                type="button"
                onClick={onCancel}
                className="px-2 py-0.5 rounded bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 text-[10px] transition-all cursor-pointer"
              >
                Cancel & Claim Funds
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: OrderStatus }) {
  const isGreen = status === "active" || status === "filled" || status === "settled";
  return (
    <div className={`flex items-center gap-1 text-[10px] ${isGreen ? "text-emerald-400" : "text-amber-400"}`}>
      <span className={`w-1 h-1 rounded-full ${isGreen ? "bg-emerald-400" : "bg-amber-400"}`} />
      <span>{status === "active" ? "Yielding" : status}</span>
    </div>
  );
}

function CancelClaimModal({
  order,
  onClose,
}: {
  order: Order;
  onClose: () => void;
}) {
  const cancelOrder = useCancelOrder();
  const [success, setSuccess] = useState(false);

  const handleConfirm = async () => {
    try {
      await cancelOrder.mutateAsync(order.id);
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 1200);
    } catch {}
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 animate-fadeIn font-mono">
      <div className="w-full max-w-xs rounded-lg bg-[#0F1014] border border-white/10 p-3.5 space-y-2.5 text-white text-xs">
        <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
          <span className="font-bold">Cancel Escrow</span>
          <button onClick={onClose} className="text-zinc-500 hover:text-white">
            <X size={12} />
          </button>
        </div>

        {success ? (
          <div className="py-3 text-center space-y-1">
            <CheckCircle size={24} weight="fill" className="text-emerald-400 mx-auto" />
            <p className="font-bold text-emerald-300">Funds Delivered!</p>
          </div>
        ) : (
          <>
            <p className="text-zinc-400 text-[11px]">
              100% of deposited collateral + 100% of yield returned immediately.
            </p>

            <div className="p-2 rounded bg-black/40 space-y-0.5 text-[11px]">
              <div className="flex justify-between text-zinc-400">
                <span>Principal:</span>
                <span className="text-white">${order.amount.toLocaleString()} USDC</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Yield:</span>
                <span className="text-emerald-400">+${order.netYield} USDC</span>
              </div>
            </div>

            <div className="flex gap-1.5 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-1 rounded bg-white/[0.05] hover:bg-white/10 text-zinc-400 text-[11px] cursor-pointer"
              >
                Keep
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                disabled={cancelOrder.isPending}
                className="flex-1 py-1 rounded bg-rose-600 hover:bg-rose-500 font-bold text-white text-[11px] cursor-pointer disabled:opacity-50"
              >
                {cancelOrder.isPending ? "Claiming..." : "Confirm"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
