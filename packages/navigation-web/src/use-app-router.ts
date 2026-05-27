"use client";

import { useRouter } from "next/navigation";
import type { NativeNavigationOptions } from "@starter/navigation-contract";
import { appNavigator, type AppNavigator } from "./app-navigate";

export interface AppRouterOptions {
  native?: NativeNavigationOptions;
}

export function useAppRouter(navigator: AppNavigator = appNavigator) {
  const router = useRouter();

  return {
    back: router.back,
    forward: router.forward,
    refresh: router.refresh,
    replace: (href: string, options: AppRouterOptions = {}) =>
      navigator.navigate(href, router, {
        ...options,
        replace: true,
      }),
    push: (href: string, options: AppRouterOptions = {}) =>
      navigator.navigate(href, router, options),
  };
}
