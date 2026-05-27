import { bridgeRegistry, type BridgeCapability, type BridgeKey } from "./schema";

export type CapabilityStatus = "available" | "mocked" | "unavailable";

export type CapabilityMap = Partial<Record<BridgeCapability, CapabilityStatus>>;

export function getBridgeCapability(key: BridgeKey): BridgeCapability {
  return bridgeRegistry[key].capability;
}

export function getDefaultBrowserCapabilities(): CapabilityMap {
  return {
    system: "available",
    camera: "unavailable",
    ocr: "unavailable",
    push: "unavailable",
    ble: "unavailable",
    webview: "unavailable",
    payment: "mocked",
  };
}

