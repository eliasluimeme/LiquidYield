// ============================================================
// SOLANA NETWORK CONFIGURATION
// Centralized RPC + token constants for wallet integration
// ============================================================

import { clusterApiUrl } from "@solana/web3.js";

/**
 * Solana RPC endpoint.
 * Override with NEXT_PUBLIC_SOLANA_RPC_URL env var for premium RPCs
 * (Helius, Triton, QuickNode) to avoid public rate limits.
 */
export const SOLANA_RPC_URL =
  process.env.NEXT_PUBLIC_SOLANA_RPC_URL ||
  "https://api.mainnet-beta.solana.com";

/** Solana network identifier */
export const SOLANA_NETWORK = "mainnet-beta" as const;

/** USDC SPL Token mint on Solana mainnet */
export const USDC_MINT = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";

/** USDC decimals */
export const USDC_DECIMALS = 6;

/** Auto-connect wallet on return visits disabled to ensure explicit user-initiated connections without duplicate race conditions */
export const WALLET_AUTO_CONNECT = false;
