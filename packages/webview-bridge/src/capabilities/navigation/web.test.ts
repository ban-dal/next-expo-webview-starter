import { describe, expect, it, vi } from "vitest";
import { createAppNavigator, createNavigation, type WebRouterLike } from "./web";
import type { BridgeClient } from "../../core/client";

function createRouter(): WebRouterLike & { pushed: string[]; replaced: string[] } {
  const pushed: string[] = [];
  const replaced: string[] = [];
  return {
    pushed,
    replaced,
    push: (href) => {
      pushed.push(href);
    },
    replace: (href) => {
      replaced.push(href);
    },
  };
}

describe("navigation web capability", () => {
  it("falls back to router navigation when native WebView opening is unavailable", async () => {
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

  it("opens native stack WebView when native intent is provided", async () => {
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

  it("provides high-level navigation.push helper over webview.open", async () => {
    const bridge: BridgeClient = {
      can: vi.fn(async () => true),
      call: vi.fn(async () => ({ opened: true })),
    };

    const navigation = createNavigation(bridge);

    await expect(
      navigation.push("/products_A/1", {
        title: "Product",
        webAppId: "commerce",
      }),
    ).resolves.toEqual({ opened: true });

    expect(bridge.call).toHaveBeenCalledWith("webview.open", {
      url: "/products_A/1",
      webview: "new",
      presentation: "push",
      title: "Product",
      webAppId: "commerce",
    });
  });
});
