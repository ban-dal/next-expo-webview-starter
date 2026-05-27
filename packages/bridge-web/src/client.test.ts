import { describe, expect, it } from "vitest";
import { BridgeError } from "@starter/bridge-contract";
import { createEnvironmentBridgeAdapter, createMockBridgeAdapter } from "./adapters";
import { createBridgeClient } from "./client";

describe("bridge web client", () => {
  it("calls a typed mock handler and validates its output", async () => {
    const bridge = createBridgeClient(
      createMockBridgeAdapter({
        "camera.open": async () => ({
          uri: "mock://camera.jpg",
          width: 100,
          height: 100,
        }),
      }),
    );

    await expect(bridge.call("camera.open", { quality: 0.9 })).resolves.toEqual({
      uri: "mock://camera.jpg",
      width: 100,
      height: 100,
    });
  });

  it("reports unavailable native features in browser mode", async () => {
    const bridge = createBridgeClient(createMockBridgeAdapter({}));

    await expect(bridge.call("ble.scan", { timeoutMs: 1000 })).rejects.toBeInstanceOf(BridgeError);
  });

  it("exposes capability checks", async () => {
    const bridge = createBridgeClient(
      createMockBridgeAdapter({
        "system.ping": ({ sentAt }) => ({ pong: true, receivedAt: sentAt + 1 }),
      }),
    );

    await expect(bridge.can("system.ping")).resolves.toBe(true);
    await expect(bridge.can("ble.scan")).resolves.toBe(false);
  });

  it("detects ReactNativeWebView at call time instead of module initialization time", async () => {
    const originalWindow = globalThis.window;
    const messages: string[] = [];
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: {
        ReactNativeWebView: {
          postMessage: (message: string) => {
            messages.push(message);
          },
        },
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        setTimeout: globalThis.setTimeout,
        clearTimeout: globalThis.clearTimeout,
      },
    });

    const bridge = createBridgeClient(createEnvironmentBridgeAdapter({}));

    await expect(bridge.can("webview.open")).resolves.toBe(true);
    void bridge
      .call("webview.open", { url: "/products_A/3", webview: "new", presentation: "push" })
      .catch(() => {
        // The test only needs to prove that a WebView message is sent.
      });

    expect(messages[0]).toContain('"key":"webview.open"');

    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: originalWindow,
    });
  });

  it("ignores malformed non-bridge response messages", async () => {
    const originalWindow = globalThis.window;
    const listeners: Array<(event: MessageEvent) => void> = [];
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: {
        ReactNativeWebView: {
          postMessage: () => undefined,
        },
        addEventListener: (_type: string, listener: (event: MessageEvent) => void) => {
          listeners.push(listener);
        },
        removeEventListener: () => undefined,
        setTimeout: globalThis.setTimeout,
        clearTimeout: globalThis.clearTimeout,
      },
    });

    const bridge = createBridgeClient(createEnvironmentBridgeAdapter({}, undefined, 10));
    const promise = bridge.call("webview.open", {
      url: "/products_A/3",
      webview: "new",
      presentation: "push",
    });
    listeners[0]?.({ data: "{not-json" } as MessageEvent);

    await expect(promise).rejects.toMatchObject({ code: "TIMEOUT" });

    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: originalWindow,
    });
  });
});
