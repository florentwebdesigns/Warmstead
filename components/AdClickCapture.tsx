"use client";

import { useEffect } from "react";
import { saveAdClick } from "@/lib/ad-click";

/** Remembers the ad click in the landing page's address for checkout. */
export function AdClickCapture() {
  useEffect(() => saveAdClick(window.location.search), []);
  return null;
}
