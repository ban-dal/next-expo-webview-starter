"use client";

import { useEffect, useState } from "react";
import { appNavigator, type AppNavigator } from "./app-navigate";

export type NativeNavigationStatus = "checking" | "available" | "unavailable";

export function useNativeNavigationStatus(
  navigator: AppNavigator = appNavigator,
): NativeNavigationStatus {
  const [status, setStatus] = useState<NativeNavigationStatus>("checking");

  useEffect(() => {
    let cancelled = false;

    navigator
      .canUseNativeNavigation()
      .then((available) => {
        if (!cancelled) {
          setStatus(available ? "available" : "unavailable");
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStatus("unavailable");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [navigator]);

  return status;
}
