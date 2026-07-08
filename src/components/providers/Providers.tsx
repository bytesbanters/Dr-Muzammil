"use client";

import { SessionProvider } from "next-auth/react";
import { SWRConfig } from "swr";
import { Toaster } from "sonner";
import { getJSON } from "@/lib/fetchers";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <SWRConfig value={{ fetcher: getJSON }}>
        {children}
        <Toaster position="top-center" richColors closeButton />
      </SWRConfig>
    </SessionProvider>
  );
}
