import {
  createBridgeClient,
  createEnvironmentBridgeAdapter,
  type BridgeClient,
} from "@starter/bridge-web";
import { createNavigationIntent, type NativeNavigationOptions } from "@starter/navigation-contract";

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

const defaultNavigationBridge = createBridgeClient(createEnvironmentBridgeAdapter({}));
export const appNavigator = createAppNavigator(defaultNavigationBridge);
export const appNavigate = appNavigator.navigate;
