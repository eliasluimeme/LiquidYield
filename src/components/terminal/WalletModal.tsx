"use client";

import { useState } from "react";
import { useUIStore } from "@/lib/stores/ui-store";
import { useWalletInfo } from "@/lib/hooks/useWalletInfo";
import { X, ArrowRight, ShieldCheck, SignOut, Copy, Check } from "@phosphor-icons/react";
import type { WalletName } from "@solana/wallet-adapter-base";

const POPULAR_WALLETS = [
  {
    name: "Phantom",
    desc: "Solana's most popular crypto wallet",
    url: "https://phantom.app/",
    iconBg: "bg-purple-600",
    letter: "👻",
  },
  {
    name: "Solflare",
    desc: "High security non-custodial wallet",
    url: "https://solflare.com/",
    iconBg: "bg-orange-500",
    letter: "☀️",
  },
  {
    name: "Backpack",
    desc: "Next-gen xNFT & trading wallet",
    url: "https://backpack.app/",
    iconBg: "bg-red-500",
    letter: "🎒",
  },
];

export function WalletModal() {
  const isWalletModalOpen = useUIStore((s) => s.isWalletModalOpen);
  const setWalletModalOpen = useUIStore((s) => s.setWalletModalOpen);

  const {
    connected,
    connecting,
    publicKey,
    shortAddress,
    usdcBalance,
    solBalance,
    balancesLoading,
    walletName,
    walletIcon,
    wallets,
    select,
    disconnect,
  } = useWalletInfo();

  const [connectingTo, setConnectingTo] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isWalletModalOpen) return null;

  const handleSelectWallet = async (name: WalletName, isDetected: boolean, adapterUrl?: string) => {
    setConnectingTo(name);
    setErrorMessage(null);

    if (!isDetected) {
      const targetUrl = adapterUrl || POPULAR_WALLETS.find((p) => p.name === name)?.url || "https://phantom.app/";
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      setConnectingTo(null);
      return;
    }

    try {
      const nameLower = name.toLowerCase();
      const targetWallet = wallets.find(
        (w) => w.adapter.name.toLowerCase() === name.toLowerCase()
      );

      // Select wallet in adapter context
      select(name);

      let connectedSuccessfully = false;

      // 1. Try native provider first for maximum extension popup reliability
      interface SolanaProvider {
        isPhantom?: boolean;
        isSolflare?: boolean;
        connect: () => Promise<unknown>;
      }
      const win = typeof window !== "undefined" ? (window as unknown as { phantom?: { solana?: SolanaProvider }; solana?: SolanaProvider; solflare?: SolanaProvider }) : {};

      if (nameLower.includes("phantom")) {
        const phantomProvider = win.phantom?.solana || win.solana;
        if (phantomProvider?.isPhantom) {
          try {
            await phantomProvider.connect();
            connectedSuccessfully = true;
          } catch (e: unknown) {
            console.warn("[WalletModal] Native phantom connect attempt:", e);
          }
        }
      } else if (nameLower.includes("solflare")) {
        const solflareProvider = win.solflare;
        if (solflareProvider?.isSolflare) {
          try {
            await solflareProvider.connect();
            connectedSuccessfully = true;
          } catch (e: unknown) {
            console.warn("[WalletModal] Native solflare connect attempt:", e);
          }
        }
      }

      // 2. If not already connected via native provider, invoke adapter connect
      if (!connectedSuccessfully && targetWallet?.adapter) {
        await targetWallet.adapter.connect();
      }

      setWalletModalOpen(false);
    } catch (err: unknown) {
      const errorObj = err as { code?: number; name?: string; message?: string } | undefined;
      console.warn("[WalletModal] Connection error:", errorObj?.name, errorObj?.message);
      if (
        errorObj?.code === 4001 ||
        errorObj?.name === "WalletWindowClosedError" ||
        errorObj?.message?.includes("User rejected")
      ) {
        setErrorMessage("Connection cancelled by user");
      } else if (
        errorObj?.name === "WalletConnectionError" ||
        errorObj?.message?.includes("Unexpected error")
      ) {
        setErrorMessage("Please unlock your Phantom extension in browser and try again");
      } else {
        setErrorMessage(errorObj?.message || "Failed to connect to wallet");
      }
    } finally {
      setConnectingTo(null);
    }
  };

  const handleDisconnect = async () => {
    await disconnect();
    setWalletModalOpen(false);
  };

  const handleCopyAddress = async () => {
    if (publicKey) {
      await navigator.clipboard.writeText(publicKey.toBase58());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Build unified wallet list with standard discovery
  const displayWallets = POPULAR_WALLETS.map((kw) => {
    const detected = wallets.find((w) => w.adapter.name.toLowerCase() === kw.name.toLowerCase());
    return {
      name: (detected?.adapter.name || kw.name) as WalletName,
      desc: kw.desc,
      url: kw.url,
      icon: detected?.adapter.icon,
      iconBg: kw.iconBg,
      letter: kw.letter,
      isDetected: detected ? detected.readyState === "Installed" : false,
    };
  });

  // Additional detected standard wallets (Coinbase, Brave, Nightly, etc.)
  const additionalWallets = wallets
    .filter((w) => !POPULAR_WALLETS.some((kw) => kw.name.toLowerCase() === w.adapter.name.toLowerCase()))
    .map((w) => ({
      name: w.adapter.name as WalletName,
      desc: "Solana Wallet Standard",
      url: w.adapter.url || "https://solana.com",
      icon: w.adapter.icon,
      iconBg: "bg-zinc-800",
      letter: "⚡",
      isDetected: w.readyState === "Installed",
    }));

  const allWallets = [...displayWallets, ...additionalWallets].sort((a, b) => {
    if (a.isDetected === b.isDetected) return 0;
    return a.isDetected ? -1 : 1;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 animate-fadeIn select-none font-sans">
      <div className="w-full max-w-sm rounded-2xl bg-[#0F1015] border border-white/10 shadow-2xl p-4 sm:p-5 space-y-4 text-white">
        {/* Header */}
        <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.06]">
          <div>
            <h3 className="text-sm font-bold text-white">
              {connected ? "Connected Solana Wallet" : "Connect a Wallet"}
            </h3>
            <p className="text-[11px] text-zinc-500 font-mono">
              {connected ? "Solana Mainnet-Beta" : "Select your preferred Solana provider"}
            </p>
          </div>
          <button
            onClick={() => setWalletModalOpen(false)}
            className="p-1 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* State 1: Connected Details */}
        {connected ? (
          <div className="space-y-3 font-mono">
            <div className="p-3 rounded-xl bg-[#14151D] border border-white/[0.06] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {walletIcon ? (
                    <img
                      src={walletIcon}
                      alt={walletName ?? "wallet"}
                      className="w-6 h-6 rounded-full"
                    />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-violet-600 to-purple-500 flex items-center justify-center text-xs">
                      ⚡
                    </div>
                  )}
                  <div>
                    <div className="text-xs font-bold text-white">{walletName}</div>
                    <button
                      onClick={handleCopyAddress}
                      className="text-[10px] text-zinc-500 hover:text-zinc-300 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <span>{shortAddress}</span>
                      {copied ? (
                        <Check size={10} className="text-emerald-400" />
                      ) : (
                        <Copy size={10} />
                      )}
                    </button>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
                  Active
                </span>
              </div>

              <div className="pt-2 border-t border-white/[0.04] space-y-1 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>USDC Balance:</span>
                  <span className="text-white font-bold">
                    {balancesLoading ? (
                      <span className="text-zinc-500">Loading...</span>
                    ) : (
                      `$${usdcBalance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>SOL Balance:</span>
                  <span className="text-violet-300 font-bold">
                    {balancesLoading ? (
                      <span className="text-zinc-500">Loading...</span>
                    ) : (
                      `${solBalance.toFixed(4)} SOL`
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setWalletModalOpen(false)}
                className="flex-1 py-2 rounded-xl bg-white/[0.06] hover:bg-white/10 text-xs font-bold text-white transition-all cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleDisconnect}
                className="flex-1 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 text-xs font-bold text-rose-300 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <SignOut size={13} weight="bold" />
                <span>Disconnect</span>
              </button>
            </div>
          </div>
        ) : (
          /* State 2: Wallet Selection List */
          <div className="space-y-1.5">
            {errorMessage && (
              <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-mono flex items-center justify-between">
                <span>{errorMessage}</span>
                <button
                  type="button"
                  onClick={() => setErrorMessage(null)}
                  className="text-rose-400 hover:text-white"
                >
                  <X size={12} />
                </button>
              </div>
            )}

            {allWallets.map((w) => {
              const isConnectingThis = connectingTo === w.name || (connecting && walletName === w.name);

              return (
                <button
                  key={w.name}
                  type="button"
                  onClick={() => handleSelectWallet(w.name, w.isDetected, w.url)}
                  disabled={!!connectingTo}
                  className="w-full p-2.5 rounded-xl bg-[#14151D] hover:bg-[#1A1C26] border border-white/[0.04] hover:border-violet-500/40 flex items-center justify-between text-left transition-all cursor-pointer group disabled:opacity-50"
                >
                  <div className="flex items-center gap-3">
                    {w.icon ? (
                      <img
                        src={w.icon}
                        alt={w.name}
                        className="w-8 h-8 rounded-xl shadow-md"
                      />
                    ) : (
                      <div className={`w-8 h-8 rounded-xl ${w.iconBg} flex items-center justify-center text-sm shadow-md`}>
                        {w.letter}
                      </div>
                    )}
                    <div>
                      <div className="text-xs font-bold text-white group-hover:text-violet-300 transition-colors flex items-center gap-1.5">
                        <span>{w.name}</span>
                        {w.isDetected && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400">
                            Detected
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-zinc-500">
                        {w.isDetected ? "Ready to connect" : "Not installed — click to get"}
                      </div>
                    </div>
                  </div>

                  <div className="text-zinc-500 group-hover:text-violet-400 transition-colors">
                    {isConnectingThis ? (
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-violet-400 border-t-transparent animate-spin inline-block" />
                    ) : (
                      <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    )}
                  </div>
                </button>
              );
            })}

            <div className="pt-2 text-center text-[10px] text-zinc-500 font-mono flex items-center justify-center gap-1">
              <ShieldCheck size={13} className="text-emerald-400 shrink-0" />
              <span>Non-custodial smart escrow protocol. Never shares keys.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
