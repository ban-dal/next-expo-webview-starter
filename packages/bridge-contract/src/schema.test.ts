import { describe, expect, it } from "vitest";
import { isBridgeKey, parseBridgeInput, parseBridgeOutput } from "./schema";

describe("bridge contract schema", () => {
  it("accepts known bridge keys and rejects unknown keys", () => {
    expect(isBridgeKey("camera.open")).toBe(true);
    expect(isBridgeKey("camera.capture")).toBe(false);
  });

  it("parses input defaults by selected key", () => {
    const parsed = parseBridgeInput("camera.open", {});

    expect(parsed).toEqual({
      quality: 0.8,
      allowsEditing: false,
    });
  });

  it("rejects invalid payloads before they reach native handlers", () => {
    expect(() => parseBridgeInput("ble.scan", { timeoutMs: -1 })).toThrow();
  });

  it("validates native handler responses", () => {
    const output = parseBridgeOutput("camera.open", {
      uri: "file://image.jpg",
      width: 1200,
      height: 800,
    });

    expect(output.uri).toBe("file://image.jpg");
  });
});

