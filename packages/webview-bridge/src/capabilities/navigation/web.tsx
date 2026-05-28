"use client";

import Link, { type LinkProps } from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { createBridgeClient } from "../../core/client";
import { createEnvironmentBridgeAdapter } from "../../core/adapter";
import type { BridgeClient } from "../../core/client";
import type { BridgeOutput } from "../../schema";
import {
  createNavigationIntent,
  type NativeNavigationOptions,
  type RoutePresentation,
  type WebViewStrategy,
} from "./policy";

export interface WebRouterLike {
  push(href: string): void;
  replace?(href: string): void;
}

export interface AppNavigateOptions {
  native?: NativeNavigationOptions;
  replace?: boolean;
}

export interface AppNavigator {
  canUseNativeNavigation(): Promise<boolean>;
  navigate(href: string, router: WebRouterLike, options?: AppNavigateOptions): Promise<void>;
}

export interface NavigationPushOptions extends NativeNavigationOptions {}

export interface NavigationClient {
  push(href: string, options?: NavigationPushOptions): Promise<BridgeOutput<"webview.open">>;
  open(href: string, options?: NativeNavigationOptions): Promise<BridgeOutput<"webview.open">>;
}

export function createNavigation(bridge: BridgeClient): NavigationClient {
  return {
    push(href, options = {}) {
      return bridge.call("webview.open", {
        url: href,
        webview: options.webview ?? "new",
        presentation: options.presentation ?? "push",
        title: options.title,
        webAppId: options.webAppId,
      });
    },
    open(href, options = {}) {
      return bridge.call("webview.open", {
        url: href,
        webview: options.webview ?? "new",
        presentation: options.presentation ?? "push",
        title: options.title,
        webAppId: options.webAppId,
      });
    },
  };
}

export function createAppNavigator(bridge: BridgeClient = defaultNavigationBridge): AppNavigator {
  return {
    canUseNativeNavigation() {
      return bridge.can("webview.open");
    },
    async navigate(href, router, options = {}) {
      const intent = createNavigationIntent(options.native);
      const canOpenNativeWebView =
        intent.mode === "native-stack" && (await bridge.can("webview.open"));

      if (canOpenNativeWebView) {
        await bridge.call("webview.open", {
          url: href,
          webview: intent.webview,
          presentation: intent.presentation,
          title: intent.title,
          webAppId: intent.webAppId,
        });
        return;
      }

      if (options.replace && router.replace) {
        router.replace(href);
        return;
      }

      router.push(href);
    },
  };
}

export interface AppLinkProps
  extends
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps | "href" | "onClick">,
    Pick<LinkProps, "href" | "replace" | "prefetch" | "scroll"> {
  children: ReactNode;
  navigator?: AppNavigator;
  native?: NativeNavigationOptions;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

export function AppLink({
  children,
  href,
  native,
  navigator = appNavigator,
  onClick,
  replace,
  ...props
}: AppLinkProps) {
  const router = useRouter();
  const hrefString = typeof href === "string" ? href : href.toString();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    void navigator.navigate(hrefString, router, { native, replace });
  }

  return (
    <Link href={href} onClick={handleClick} replace={replace} {...props}>
      {children}
    </Link>
  );
}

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

const defaultNavigationBridge = createBridgeClient(createEnvironmentBridgeAdapter({}));

export const appNavigator = createAppNavigator(defaultNavigationBridge);
export const appNavigate = appNavigator.navigate;
export const navigation = createNavigation(defaultNavigationBridge);

export type { NativeNavigationOptions, RoutePresentation, WebViewStrategy };
export { createNavigationIntent, normalizePath } from "./policy";
