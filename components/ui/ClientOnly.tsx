"use client";

import type { ReactNode } from "react";
import { useClientReady } from "@/lib/hooks/useClientReady";

interface ClientOnlyProps {
  children: ReactNode;
  fallback?: ReactNode;
}

/** Renders children only after mount — prevents SSR/client hydration mismatches. */
export function ClientOnly({ children, fallback = null }: ClientOnlyProps) {
  const mounted = useClientReady();
  if (!mounted) return <>{fallback}</>;
  return <>{children}</>;
}
