import { describe, expect, it } from "vitest";
import { BridgeError } from "./core/errors";
import { createBridgeClient } from "./core/client";
import { createMockBridgeAdapter } from "./web";

describe("webview bridge web entrypoint", () => {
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

  it("allows navigation browser fallback from capability mock", async () => {
    const originalWindow = globalThis.window;
    const location = { href: "" };
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: { location },
    });

    const bridge = createBridgeClient(createMockBridgeAdapter({}));

    await expect(bridge.call("webview.open", { url: "/orders" })).resolves.toEqual({
      opened: true,
    });
    expect(location.href).toBe("/orders");

    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: originalWindow,
    });
  });
});
