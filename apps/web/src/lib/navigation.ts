import {
  appNavigator,
  type NativeNavigationOptions,
  type WebRouterLike,
} from "@starter/webview-bridge/navigation/web";

export function navigate(href: string, router: WebRouterLike, native?: NativeNavigationOptions) {
  return appNavigator.navigate(href, router, { native });
}
