export type NavigationMode = "web" | "native-stack";
export type WebViewStrategy = "new" | "reuse";
export type RoutePresentation = "push" | "modal";

export interface NativeNavigationIntent {
  mode: "native-stack";
  webview: WebViewStrategy;
  presentation: RoutePresentation;
  title?: string;
  webAppId?: string;
}

export interface WebNavigationIntent {
  mode: "web";
}

export type NavigationIntent = NativeNavigationIntent | WebNavigationIntent;

export interface NativeNavigationOptions {
  webview?: WebViewStrategy;
  presentation?: RoutePresentation;
  title?: string;
  webAppId?: string;
}

export function createNavigationIntent(options?: NativeNavigationOptions): NavigationIntent {
  if (!options) {
    return { mode: "web" };
  }

  return {
    mode: "native-stack",
    webview: options.webview ?? "new",
    presentation: options.presentation ?? "push",
    title: options.title,
    webAppId: options.webAppId,
  };
}

export function normalizePath(href: string): string {
  const url = href.startsWith("http") ? new URL(href) : new URL(href, "https://starter.local");
  const normalized = url.pathname.replace(/\/+$/, "");
  return normalized.length > 0 ? normalized : "/";
}
