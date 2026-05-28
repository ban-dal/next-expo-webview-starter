import { normalizePath } from "./policy";

export interface WebAppUrlOptions {
  baseUrl: string;
  path: string;
}

export function createWebAppUrl({ baseUrl, path }: WebAppUrlOptions): string {
  return new URL(normalizePath(path), baseUrl).toString();
}

export function getPathFromDeepLink(url: string): string {
  return normalizePath(url);
}

export interface NavigationHandlerOptions {
  open(input: {
    url: string;
    webview: "new" | "reuse";
    presentation: "push" | "modal";
    title?: string;
    webAppId?: string;
  }): { opened: boolean } | Promise<{ opened: boolean }>;
}

export function createNavigationHandler({ open }: NavigationHandlerOptions) {
  return {
    "webview.open": open,
  };
}

export { createNavigationIntent, normalizePath } from "./policy";
export type {
  NativeNavigationOptions,
  NavigationIntent,
  RoutePresentation,
  WebViewStrategy,
} from "./policy";
