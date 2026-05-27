import { describe, expect, it, vi } from "vitest";
import { createAppNavigator, type WebRouterLike } from "./app-navigate";
import type { BridgeClient } from "@starter/bridge-web";

function createRouter(): WebRouterLike & { pushed: string[] } {
  const pushed: string[] = [];
  return {
    pushed,
    push: (href) => {
      pushed.push(href);
    },
  };
}

describe("appNavigate", () => {
  it("falls back to Next.js router when native WebView opening is unavailable", async () => {
    const router = createRouter();
    const bridge: BridgeClient = {
      can: vi.fn(async () => false),
      call: vi.fn(),
    };

    const navigator = createAppNavigator(bridge);

    await navigator.navigate("/products_A/1", router);

    expect(router.pushed).toEqual(["/products_A/1"]);
    expect(bridge.call).not.toHaveBeenCalled();
  });

  it("opens native stack WebView when native intent is provided at call site", async () => {
    const router = createRouter();
    const bridge: BridgeClient = {
      can: vi.fn(async (key) => key === "webview.open"),
      call: vi.fn(async () => ({ opened: true })),
    };

    const navigator = createAppNavigator(bridge);

    await navigator.navigate("/products_A/1", router, {
      native: {
        webview: "new",
        presentation: "push",
        title: "Product",
      },
    });

    expect(router.pushed).toEqual([]);
    expect(bridge.call).toHaveBeenCalledWith("webview.open", {
      url: "/products_A/1",
      webview: "new",
      presentation: "push",
      title: "Product",
      webAppId: undefined,
    });
  });

  it("passes reuse strategy through to the native shell", async () => {
    const router = createRouter();
    const bridge: BridgeClient = {
      can: vi.fn(async (key) => key === "webview.open"),
      call: vi.fn(async () => ({ opened: true })),
    };

    const navigator = createAppNavigator(bridge);

    await navigator.navigate("/checkout", router, {
      native: {
        webview: "reuse",
        presentation: "modal",
        webAppId: "commerce",
      },
    });

    expect(bridge.call).toHaveBeenCalledWith("webview.open", {
      url: "/checkout",
      webview: "reuse",
      presentation: "modal",
      title: undefined,
      webAppId: "commerce",
    });
  });
});
