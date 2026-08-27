import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMockAdapter } from "@/lib/protocol/mock-adapter";
import type { OrderFormData, YieldStrategy } from "@/lib/protocol/types";

const adapter = typeof window !== "undefined" ? getMockAdapter() : null;

// ── Market Hooks ──

export function useMarkets() {
  return useQuery({
    queryKey: ["markets"],
    queryFn: () => adapter!.getMarkets(),
    enabled: !!adapter,
    refetchInterval: 3 * 1000,
  });
}

export function useMarket(id: string) {
  return useQuery({
    queryKey: ["market", id],
    queryFn: () => adapter!.getMarket(id),
    enabled: !!adapter && !!id,
    refetchInterval: 3 * 1000,
  });
}

export function usePriceHistory(id: string, days = 7) {
  return useQuery({
    queryKey: ["priceHistory", id, days],
    queryFn: () => adapter!.getPriceHistory(id, days),
    enabled: !!adapter && !!id,
    staleTime: 60 * 1000,
    refetchInterval: 60 * 1000,
  });
}

// ── Order Hooks ──

export function useOrders() {
  return useQuery({
    queryKey: ["orders"],
    queryFn: () => adapter!.getOrders(),
    enabled: !!adapter,
    refetchInterval: 2500, // Refresh orders frequently for live yield ticker
  });
}

export function useOrder(orderId: string | null) {
  return useQuery({
    queryKey: ["order", orderId],
    queryFn: () => adapter!.getOrder(orderId!),
    enabled: !!adapter && !!orderId,
    refetchInterval: 3 * 1000,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: OrderFormData) => adapter!.createOrder(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["portfolio"] });
    },
  });
}

export function useCancelOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (orderId: string) => adapter!.cancelOrder(orderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["portfolio"] });
    },
  });
}

// ── Yield Hooks ──

export function useYieldEstimate(amount: number, strategy: YieldStrategy = "meteora") {
  return useQuery({
    queryKey: ["yieldEstimate", amount, strategy],
    queryFn: () => adapter!.getYieldEstimate(amount, strategy),
    enabled: !!adapter && amount > 0,
    staleTime: 30 * 1000,
  });
}

// ── Portfolio Hooks ──

export function usePortfolio() {
  return useQuery({
    queryKey: ["portfolio"],
    queryFn: () => adapter!.getPortfolio(),
    enabled: !!adapter,
    refetchInterval: 5 * 1000,
  });
}

// ── Protocol Stats ──

export function useProtocolStats() {
  return useQuery({
    queryKey: ["protocolStats"],
    queryFn: () => adapter!.getProtocolStats(),
    enabled: !!adapter,
    staleTime: 30 * 1000,
  });
}
