"use client";

import { useCallback, useMemo, type ReactNode } from "react";
import {
  ConnectionProvider,
  WalletProvider,
} from "@solana/wallet-adapter-react";
import type { WalletError } from "@solana/wallet-adapter-base";
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui";
import { SOLANA_RPC_URL, WALLET_AUTO_CONNECT } from "@/lib/config/solana";
import "@solana/wallet-adapter-react-ui/styles.css";

export function SolanaProvider({ children }: { children: ReactNode }) {
  const endpoint = SOLANA_RPC_URL;

  // Standard wallets (Phantom, Solflare, Backpack, etc.) are auto-discovered via Wallet Standard
  const wallets = useMemo(() => [], []);

  // Handle expected wallet notifications (e.g. user closes prompt, first-time auto-connect)
  const onError = useCallback((error: WalletError) => {
    console.warn("[SolanaProvider] Wallet notification:", error.name, error.message);
  }, []);

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider
        wallets={wallets}
        autoConnect={WALLET_AUTO_CONNECT}
        onError={onError}
      >
        <WalletModalProvider>
          {children}
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}
