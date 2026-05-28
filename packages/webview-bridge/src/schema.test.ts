import { describe, expect, it } from "vitest";
import {
  getBridgeCapability,
  getDefaultBrowserCapabilities,
  isBridgeKey,
  parseBridgeInput,
  parseBridgeOutput,
} from "./schema";

describe("webview bridge schemas", () => {
  it("composes bridge keys from capability schemas", () => {
    expect(isBridgeKey("system.ping")).toBe(true);
    expect(isBridgeKey("webview.open")).toBe(true);
    expect(isBridgeKey("camera.open")).toBe(true);
    expect(isBridgeKey("camera.capture")).toBe(false);
  });

  it("uses navigation as the capability for webview.open", () => {
    expect(getBridgeCapability("webview.open")).toBe("navigation");
  });

  it("parses input defaults by selected key", () => {
    expect(parseBridgeInput("camera.open", {})).toEqual({
      quality: 0.8,
      allowsEditing: false,
    });
  });

  it("validates native handler responses", () => {
    expect(
      parseBridgeOutput("camera.open", {
        uri: "file://image.jpg",
        width: 1200,
        height: 800,
      }),
    ).toEqual({
      uri: "file://image.jpg",
      width: 1200,
      height: 800,
    });
  });

  it("keeps browser defaults owned by capability mocks", () => {
    expect(getDefaultBrowserCapabilities()).toMatchObject({
      system: "available",
      navigation: "available",
      camera: "unavailable",
      payment: "mocked",
    });
  });
});
