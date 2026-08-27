"use client";

import { type ReactNode } from "react";
import { QueryProvider } from "./QueryProvider";
import { SolanaProvider } from "./SolanaProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SolanaProvider>
      <QueryProvider>{children}</QueryProvider>
    </SolanaProvider>
  );
}
