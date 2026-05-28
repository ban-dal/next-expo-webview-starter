"use client";

import { StatusPill } from "@starter/ui";
import { useNativeNavigationStatus } from "@starter/webview-bridge/navigation/web";

export function NativeNavigationStatus() {
  const status = useNativeNavigationStatus();
  const tone = status === "available" ? "good" : status === "checking" ? "warning" : "bad";

  return <StatusPill tone={tone}>{`native nav: ${status}`}</StatusPill>;
}
