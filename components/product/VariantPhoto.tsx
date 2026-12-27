"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type Pick = { url: string; count: number };

const VariantPhotoContext = createContext<{ pick: Pick | null; showPhoto: (url: string) => void }>({
  pick: null,
  showPhoto: () => {},
});

/** Lets the purchase form tell the gallery which photo belongs to the color a shopper picks. */
export function VariantPhotoProvider({ children }: { children: React.ReactNode }) {
  const [pick, setPick] = useState<Pick | null>(null);
  // The count makes picking the same color again bring its photo back.
  const showPhoto = useCallback((url: string) => setPick((p) => ({ url, count: (p?.count ?? 0) + 1 })), []);
  const value = useMemo(() => ({ pick, showPhoto }), [pick, showPhoto]);
  return <VariantPhotoContext value={value}>{children}</VariantPhotoContext>;
}

export const useVariantPhoto = () => useContext(VariantPhotoContext);
