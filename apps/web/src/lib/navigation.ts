import { appNavigator, type WebRouterLike } from "@starter/navigation-web";
import type { NativeNavigationOptions } from "@starter/navigation-contract";

export function navigate(href: string, router: WebRouterLike, native?: NativeNavigationOptions) {
  return appNavigator.navigate(href, router, { native });
}
