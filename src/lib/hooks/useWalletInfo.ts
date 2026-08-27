"use client";

import { useEffect, useState, useCallback } from "react";
import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";
import { USDC_MINT, USDC_DECIMALS } from "@/lib/config/solana";

/**
 * useWalletInfo
 *
 * Unified hook that exposes wallet connection state + on-chain balances.
 * Replaces the old fake Zustand wallet state with real data from
 * @solana/wallet-adapter-react + on-chain RPC queries.
 *
 * Returns:
 *   - connected: whether a wallet is actively connected
 *   - connecting: true during connection handshake
 *   - publicKey: the full PublicKey object (or null)
 *   - shortAddress: truncated address for display ("7xKX...4p9q")
 *   - solBalance: native SOL balance
 *   - usdcBalance: USDC SPL token balance
 *   - walletName: name of the connected wallet adapter
 *   - walletIcon: icon URL of the connected wallet
 *   - connect: trigger wallet selection
 *   - disconnect: disconnect the wallet
 *   - refreshBalances: manually re-fetch balances
 */
export function useWalletInfo() {
  const {
    connected,
    connecting,
    publicKey,
    wallet,
    select,
    connect,
    disconnect,
    wallets,
  } = useWallet();
  const { connection } = useConnection();

  const [solBalance, setSolBalance] = useState(0);
  const [usdcBalance, setUsdcBalance] = useState(0);
  const [balancesLoading, setBalancesLoading] = useState(false);

  // Shortened address for UI display
  const shortAddress = publicKey
    ? `${publicKey.toBase58().slice(0, 4)}...${publicKey.toBase58().slice(-4)}`
    : null;

  // Fetch on-chain balances
  const refreshBalances = useCallback(async () => {
    if (!publicKey || !connection) {
      setSolBalance(0);
      setUsdcBalance(0);
      return;
    }

    setBalancesLoading(true);
    try {
      // SOL balance
      const lamports = await connection.getBalance(publicKey);
      setSolBalance(lamports / 1e9); // Convert lamports to SOL

      // USDC balance via getTokenAccountsByOwner
      try {
        const usdcMint = new PublicKey(USDC_MINT);
        const tokenAccounts = await connection.getTokenAccountsByOwner(
          publicKey,
          { mint: usdcMint }
        );

        let totalUsdc = 0;
        for (const account of tokenAccounts.value) {
          // Parse the account data to extract the amount
          // SPL Token account data: offset 64 = amount (u64, little-endian)
          const data = account.account.data;
          const amount = data.readBigUInt64LE(64);
          totalUsdc += Number(amount) / Math.pow(10, USDC_DECIMALS);
        }
        setUsdcBalance(totalUsdc);
      } catch {
        // Token account may not exist (user has 0 USDC)
        setUsdcBalance(0);
      }
    } catch (err) {
      console.warn("[useWalletInfo] Failed to fetch balances:", err);
    } finally {
      setBalancesLoading(false);
    }
  }, [publicKey, connection]);

  // Re-fetch balances when wallet connects, disconnects, or publicKey changes
  useEffect(() => {
    if (connected && publicKey) {
      refreshBalances();
    } else {
      setSolBalance(0);
      setUsdcBalance(0);
    }
  }, [connected, publicKey, refreshBalances]);

  // Periodic balance refresh every 30 seconds while connected
  useEffect(() => {
    if (!connected || !publicKey) return;

    const interval = setInterval(refreshBalances, 30_000);
    return () => clearInterval(interval);
  }, [connected, publicKey, refreshBalances]);

  return {
    // Connection state
    connected,
    connecting,
    publicKey,
    shortAddress,

    // Balances
    solBalance,
    usdcBalance,
    balancesLoading,

    // Wallet metadata
    walletName: wallet?.adapter.name ?? null,
    walletIcon: wallet?.adapter.icon ?? null,

    // Available wallets
    wallets,

    // Actions
    select,
    connect,
    disconnect,
    refreshBalances,
  };
}
